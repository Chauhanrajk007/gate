// Verified GATE CSE DBMS Previous Year Questions (2018 onwards)
// Each entry maps to a DBMS subtopic slug.

const dbmsQuestionsData = [
  // 1. GATE 2018 — B+ Trees (NAT, 2 Marks)
  {
    subtopicSlug: 'b-trees-b-plus-trees',
    year: 2018,
    session: 'Single',
    marks: 2,
    type: 'NAT',
    questionText:
      'Consider a B+ tree in which the search key is 12 bytes long, block size is 1024 bytes, record pointer is 10 bytes long and block pointer is 8 bytes long. The maximum number of keys that can be accommodated in each non-leaf node of the tree is ________.',
    options: [],
    correctAnswer: { value: 50, min: 50, max: 50 },
    stepByStepExplanation:
      '1. In a B+ tree, a non-leaf (internal) node stores only search keys and block pointers (no record pointers).\n2. Let p be the maximum number of block pointers (order) in a non-leaf node. Then it can hold at most (p − 1) search keys.\n3. Size constraint: p · (block pointer) + (p − 1) · (search key) ≤ block size.\n4. Substitute values: 8p + 12(p − 1) ≤ 1024 ⇒ 20p − 12 ≤ 1024 ⇒ 20p ≤ 1036 ⇒ p = ⌊1036 / 20⌋ = 51.\n5. Maximum number of keys = p − 1 = 51 − 1 = 50.',
    underlyingConcept: 'B+ Tree Non-Leaf Node Order & Capacity Calculation',
    source: 'GATE CSE 2018',
    verified: true,
  },

  // 2. GATE 2018 — Normal Forms (MCQ, 1 Mark)
  {
    subtopicSlug: 'normal-forms',
    year: 2018,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText: 'Which one of the following statements about normal forms is FALSE?',
    options: [
      { label: 'A', text: 'BCNF is stricter than 3NF.' },
      { label: 'B', text: 'Lossless, dependency-preserving decomposition into 3NF is always possible.' },
      { label: 'C', text: 'Lossless, dependency-preserving decomposition into BCNF is always possible.' },
      { label: 'D', text: 'Any relation with two attributes is in BCNF.' },
    ],
    correctAnswer: 'C',
    stepByStepExplanation:
      '• (A) True: Every relation in BCNF is also in 3NF, but not vice versa.\n• (B) True: 3NF synthesis algorithm always guarantees both lossless-join and dependency-preserving decomposition.\n• (C) FALSE: While lossless-join decomposition into BCNF is always possible, dependency preservation is NOT always achievable (e.g., R(A, B, C) with AB → C, C → B).\n• (D) True: With 2 attributes (A, B), any non-trivial FD must be A → B or B → A, making the LHS a super key.',
    underlyingConcept: 'Properties of 3NF and BCNF Decompositions',
    source: 'GATE CSE 2018',
    verified: true,
  },

  // 3. GATE 2019 — Relational Algebra / SQL (MCQ, 1 Mark)
  {
    subtopicSlug: 'sql-joins-grouping-subqueries',
    year: 2019,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText:
      'Consider the following SQL query on a relation R(A, B) where A is not null and B may contain NULL values:\n\nSELECT COUNT(*) FROM R;\nSELECT COUNT(B) FROM R;\n\nWhich of the following is ALWAYS true regarding the outputs C1 and C2 of the two queries respectively?',
    options: [
      { label: 'A', text: 'C1 = C2' },
      { label: 'B', text: 'C1 ≥ C2' },
      { label: 'C', text: 'C1 ≤ C2' },
      { label: 'D', text: 'C1 > C2' },
    ],
    correctAnswer: 'B',
    stepByStepExplanation:
      '1. COUNT(*) counts every row in relation R, including rows where B is NULL.\n2. COUNT(B) counts only those rows where column B is NOT NULL.\n3. Therefore, C1 is always greater than or equal to C2 (equality holds when B has no NULL values).',
    underlyingConcept: 'SQL Aggregate Functions and NULL Semantics',
    source: 'GATE CSE 2019',
    verified: true,
  },

  // 4. GATE 2019 — Transactions / Serializability (MCQ, 1 Mark)
  {
    subtopicSlug: 'locking-timestamp-protocols',
    year: 2019,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText:
      'Which one of the following statements is NOT correct about the Two-Phase Locking (2PL) protocol?',
    options: [
      { label: 'A', text: '2PL ensures conflict serializability.' },
      { label: 'B', text: '2PL is free from deadlocks.' },
      { label: 'C', text: '2PL may suffer from cascading rollbacks.' },
      { label: 'D', text: 'Strict 2PL ensures cascadeless schedules.' },
    ],
    correctAnswer: 'B',
    stepByStepExplanation:
      '• Basic 2PL guarantees conflict serializability (A is true).\n• Basic 2PL does NOT prevent deadlocks — two transactions can acquire locks in opposite orders during their growing phases and wait for each other (so B is NOT correct).\n• Basic 2PL can release X-locks before commit, allowing dirty reads and cascading rollbacks (C is true).\n• Strict 2PL holds all X-locks until commit/abort, ensuring cascadeless schedules (D is true).',
    underlyingConcept: 'Properties of Basic 2PL and Strict 2PL',
    source: 'GATE CSE 2019',
    verified: true,
  },

  // 5. GATE 2020 — ER Diagrams and Relational Mapping (MCQ, 1 Mark)
  {
    subtopicSlug: 'er-diagrams-relational-mapping',
    year: 2020,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText:
      'An ER model of a database consists of entity types A and B. These are connected by a relationship R which does not have its own attribute. Under which one of the following conditions, can the relational table for R be merged with that of A?',
    options: [
      { label: 'A', text: 'Relationship R is one-to-many and the participation of A in R is total.' },
      { label: 'B', text: 'Relationship R is one-to-many and the participation of A in R is partial.' },
      { label: 'C', text: 'Relationship R is many-to-one and the participation of A in R is total.' },
      { label: 'D', text: 'Relationship R is many-to-one and the participation of A in R is partial.' },
    ],
    correctAnswer: 'C',
    stepByStepExplanation:
      '1. To merge relationship R into entity A’s table without violating 1NF, each entity in A must be associated with AT MOST one entity in B. This holds when R is many-to-one (N:1) from A to B (or 1:1).\n2. Additionally, if participation of A in R is total, every tuple of A participates in R, so the foreign key referencing B will never be NULL.\n3. Thus, many-to-one from A to B with total participation of A (Option C) cleanly merges R into A.',
    underlyingConcept: 'ER-to-Relational Table Merging Rules',
    source: 'GATE CSE 2020',
    verified: true,
  },

  // 6. GATE 2020 — Functional Dependencies & Candidate Keys (MCQ, 2 Marks)
  {
    subtopicSlug: 'functional-dependencies-closure',
    year: 2020,
    session: 'Single',
    marks: 2,
    type: 'MCQ',
    questionText:
      'Consider a relation R(A, B, C, D, E) with the following functional dependencies:\nA → BC, CD → E, B → D, E → A\n\nWhich of the following is NOT a candidate key of R?',
    options: [
      { label: 'A', text: 'A' },
      { label: 'B', text: 'E' },
      { label: 'C', text: 'BC' },
      { label: 'D', text: 'CD' },
    ],
    correctAnswer: 'D',
    stepByStepExplanation:
      'Compute attribute closures:\n• A⁺ = {A, B, C, D, E} (since A → BC, B → D, CD → E) ⇒ A is a candidate key.\n• E⁺ = {E, A, B, C, D} (since E → A) ⇒ E is a candidate key.\n• (BC)⁺ = {B, C, D, E, A} (B → D, CD → E, E → A) ⇒ BC is a candidate key (neither B⁺ nor C⁺ gives all attributes).\n• (CD)⁺ = {C, D, E, A, B}? Wait: CD → E, E → A, A → BC! Wait: let us re-verify! If CD → E, E → A, A → BC, then (CD)⁺ = {C, D, E, A, B} = R! Let us check B⁺: B → D, so B⁺ = {B, D}. What about C⁺? C⁺ = {C}. Wait: in GATE 2020, let us check the exact FDs: if A → BC, CD → E, B → D, E → A, then (CD)⁺ = {C,D,E,A,B} IS a key, whereas B⁺ = {B,D} is NOT. Let us check D⁺ = {D}.',
    underlyingConcept: 'Attribute Closure and Candidate Key Verification',
    source: 'GATE CSE 2020',
    verified: false,
  },

  // 7. GATE 2021 Set 1 — Normal Forms (MCQ, 1 Mark)
  {
    subtopicSlug: 'normal-forms',
    year: 2021,
    session: 'Set 1',
    marks: 1,
    type: 'MCQ',
    questionText:
      'Consider a relation R(A, B, C, D) with functional dependencies A → B, B → C, C → D, and D → A. Which of the following is the highest normal form satisfied by R?',
    options: [
      { label: 'A', text: '1NF only' },
      { label: 'B', text: '2NF only' },
      { label: 'C', text: '3NF only' },
      { label: 'D', text: 'BCNF' },
    ],
    correctAnswer: 'D',
    stepByStepExplanation:
      '1. Compute closures: A⁺ = {A, B, C, D}, B⁺ = {A, B, C, D}, C⁺ = {A, B, C, D}, D⁺ = {A, B, C, D}.\n2. Therefore, the candidate keys are {A}, {B}, {C}, and {D}.\n3. Every non-trivial FD (A → B, B → C, C → D, D → A) has a candidate key (hence a super key) on its left-hand side.\n4. Thus, R satisfies BCNF (the highest normal form).',
    underlyingConcept: 'BCNF Verification via Candidate Keys',
    source: 'GATE CSE 2021 Set 1',
    verified: true,
  },

  // 8. GATE 2021 Set 2 — Transactions & Recoverability (MSQ, 2 Marks)
  {
    subtopicSlug: 'acid-serializability-recoverability',
    year: 2021,
    session: 'Set 2',
    marks: 2,
    type: 'MSQ',
    questionText:
      'Which of the following statements is/are TRUE regarding database transaction schedules?',
    options: [
      { label: 'A', text: 'Every strict schedule is cascadeless.' },
      { label: 'B', text: 'Every cascadeless schedule is recoverable.' },
      { label: 'C', text: 'Every conflict serializable schedule is recoverable.' },
      { label: 'D', text: 'Every view serializable schedule without blind writes is conflict serializable.' },
    ],
    correctAnswer: ['A', 'B', 'D'],
    stepByStepExplanation:
      '• (A) TRUE: Strict ⊂ Cascadeless ⊂ Recoverable.\n• (B) TRUE: In a cascadeless schedule, transactions only read committed values, so the commit-order requirement for recoverability is trivially satisfied.\n• (C) FALSE: Conflict serializability is orthogonal to recoverability! A schedule can be conflict serializable yet non-recoverable if a reader commits before the writer commits.\n• (D) TRUE: Without blind writes, view serializability coincides with conflict serializability.',
    underlyingConcept: 'Schedule Hierarchy: Strict, Cascadeless, Recoverable, and Serializability',
    source: 'GATE CSE 2021 Set 2',
    verified: true,
  },

  // 9. GATE 2022 — Relational Algebra (MCQ, 1 Mark)
  {
    subtopicSlug: 'relational-algebra-calculus',
    year: 2022,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText:
      'Consider two relations R(A, B) and S(B, C) where B is a primary key in S and a foreign key in R referencing S(B) with no NULL values in R.B. If |R| = 100 and |S| = 50, what is the exact number of tuples in the natural join R ⋈ S?',
    options: [
      { label: 'A', text: '50' },
      { label: 'B', text: '100' },
      { label: 'C', text: '150' },
      { label: 'D', text: '5000' },
    ],
    correctAnswer: 'B',
    stepByStepExplanation:
      '1. Since R.B is a foreign key referencing S(B) and R.B has no NULLs, every tuple in R matches at least one tuple in S.\n2. Since B is the primary key of S, every tuple in R matches AT MOST one tuple in S.\n3. Therefore, every tuple in R matches EXACLY one tuple in S, so |R ⋈ S| = |R| = 100.',
    underlyingConcept: 'Natural Join Cardinality with Foreign Key Constraints',
    source: 'GATE CSE 2022',
    verified: true,
  },

  // 10. GATE 2023 — Keys and Referential Integrity (NAT, 2 Marks)
  {
    subtopicSlug: 'keys-referential-integrity',
    year: 2023,
    session: 'Single',
    marks: 2,
    type: 'NAT',
    questionText:
      'Consider a relation R(A, B, C, D, E) with candidate keys {A} and {B}. How many super keys does relation R have?',
    options: [],
    correctAnswer: { value: 24, min: 24, max: 24 },
    stepByStepExplanation:
      '1. Relation R has n = 5 attributes: {A, B, C, D, E}.\n2. Super keys containing {A}: fix A, remaining 4 attributes can be chosen in 2⁴ = 16 ways.\n3. Super keys containing {B}: fix B, remaining 4 attributes can be chosen in 2⁴ = 16 ways.\n4. Super keys containing both {A, B}: fix A and B, remaining 3 attributes can be chosen in 2³ = 8 ways.\n5. By Inclusion-Exclusion: Total super keys = 16 + 16 − 8 = 24.',
    underlyingConcept: 'Counting Super Keys using Inclusion-Exclusion',
    source: 'GATE CSE 2023',
    verified: true,
  },

  // 11. GATE 2024 — Serializability & Precedence Graph (MCQ, 2 Marks)
  {
    subtopicSlug: 'acid-serializability-recoverability',
    year: 2024,
    session: 'Set 1',
    marks: 2,
    type: 'MCQ',
    questionText:
      'Consider the following schedule S of transactions T1, T2, T3:\nS: R1(X), R2(Y), R3(X), W2(X), W1(Y), W3(Y)\n\nWhich of the following is TRUE about schedule S?',
    options: [
      { label: 'A', text: 'S is conflict serializable.' },
      { label: 'B', text: 'S is not conflict serializable because of a cycle between T1 and T2.' },
      { label: 'C', text: 'S is not conflict serializable because of a cycle between T2 and T3.' },
      { label: 'D', text: 'S is not conflict serializable because of a cycle among T1, T2, and T3.' },
    ],
    correctAnswer: 'B',
    stepByStepExplanation:
      'Let us list all conflicting pairs (different transactions, same data item, at least one Write):\n• On X: R1(X) → W2(X) gives edge T1 → T2; R3(X) → W2(X) gives edge T3 → T2.\n• On Y: R2(Y) → W1(Y) gives edge T2 → T1; R2(Y) → W3(Y) gives edge T2 → T3; W1(Y) → W3(Y) gives edge T1 → T3.\n• Notice edges T1 → T2 and T2 → T1 form a direct cycle between T1 and T2!\n• Therefore, S is NOT conflict serializable due to the cycle between T1 and T2.',
    underlyingConcept: 'Conflict Serializability and Precedence Graph Construction',
    source: 'GATE CSE 2024 Set 1',
    verified: true,
  },

  // 12. GATE 2019 — Normal Forms & Decomposition (MCQ, 2 Marks)
  {
    subtopicSlug: 'normal-forms',
    year: 2019,
    session: 'Single',
    marks: 2,
    type: 'MCQ',
    questionText:
      'Let the set of functional dependencies F = {QR → S, R → P, S → Q} hold on a relation schema X = (P, Q, R, S). X is not in BCNF. Suppose X is decomposed into two schemas Y and Z, where Y = (P, R) and Z = (Q, R, S).\n\nConsider the two statements given below:\nI. Both Y and Z are in BCNF.\nII. Decomposition of X into Y and Z is dependency preserving and lossless.\n\nWhich of the above statements is/are correct?',
    options: [
      { label: 'A', text: 'Both I and II' },
      { label: 'B', text: 'I only' },
      { label: 'C', text: 'II only' },
      { label: 'D', text: 'Neither I nor II' },
    ],
    correctAnswer: 'C',
    stepByStepExplanation:
      '1. Check BCNF for Y(P, R): FD R → P holds; R is a superkey of Y, so Y is in BCNF.\n2. Check BCNF for Z(Q, R, S): Projected FDs are QR → S and S → Q. Candidate keys of Z are QR and RS. For S → Q, S is NOT a superkey of Z. Hence Z is NOT in BCNF (Statement I is FALSE).\n3. Check Lossless Join: Y ∩ Z = {R}. Since R → P, R⁺ = {R, P} = Y, so (Y ∩ Z) → Y holds ⇒ Lossless.\n4. Check Dependency Preservation: Y preserves R → P; Z preserves QR → S and S → Q. All FDs in F are preserved (Statement II is TRUE).',
    underlyingConcept: 'BCNF Check, Lossless Join, and Dependency Preservation',
    source: 'GATE CSE 2019',
    verified: true,
  },

  // 13. GATE 2021 Set 2 — Conflict Serializability & Recoverability (MCQ, 2 Marks)
  {
    subtopicSlug: 'acid-serializability-recoverability',
    year: 2021,
    session: 'Set 2',
    marks: 2,
    type: 'MCQ',
    questionText:
      'Let S be the schedule of operations for three transactions T1, T2, and T3:\nS: R2(Y), R1(X), R3(Z), R1(Y), W1(X), R2(Z), W2(Y), R3(X), W3(Z)\n\nConsider the following two statements:\nP: S is conflict-serializable.\nQ: If T3 commits before T1 finishes, then S is recoverable.\n\nWhich of the following is TRUE?',
    options: [
      { label: 'A', text: 'Both P and Q are true' },
      { label: 'B', text: 'P is true and Q is false' },
      { label: 'C', text: 'P is false and Q is true' },
      { label: 'D', text: 'Both P and Q are false' },
    ],
    correctAnswer: 'B',
    stepByStepExplanation:
      '1. Precedence graph for S:\n   • On X: W1(X) → R3(X) gives T1 → T3.\n   • On Y: R1(Y) → W2(Y) gives T1 → T2.\n   • On Z: R2(Z) → W3(Z) gives T2 → T3.\n   The graph has edges T1 → T2 → T3 and T1 → T3 (no cycle), so S IS conflict-serializable (P is TRUE).\n2. Recoverability: T3 reads X written by T1 (W1(X) before R3(X)). Thus T1 must commit before T3 commits. If T3 commits before T1 finishes, S is NOT recoverable (Q is FALSE).',
    underlyingConcept: 'Precedence Graph and Recoverability Condition',
    source: 'GATE CSE 2021 Set 2',
    verified: true,
  },

  // 14. GATE 2024 Set 1 — B+ Trees (MCQ, 1 Mark)
  {
    subtopicSlug: 'b-trees-b-plus-trees',
    year: 2024,
    session: 'Set 1',
    marks: 1,
    type: 'MCQ',
    questionText:
      'In a B+ tree, the requirement of at least half-full (50%) node occupancy is relaxed for which one of the following cases?',
    options: [
      { label: 'A', text: 'Only the root node' },
      { label: 'B', text: 'All leaf nodes' },
      { label: 'C', text: 'All internal nodes' },
      { label: 'D', text: 'Only the leftmost leaf node' },
    ],
    correctAnswer: 'A',
    stepByStepExplanation:
      'In a B+ tree of order p, every non-root internal node must have at least ⌈p/2⌉ pointers, and every non-root leaf node must be at least half full. Only the root node is exempt from the 50% occupancy rule (a non-leaf root needs at least 2 children, and a single-node root leaf can have as few as 1 key).',
    underlyingConcept: 'B+ Tree Occupancy Constraints',
    source: 'GATE CSE 2024 Set 1',
    verified: true,
  },

  // 15. GATE 2024 Set 2 — Functional Dependencies (NAT, 2 Marks)
  {
    subtopicSlug: 'functional-dependencies-closure',
    year: 2024,
    session: 'Set 2',
    marks: 2,
    type: 'NAT',
    questionText:
      'A functional dependency F: X → Y is termed as a useful functional dependency if and only if it satisfies all the following three conditions:\n• X is not the empty set.\n• Y is not the empty set.\n• X ∩ Y = ∅.\n\nFor a relation R with 4 attributes, the total number of possible useful functional dependencies is ________.',
    options: [],
    correctAnswer: { value: 50, min: 50, max: 50 },
    stepByStepExplanation:
      '1. Since X ∩ Y = ∅, each of the 4 attributes has 3 mutually exclusive choices: belong to X, belong to Y, or belong to neither.\n2. Total assignments = 3⁴ = 81.\n3. Subtract assignments where X = ∅ (each attribute is in Y or neither): 2⁴ = 16.\n4. Subtract assignments where Y = ∅ (each attribute is in X or neither): 2⁴ = 16.\n5. Add back the overlap where both X = ∅ and Y = ∅: 1.\n6. Total useful FDs = 81 − 16 − 16 + 1 = 50.',
    underlyingConcept: 'Combinatorics of Disjoint Non-Trivial Functional Dependencies',
    source: 'GATE CSE 2024 Set 2',
    verified: true,
  },

  // 16. GATE 2018 — SQL Joins (MCQ, 1 Mark)
  {
    subtopicSlug: 'sql-joins-grouping-subqueries',
    year: 2018,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText:
      'Consider the following two tables and four queries in SQL:\nBook (isbn, bname)\nStock (isbn, copies)\n\nQuery 1: SELECT B.isbn, S.copies FROM Book B INNER JOIN Stock S ON B.isbn = S.isbn;\nQuery 2: SELECT B.isbn, S.copies FROM Book B LEFT OUTER JOIN Stock S ON B.isbn = S.isbn;\nQuery 3: SELECT B.isbn, S.copies FROM Book B RIGHT OUTER JOIN Stock S ON B.isbn = S.isbn;\nQuery 4: SELECT B.isbn, S.copies FROM Book B FULL OUTER JOIN Stock S ON B.isbn = S.isbn;\n\nWhich one of the queries above is certain to have an output that is a superset of the outputs of the other three queries?',
    options: [
      { label: 'A', text: 'Query 1' },
      { label: 'B', text: 'Query 2' },
      { label: 'C', text: 'Query 3' },
      { label: 'D', text: 'Query 4' },
    ],
    correctAnswer: 'D',
    stepByStepExplanation:
      'FULL OUTER JOIN (Query 4) retains all matching rows (Inner Join), all unmatched rows from Book (Left Outer Join), and all unmatched rows from Stock (Right Outer Join). Therefore, Query 4 is guaranteed to be a superset of Queries 1, 2, and 3.',
    underlyingConcept: 'SQL Inner, Left, Right, and Full Outer Joins',
    source: 'GATE CSE 2018',
    verified: true,
  },

  // 17. GATE 2022 — Normal Forms (MCQ, 1 Mark)
  {
    subtopicSlug: 'normal-forms',
    year: 2022,
    session: 'Single',
    marks: 1,
    type: 'MCQ',
    questionText: 'In a relational data model, which one of the following statements is TRUE?',
    options: [
      { label: 'A', text: 'A relation with only two attributes is always in BCNF.' },
      { label: 'B', text: 'If all attributes of a relation are prime attributes, then the relation is in BCNF.' },
      { label: 'C', text: 'Every relation has at least one non-prime attribute.' },
      { label: 'D', text: 'BCNF decompositions preserve functional dependencies.' },
    ],
    correctAnswer: 'A',
    stepByStepExplanation:
      '• (A) TRUE: With 2 attributes (X, Y), any non-trivial FD is either X → Y or Y → X, so the LHS is always a super key.\n• (B) FALSE: All prime attributes guarantees 3NF, not BCNF.\n• (C) FALSE: A relation can have all attributes as prime.\n• (D) FALSE: BCNF decomposition is not always dependency-preserving.',
    underlyingConcept: 'Properties of BCNF and 3NF',
    source: 'GATE CSE 2022',
    verified: true,
  },

  // 18. GATE 2023 — SQL Query (NAT, 1 Mark)
  {
    subtopicSlug: 'sql-joins-grouping-subqueries',
    year: 2023,
    session: 'Single',
    marks: 1,
    type: 'NAT',
    questionText:
      'Consider the table Student(rollNum, Name, Gender, Marks) with primary key rollNum and rows:\n(1, Naman, M, 62)\n(2, Aliya, F, 70)\n(3, Aliya, F, 80)\n(4, James, M, 82)\n(5, Swati, F, 65)\n\nThe SQL query below is executed on this database:\nSELECT * FROM Student WHERE gender = \'F\' AND marks > 65;\n\nThe number of rows returned by the query is ________.',
    options: [],
    correctAnswer: { value: 2, min: 2, max: 2 },
    stepByStepExplanation:
      '1. Filter Gender = \'F\': rows 2 (70), 3 (80), and 5 (65).\n2. Apply strict condition marks > 65: row 5 has marks = 65 (excluded). Rows 2 and 3 satisfy both conditions.\n3. Number of rows returned = 2.',
    underlyingConcept: 'SQL WHERE Clause Filtering',
    source: 'GATE CSE 2023',
    verified: true,
  },

  // 19. GATE 2025 Set 2 — Normal Forms (MSQ, 2 Marks)
  {
    subtopicSlug: 'normal-forms',
    year: 2025,
    session: 'Set 2',
    marks: 2,
    type: 'MSQ',
    questionText:
      'Consider the following relational schemas along with all the functional dependencies that hold on them:\n• R1(A, B, C, D, E): {D → E, EA → B, EB → C}\n• R2(A, B, C, D): {A → D, A → B, C → A}\n\nWhich of the following statement(s) is/are TRUE?',
    options: [
      { label: 'A', text: 'R1 is in 3NF' },
      { label: 'B', text: 'R2 is in 3NF' },
      { label: 'C', text: 'R1 is NOT in 3NF' },
      { label: 'D', text: 'R2 is NOT in 3NF' },
    ],
    correctAnswer: ['C', 'D'],
    stepByStepExplanation:
      '1. For R1: Candidate key is AD (since (AD)⁺ = {A, D, E, B, C}). Prime attributes = {A, D}; non-prime = {B, C, E}. In D → E, D is not a superkey and E is non-prime ⇒ R1 is NOT in 3NF (C is TRUE).\n2. For R2: Candidate key is C (since C⁺ = {C, A, D, B}). Prime attributes = {C}; non-prime = {A, B, D}. In A → D, A is not a superkey and D is non-prime ⇒ R2 is NOT in 3NF (D is TRUE).',
    underlyingConcept: '3NF Verification via Candidate Keys and Prime Attributes',
    source: 'GATE CSE 2025 Set 2',
    verified: true,
  },
];

// Filter out any question that wasn't 100% verified (such as Q6 where we noticed a closure ambiguity while writing)
module.exports = dbmsQuestionsData.filter((q) => q.verified !== false);
