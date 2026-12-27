const express = require('express');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const Bookmark = require('../models/Bookmark');
const TopicProgress = require('../models/TopicProgress');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function evaluateAnswer(question, selectedAnswer) {
  if (question.type === 'MCQ') {
    if (typeof selectedAnswer !== 'string') return false;
    return selectedAnswer.trim().toUpperCase() === String(question.correctAnswer).trim().toUpperCase();
  }

  if (question.type === 'MSQ') {
    if (!Array.isArray(selectedAnswer) || !Array.isArray(question.correctAnswer)) return false;
    const normUser = [...new Set(selectedAnswer.map((s) => String(s).trim().toUpperCase()))].sort();
    const normCorrect = [
      ...new Set(question.correctAnswer.map((s) => String(s).trim().toUpperCase())),
    ].sort();
    if (normUser.length !== normCorrect.length) return false;
    return normUser.every((val, idx) => val === normCorrect[idx]);
  }

  if (question.type === 'NAT') {
    const num = Number(selectedAnswer);
    if (Number.isNaN(num)) return false;
    const ans = question.correctAnswer;
    if (typeof ans === 'object' && ans !== null) {
      if (typeof ans.min === 'number' && typeof ans.max === 'number') {
        return num >= ans.min && num <= ans.max;
      }
      if (typeof ans.value === 'number') {
        return Math.abs(num - ans.value) <= 0.01;
      }
    }
    return Math.abs(num - Number(ans)) <= 0.01;
  }

  return false;
}

// GET questions by subtopicId OR by year (NEVER returns answers/explanations before submission)
router.get('/questions', requireAuth, async (req, res) => {
  try {
    const { subtopicId, year, subjectId } = req.query;
    const filter = {};
    if (subtopicId) filter.subtopicId = subtopicId;
    if (year) filter.year = Number(year);
    if (subjectId) filter.subjectId = subjectId;

    const questions = await Question.find(filter)
      .select('-correctAnswer -underlyingConcept')
      .populate('subjectId', 'name slug')
      .populate('topicId', 'name')
      .populate('subtopicId', 'name')
      .sort({ year: -1, marks: 1 })
      .lean();

    const qIds = questions.map((q) => q._id);
    const [attempts, bookmarks] = await Promise.all([
      Attempt.find({ userId: req.user._id, questionId: { $in: qIds } })
        .sort({ attemptedAt: -1 })
        .lean(),
      Bookmark.find({ userId: req.user._id, questionId: { $in: qIds } }).lean(),
    ]);

    const attemptMap = new Map();
    for (const a of attempts) {
      const qid = String(a.questionId);
      if (!attemptMap.has(qid)) {
        attemptMap.set(qid, {
          lastIsCorrect: a.isCorrect,
          attemptCount: a.attemptCount,
          needsRevision: a.needsRevision,
          lastAttemptedAt: a.attemptedAt,
        });
      }
    }

    const bookmarkSet = new Set(bookmarks.map((b) => String(b.questionId)));

    const payload = questions.map((q) => {
      const urlMatch = q.stepByStepExplanation?.match(/https:\/\/gateoverflow\.in\/\d+/i);
      const { stepByStepExplanation, ...safeQuestion } = q;
      return {
        ...safeQuestion,
        referenceUrl: urlMatch ? urlMatch[0] : null,
        userStatus: attemptMap.get(String(q._id)) || null,
        isBookmarked: bookmarkSet.has(String(q._id)),
      };
    });

    return res.json({ questions: payload });
  } catch (err) {
    console.error('Get questions error:', err);
    return res.status(500).json({ error: 'Failed to load questions.' });
  }
});

// POST submit answer for a question
router.post('/questions/:id/submit', requireAuth, async (req, res) => {
  try {
    const { selectedAnswer, timeTakenSeconds = 0, needsRevision } = req.body;
    if (selectedAnswer === undefined || selectedAnswer === null || selectedAnswer === '') {
      return res.status(400).json({ error: 'Please select or enter an answer before submitting.' });
    }

    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ error: 'Question not found.' });
    }

    const isCorrect = evaluateAnswer(question, selectedAnswer);

    // Find previous attempts for this user + question
    const prevAttempts = await Attempt.find({
      userId: req.user._id,
      questionId: question._id,
    }).sort({ attemptCount: -1 });

    const attemptCount = prevAttempts.length > 0 ? prevAttempts[0].attemptCount + 1 : 1;
    const prevSolved = prevAttempts.some((a) => a.isCorrect);
    const prevRevision = prevAttempts.length > 0 ? prevAttempts[0].needsRevision : false;

    const attempt = await Attempt.create({
      userId: req.user._id,
      questionId: question._id,
      subtopicId: question.subtopicId,
      selectedAnswer,
      isCorrect,
      attemptCount,
      timeTakenSeconds: Math.max(0, Number(timeTakenSeconds) || 0),
      needsRevision: typeof needsRevision === 'boolean' ? needsRevision : prevRevision,
      attemptedAt: new Date(),
    });

    // Update TopicProgress
    const totalSubtopicQuestions = await Question.countDocuments({ subtopicId: question.subtopicId });
    const distinctSolved = await Attempt.distinct('questionId', {
      userId: req.user._id,
      subtopicId: question.subtopicId,
      isCorrect: true,
    });
    const distinctAttempted = await Attempt.distinct('questionId', {
      userId: req.user._id,
      subtopicId: question.subtopicId,
    });

    const solvedCount = distinctSolved.length;
    const attemptedCount = distinctAttempted.length;
    const status =
      totalSubtopicQuestions > 0 && solvedCount >= totalSubtopicQuestions
        ? 'completed'
        : 'in_progress';

    await TopicProgress.findOneAndUpdate(
      { userId: req.user._id, subtopicId: question.subtopicId },
      {
        $set: {
          subjectId: question.subjectId,
          topicId: question.topicId,
          questionsAttempted: attemptedCount,
          questionsSolved: solvedCount,
          status,
          lastAccessedAt: new Date(),
        },
      },
      { upsert: true, new: true }
    );

    // Update user's last studied subtopic
    req.user.lastStudiedSubtopicId = question.subtopicId;
    req.user.lastStudiedAt = new Date();
    await req.user.save();

    return res.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      stepByStepExplanation: question.stepByStepExplanation,
      underlyingConcept: question.underlyingConcept,
      attempt: {
        id: attempt._id,
        attemptCount: attempt.attemptCount,
        isCorrect: attempt.isCorrect,
        timeTakenSeconds: attempt.timeTakenSeconds,
        needsRevision: attempt.needsRevision,
        attemptedAt: attempt.attemptedAt,
        firstTimeSolved: isCorrect && !prevSolved,
      },
    });
  } catch (err) {
    console.error('Submit answer error:', err);
    return res.status(500).json({ error: 'Failed to evaluate and save your attempt.' });
  }
});

// POST toggle revision/bookmark status on a question
router.post('/questions/:id/bookmark', requireAuth, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id).lean();
    if (!question) {
      return res.status(404).json({ error: 'Question not found.' });
    }

    const existing = await Bookmark.findOne({
      userId: req.user._id,
      questionId: question._id,
    });

    let isBookmarked = false;
    if (existing) {
      await Bookmark.deleteOne({ _id: existing._id });
      isBookmarked = false;
    } else {
      await Bookmark.create({
        userId: req.user._id,
        questionId: question._id,
        subtopicId: question.subtopicId,
        note: req.body?.note || '',
      });
      isBookmarked = true;
    }

    // Sync needsRevision on latest attempt if one exists
    await Attempt.updateMany(
      { userId: req.user._id, questionId: question._id },
      { $set: { needsRevision: isBookmarked } }
    );

    return res.json({ isBookmarked });
  } catch (err) {
    console.error('Bookmark toggle error:', err);
    return res.status(500).json({ error: 'Failed to update revision status.' });
  }
});

module.exports = router;
