const syllabusData = [
  {
    name: 'Engineering Mathematics',
    slug: 'engineering-mathematics',
    description: 'Discrete Mathematics, Linear Algebra, Calculus, and Probability & Statistics.',
    order: 1,
    icon: 'Sigma',
    isPopulated: true,
    topics: [
      {
        name: 'Discrete Mathematics',
        slug: 'discrete-mathematics',
        order: 1,
        subtopics: [
          { name: 'Propositional and First-Order Logic', slug: 'propositional-first-order-logic', order: 1, summary: 'Logical connectives, quantifiers, tautologies, and inference rules.' },
          { name: 'Sets, Relations, Functions, and Groups', slug: 'sets-relations-functions', order: 2, summary: 'Equivalence relations, partial orders, lattices, monoids, and groups.' },
          { name: 'Graph Theory', slug: 'graph-theory', order: 3, summary: 'Connectivity, matching, coloring, trees, and planar graphs.' },
          { name: 'Combinatorics', slug: 'combinatorics', order: 4, summary: 'Counting, recurrence relations, and generating functions.' },
        ],
      },
      {
        name: 'Linear Algebra',
        slug: 'linear-algebra',
        order: 2,
        subtopics: [
          { name: 'Matrices, Determinants, and LU Decomposition', slug: 'matrices-determinants', order: 1, summary: 'Matrix operations, rank, system of linear equations, and LU decomposition.' },
          { name: 'Eigenvalues and Eigenvectors', slug: 'eigenvalues-eigenvectors', order: 2, summary: 'Characteristic polynomial, Cayley-Hamilton theorem, and diagonalization.' },
        ],
      },
      {
        name: 'Calculus and Probability',
        slug: 'calculus-probability',
        order: 3,
        subtopics: [
          { name: 'Limits, Continuity, Differentiability, and Integration', slug: 'limits-continuity-maxima', order: 1, summary: 'Mean value theorem, maxima and minima, and definite/indefinite integration.' },
          { name: 'Probability and Statistics', slug: 'probability-distributions', order: 2, summary: 'Conditional probability, Bayes theorem, mean/median/mode, random variables, and distributions (uniform, normal, exponential, Poisson, binomial).' },
        ],
      },
    ],
  },
  {
    name: 'Digital Logic',
    slug: 'digital-logic',
    description: 'Boolean algebra, combinational & sequential circuits, minimization, and number representations.',
    order: 2,
    icon: 'Cpu',
    isPopulated: true,
    topics: [
      {
        name: 'Boolean Algebra and Minimization',
        slug: 'boolean-algebra-minimization',
        order: 1,
        subtopics: [
          { name: 'Boolean Laws and Canonical Forms', slug: 'boolean-laws-canonical-forms', order: 1, summary: 'SOP, POS, minterms, maxterms, and functional completeness.' },
          { name: 'K-Maps and Prime Implicants', slug: 'k-maps-prime-implicants', order: 2, summary: 'Karnaugh map simplification, essential prime implicants, and don’t-care conditions.' },
        ],
      },
      {
        name: 'Combinational and Sequential Circuits',
        slug: 'combinational-sequential-circuits',
        order: 2,
        subtopics: [
          { name: 'Multiplexers, Decoders, and Adders', slug: 'mux-decoders-adders', order: 1, summary: 'Carry-lookahead adders, MUX-based logic realization, and comparators.' },
          { name: 'Flip-Flops, Counters, and Registers', slug: 'flip-flops-counters-registers', order: 2, summary: 'SR, JK, D, T flip-flops, excitation tables, synchronous and ripple counters.' },
          { name: 'Number Systems and IEEE 754', slug: 'number-systems-ieee-754', order: 3, summary: '2’s complement arithmetic, overflow, and IEEE 754 floating-point representation.' },
        ],
      },
    ],
  },
  {
    name: 'Computer Organization and Architecture',
    slug: 'computer-organization-architecture',
    description: 'Machine instructions, ALU, datapath, pipelining, memory hierarchy, and I/O.',
    order: 3,
    icon: 'HardDrive',
    isPopulated: true,
    topics: [
      {
        name: 'Instructions and Processor Design',
        slug: 'instructions-processor-design',
        order: 1,
        subtopics: [
          { name: 'Addressing Modes and Instruction Formats', slug: 'addressing-modes-formats', order: 1, summary: 'Immediate, direct, indirect, indexed, and PC-relative addressing.' },
          { name: 'ALU, Datapath, and Control Unit', slug: 'alu-datapath-control', order: 2, summary: 'Hardwired vs microprogrammed control and instruction cycle.' },
        ],
      },
      {
        name: 'Pipelining and Memory Hierarchy',
        slug: 'pipelining-memory-hierarchy',
        order: 2,
        subtopics: [
          { name: 'Instruction Pipelining and Hazards', slug: 'instruction-pipelining-hazards', order: 1, summary: 'Throughput, speedup, structural/data/control hazards, and forwarding.' },
          { name: 'Cache Memory Mapping and Replacement', slug: 'cache-memory-mapping', order: 2, summary: 'Direct, associative, set-associative mapping, AMAT, and write policies.' },
          { name: 'Secondary Storage and I/O', slug: 'secondary-storage-io', order: 3, summary: 'DMA, interrupts, disk scheduling, and I/O interfaces.' },
        ],
      },
    ],
  },
  {
    name: 'Programming and Data Structures',
    slug: 'programming-data-structures',
    description: 'C programming, recursion, arrays, stacks, queues, linked lists, trees, and graphs.',
    order: 4,
    icon: 'Code2',
    isPopulated: true,
    topics: [
      {
        name: 'Programming in C',
        slug: 'programming-in-c',
        order: 1,
        subtopics: [
          { name: 'Pointers, Arrays, and Strings', slug: 'pointers-arrays-strings', order: 1, summary: 'Pointer arithmetic, 2D arrays, function pointers, and memory layout.' },
          { name: 'Recursion and Scope Rules', slug: 'recursion-scope-rules', order: 2, summary: 'Static vs dynamic scoping, activation records, and recursive tracing.' },
        ],
      },
      {
        name: 'Linear and Hierarchical Data Structures',
        slug: 'linear-hierarchical-ds',
        order: 2,
        subtopics: [
          { name: 'Stacks, Queues, and Linked Lists', slug: 'stacks-queues-linked-lists', order: 1, summary: 'Infix/postfix evaluation, circular queues, and pointer manipulation.' },
          { name: 'Binary Trees, BST, and AVL Trees', slug: 'binary-trees-bst-avl', order: 2, summary: 'Tree traversals, BST properties, AVL rotations, and height bounds.' },
          { name: 'Heaps and Hashing', slug: 'heaps-hashing', order: 3, summary: 'Min/max heaps, heapify complexity, and collision resolution.' },
        ],
      },
    ],
  },
  {
    name: 'Algorithms',
    slug: 'algorithms',
    description: 'Asymptotic analysis, sorting, divide & conquer, greedy, dynamic programming, and graph algorithms.',
    order: 5,
    icon: 'GitBranch',
    isPopulated: true,
    topics: [
      {
        name: 'Analysis and Paradigms',
        slug: 'analysis-and-paradigms',
        order: 1,
        subtopics: [
          { name: 'Asymptotic Complexity and Recurrences', slug: 'asymptotic-complexity-recurrences', order: 1, summary: 'Big-O, Omega, Theta, Master Theorem, and recursion trees.' },
          { name: 'Searching and Sorting Algorithms', slug: 'searching-sorting-algorithms', order: 2, summary: 'Quicksort, Mergesort, Heapsort, and lower bounds on comparison sorting.' },
          { name: 'Greedy and Dynamic Programming', slug: 'greedy-dynamic-programming', order: 3, summary: 'Huffman coding, knapsack, LCS, matrix chain multiplication.' },
        ],
      },
      {
        name: 'Graph Algorithms',
        slug: 'graph-algorithms',
        order: 2,
        subtopics: [
          { name: 'BFS, DFS, and Topological Sort', slug: 'bfs-dfs-topological-sort', order: 1, summary: 'Graph traversals, edge classification, and strongly connected components.' },
          { name: 'Shortest Paths and MST', slug: 'shortest-paths-mst', order: 2, summary: 'Dijkstra, Bellman-Ford, Floyd-Warshall, Prim, and Kruskal algorithms.' },
        ],
      },
    ],
  },
  {
    name: 'Theory of Computation',
    slug: 'theory-of-computation',
    description: 'Regular languages, finite automata, context-free grammars, Turing machines, and decidability.',
    order: 6,
    icon: 'Infinity',
    isPopulated: true,
    topics: [
      {
        name: 'Regular and Context-Free Languages',
        slug: 'regular-context-free-languages',
        order: 1,
        subtopics: [
          { name: 'DFA, NFA, and Regular Expressions', slug: 'dfa-nfa-regex', order: 1, summary: 'State minimization, Myhill-Nerode theorem, and pumping lemma for regular languages.' },
          { name: 'CFG and Pushdown Automata', slug: 'cfg-pushdown-automata', order: 2, summary: 'Ambiguity, Chomsky normal form, DPDA vs NPDA, and closure properties.' },
        ],
      },
      {
        name: 'Turing Machines and Decidability',
        slug: 'turing-machines-decidability',
        order: 2,
        subtopics: [
          { name: 'Turing Machines and Recursively Enumerable Sets', slug: 'turing-machines-re-sets', order: 1, summary: 'Recursive vs RE languages, closure properties, and reductions.' },
          { name: 'Undecidability and Rice’s Theorem', slug: 'undecidability-rices-theorem', order: 2, summary: 'Halting problem, PCP, and decidable vs undecidable problems.' },
        ],
      },
    ],
  },
  {
    name: 'Compiler Design',
    slug: 'compiler-design',
    description: 'Lexical analysis, parsing, syntax-directed translation, intermediate code, and optimization.',
    order: 7,
    icon: 'Terminal',
    isPopulated: true,
    topics: [
      {
        name: 'Lexical and Syntax Analysis',
        slug: 'lexical-syntax-analysis',
        order: 1,
        subtopics: [
          { name: 'Lexical Analysis and Top-Down Parsing', slug: 'lexical-top-down-parsing', order: 1, summary: 'Tokenization, FIRST/FOLLOW sets, and LL(1) parsing.' },
          { name: 'Bottom-Up Parsing (LR, SLR, LALR)', slug: 'bottom-up-parsing', order: 2, summary: 'LR(0), SLR(1), LALR(1), CLR(1) items and shift-reduce conflicts.' },
        ],
      },
      {
        name: 'Translation and Code Generation',
        slug: 'translation-code-generation',
        order: 2,
        subtopics: [
          { name: 'Syntax-Directed Translation', slug: 'syntax-directed-translation', order: 1, summary: 'S-attributed and L-attributed definitions and annotated parse trees.' },
          { name: 'Intermediate Code, SSA, and Liveness', slug: 'intermediate-code-liveness', order: 2, summary: 'Three-address code, basic blocks, control-flow graphs, and dataflow analysis.' },
        ],
      },
    ],
  },
  {
    name: 'Operating Systems',
    slug: 'operating-systems',
    description: 'Processes, threads, CPU scheduling, synchronization, deadlocks, memory management, and file systems.',
    order: 8,
    icon: 'Layers',
    isPopulated: true,
    topics: [
      {
        name: 'Process Management and Synchronization',
        slug: 'process-management-sync',
        order: 1,
        subtopics: [
          { name: 'Processes, Threads, and CPU Scheduling', slug: 'processes-threads-scheduling', order: 1, summary: 'FCFS, SJF, SRTF, Round Robin, and system calls (fork/exec).' },
          { name: 'Semaphores, Mutexes, and Deadlocks', slug: 'semaphores-deadlocks', order: 2, summary: 'Critical section problem, classical sync problems, and Banker’s algorithm.' },
        ],
      },
      {
        name: 'Memory and Storage Management',
        slug: 'memory-storage-management',
        order: 2,
        subtopics: [
          { name: 'Paging, Segmentation, and TLB', slug: 'paging-segmentation-tlb', order: 1, summary: 'Multi-level page tables, TLB hit ratio, and address translation.' },
          { name: 'Virtual Memory and Page Replacement', slug: 'virtual-memory-page-replacement', order: 2, summary: 'FIFO, Optimal, LRU, Belady’s anomaly, and thrashing.' },
        ],
      },
    ],
  },
  {
    name: 'DBMS',
    slug: 'dbms',
    description: 'ER-model, relational model, relational algebra, SQL, normalization, transactions, and indexing.',
    order: 9,
    icon: 'Database',
    isPopulated: true,
    topics: [
      {
        name: 'ER Model and Relational Model',
        slug: 'er-relational-model',
        order: 1,
        subtopics: [
          { name: 'ER Diagrams and Relational Mapping', slug: 'er-diagrams-relational-mapping', order: 1, summary: 'Entities, cardinalities, participation constraints, weak entities, and table reduction.' },
          { name: 'Relational Algebra and Tuple Calculus', slug: 'relational-algebra-calculus', order: 2, summary: 'Selection, projection, joins, division, and relational calculus expressions.' },
        ],
      },
      {
        name: 'SQL Queries and Integrity Constraints',
        slug: 'sql-integrity-constraints',
        order: 2,
        subtopics: [
          { name: 'SQL Joins, Grouping, and Subqueries', slug: 'sql-joins-grouping-subqueries', order: 1, summary: 'GROUP BY, HAVING, correlated subqueries, EXISTS, and NULL semantics.' },
          { name: 'Keys and Referential Integrity', slug: 'keys-referential-integrity', order: 2, summary: 'Super keys, candidate keys, primary keys, and foreign key cascading rules.' },
        ],
      },
      {
        name: 'Functional Dependencies and Normalization',
        slug: 'fd-and-normalization',
        order: 3,
        subtopics: [
          { name: 'Functional Dependencies and Attribute Closure', slug: 'functional-dependencies-closure', order: 1, summary: 'Armstrong’s axioms, minimal cover, candidate key finding, and equivalence of FD sets.' },
          { name: 'Normal Forms (1NF, 2NF, 3NF, BCNF)', slug: 'normal-forms', order: 2, summary: 'Lossless-join and dependency-preserving decompositions across 2NF, 3NF, and BCNF.' },
        ],
      },
      {
        name: 'Transactions and Concurrency Control',
        slug: 'transactions-concurrency-control',
        order: 4,
        subtopics: [
          { name: 'ACID, Serializability, and Recoverability', slug: 'acid-serializability-recoverability', order: 1, summary: 'Conflict & view serializability, precedence graphs, recoverable and cascadeless schedules.' },
          { name: 'Locking Protocols and Timestamp Ordering', slug: 'locking-timestamp-protocols', order: 2, summary: '2PL, Strict 2PL, Thomas Write Rule, and deadlock prevention.' },
        ],
      },
      {
        name: 'File Organization and Indexing',
        slug: 'file-organization-indexing',
        order: 5,
        subtopics: [
          { name: 'B Trees and B+ Trees', slug: 'b-trees-b-plus-trees', order: 1, summary: 'Order calculation, node capacity, insertion/deletion splits, and search I/O cost.' },
        ],
      },
    ],
  },
  {
    name: 'Computer Networks',
    slug: 'computer-networks',
    description: 'OSI/TCP-IP, data link layer, IP addressing, routing, TCP/UDP, and application protocols.',
    order: 10,
    icon: 'Network',
    isPopulated: true,
    topics: [
      {
        name: 'Data Link and Network Layers',
        slug: 'data-link-network-layers',
        order: 1,
        subtopics: [
          { name: 'Framing, Error Control, and MAC', slug: 'framing-error-control-mac', order: 1, summary: 'CRC, Stop-and-Wait, Go-Back-N, Selective Repeat, and CSMA/CD.' },
          { name: 'IPv4 Addressing, Subnetting, and Routing', slug: 'ipv4-subnetting-routing', order: 2, summary: 'CIDR, longest prefix matching, distance vector, and link-state routing.' },
        ],
      },
      {
        name: 'Transport and Application Layers',
        slug: 'transport-application-layers',
        order: 2,
        subtopics: [
          { name: 'TCP Flow Control and Congestion Control', slug: 'tcp-flow-congestion-control', order: 1, summary: '3-way handshake, sliding window, AIMD, slow start, and timers.' },
          { name: 'DNS, HTTP, and SMTP', slug: 'dns-http-smtp', order: 2, summary: 'Stateless vs stateful protocols, persistent HTTP, and DNS resolution.' },
        ],
      },
    ],
  },
  {
    name: 'General Aptitude',
    slug: 'general-aptitude',
    description: 'Verbal, quantitative, analytical, and spatial aptitude for GATE.',
    order: 11,
    icon: 'Sparkles',
    isPopulated: true,
    topics: [
      {
        name: 'Quantitative and Analytical Aptitude',
        slug: 'quantitative-analytical-aptitude',
        order: 1,
        subtopics: [
          { name: 'Data Interpretation and Percentages', slug: 'data-interpretation-percentages', order: 1, summary: 'Ratios, percentages, profit/loss, and reading tables and charts.' },
          { name: 'Time, Speed, Work, and Syllogisms', slug: 'time-speed-work-syllogisms', order: 2, summary: 'Relative speed, work rates, logical deductions, and spatial reasoning.' },
        ],
      },
      {
        name: 'Verbal Aptitude',
        slug: 'verbal-aptitude',
        order: 2,
        subtopics: [
          { name: 'Grammar, Vocabulary, and Comprehension', slug: 'grammar-vocabulary-comprehension', order: 1, summary: 'Sentence completion, tenses, analogies, and critical inference.' },
        ],
      },
    ],
  },
];

module.exports = syllabusData;
