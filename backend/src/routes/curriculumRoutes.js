const express = require('express');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Subtopic = require('../models/Subtopic');
const Question = require('../models/Question');
const TopicProgress = require('../models/TopicProgress');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET all 11 subjects with topic/subtopic/question counts and user progress
router.get('/subjects', requireAuth, async (req, res) => {
  try {
    const subjects = await Subject.find().sort({ order: 1 }).lean();
    const [topicCounts, subtopicCounts, questionCounts, userProgress] = await Promise.all([
      Topic.aggregate([{ $group: { _id: '$subjectId', count: { $sum: 1 } } }]),
      Subtopic.aggregate([{ $group: { _id: '$subjectId', count: { $sum: 1 } } }]),
      Question.aggregate([
        { $group: { _id: '$subjectId', count: { $sum: 1 }, totalMarks: { $sum: '$marks' } } },
      ]),
      TopicProgress.find({ userId: req.user._id }).lean(),
    ]);

    const topicMap = new Map(topicCounts.map((t) => [String(t._id), t.count]));
    const subtopicMap = new Map(subtopicCounts.map((s) => [String(s._id), s.count]));
    const questionMap = new Map(
      questionCounts.map((q) => [String(q._id), { count: q.count, totalMarks: q.totalMarks || 0 }])
    );
    const totalDbMarks = questionCounts.reduce((acc, q) => acc + (q.totalMarks || 0), 0);

    const progressBySubject = new Map();
    for (const p of userProgress) {
      const sid = String(p.subjectId);
      if (!progressBySubject.has(sid)) {
        progressBySubject.set(sid, { completedSubtopics: 0, solvedQuestions: 0 });
      }
      const entry = progressBySubject.get(sid);
      if (p.status === 'completed') entry.completedSubtopics += 1;
      entry.solvedQuestions += p.questionsSolved || 0;
    }

    const enriched = subjects.map((s) => {
      const sid = String(s._id);
      const prog = progressBySubject.get(sid) || { completedSubtopics: 0, solvedQuestions: 0 };
      const totalSubtopics = subtopicMap.get(sid) || 0;
      const qStats = questionMap.get(sid) || { count: 0, totalMarks: 0 };
      const totalQuestions = qStats.count;
      const totalMarks = qStats.totalMarks;
      const weightagePercent =
        totalDbMarks > 0 ? Math.round((totalMarks / totalDbMarks) * 1000) / 10 : 0;
      const priority =
        weightagePercent >= 10 ? 'High' : weightagePercent >= 6 ? 'Medium' : 'Standard';

      return {
        ...s,
        topicCount: topicMap.get(sid) || 0,
        subtopicCount: totalSubtopics,
        questionCount: totalQuestions,
        totalMarks,
        weightagePercent,
        priority,
        completedSubtopics: prog.completedSubtopics,
        solvedQuestions: prog.solvedQuestions,
        completionPercent:
          totalSubtopics > 0 ? Math.round((prog.completedSubtopics / totalSubtopics) * 100) : 0,
      };
    });

    return res.json({ subjects: enriched });
  } catch (err) {
    console.error('Get subjects error:', err);
    return res.status(500).json({ error: 'Failed to load subjects.' });
  }
});

// GET single subject with nested topics and subtopics
router.get('/subjects/:slug', requireAuth, async (req, res) => {
  try {
    const subject = await Subject.findOne({ slug: req.params.slug }).lean();
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found.' });
    }

    const [topics, subtopics, questionCounts, progressList] = await Promise.all([
      Topic.find({ subjectId: subject._id }).sort({ order: 1 }).lean(),
      Subtopic.find({ subjectId: subject._id }).sort({ order: 1 }).lean(),
      Question.aggregate([
        { $match: { subjectId: subject._id } },
        { $group: { _id: '$subtopicId', count: { $sum: 1 }, totalMarks: { $sum: '$marks' } } },
      ]),
      TopicProgress.find({ userId: req.user._id, subjectId: subject._id }).lean(),
    ]);

    const qMap = new Map(
      questionCounts.map((q) => [String(q._id), { count: q.count, totalMarks: q.totalMarks || 0 }])
    );
    const subjectTotalMarks = questionCounts.reduce((acc, q) => acc + (q.totalMarks || 0), 0);
    const pMap = new Map(progressList.map((p) => [String(p.subtopicId), p]));

    const subtopicsByTopic = new Map();
    for (const st of subtopics) {
      const tid = String(st.topicId);
      if (!subtopicsByTopic.has(tid)) subtopicsByTopic.set(tid, []);
      const prog = pMap.get(String(st._id));
      const qStats = qMap.get(String(st._id)) || { count: 0, totalMarks: 0 };
      const weightagePercent =
        subjectTotalMarks > 0 ? Math.round((qStats.totalMarks / subjectTotalMarks) * 100) : 0;

      subtopicsByTopic.get(tid).push({
        ...st,
        questionCount: qStats.count,
        totalMarks: qStats.totalMarks,
        weightagePercent,
        progress: prog
          ? {
              status: prog.status,
              notesRead: prog.notesRead,
              questionsAttempted: prog.questionsAttempted,
              questionsSolved: prog.questionsSolved,
            }
          : { status: 'not_started', notesRead: false, questionsAttempted: 0, questionsSolved: 0 },
      });
    }

    const enrichedTopics = topics.map((t) => {
      const subs = subtopicsByTopic.get(String(t._id)) || [];
      const topicMarks = subs.reduce((acc, s) => acc + (s.totalMarks || 0), 0);
      const topicQuestions = subs.reduce((acc, s) => acc + (s.questionCount || 0), 0);
      const topicWeightagePercent =
        subjectTotalMarks > 0 ? Math.round((topicMarks / subjectTotalMarks) * 100) : 0;
      return {
        ...t,
        totalMarks: topicMarks,
        questionCount: topicQuestions,
        weightagePercent: topicWeightagePercent,
        subtopics: subs,
      };
    });

    return res.json({ subject: { ...subject, totalMarks: subjectTotalMarks }, topics: enrichedTopics });
  } catch (err) {
    console.error('Get subject detail error:', err);
    return res.status(500).json({ error: 'Failed to load subject syllabus.' });
  }
});

// GET single subtopic metadata
router.get('/subtopics/:id', requireAuth, async (req, res) => {
  try {
    const subtopic = await Subtopic.findById(req.params.id)
      .populate('subjectId', 'name slug')
      .populate('topicId', 'name slug')
      .lean();
    if (!subtopic) {
      return res.status(404).json({ error: 'Subtopic not found.' });
    }
    return res.json({ subtopic });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load subtopic.' });
  }
});

// GET available PYQ years & counts
router.get('/years', requireAuth, async (req, res) => {
  try {
    const years = await Question.aggregate([
      {
        $group: {
          _id: '$year',
          count: { $sum: 1 },
          subjects: { $addToSet: '$subjectId' },
        },
      },
      { $sort: { _id: -1 } },
    ]);

    return res.json({
      years: years.map((y) => ({
        year: y._id,
        questionCount: y.count,
      })),
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load PYQ years.' });
  }
});

module.exports = router;
