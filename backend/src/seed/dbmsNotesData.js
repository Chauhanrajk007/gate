// Curated, concise, GATE-focused LearningNotes for all 9 DBMS subtopics.
// Keyed by subtopic slug.

const dbmsNotesData = {
  'er-diagrams-relational-mapping': {
    title: 'ER Diagrams and Relational Mapping',
    overview:
      'Entity-Relationship (ER) modeling captures real-world data as entities, attributes, and relationships. In GATE, the most frequent task is converting an ER diagram into the minimum number of relational tables while preserving cardinality and participation constraints.',
    definitions: [
      { term: 'Entity & Entity Set', definition: 'An entity is a distinguishable object; an entity set is a collection of similar entities sharing attributes.' },
      { term: 'Weak Entity Set', definition: 'An entity set that lacks a primary key of its own and depends on an identifying (owner) strong entity set via a total-participation identifying relationship.' },
      { term: 'Cardinality Ratio', definition: 'Maximum number of relationship instances an entity can participate in: 1:1, 1:N, N:1, or M:N.' },
      { term: 'Total Participation', definition: 'Every entity in the entity set must participate in at least one relationship instance (double line in ER diagrams).' },
    ],
    formulasAndRules: [
      'Strong Entity Set → 1 table (primary key = entity key).',
      '1:1 Relationship → Merge relationship into either entity (prefer the side with total participation to avoid NULLs). Total = 2 tables (or 1 if both sides are total).',
      '1:N (or N:1) Relationship → Merge relationship into the N-side (many-side) table by adding the 1-side primary key as a foreign key. Total = 2 tables.',
      'M:N Relationship → Requires a separate junction table with primary keys of both entities as a composite key. Total = 3 tables.',
      'Weak Entity Set → Merge its identifying relationship into the weak entity table; primary key = (owner PK + partial key/discriminator).',
      'Multivalued Attribute → Separate table with (entity PK + attribute) as composite primary key.',
    ],
    properties: [
      'A composite attribute is flattened into its simple component attributes in the relational table.',
      'A derived attribute is not stored as a column in the base relational schema.',
      'If a 1:N relationship has total participation on the N-side, the foreign key in the N-side table gets a NOT NULL constraint.',
    ],
    examples: [
      {
        title: 'Minimum Tables for 1:N with Total Participation',
        content:
          'Suppose Student(roll, name) and Dept(did, dname) are linked by Enrolls (N:1 from Student to Dept). Merging Enrolls into Student gives Student(roll, name, did) and Dept(did, dname) → 2 tables.',
      },
    ],
    gatePatterns: [
      'Find the minimum number of tables required to represent a given ER diagram.',
      'Identify when a relationship table can be merged with an entity table without introducing NULLs.',
      'Determine the primary key of a weak entity or M:N relationship table.',
    ],
    keyTakeaways: [
      'Never merge an M:N relationship into either entity table—it violates 1NF or creates redundancy.',
      'Total participation on the many-side of a many-to-one relationship allows clean merging without NULL foreign keys.',
    ],
    concepts: [
      {
        id: 'er-merge-rule',
        title: 'When can a relationship table R be merged with entity A?',
        shortExplanation:
          'R can be merged with A when each instance of A maps to at most one instance of B (i.e., R is many-to-one from A to B, or 1:1). Total participation of A avoids NULLs.',
        deepExplanation: {
          reasoning:
            'In a relational table for A, each row represents one entity of A. You can add B’s primary key as a single-valued attribute in A’s row only if each A relates to at most one B. If A could relate to multiple Bs (1:N from A to B), storing B’s key in A would require multiple values in one cell, violating 1NF.',
          stepByStepExamples: [
            '1. Check cardinality from A to B: Is it N:1 (many A to one B) or 1:1? If yes, A gets a single foreign key column referencing B.',
            '2. Check participation of A in R: If total, every row of A has a valid non-NULL foreign key. If partial, unmatched rows of A store NULL.',
          ],
          derivations: 'Cardinality at most 1 per A ⇔ Functional dependency A_key → B_key holds on R.',
          edgeCases: [
            'If R has its own descriptive attributes, they move into A’s table along with B’s primary key.',
            'Self-referential 1:N relationships (e.g., Employee manages Employee) merge into the same table as a ManagerID foreign key.',
          ],
          relatedConcepts: ['1NF', 'Foreign Key Constraints', 'Weak Entity Sets'],
        },
      },
    ],
  },

  'relational-algebra-calculus': {
    title: 'Relational Algebra and Tuple Calculus',
    overview:
      'Relational Algebra (RA) is a procedural query language that operates on relations to produce new relations, while Tuple Relational Calculus (TRC) is a declarative language specifying what to retrieve. GATE frequently tests equivalence between RA, TRC, and SQL queries, especially involving division (÷) and universal quantification (∀).',
    definitions: [
      { term: 'Selection (σ)', definition: 'Unary operator that filters rows satisfying a predicate p: σ_p(R).' },
      { term: 'Projection (π)', definition: 'Unary operator that selects specified columns and removes duplicates in set-based RA.' },
      { term: 'Natural Join (⋈)', definition: 'Equi-join on all common attributes, keeping only one copy of each common attribute.' },
      { term: 'Division (R ÷ S)', definition: 'Returns tuples in R[X] that are paired with EVERY tuple in S[Y], where R has schema (X, Y) and S has schema (Y).' },
    ],
    formulasAndRules: [
      'Division via basic RA operators: R ÷ S = π_X(R) − π_X((π_X(R) × S) − R).',
      'Tuple count bounds for R ⋈ S: 0 ≤ |R ⋈ S| ≤ |R| × |S|. If common attribute is a key in S, |R ⋈ S| ≤ |R|.',
      '∀x P(x) ≡ ¬∃x (¬P(x)) — crucial for converting "for all" TRC/SQL queries into NOT EXISTS.',
    ],
    properties: [
      'Set-based RA automatically eliminates duplicates after projection (π), whereas SQL SELECT does not unless DISTINCT is used.',
      'Natural join is associative and commutative.',
      'Selection pushes down through joins if the predicate only references attributes of one operand.',
    ],
    examples: [
      {
        title: 'Expressing "Students enrolled in ALL courses"',
        content:
          'If Enrolled(sid, cid) and Course(cid), then Enrolled ÷ π_cid(Course) returns sid of students enrolled in every course.',
      },
    ],
    gatePatterns: [
      'Identify the English meaning of a nested Relational Algebra or TRC expression.',
      'Convert "for all" (division) queries into equivalent π, ×, − expressions.',
      'Compute minimum and maximum possible tuples in natural/outer joins.',
    ],
    keyTakeaways: [
      'Whenever a question says "every", "all", or "each", look for Division (÷) or double negation (¬∃...¬ / NOT EXISTS).',
      'Be careful with NULLs in outer joins vs natural joins.',
    ],
    concepts: [
      {
        id: 'ra-division',
        title: 'How does Relational Division (R ÷ S) work?',
        shortExplanation:
          'Division finds X-values in R(X, Y) that are associated with every Y-value present in S(Y).',
        deepExplanation: {
          reasoning:
            'Instead of directly checking "for all Y in S", basic RA computes the complement: first generate all possible (X, Y) pairs via π_X(R) × S, subtract the actual pairs R to find missing pairs, project X to get disqualifying X-values, and subtract those from π_X(R).',
          stepByStepExamples: [
            '1. Candidate X values: C = π_X(R).',
            '2. All required pairs: C × S.',
            '3. Missing pairs: M = (C × S) − R.',
            '4. Disqualified X values: D = π_X(M).',
            '5. Result: C − D.',
          ],
          derivations: 'x ∈ (R ÷ S) ⇔ ∀y ∈ S, (x, y) ∈ R ⇔ ¬∃y ∈ S, (x, y) ∉ R.',
          edgeCases: [
            'If S is empty, R ÷ S = π_X(R) (vacuously true).',
            'R must contain all attributes of S.',
          ],
          relatedConcepts: ['Set Difference', 'Cartesian Product', 'SQL NOT EXISTS'],
        },
      },
    ],
  },

  'sql-joins-grouping-subqueries': {
    title: 'SQL Queries, Grouping, and Subqueries',
    overview:
      'SQL is the most heavily tested practical topic in GATE DBMS. Questions focus on query evaluation order, GROUP BY / HAVING semantics, aggregate functions with NULLs, and correlated subqueries with IN, ANY, ALL, and EXISTS.',
    definitions: [
      { term: 'Evaluation Order', definition: 'FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY.' },
      { term: 'Correlated Subquery', definition: 'An inner query that references a column from the outer query, evaluated once per outer row.' },
    ],
    formulasAndRules: [
      'COUNT(*) counts all rows including NULLs; COUNT(col) ignores NULLs.',
      'SUM, AVG, MIN, MAX ignore NULLs. On an empty set, COUNT returns 0 while SUM/AVG/MIN/MAX return NULL.',
      'In SQL 3-valued logic: NULL = NULL evaluates to UNKNOWN (treated as false in WHERE).',
      'x IN (subquery) is equivalent to x = ANY (subquery).',
      'x NOT IN (subquery) returns UNKNOWN (no rows!) if the subquery returns even a single NULL.',
    ],
    properties: [
      'Every non-aggregated column in SELECT must appear in the GROUP BY clause.',
      'WHERE filters individual rows before grouping; HAVING filters groups after GROUP BY.',
    ],
    examples: [
      {
        title: 'NOT IN vs NOT EXISTS with NULLs',
        content:
          'If subquery returns {1, 2, NULL}, `WHERE id NOT IN (1, 2, NULL)` evaluates `id != 1 AND id != 2 AND id != NULL`, which is always UNKNOWN, returning 0 rows! NOT EXISTS handles NULLs safely.',
      },
    ],
    gatePatterns: [
      'Trace the exact output or row count of a SQL query with GROUP BY + HAVING.',
      'Spot the subtle NULL trap in NOT IN vs NOT EXISTS.',
      'Find the k-th highest/lowest value using correlated subqueries.',
    ],
    keyTakeaways: [
      'Always trace SQL in logical order: FROM → WHERE → GROUP BY → HAVING → SELECT.',
      'Check for NULLs whenever NOT IN or COUNT(col) appears.',
    ],
    concepts: [
      {
        id: 'sql-null-semantics',
        title: 'Why does NOT IN fail when the subquery contains NULL?',
        shortExplanation:
          'SQL uses 3-valued logic (TRUE, FALSE, UNKNOWN). Comparing any value with NULL yields UNKNOWN, making the entire AND chain of NOT IN fail.',
        deepExplanation: {
          reasoning:
            '`x NOT IN (a, b, NULL)` expands to `x <> a AND x <> b AND x <> NULL`. Since `x <> NULL` is UNKNOWN, `TRUE AND TRUE AND UNKNOWN` evaluates to `UNKNOWN`. A WHERE clause only keeps rows where the predicate is TRUE.',
          stepByStepExamples: [
            'Suppose S = {10, NULL}. Test x = 5: 5 <> 10 is TRUE, 5 <> NULL is UNKNOWN. TRUE AND UNKNOWN = UNKNOWN → row dropped.',
          ],
          derivations: 'De Morgan with 3-valued logic: NOT(x = a OR x = NULL) = (x <> a) AND UNKNOWN.',
          edgeCases: [
            'IN does not suffer from this because OR with TRUE is still TRUE.',
          ],
          relatedConcepts: ['Three-Valued Logic', 'EXISTS / NOT EXISTS', 'Outer Joins'],
        },
      },
    ],
  },

  'keys-referential-integrity': {
    title: 'Keys and Referential Integrity',
    overview:
      'Keys uniquely identify tuples in a relation, while referential integrity ensures foreign keys point to valid tuples in the referenced relation. GATE tests counting super keys, candidate keys, and tracing ON DELETE / ON UPDATE cascade behaviors.',
    definitions: [
      { term: 'Super Key', definition: 'A set of attributes whose closure contains all attributes of the relation.' },
      { term: 'Candidate Key', definition: 'A minimal super key (no proper subset is a super key).' },
      { term: 'Foreign Key', definition: 'An attribute (or set) in relation R1 referencing the primary/candidate key of R2.' },
    ],
    formulasAndRules: [
      'If R has n attributes and a single candidate key of size k, total super keys = 2^(n - k).',
      'If R has two candidate keys K1 and K2, total super keys = |SK(K1)| + |SK(K2)| − |SK(K1 ∪ K2)| (Inclusion-Exclusion).',
      'ON DELETE CASCADE: deleting a referenced parent row automatically deletes all referencing child rows.',
      'ON DELETE RESTRICT / NO ACTION: rejects deletion if any child row references it.',
    ],
    properties: [
      'A primary key cannot contain NULLs; a foreign key CAN contain NULLs unless declared NOT NULL.',
      'Every candidate key is a super key, and every prime attribute belongs to at least one candidate key.',
    ],
    examples: [
      {
        title: 'Counting Super Keys with Two Keys',
        content:
          'R(A, B, C, D) has candidate keys {A} and {B}. Super keys containing A = 2^3 = 8; containing B = 2^3 = 8; containing AB = 2^2 = 4. Total = 8 + 8 − 4 = 12.',
      },
    ],
    gatePatterns: [
      'Count the total number of super keys given candidate keys.',
      'Trace how many tuples remain in tables after a DELETE with CASCADE / SET NULL.',
    ],
    keyTakeaways: [
      'Use Inclusion-Exclusion when counting super keys for multiple candidate keys.',
      'Self-referencing foreign keys with ON DELETE CASCADE can trigger recursive deletions.',
    ],
    concepts: [
      {
        id: 'referential-cascade',
        title: 'How does ON DELETE CASCADE work on self-referencing tables?',
        shortExplanation:
          'Deleting a parent tuple triggers deletion of its children, which in turn act as parents to grandchildren, cascading down the hierarchy.',
        deepExplanation: {
          reasoning:
            'In a table like Employee(eid, mgr_id) where mgr_id references eid with ON DELETE CASCADE, deleting the CEO row forces deletion of all direct reports, which then forces deletion of their reports, and so on.',
          stepByStepExamples: [
            '1. Delete root tuple (eid = 1).',
            '2. Find all tuples with mgr_id = 1; mark them for deletion.',
            '3. Recursively find tuples referencing those marked tuples until no more match.',
          ],
          derivations: 'Equivalent to deleting the entire reachable subtree from the deleted node in the foreign-key dependency graph.',
          edgeCases: [
            'Cycles in self-referencing tuples terminate once all tuples in the cycle are deleted.',
          ],
          relatedConcepts: ['Foreign Keys', 'Primary Keys', 'SQL DDL'],
        },
      },
    ],
  },

  'functional-dependencies-closure': {
    title: 'Functional Dependencies and Attribute Closure',
    overview:
      'A Functional Dependency (FD) X → Y means that two tuples agreeing on X must agree on Y. Attribute closure X⁺ is the core algorithmic tool in GATE for testing super keys, checking FD equivalence, and computing minimal covers.',
    definitions: [
      { term: 'Functional Dependency (X → Y)', definition: 'For any two tuples t1, t2 in r(R), if t1[X] = t2[X] then t1[Y] = t2[Y].' },
      { term: 'Attribute Closure (X⁺)', definition: 'The set of all attributes functionally determined by X under a given set of FDs F.' },
      { term: 'Minimal (Canonical) Cover', definition: 'An equivalent set of FDs with singleton RHS, no extraneous LHS attributes, and no redundant FDs.' },
    ],
    formulasAndRules: [
      'Armstrong’s Axioms: Reflexivity (Y ⊆ X ⇒ X → Y), Augmentation (X → Y ⇒ XZ → YZ), Transitivity (X → Y, Y → Z ⇒ X → Z).',
      'Candidate Key Shortcut: Any attribute NOT on the RHS of any non-trivial FD MUST be in every candidate key.',
      'FD Equivalence: F ≡ G iff F⁺ = G⁺ (every FD in F is implied by G, and every FD in G is implied by F).',
    ],
    properties: [
      'Finding X⁺ takes O(|F| · |R|) time.',
      'A relation can have multiple minimal covers depending on the order of redundancy checks.',
    ],
    examples: [
      {
        title: 'Finding Candidate Keys Quickly',
        content:
          'For R(A, B, C, D) with A → B, B → C, C → D: D is only on RHS, A is never on RHS. Check A⁺ = {A, B, C, D} = R. Hence {A} is the only candidate key.',
      },
    ],
    gatePatterns: [
      'Find all candidate keys of a relation given FDs.',
      'Check whether two FD sets F and G are equivalent.',
      'Compute a minimal cover or identify extraneous attributes.',
    ],
    keyTakeaways: [
      'Classify attributes into L-only (never on RHS → must be in every CK), R-only (never on LHS → never in any CK), and Both.',
      'Always start closure from L-only attributes!',
    ],
    concepts: [
      {
        id: 'fd-definition',
        title: 'What is Functional Dependency?',
        shortExplanation:
          'X → Y holds if knowing the value of X uniquely determines the value of Y in every valid instance of the relation.',
        deepExplanation: {
          reasoning:
            'Functional dependencies are semantic constraints from the domain, not just observations on one snapshot table. However, a snapshot table CAN disprove an FD if two rows have the same X-value and different Y-values.',
          stepByStepExamples: [
            'Given rows (1, 10), (1, 20), (2, 10) for (A, B):',
            '• A → B is VIOLATED because A=1 maps to both B=10 and B=20.',
            '• B → A is ALSO VIOLATED because B=10 maps to both A=1 and A=2.',
          ],
          derivations: 'X → Y is trivial if Y ⊆ X (holds in every relation).',
          edgeCases: [
            'If all values of X in a table are distinct, X → Y holds for that snapshot.',
            'If Y has only one distinct value in the table, X → Y holds for that snapshot.',
          ],
          relatedConcepts: ['Super Keys', 'Attribute Closure', 'Normalization'],
        },
      },
    ],
  },

  'normal-forms': {
    title: 'Normal Forms (1NF, 2NF, 3NF, BCNF)',
    overview:
      'Normalization eliminates redundancy and update anomalies by decomposing relations based on functional dependencies. GATE heavily tests identifying the highest normal form of a relation and checking lossless-join & dependency-preservation properties.',
    definitions: [
      { term: '1NF', definition: 'All attribute values are atomic (no multivalued or composite attributes).' },
      { term: '2NF', definition: 'In 1NF and no non-prime attribute is partially dependent on any candidate key.' },
      { term: '3NF', definition: 'For every non-trivial FD X → A, either X is a super key OR A is a prime attribute.' },
      { term: 'BCNF', definition: 'For every non-trivial FD X → A, X MUST be a super key.' },
    ],
    formulasAndRules: [
      'Hierarchy: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF.',
      'Lossless Join Test for binary decomposition R = R1 ∪ R2: (R1 ∩ R2) → R1 OR (R1 ∩ R2) → R2 must hold in F⁺.',
      '3NF Decomposition: ALWAYS possible to achieve BOTH lossless join AND dependency preservation.',
      'BCNF Decomposition: ALWAYS possible to achieve lossless join, NOT always dependency preserving.',
    ],
    properties: [
      'Any relation with 2 attributes is ALWAYS in BCNF.',
      'If every attribute of R is prime (every attribute is in some candidate key), R is guaranteed to be in 3NF (though not necessarily BCNF).',
    ],
    examples: [
      {
        title: '3NF but not BCNF',
        content:
          'R(A, B, C) with F = {AB → C, C → B}. Candidate keys: {AB}, {AC}. Prime attributes: A, B, C. C → B has non-superkey LHS C, so NOT BCNF. Since B is prime, it IS in 3NF.',
      },
    ],
    gatePatterns: [
      'Determine the highest normal form (2NF / 3NF / BCNF) of a given schema.',
      'Test whether a given decomposition into R1, R2, R3 is lossless and/or dependency preserving.',
      'Decompose a schema into BCNF or 3NF.',
    ],
    keyTakeaways: [
      'Check BCNF first: if every non-trivial FD has a super key on LHS, it is BCNF. If not, check if RHS is prime for 3NF.',
      'For lossless join of >2 tables, use the Chase algorithm or binary join tree.',
    ],
    concepts: [
      {
        id: 'bcnf-vs-3nf',
        title: 'Why can BCNF fail to preserve dependencies while 3NF always succeeds?',
        shortExplanation:
          'BCNF forbids X → A whenever X is not a superkey, even if A is prime. Separating X → A can split a composite candidate key across tables.',
        deepExplanation: {
          reasoning:
            'In R(A, B, C) with AB → C and C → B, BCNF forces us to decompose along C → B into R1(C, B) and R2(C, A). Now A and B are in separate tables, so AB → C is no longer enforceable within a single table!',
          stepByStepExamples: [
            '1. R(A, B, C), F = {AB → C, C → B}.',
            '2. C → B violates BCNF → split into R1(C, B) and R2(A, C).',
            '3. Check FDs preserved: R1 preserves C → B; R2 preserves nothing. AB → C is lost.',
          ],
          derivations: '3NF synthesis uses minimal cover and ensures every FD in the minimal cover sits inside at least one decomposed table, plus a candidate key table for lossless join.',
          edgeCases: [
            'If a 3NF relation has only one candidate key, any 3NF violation is also a 2NF or transitivity issue, and 3NF = BCNF if all FDs have single-attribute LHS? Not always, e.g. overlapping keys.',
          ],
          relatedConcepts: ['Lossless Join', 'Chase Test', 'Minimal Cover'],
        },
      },
    ],
  },

  'acid-serializability-recoverability': {
    title: 'ACID, Serializability, and Recoverability',
    overview:
      'Concurrent transaction schedules must preserve database consistency. GATE tests conflict serializability (via precedence graphs), view serializability, and recoverability / cascadelessness.',
    definitions: [
      { term: 'Conflict Pair', definition: 'Two operations from different transactions on the same data item where at least one is a Write (RW, WR, WW).' },
      { term: 'Conflict Serializable', definition: 'Conflict-equivalent to some serial schedule; iff its precedence graph is acyclic (a DAG).' },
      { term: 'Recoverable Schedule', definition: 'If Tj reads a value written by Ti, then Ti must commit before Tj commits.' },
      { term: 'Cascadeless (ACA)', definition: 'A transaction only reads values written by already-committed transactions (prevents dirty reads).' },
    ],
    formulasAndRules: [
      'Strict ⊂ Cascadeless ⊂ Recoverable.',
      'Conflict Serializable ⊂ View Serializable.',
      'Number of conflict-equivalent serial schedules = number of topological sorts of the precedence graph.',
      'A schedule with NO blind writes is View Serializable iff it is Conflict Serializable.',
    ],
    properties: [
      'Every cascadeless schedule is recoverable, and every strict schedule is cascadeless.',
      'Strict schedule: no transaction can read OR write an item until the last transaction that wrote it has committed or aborted.',
    ],
    examples: [
      {
        title: 'Precedence Graph Cycle Check',
        content:
          'In S: R1(X), W2(X), W1(X): R1(X) → W2(X) adds edge T1 → T2; W2(X) → W1(X) adds edge T2 → T1. Cycle T1 ↔ T2 ⇒ NOT conflict serializable.',
      },
    ],
    gatePatterns: [
      'Determine if a schedule is conflict serializable, view serializable, recoverable, or cascadeless.',
      'Count the number of serial schedules conflict-equivalent to a given schedule.',
    ],
    keyTakeaways: [
      'Draw the precedence graph carefully for RW, WR, and WW conflicts on the SAME data item.',
      'Check blind writes (W without prior R) only if a schedule fails conflict serializability and the question asks about view serializability.',
    ],
    concepts: [
      {
        id: 'conflict-vs-view',
        title: 'When is a schedule View Serializable but NOT Conflict Serializable?',
        shortExplanation:
          'Only when the schedule contains blind writes (a transaction writes an item without reading it first) that overwrite earlier writes cleanly.',
        deepExplanation: {
          reasoning:
            'Conflict serializability forbids swapping any conflicting pair, even if a later blind write completely overwrites the result so the intermediate order never affects the final state or any read.',
          stepByStepExamples: [
            'Classic Thomas Write Rule example: R1(X), W2(X), W1(X), W3(X).',
            'T1 → T2 and T2 → T1 form a cycle (not conflict serializable).',
            'Yet it is view-equivalent to T1 → T2 → T3 because W3(X) is a blind write producing the final value of X.',
          ],
          derivations: 'Polygraph test is NP-complete for general view serializability, so GATE sticks to small 3-transaction blind-write cases.',
          edgeCases: [
            'If there are no blind writes, View Serializable ⇔ Conflict Serializable.',
          ],
          relatedConcepts: ['Precedence Graph', 'Blind Write', 'Thomas Write Rule'],
        },
      },
    ],
  },

  'locking-timestamp-protocols': {
    title: 'Locking Protocols and Timestamp Ordering',
    overview:
      'Concurrency control protocols enforce serializability at runtime. GATE focuses on Two-Phase Locking (2PL), Strict 2PL, Timestamp Ordering (TSO), Thomas Write Rule, and deadlock handling (Wait-Die / Wound-Wait).',
    definitions: [
      { term: 'Basic 2PL', definition: 'Growing phase (acquire locks, no releases) followed by Shrinking phase (release locks, no acquisitions).' },
      { term: 'Strict 2PL', definition: '2PL where all exclusive (X) locks are held until commit/abort. Guarantees strict, cascadeless, conflict-serializable schedules.' },
      { term: 'Rigorous 2PL', definition: '2PL where ALL locks (both S and X) are held until commit/abort.' },
    ],
    formulasAndRules: [
      'Basic 2PL guarantees Conflict Serializability, but NOT freedom from deadlock and NOT cascadelessness.',
      'Timestamp Ordering (TSO) guarantees Conflict Serializability AND freedom from deadlock, but may cause starvation.',
      'Wait-Die (Non-preemptive): Older transaction waits for younger; younger aborts (dies).',
      'Wound-Wait (Preemptive): Older transaction preempts (wounds) younger; younger waits for older.',
    ],
    properties: [
      'In Basic 2PL, the serialization order is determined by the lock-point (the point where a transaction acquires its final lock).',
      'Thomas Write Rule allows certain out-of-order writes to be ignored, achieving View Serializability.',
    ],
    examples: [
      {
        title: 'Strict 2PL vs Basic 2PL',
        content:
          'Basic 2PL can release an X-lock before commit, allowing another transaction to read uncommitted data (dirty read → non-cascadeless). Strict 2PL prevents this by holding X-locks until commit.',
      },
    ],
    gatePatterns: [
      'Identify true/false properties of 2PL, Strict 2PL, and Timestamp Ordering.',
      'Trace Wait-Die or Wound-Wait decisions given transaction timestamps.',
    ],
    keyTakeaways: [
      '2PL = Conflict Serializable + Deadlock possible.',
      'TSO = Conflict Serializable + Deadlock-free + Starvation possible.',
    ],
    concepts: [
      {
        id: '2pl-deadlock',
        title: 'Why can 2PL cause deadlocks even though it guarantees serializability?',
        shortExplanation:
          'Two transactions can acquire shared or disjoint locks in opposite orders during their growing phases and wait indefinitely for each other.',
        deepExplanation: {
          reasoning:
            '2PL restricts WHEN locks can be released, not the ORDER in which different transactions request locks. T1 locks X then requests Y; T2 locks Y then requests X. Neither has entered its shrinking phase, so both follow 2PL yet deadlock.',
          stepByStepExamples: [
            '1. T1: Lock-X(A)',
            '2. T2: Lock-X(B)',
            '3. T1: requests Lock-X(B) → waits for T2',
            '4. T2: requests Lock-X(A) → waits for T1 (Deadlock!)',
          ],
          derivations: 'Wait-for graph cycle can form before any lock release.',
          edgeCases: [
            'Conservative 2PL (acquire all locks before execution) is deadlock-free.',
          ],
          relatedConcepts: ['Deadlock Prevention', 'Strict 2PL', 'Wait-For Graph'],
        },
      },
    ],
  },

  'b-trees-b-plus-trees': {
    title: 'B Trees and B+ Trees',
    overview:
      'B Trees and B+ Trees are balanced multi-way search trees optimized for disk block I/O. GATE consistently asks 2-mark NAT questions on calculating the order (max pointers/keys) of leaf and non-leaf nodes given block size, key size, and pointer sizes.',
    definitions: [
      { term: 'B+ Tree Non-Leaf Node', definition: 'Stores only search keys and block pointers (no record pointers). Guides search to the leaf level.' },
      { term: 'B+ Tree Leaf Node', definition: 'Stores search keys, record pointers (data pointers), and one block pointer to the next leaf node (linked list).' },
    ],
    formulasAndRules: [
      'B+ Tree Non-Leaf Node capacity (order p): p · P_b + (p − 1) · K ≤ B. Max keys = p − 1.',
      'B+ Tree Leaf Node capacity (order p_leaf): p_leaf · (K + P_r) + P_b ≤ B.',
      'B Tree Node capacity (order p): p · P_b + (p − 1) · (K + P_r) ≤ B.',
      'Minimum keys in a non-root B+ Tree non-leaf node = ⌈p / 2⌉ − 1; minimum pointers = ⌈p / 2⌉.',
    ],
    properties: [
      'In a B+ Tree, all data/record pointers reside ONLY in leaf nodes, so non-leaf nodes have higher fan-out and shallower height.',
      'Leaf nodes are linked sequentially, making range queries very fast.',
    ],
    examples: [
      {
        title: 'GATE 2018 Non-Leaf Order Calculation',
        content:
          'Block B = 1024 B, Key K = 12 B, Block ptr P_b = 8 B, Record ptr P_r = 10 B. For non-leaf node: 8p + 12(p − 1) ≤ 1024 ⇒ 20p ≤ 1036 ⇒ p = 51. Max keys = 51 − 1 = 50.',
      },
    ],
    gatePatterns: [
      'Compute the order p or maximum number of keys in a B+ Tree non-leaf or leaf node.',
      'Compute the maximum number of records or minimum height for a given number of keys.',
    ],
    keyTakeaways: [
      'Read carefully: does the question ask for order (max pointers p) or max keys (p − 1)?',
      'Record pointers (P_r) are NEVER included in B+ Tree non-leaf node equations!',
    ],
    concepts: [
      {
        id: 'bplus-nonleaf-vs-leaf',
        title: 'Why do B+ Tree non-leaf nodes exclude record pointers?',
        shortExplanation:
          'Excluding record pointers lets each internal disk block pack many more keys and block pointers, reducing tree height and disk I/Os.',
        deepExplanation: {
          reasoning:
            'A B-tree stores (key, record_pointer) in every node, shrinking the branching factor p. A B+ tree moves all record pointers to the leaves, so internal nodes only store (key, block_pointer). Higher fan-out means fewer levels to traverse from root to leaf.',
          stepByStepExamples: [
            'With B=1024, K=12, P_b=8, P_r=10:',
            '• B+ Tree non-leaf: 8p + 12(p−1) ≤ 1024 ⇒ p = 51.',
            '• B Tree node: 8p + (12+10)(p−1) ≤ 1024 ⇒ 30p ≤ 1046 ⇒ p = 34.',
          ],
          derivations: 'Height h ≈ ⌈log_p(N)⌉ decreases as fan-out p increases.',
          edgeCases: [
            'Always take floor() when solving for integer p or max keys.',
          ],
          relatedConcepts: ['Primary Index', 'Secondary Index', 'Disk Block I/O'],
        },
      },
    ],
  },
};

module.exports = dbmsNotesData;
