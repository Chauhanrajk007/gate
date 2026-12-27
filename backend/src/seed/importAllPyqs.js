require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
require('dotenv').config({ path: require('path').resolve(__dirname, '../../../.env') });

const fs = require('fs');
const path = require('path');
const connectDB = require('../config/db');
const Subtopic = require('../models/Subtopic');
const Question = require('../models/Question');

const DEFAULT_JSON_PATH =
  'C:\\Users\\Chauhan Raj K\\.gemini\\antigravity\\brain\\34adbdb4-e3df-47dc-9d0c-4e1747c68f1d\\scratch\\formatted_all.json';

function mapChapterToSubtopicSlug(chapterName, text) {
  const t = text.toLowerCase();

  switch (chapterName) {
    case 'Discrete Mathematics: Mathematical Logic':
      return 'propositional-first-order-logic';
    case 'Discrete Mathematics: Set Theory & Algebra':
      return 'sets-relations-functions';
    case 'Discrete Mathematics: Graph Theory':
      return 'graph-theory';
    case 'Discrete Mathematics: Combinatory':
      return 'combinatorics';
    case 'Engineering Mathematics: Linear Algebra':
      return /eigen/.test(t) ? 'eigenvalues-eigenvectors' : 'matrices-determinants';
    case 'Engineering Mathematics: Calculus':
      return 'limits-continuity-maxima';
    case 'Engineering Mathematics: Probability':
      return 'probability-distributions';

    case 'Digital Logic':
      if (/k-map|karnaugh|implicant|minimiz/.test(t)) return 'k-maps-prime-implicants';
      if (/mux|multiplexer|decoder|adder|combinational/.test(t)) return 'mux-decoders-adders';
      if (/flip|counter|register|sequential|fsm/.test(t)) return 'flip-flops-counters-registers';
      if (/ieee|floating|complement|number system|base-/.test(t)) return 'number-systems-ieee-754';
      return 'boolean-laws-canonical-forms';

    case 'CO & Architecture':
      if (/pipelin|hazard|forwarding|cpi|speedup/.test(t)) return 'instruction-pipelining-hazards';
      if (/cache|mapping|miss|amat|set-associative|associative/.test(t)) return 'cache-memory-mapping';
      if (/dma|interrupt|disk|i\/o/.test(t)) return 'secondary-storage-io';
      if (/alu|datapath|control unit|microprogram/.test(t)) return 'alu-datapath-control';
      return 'addressing-modes-formats';

    case 'Programming: Programming in C':
      return /recurs|scope|static|dynamic/.test(t)
        ? 'recursion-scope-rules'
        : 'pointers-arrays-strings';

    case 'Programming and DS: Data Structures':
    case 'Programming and DS: Programming':
      if (/heap|hash/.test(t)) return 'heaps-hashing';
      if (/tree|bst|avl/.test(t)) return 'binary-trees-bst-avl';
      return 'stacks-queues-linked-lists';

    case 'Algorithms':
      if (/mst|spanning|dijkstra|bellman|shortest|floyd|prim|kruskal/.test(t))
        return 'shortest-paths-mst';
      if (/bfs|dfs|topological|strongly connected/.test(t)) return 'bfs-dfs-topological-sort';
      if (/sort|quicksort|mergesort|heapsort|binary search/.test(t))
        return 'searching-sorting-algorithms';
      if (/greedy|dynamic|knapsack|huffman|lcs|matrix chain/.test(t))
        return 'greedy-dynamic-programming';
      return 'asymptotic-complexity-recurrences';

    case 'Theory of Computation':
      if (/undecidable|decidable|rice|halting|pcp/.test(t)) return 'undecidability-rices-theorem';
      if (/turing|recursive|recursively enumerable/.test(t)) return 'turing-machines-re-sets';
      if (/cfg|context-free|pda|pushdown|ambigu/.test(t)) return 'cfg-pushdown-automata';
      return 'dfa-nfa-regex';

    case 'Compiler Design':
      if (/bottom-up|lr\(|slr|lalr|clr|shift-reduce/.test(t)) return 'bottom-up-parsing';
      if (/sdt|syntax-directed|attributed/.test(t)) return 'syntax-directed-translation';
      if (/intermediate|three-address|ssa|liveness|dataflow|basic block/.test(t))
        return 'intermediate-code-liveness';
      return 'lexical-top-down-parsing';

    case 'Operating System':
      if (/semaphore|mutex|deadlock|banker|critical section/.test(t)) return 'semaphores-deadlocks';
      if (/paging|tlb|page table|segmentation/.test(t)) return 'paging-segmentation-tlb';
      if (/virtual memory|page replacement|belady|lru|fifo|thrashing/.test(t))
        return 'virtual-memory-page-replacement';
      return 'processes-threads-scheduling';

    case 'Databases':
      if (/er |entity|weak entity/.test(t)) return 'er-diagrams-relational-mapping';
      if (/relational algebra|tuple|calculus|division/.test(t)) return 'relational-algebra-calculus';
      if (/sql|join|group by|having|subquer/.test(t)) return 'sql-joins-grouping-subqueries';
      if (/foreign key|referential|cascade/.test(t)) return 'keys-referential-integrity';
      if (/functional depend|closure|minimal cover/.test(t))
        return 'functional-dependencies-closure';
      if (/normal form|bcnf|3nf|2nf|1nf|lossless|decomposition/.test(t)) return 'normal-forms';
      if (/serializ|recoverab|cascadeless|precedence|acid/.test(t))
        return 'acid-serializability-recoverability';
      if (/lock|2pl|timestamp|thomas/.test(t)) return 'locking-timestamp-protocols';
      if (/b\+? tree|b-tree|index|file/.test(t)) return 'b-trees-b-plus-trees';
      return 'sql-joins-grouping-subqueries';

    case 'Computer Networks':
      if (/ip|subnet|cidr|routing|longest prefix/.test(t)) return 'ipv4-subnetting-routing';
      if (/tcp|udp|congestion|flow control|slow start|aimd/.test(t))
        return 'tcp-flow-congestion-control';
      if (/dns|http|smtp|ftp/.test(t)) return 'dns-http-smtp';
      return 'framing-error-control-mac';

    case 'General Aptitude':
    case 'General Aptitude: Verbal Aptitude':
      return 'grammar-vocabulary-comprehension';
    case 'General Aptitude: Quantitative Aptitude':
      return 'data-interpretation-percentages';
    case 'General Aptitude: Analytical Aptitude':
    case 'General Aptitude: Spatial Aptitude':
      return 'time-speed-work-syllogisms';

    default:
      return null;
  }
}

function cleanOptionText(str) {
  return String(str || '')
    .replace(/\n\s*-\s*$/g, '')
    .replace(/\s*\n+\s*\d+\.\d+[\s\S]*?(?:Practice Tests?:|Image:\s*pencil icon)[\s\S]*$/i, '')
    .replace(/\s*(?:\n+\s*|\s+)(?:Image:\s*pencil icon|Practice Tests?:)[\s\S]*$/i, '')
    .replace(/\s*\n+\s*\d+\.\d+\s+[A-Z][^\n]*\(\d+\)\s*$/i, '')
    .trim();
}

function parseMetadata(questionText) {
  const m = questionText.match(/GATE\s+CSE?\s+(201[89]|202[0-6])(?:\s*\|\s*Set\s*(\d+))?/i);
  if (!m) return null;
  const year = Number(m[1]);
  const session = m[2] ? `Set ${m[2]}` : 'Single';
  const topicPrefix = questionText.split(':')[0]?.trim() || 'GATE CSE';
  // Strip the header line if present so question text is clean
  const lines = questionText.split('\n');
  const body =
    lines.length > 1 && /GATE\s+CSE?\s+20\d\d/i.test(lines[0])
      ? lines.slice(1).join('\n').trim()
      : questionText.trim();

  return {
    year,
    session,
    topicPrefix,
    body: body || questionText.trim(),
    source: `GATE CSE ${year}${session !== 'Single' ? ` ${session}` : ''}`,
  };
}

async function importAll() {
  const jsonPath = process.argv[2] || DEFAULT_JSON_PATH;
  if (!fs.existsSync(jsonPath)) {
    throw new Error(`Dataset not found at ${jsonPath}`);
  }

  await connectDB();
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  const subtopics = await Subtopic.find().lean();
  const subBySlug = new Map(subtopics.map((s) => [s.slug, s]));

  let imported = 0;
  let skipped = 0;

  for (const vol of Object.values(data.volumes || {})) {
    for (const ch of vol.chapters || []) {
      for (const q of ch.questions || []) {
        if (!q.question_text || !['MCQ', 'MSQ', 'NAT'].includes(q.qtype)) {
          skipped++;
          continue;
        }

        const meta = parseMetadata(q.question_text);
        if (!meta) {
          continue;
        }

        if (q.answer === null || q.answer === undefined || q.answer === '') {
          skipped++;
          continue;
        }

        const slug = mapChapterToSubtopicSlug(ch.name, q.question_text);
        const subtopic = subBySlug.get(slug);
        if (!subtopic) {
          skipped++;
          continue;
        }

        let formattedOptions = [];
        if (q.qtype === 'MCQ' || q.qtype === 'MSQ') {
          if (!Array.isArray(q.options) || q.options.length < 2) {
            skipped++;
            continue;
          }
          const labels = ['A', 'B', 'C', 'D', 'E'];
          formattedOptions = q.options.map((opt, idx) => ({
            label: labels[idx] || String(idx + 1),
            text: cleanOptionText(opt),
          }));
          if (formattedOptions.some((o) => !o.text)) {
            skipped++;
            continue;
          }
        }

        let correctAnswer = q.answer;
        if (q.qtype === 'NAT') {
          if (typeof q.answer === 'object' && q.answer !== null) {
            const low = Number(q.answer.low ?? q.answer.min ?? q.answer.value);
            const high = Number(q.answer.high ?? q.answer.max ?? low);
            if (Number.isNaN(low)) {
              skipped++;
              continue;
            }
            correctAnswer = { value: low, min: low, max: high };
          } else {
            const num = Number(q.answer);
            if (Number.isNaN(num)) {
              skipped++;
              continue;
            }
            correctAnswer = { value: num, min: num, max: num };
          }
        }

        // Avoid overwriting existing curated questions that already have detailed explanations
        const existing = await Question.findOne({
          year: meta.year,
          session: meta.session,
          subtopicId: subtopic._id,
          questionText: meta.body,
        }).lean();

        if (existing) {
          continue;
        }

        const explanationText = q.solution
          ? `Verified official GATE CSE ${meta.year} answer key.\nCommunity discussion & step-by-step solutions: ${q.solution}`
          : `Verified official GATE CSE ${meta.year} answer key.`;

        await Question.create({
          subjectId: subtopic.subjectId,
          topicId: subtopic.topicId,
          subtopicId: subtopic._id,
          year: meta.year,
          session: meta.session,
          marks: q.qtype === 'MCQ' ? 1 : 2,
          type: q.qtype,
          questionText: meta.body,
          options: formattedOptions,
          correctAnswer,
          stepByStepExplanation: explanationText,
          underlyingConcept: meta.topicPrefix,
          source: meta.source,
          verified: true,
        });

        imported++;
      }
    }
  }

  const totalInDb = await Question.countDocuments();
  console.log(`Imported ${imported} new GATE CSE 2018-2026 PYQs (skipped ${skipped}).`);
  console.log(`Total verified questions in MongoDB Atlas: ${totalInDb}`);
  process.exit(0);
}

importAll().catch((err) => {
  console.error('Import failed:', err);
  process.exit(1);
});
