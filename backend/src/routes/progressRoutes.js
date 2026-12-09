const express = require('express');
const Attempt = require('../models/Attempt');
const Bookmark = require('../models/Bookmark');
const Question = require('../models/Question');
const Subtopic = require('../models/Subtopic');
const TopicProgress = require('../models/TopicProgress');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET overall learning dashboard summary
router.get('/dashboard', requireAuth, async (req, res) => {
  try {
    const userId = req.user._id;

    const [
      totalQuestions,
      distinctAttemptedIds,
      distinctSolvedIds,
      totalAttemptsCount,
      correctAttemptsCount,
      bookmarksCount,
      recentProgress,
      lastSubtopic,
    ] = await Promise.all([
      Question.countDocuments(),
      Attempt.distinct('questionId', { userId }),
      Attempt.distinct('questionId', { userId, isCorrect: true }),
      Attempt.countDocuments({ userId }),
      Attempt.countDocuments({ userId, isCorrect: true }),
      Bookmark.countDocuments({ userId }),
      TopicProgress.find({ userId })
        .sort({ lastAccessedAt: -1 })
        .limit(5)
        .populate('subjectId', 'name slug')
        .populate('topicId', 'name')
        .populate('subtopicId', 'name summary')
        .lean(),
      req.user.lastStudiedSubtopicId
        ? Subtopic.findById(req.user.lastStudiedSubtopicId)
            .populate('subjectId', 'name slug')
            .populate('topicId', 'name')
            .lean()
        : null,
    ]);

    const questionsAttempted = distinctAttemptedIds.length;
    const questionsSolved = distinctSolvedIds.length;
    const accuracy =
      totalAttemptsCount > 0 ? Math.round((correctAttemptsCount / totalAttemptsCount) * 100) : 0;
    const overallProgressPercent =
      totalQuestions > 0 ? Math.round((questionsSolved / totalQuestions) * 100) : 0;

    return res.json({
      stats: {
        totalQuestions,
        questionsAttempted,
        questionsSolved,
        accuracy,
        overallProgressPercent,
        questionsToRevisit: bookmarksCount,
      },
      continueLearning: lastSubtopic,
      recentlyStudied: recentProgress.filter((r) => r.subtopicId),
    });
  } catch (err) {
    console.error('Dashboard progress error:', err);
    return res.status(500).json({ error: 'Failed to load learning progress.' });
  }
});

// POST mark subtopic as accessed / notes read
router.post('/subtopic/:id/read', requireAuth, async (req, res) => {
  try {
    const subtopic = await Subtopic.findById(req.params.id).lean();
    if (!subtopic) {
      return res.status(404).json({ error: 'Subtopic not found.' });
    }

    await TopicProgress.findOneAndUpdate(
      { userId: req.user._id, subtopicId: subtopic._id },
      {
        $set: {
          subjectId: subtopic.subjectId,
          topicId: subtopic.topicId,
          notesRead: true,
          lastAccessedAt: new Date(),
        },
        $setOnInsert: {
          status: 'in_progress',
          questionsAttempted: 0,
          questionsSolved: 0,
        },
      },
      { upsert: true, new: true }
    );

    req.user.lastStudiedSubtopicId = subtopic._id;
    req.user.lastStudiedAt = new Date();
    await req.user.save();

    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to update study progress.' });
  }
});

// GET questions marked for revision (Bookmarks)
router.get('/revisit', requireAuth, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate({
        path: 'questionId',
        select: '-correctAnswer -stepByStepExplanation -underlyingConcept',
        populate: [
          { path: 'subjectId', select: 'name slug' },
          { path: 'topicId', select: 'name' },
          { path: 'subtopicId', select: 'name' },
        ],
      })
      .lean();

    const questions = bookmarks
      .filter((b) => b.questionId)
      .map((b) => ({
        ...b.questionId,
        isBookmarked: true,
        bookmarkedAt: b.createdAt,
      }));

    return res.json({ questions });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load revisit list.' });
  }
});

module.exports = router;
