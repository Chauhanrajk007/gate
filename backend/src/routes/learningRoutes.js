const express = require('express');
const LearningNote = require('../models/LearningNote');
const Subtopic = require('../models/Subtopic');
const { requireAuth } = require('../middleware/auth');
const { generateSubtopicNotes, explainMoreWithAI } = require('../services/geminiService');

const router = express.Router();

// GET concise learning notes for a subtopic (curated or generated on-demand via Gemini)
router.get('/notes/:subtopicId', requireAuth, async (req, res) => {
  try {
    const { subtopicId } = req.params;
    let note = await LearningNote.findOne({ subtopicId }).lean();

    if (!note) {
      const subtopic = await Subtopic.findById(subtopicId)
        .populate('subjectId', 'name')
        .populate('topicId', 'name')
        .lean();

      if (!subtopic) {
        return res.status(404).json({ error: 'Subtopic not found.' });
      }

      try {
        const generated = await generateSubtopicNotes({
          subjectName: subtopic.subjectId.name,
          topicName: subtopic.topicId.name,
          subtopicName: subtopic.name,
        });

        if (generated) {
          note = await LearningNote.create({
            subtopicId,
            ...generated,
            generatedBy: 'gemini',
          });
        }
      } catch (aiErr) {
        console.warn('Gemini note generation skipped/failed:', aiErr.message);
      }

      if (!note) {
        return res.json({
          note: null,
          message:
            'Curated notes for this subtopic have not been added yet. Configure GEMINI_API_KEY to auto-generate concise GATE notes.',
        });
      }
    }

    return res.json({ note });
  } catch (err) {
    console.error('Get notes error:', err);
    return res.status(500).json({ error: 'Failed to load learning notes.' });
  }
});

// POST "Ask AI to explain more"
router.post('/ai/explain', requireAuth, async (req, res) => {
  try {
    const { subtopicId, conceptTitle, studentQuestion, contextSummary } = req.body;
    const subtopic = await Subtopic.findById(subtopicId).lean();
    if (!subtopic) {
      return res.status(404).json({ error: 'Subtopic not found.' });
    }

    const explanation = await explainMoreWithAI({
      subtopicName: subtopic.name,
      conceptTitle,
      studentQuestion,
      contextSummary,
    });

    return res.json({ explanation });
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({
      error: err.message || 'Could not generate AI explanation.',
    });
  }
});

module.exports = router;
