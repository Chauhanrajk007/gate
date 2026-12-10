require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
require('dotenv').config({ path: require('path').resolve(__dirname, '../../../.env') });

const connectDB = require('../config/db');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Subtopic = require('../models/Subtopic');
const LearningNote = require('../models/LearningNote');
const Question = require('../models/Question');

const syllabusData = require('./syllabusData');
const dbmsNotesData = require('./dbmsNotesData');
const allSubjectsNotesData = require('./allSubjectsNotesData');
const dbmsQuestionsData = require('./dbmsQuestionsData');
const allSubjectsQuestionsData = require('./allSubjectsQuestionsData');

async function seedDatabase() {
  await connectDB();
  console.log('Seeding GATE PYQ Lab database...');

  const subtopicBySlug = new Map();

  for (const subjData of syllabusData) {
    const subject = await Subject.findOneAndUpdate(
      { slug: subjData.slug },
      {
        $set: {
          name: subjData.name,
          description: subjData.description,
          order: subjData.order,
          icon: subjData.icon,
          isPopulated: subjData.isPopulated,
        },
      },
      { upsert: true, new: true }
    );

    for (const topicData of subjData.topics) {
      const topic = await Topic.findOneAndUpdate(
        { subjectId: subject._id, slug: topicData.slug },
        {
          $set: {
            name: topicData.name,
            order: topicData.order,
          },
        },
        { upsert: true, new: true }
      );

      for (const subData of topicData.subtopics) {
        const subtopic = await Subtopic.findOneAndUpdate(
          { topicId: topic._id, slug: subData.slug },
          {
            $set: {
              subjectId: subject._id,
              name: subData.name,
              summary: subData.summary,
              order: subData.order,
            },
          },
          { upsert: true, new: true }
        );

        subtopicBySlug.set(subData.slug, subtopic);
      }
    }
  }

  console.log(`Seeded ${syllabusData.length} subjects and ${subtopicBySlug.size} subtopics.`);

  // Seed LearningNotes across all 56 subtopics (DBMS + all other 10 subjects)
  const allNotes = { ...allSubjectsNotesData, ...dbmsNotesData };
  let notesCount = 0;
  for (const [slug, notePayload] of Object.entries(allNotes)) {
    const subtopic = subtopicBySlug.get(slug);
    if (!subtopic) continue;

    await LearningNote.findOneAndUpdate(
      { subtopicId: subtopic._id },
      {
        $set: {
          ...notePayload,
          generatedBy: 'curated',
        },
      },
      { upsert: true, new: true }
    );
    notesCount++;
  }
  console.log(`Seeded ${notesCount} curated learning notes across all subjects.`);

  // Seed Questions across all subjects (DBMS + all other 10 subjects)
  const allQuestions = [...dbmsQuestionsData, ...allSubjectsQuestionsData];
  let qCount = 0;
  for (const q of allQuestions) {
    const subtopic = subtopicBySlug.get(q.subtopicSlug);
    if (!subtopic) {
      console.warn(`Subtopic slug not found: ${q.subtopicSlug}`);
      continue;
    }

    await Question.findOneAndUpdate(
      {
        subtopicId: subtopic._id,
        year: q.year,
        session: q.session,
        questionText: q.questionText,
      },
      {
        $set: {
          subjectId: subtopic.subjectId,
          topicId: subtopic.topicId,
          subtopicId: subtopic._id,
          year: q.year,
          session: q.session,
          marks: q.marks,
          type: q.type,
          questionText: q.questionText,
          codeSnippet: q.codeSnippet || '',
          options: q.options || [],
          correctAnswer: q.correctAnswer,
          stepByStepExplanation: q.stepByStepExplanation,
          underlyingConcept: q.underlyingConcept,
          source: q.source,
          verified: true,
        },
      },
      { upsert: true, new: true }
    );
    qCount++;
  }
  console.log(`Seeded ${qCount} verified GATE CSE PYQs (2018 onwards) across all subjects.`);

  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
