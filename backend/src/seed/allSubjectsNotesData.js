// Concise, high-yield GATE CSE LearningNotes for all remaining 47 subtopics across the other 10 subjects.
// Keyed by subtopic slug from syllabusData.js.

function makeNote({
  title,
  overview,
  definitions = [],
  formulasAndRules = [],
  properties = [],
  exampleTitle = 'Quick GATE Example',
  exampleContent = '',
  gatePatterns = [],
  keyTakeaways = [],
  conceptTitle,
  shortExplanation,
  reasoning,
  steps = [],
  derivation = '',
  edgeCases = [],
  related = [],
}) {
  return {
    title,
    overview,
    definitions,
    formulasAndRules,
    properties,
    examples: exampleContent ? [{ title: exampleTitle, content: exampleContent }] : [],
    gatePatterns,
    keyTakeaways,
    concepts: [
      {
        id: 'core-concept-1',
        title: conceptTitle || `Core Idea: ${title}`,
        shortExplanation: shortExplanation || overview,
        deepExplanation: {
          reasoning: reasoning || overview,
          stepByStepExamples: steps,
          derivations: derivation,
          edgeCases,
          relatedConcepts: related,
        },
      },
    ],
  };
}

const allSubjectsNotesData = {
  // 1. Engineering Mathematics
  'propositional-first-order-logic': makeNote({
    title: 'Propositional and First-Order Logic',
    overview:
      'Propositional logic deals with truth values of atomic statements connected by logical operators, while First-Order Logic (FOL) adds predicates and quantifiers (∀, ∃). GATE tests equivalence, validity, tautologies, and quantifier negation.',
    definitions: [
      { term: 'Tautology / Contradiction', definition: 'A formula that is always TRUE (tautology) or always FALSE (contradiction) under every truth assignment.' },
      { term: 'Implication (P → Q)', definition: 'Equivalent to ¬P ∨ Q; false ONLY when P is true and Q is false.' },
    ],
    formulasAndRules: [
      'Contrapositive: (P → Q) ≡ (¬Q → ¬P).',
      'De Morgan with Quantifiers: ¬(∀x P(x)) ≡ ∃x ¬P(x) and ¬(∃x P(x)) ≡ ∀x ¬P(x).',
      'Modus Ponens: From P and (P → Q), infer Q. Modus Tollens: From ¬Q and (P → Q), infer ¬P.',
    ],
    properties: [
      '∀x (P(x) ∧ Q(x)) ≡ (∀x P(x)) ∧ (∀x Q(x)), but ∀ does NOT distribute over ∨.',
      '∃x (P(x) ∨ Q(x)) ≡ (∃x P(x)) ∨ (∃x Q(x)), but ∃ does NOT distribute over ∧.',
    ],
    exampleContent: '∃x ∀y L(x, y) ("someone loves everyone") implies ∀y ∃x L(x, y) ("everyone is loved by someone"), but the converse is FALSE.',
    gatePatterns: ['Check validity of FOL formulas with nested ∀ and ∃.', 'Test equivalence of English sentences to FOL expressions.'],
    keyTakeaways: ['Swap quantifier order carefully: ∃x ∀y ⇒ ∀y ∃x, never the reverse.', 'Remember P → Q is TRUE whenever P is FALSE (vacuous truth).'],
    conceptTitle: 'Why does ∀x ∃y P(x,y) NOT imply ∃y ∀x P(x,y)?',
    shortExplanation: 'In ∀x ∃y, the choice of y can depend on x; in ∃y ∀x, a single fixed y must work for all x.',
    reasoning: 'Suppose P(x, y) means "x < y" over integers. For every x, there exists y = x + 1 > x (true). Yet there is no single integer y greater than every integer x (false).',
    steps: ['1. Test with a simple domain like integers or {0, 1}.', '2. Check if y can vary with x or must be constant.'],
    edgeCases: ['Empty domain conventions in standard FOL assume non-empty domains.'],
    related: ['Inference Rules', 'CNF & Resolution'],
  }),

  'sets-relations-functions': makeNote({
    title: 'Sets, Relations, Functions, and Groups',
    overview:
      'Covers properties of binary relations (reflexive, symmetric, antisymmetric, transitive), equivalence classes, partial orders (posets/lattices), functions, and algebraic structures (monoids and groups).',
    definitions: [
      { term: 'Equivalence Relation', definition: 'Reflexive, symmetric, and transitive; partitions the set into disjoint equivalence classes.' },
      { term: 'Partial Order (Poset)', definition: 'Reflexive, antisymmetric, and transitive.' },
      { term: 'Group (G, *)', definition: 'Closed, associative, has an identity element, and every element has an inverse.' },
    ],
    formulasAndRules: [
      'On a set of size n: total relations = 2^(n²), reflexive = 2^(n² − n), symmetric = 2^(n(n+1)/2), antisymmetric = 2^n · 3^(n(n−1)/2).',
      'Lagrange’s Theorem: Order of any subgroup H divides the order of finite group G.',
      'Number of bijections from an n-element set to itself = n!.',
    ],
    properties: [
      'Every finite group of prime order is cyclic and abelian.',
      'A lattice is a poset where every pair of elements has a unique LUB (join) and GLB (meet).',
    ],
    exampleContent: 'For n = 3, the number of equivalence relations equals the 3rd Bell number B(3) = 5.',
    gatePatterns: ['Count reflexive/symmetric/transitive/equivalence relations on n elements.', 'Check if a Hasse diagram forms a lattice or distributive lattice.'],
    keyTakeaways: ['Antisymmetric allows (a,a) pairs and forbids distinct (a,b) & (b,a) together.', 'For subgroup checks, verify closure and inverses (or Lagrange divisibility).'],
    conceptTitle: 'Distinguishing Antisymmetric vs Asymmetric Relations',
    shortExplanation: 'Antisymmetric allows self-loops (a, a); asymmetric forbids both (a, b) and (b, a) including self-loops.',
    reasoning: '≤ on integers is antisymmetric (a ≤ a holds, and a ≤ b ∧ b ≤ a ⇒ a = b). < on integers is asymmetric (a < a is false).',
    steps: ['1. Check diagonal pairs (a, a): if any exists, it cannot be asymmetric.', '2. Check off-diagonal: if (a, b) ∈ R and a ≠ b, (b, a) ∉ R.'],
    edgeCases: ['The empty relation on any set is symmetric, antisymmetric, and transitive, but NOT reflexive (if set is non-empty).'],
    related: ['Hasse Diagrams', 'Bell Numbers', 'Cyclic Groups'],
  }),

  'graph-theory': makeNote({
    title: 'Graph Theory',
    overview:
      'Covers handshaking lemma, connectivity, Eulerian/Hamiltonian paths, trees, spanning trees, planar graphs, matching, and chromatic numbers.',
    definitions: [
      { term: 'Eulerian Graph', definition: 'Connected graph with every vertex having even degree (contains an Euler circuit).' },
      { term: 'Bipartite Graph', definition: 'Graph whose vertices can be partitioned into 2 independent sets; iff it has NO odd-length cycle.' },
    ],
    formulasAndRules: [
      'Handshaking Lemma: ∑ deg(v) = 2|E| (number of odd-degree vertices is always even).',
      'Euler’s Planar Formula (connected): V − E + F = 2, and E ≤ 3V − 6 (E ≤ 2V − 4 if triangle-free).',
      'Cayley’s Formula: Number of labeled spanning trees of K_n is n^(n−2).',
    ],
    properties: [
      'Every tree with n ≥ 1 vertices has n − 1 edges and chromatic number 2 (if n ≥ 2).',
      'Every planar graph is 4-colorable (and 5-colorable is easy to prove); K_5 and K_{3,3} are non-planar.',
    ],
    exampleContent: 'A simple connected planar graph with 10 vertices and no triangles has at most 2(10) − 4 = 16 edges.',
    gatePatterns: ['Find chromatic number or maximum edges in planar/bipartite graphs.', 'Check Eulerian / Hamiltonian existence.'],
    keyTakeaways: ['Bipartite ⇔ 2-colorable ⇔ no odd cycles.', 'A tree always has at least 2 leaves (if n ≥ 2).'],
    conceptTitle: 'Why does E ≤ 3V − 6 hold for simple planar graphs?',
    shortExplanation: 'Every face in a simple planar graph is bounded by at least 3 edges, and each edge borders at most 2 faces.',
    reasoning: 'Summing face degrees gives 3F ≤ 2E ⇒ F ≤ (2/3)E. Substituting into V − E + F = 2 gives 2 = V − E + F ≤ V − E + (2/3)E = V − E/3 ⇒ E ≤ 3V − 6.',
    steps: ['1. Count face boundary edges ≥ 3F.', '2. Combine with Euler formula V − E + F = 2.'],
    edgeCases: ['Holds for V ≥ 3; if triangle-free (e.g. bipartite), each face has ≥ 4 edges, giving E ≤ 2V − 4.'],
    related: ['Kuratowski’s Theorem', 'Minimum Spanning Trees'],
  }),

  'combinatorics': makeNote({
    title: 'Combinatorics',
    overview:
      'Focuses on counting principles, permutations/combinations with repetition, inclusion-exclusion, pigeonhole principle, recurrence relations, and generating functions.',
    definitions: [
      { term: 'Stars and Bars', definition: 'Non-negative integer solutions to x1 + x2 + ... + xk = n is C(n + k − 1, k − 1).' },
      { term: 'Derangement (D_n)', definition: 'Permutations with no fixed points: D_n = n! ∑ (−1)^i / i! (approx n! / e).' },
    ],
    formulasAndRules: [
      'Positive integer solutions to x1 + ... + xk = n: C(n − 1, k − 1).',
      'Inclusion-Exclusion: |A ∪ B ∪ C| = ∑|A| − ∑|A∩B| + |A∩B∩C|.',
      'Surjective (onto) functions from m elements to n elements: ∑ (−1)^i C(n, i) (n − i)^m.',
    ],
    properties: [
      'Pigeonhole Principle: ⌈N / k⌉ items in at least one of k boxes.',
    ],
    exampleContent: 'Number of onto functions from a 4-element set to a 2-element set = 2^4 − 2(1^4) = 14.',
    gatePatterns: ['Count onto functions or non-negative integer solutions.', 'Solve linear homogeneous recurrence relations.'],
    keyTakeaways: ['Convert lower-bound constraints (xi ≥ c) by substituting yi = xi − c before Stars and Bars.'],
    conceptTitle: 'Solving Linear Recurrences with Repeated Roots',
    shortExplanation: 'If characteristic root r has multiplicity m, include (c0 + c1·n + ... + c_{m-1}·n^{m-1}) r^n.',
    reasoning: 'Repeated roots reduce the number of linearly independent exponential solutions, so multiplying by powers of n restores a full basis.',
    steps: ['1. Form characteristic polynomial.', '2. Find roots and multiplicities.', '3. Solve constants from initial conditions.'],
    edgeCases: ['Non-homogeneous terms require adding a particular solution.'],
    related: ['Generating Functions', 'Master Theorem'],
  }),

  'matrices-determinants': makeNote({
    title: 'Matrices, Determinants, and LU Decomposition',
    overview:
      'Covers matrix rank, determinants, inverse, systems of linear equations Ax = b, and LU factorization.',
    definitions: [
      { term: 'Rank(A)', definition: 'Number of linearly independent rows (or columns); equals number of non-zero pivots in row-echelon form.' },
    ],
    formulasAndRules: [
      'Ax = b is consistent iff rank(A) = rank([A | b]).',
      'Unique solution iff rank(A) = rank([A | b]) = n (number of variables).',
      'det(AB) = det(A)det(B); det(kA) = k^n det(A) for n × n matrix A.',
    ],
    properties: [
      'Rank(AB) ≤ min(Rank(A), Rank(B)).',
      'An n × n matrix is invertible iff det(A) ≠ 0 iff rank(A) = n.',
    ],
    exampleContent: 'If A is 3 × 3 with det(A) = 5, then det(2A) = 2³ · 5 = 40.',
    gatePatterns: ['Find values of k for which Ax = b has no / unique / infinite solutions.', 'Compute rank of an outer product u·v^T (always 1 if non-zero).'],
    keyTakeaways: ['Row operations do not change rank, and adding a multiple of one row to another does not change det(A).'],
    conceptTitle: 'Rank-Nullity Theorem',
    shortExplanation: 'For an m × n matrix A, Rank(A) + Nullity(A) = n (number of columns).',
    reasoning: 'Each column is either a pivot column (contributing to rank) or a free variable column (contributing to the null space dimension).',
    steps: ['1. Reduce A to row-echelon form.', '2. Count pivot columns = Rank(A).', '3. Nullity = n − Rank(A).'],
    edgeCases: ['Nullity > 0 implies Ax = 0 has infinitely many non-trivial solutions.'],
    related: ['Eigenvalues', 'Gaussian Elimination'],
  }),

  'eigenvalues-eigenvectors': makeNote({
    title: 'Eigenvalues and Eigenvectors',
    overview:
      'Eigenvalues satisfy Av = λv. GATE tests trace/determinant shortcuts, eigenvalues of A^k, A^(-1), and symmetric/idempotent matrices.',
    definitions: [
      { term: 'Characteristic Equation', definition: 'det(A − λI) = 0.' },
    ],
    formulasAndRules: [
      'Sum of eigenvalues = Trace(A) = ∑ a_ii.',
      'Product of eigenvalues = det(A).',
      'If λ is an eigenvalue of A, then λ^k is an eigenvalue of A^k, and λ + c is an eigenvalue of A + cI.',
    ],
    properties: [
      'Eigenvalues of a real symmetric matrix are always real, and eigenvectors of distinct eigenvalues are orthogonal.',
      'Eigenvalues of an idempotent matrix (A² = A) can only be 0 or 1.',
    ],
    exampleContent: 'For matrix [[1,2,3],[4,5,6],[7,8,9]], rows are linearly dependent ⇒ det = 0 ⇒ product of eigenvalues = 0.',
    gatePatterns: ['Use Trace and Determinant to find eigenvalues without solving a cubic.', 'Find eigenvalues of A² + 2A + I.'],
    keyTakeaways: ['Never expand a 3×3 characteristic polynomial before checking Trace, Determinant, and row sums!'],
    conceptTitle: 'Row-Sum Shortcut for Eigenvalues',
    shortExplanation: 'If every row of A sums to k, then k is an eigenvalue of A with eigenvector [1, 1, ..., 1]^T.',
    reasoning: 'Multiplying A by the all-ones vector 1 sums each row, yielding k·1, which directly satisfies A·1 = k·1.',
    steps: ['1. Sum each row.', '2. If all equal k, λ = k is immediately known.'],
    edgeCases: ['Same applies to column sums (since A and A^T share eigenvalues).'],
    related: ['Cayley-Hamilton Theorem', 'Diagonalization'],
  }),

  'limits-continuity-maxima': makeNote({
    title: 'Limits, Continuity, Differentiability, and Integration',
    overview:
      'Single-variable calculus covering L’Hôpital’s rule, continuity/differentiability checks, Mean Value Theorems, local extrema, and definite integrals.',
    definitions: [
      { term: 'Rolle’s & Lagrange MVT', definition: 'If f is continuous on [a,b] and differentiable on (a,b), ∃c ∈ (a,b) with f\'(c) = (f(b)−f(a))/(b−a).' },
    ],
    formulasAndRules: [
      'L’Hôpital’s Rule applies to 0/0 and ∞/∞ indeterminate forms.',
      'Second Derivative Test: f\'(c) = 0 and f\'\'(c) > 0 ⇒ local minimum; f\'\'(c) < 0 ⇒ local maximum.',
      '∫_{-a}^{a} f(x) dx = 0 if f is odd, and 2∫_0^a f(x) dx if f is even.',
    ],
    properties: [
      'Differentiability implies continuity, but continuity does not imply differentiability (e.g., |x| at 0).',
    ],
    exampleContent: 'lim_{x→0} (sin x)/x = 1; lim_{x→∞} (1 + a/x)^x = e^a.',
    gatePatterns: ['Evaluate 0/0 or 1^∞ limits.', 'Find global max/min on a closed interval [a, b] (check endpoints too!).'],
    keyTakeaways: ['Always check boundary endpoints [a, b] when asked for global maximum/minimum.'],
    conceptTitle: 'Handling 1^∞ Indeterminate Limits',
    shortExplanation: 'If lim f(x) = 1 and lim g(x) = ∞, then lim f(x)^g(x) = exp(lim (f(x) − 1)·g(x)).',
    reasoning: 'Taking natural log converts f(x)^g(x) to g(x)·ln(f(x)) ≈ g(x)·(f(x) − 1) as f(x) → 1.',
    steps: ['1. Verify f(x) → 1 and g(x) → ∞.', '2. Compute L = lim (f(x) − 1)·g(x).', '3. Answer is e^L.'],
    edgeCases: ['Verify it is actually 1^∞ and not 1^finite.'],
    related: ['Taylor Series', 'Definite Integrals'],
  }),

  'probability-distributions': makeNote({
    title: 'Probability and Statistics',
    overview:
      'Covers conditional probability, Bayes’ theorem, expectation, variance, and standard discrete/continuous distributions (Binomial, Poisson, Uniform, Exponential, Normal).',
    definitions: [
      { term: 'Bayes’ Theorem', definition: 'P(A | B) = P(B | A)P(A) / P(B).' },
      { term: 'Variance', definition: 'Var(X) = E[X²] − (E[X])².' },
    ],
    formulasAndRules: [
      'Linearity of Expectation: E[X + Y] = E[X] + E[Y] ALWAYS (even if X, Y are dependent!).',
      'If X, Y are independent: Var(aX + bY) = a²Var(X) + b²Var(Y).',
      'Binomial(n, p): E = np, Var = np(1−p). Poisson(λ): E = λ, Var = λ. Exponential(λ): E = 1/λ, Var = 1/λ².',
    ],
    properties: [
      'Geometric and Exponential distributions are memoryless.',
      'For any symmetric distribution (like Normal), mean = median = mode.',
    ],
    exampleContent: 'A fair coin is tossed until first Head: expected tosses = 1/p = 2.',
    gatePatterns: ['Conditional probability / Bayes theorem word problems.', 'Expected value using linearity of expectation.'],
    keyTakeaways: ['Use Linearity of Expectation to break complex counting expectations into indicator random variables.'],
    conceptTitle: 'Why is Expectation Linear Even for Dependent Variables?',
    shortExplanation: 'E[X + Y] = E[X] + E[Y] follows directly from summing over the joint probability space without needing independence.',
    reasoning: 'Because summation/integration is linear, ∑∑ (x + y) P(X=x, Y=y) splits cleanly into marginals E[X] + E[Y].',
    steps: ['1. Define indicator variables I_k ∈ {0, 1}.', '2. Compute E[I_k] = P(event k).', '3. Sum E[I_k].'],
    edgeCases: ['E[XY] = E[X]E[Y] DOES require independence (or zero covariance).'],
    related: ['Markov & Chebyshev Inequalities', 'Normal Distribution'],
  }),

  // 2. Digital Logic
  'boolean-laws-canonical-forms': makeNote({
    title: 'Boolean Laws and Canonical Forms',
    overview:
      'Boolean algebra governs digital circuits using AND, OR, NOT, NAND, NOR, and XOR. GATE tests SOP/POS canonical forms, duality, and functional completeness.',
    definitions: [
      { term: 'Minterm (m_i)', definition: 'Product term containing every variable (complemented if 0, uncomplemented if 1).' },
      { term: 'Functionally Complete', definition: 'A set of gates that can implement any Boolean function (e.g. {NAND}, {NOR}, {AND, NOT}).' },
    ],
    formulasAndRules: [
      'Consensus Theorem: AB + A\'C + BC = AB + A\'C.',
      'Absorption: A + AB = A; A + A\'B = A + B.',
      'Number of Boolean functions of n variables = 2^(2^n); self-dual functions = 2^(2^(n−1)).',
    ],
    properties: [
      'XOR is associative and commutative; A ⊕ A = 0, A ⊕ 1 = A\'.',
    ],
    exampleContent: 'For n = 3 variables, total Boolean functions = 2^(2³) = 256.',
    gatePatterns: ['Simplify Boolean expressions or count literals.', 'Check if a given gate/operator is functionally complete.'],
    keyTakeaways: ['A set is functionally complete iff it is NOT monotonic, NOT linear, NOT self-dual, NOT 0-preserving, and NOT 1-preserving (Post’s theorem).'],
    conceptTitle: 'Consensus Theorem Intuition',
    shortExplanation: 'In AB + A\'C + BC, whenever BC = 1, either A = 1 (making AB = 1) or A = 0 (making A\'C = 1), so BC is redundant.',
    reasoning: 'Boolean case-split on A covers both cases when B = C = 1.',
    steps: ['1. Identify two terms with A and A\'.', '2. Drop the product of their remaining literals (BC).'],
    edgeCases: ['Dual form: (A + B)(A\' + C)(B + C) = (A + B)(A\' + C).'],
    related: ['K-Maps', 'NAND/NOR Realization'],
  }),

  'k-maps-prime-implicants': makeNote({
    title: 'K-Maps and Prime Implicants',
    overview:
      'Karnaugh maps visually minimize Boolean functions by grouping adjacent 1s (minterms) in powers of 2.',
    definitions: [
      { term: 'Prime Implicant (PI)', definition: 'A maximal group of 1s (and don’t-cares) of size 2^k that cannot be expanded further.' },
      { term: 'Essential PI (EPI)', definition: 'A PI that covers at least one 1-minterm not covered by any other PI.' },
    ],
    formulasAndRules: [
      'A group of 2^k cells in an n-variable K-map eliminates k variables (leaving n − k literals).',
      'Don’t-care (X) cells can be included to enlarge groups, but never require coverage on their own.',
    ],
    properties: [
      'Every EPI must appear in every minimal SOP expression.',
    ],
    exampleContent: 'In a 4-variable K-map, a quad (4 cells) reduces a term to 4 − 2 = 2 literals.',
    gatePatterns: ['Count Prime Implicants and Essential Prime Implicants.', 'Find minimal SOP/POS given minterms and don’t-cares.'],
    keyTakeaways: ['Never include a group consisting solely of don’t-cares.', 'Check wrap-around corners and edges!'],
    conceptTitle: 'Finding Essential Prime Implicants',
    shortExplanation: 'First find all PIs, then check each 1-minterm: if only one PI covers it, that PI is essential.',
    reasoning: 'Without an EPI, its uniquely covered minterm would remain 0 in the output.',
    steps: ['1. Plot 1s and Xs.', '2. Circle all maximal power-of-2 groups containing at least one 1.', '3. Mark PIs that uniquely cover any 1.'],
    edgeCases: ['Symmetric cyclic K-maps may have 0 EPIs and multiple minimal covers.'],
    related: ['SOP / POS', 'Quine-McCluskey'],
  }),

  'mux-decoders-adders': makeNote({
    title: 'Multiplexers, Decoders, and Adders',
    overview:
      'Combinational building blocks: MUXes select 1 of 2^n inputs; decoders activate 1 of 2^n outputs; adders perform binary arithmetic.',
    definitions: [
      { term: '2^n : 1 MUX', definition: 'Implements any (n+1)-variable function without extra gates (using 1 variable + 0/1 on data lines).' },
    ],
    formulasAndRules: [
      'n-bit Ripple Carry Adder delay = O(n); Carry Look-Ahead Adder (CLA) delay = O(log n) or 2-level gate delay.',
      'CLA Carry: C_{i+1} = G_i + P_i C_i, where G_i = A_i B_i and P_i = A_i ⊕ B_i.',
    ],
    properties: [
      'An n-to-2^n decoder generates all 2^n minterms.',
    ],
    exampleContent: 'A 4:1 MUX can implement any 3-variable Boolean function directly.',
    gatePatterns: ['Determine the Boolean function implemented by a MUX circuit.', 'Compute CLA gate delay.'],
    keyTakeaways: ['Write the MUX output as ∑ (select minterm_i · input_i) and simplify.'],
    conceptTitle: 'Implementing Functions with Smaller MUXes',
    shortExplanation: 'Use n−1 variables as select lines and express each data input in terms of the remaining 1 variable (0, 1, X, or X\').',
    reasoning: 'Shannon’s expansion splits f(S1, S0, X) into 4 cofactors selected by (S1, S0).',
    steps: ['1. Choose select variables.', '2. For each select combination, evaluate f as a function of the remaining variable.'],
    edgeCases: ['Watch out for active-low enable pins on decoders/MUXes.'],
    related: ['Shannon Expansion', 'Carry Look-Ahead'],
  }),

  'flip-flops-counters-registers': makeNote({
    title: 'Flip-Flops, Counters, and Registers',
    overview:
      'Sequential circuits depend on current inputs and stored state. GATE tests excitation tables, counter modulus (MOD-N), and maximum clock frequency.',
    definitions: [
      { term: 'Characteristic Equations', definition: 'D: Q+ = D; T: Q+ = T ⊕ Q; JK: Q+ = JQ\' + K\'Q; SR: Q+ = S + R\'Q (SR=0).' },
    ],
    formulasAndRules: [
      'n-bit Ripple Counter has 2^n states; worst-case delay = n · t_pd(FF).',
      'Minimum clock period T_clk ≥ t_pd(FF) + t_comb + t_setup.',
      'Johnson Counter with n FFs has 2n states; Ring Counter with n FFs has n states.',
    ],
    properties: [
      'Synchronous counters clock all flip-flops simultaneously, avoiding ripple delay.',
    ],
    exampleContent: 'A 4-bit Johnson counter has 2 × 4 = 8 states (out of 16 possible).',
    gatePatterns: ['Find the counting sequence or modulus of a given JK/D/T circuit.', 'Compute max clock frequency from setup/hold/propagation delays.'],
    keyTakeaways: ['Always check whether flip-flops are positive-edge or negative-edge triggered in ripple counters!'],
    conceptTitle: 'Up vs Down Ripple Counter Rule',
    shortExplanation: 'In a ripple counter, connecting Q to a negative-edge clock (or Q\' to a positive-edge clock) counts UP.',
    reasoning: 'When Q transitions 1 → 0 (falling edge), the next bit toggles — which matches binary increment (01 → 10).',
    steps: ['1. Trace Q0 on each clock.', '2. Check which edge of Q0 clocks Q1.'],
    edgeCases: ['Unused states in non-2^n counters can lock up if not self-correcting.'],
    related: ['FSM', 'Setup & Hold Time'],
  }),

  'number-systems-ieee-754': makeNote({
    title: 'Number Systems and IEEE 754',
    overview:
      'Covers base conversions, 1’s and 2’s complement signed arithmetic, overflow detection, and IEEE 754 single/double precision floating point.',
    definitions: [
      { term: 'IEEE 754 Single (32-bit)', definition: '1 sign bit, 8 exponent bits (bias = 127), 23 mantissa bits.' },
      { term: 'IEEE 754 Double (64-bit)', definition: '1 sign bit, 11 exponent bits (bias = 1023), 52 mantissa bits.' },
    ],
    formulasAndRules: [
      'Normalized IEEE 754 value = (−1)^S × (1.M)_2 × 2^(E − Bias).',
      'n-bit 2’s complement range: [−2^(n−1), +2^(n−1) − 1].',
      '2’s complement overflow occurs iff carry-in to MSB ≠ carry-out of MSB (or adding two same-sign numbers yields opposite sign).',
    ],
    properties: [
      '2’s complement has a unique representation of 0 (unlike 1’s complement or sign-magnitude).',
    ],
    exampleContent: '0x41200000 in IEEE 754 single: S=0, E=10000010 (130), M=0.25 ⇒ +1.25 × 2^(130−127) = +10.0.',
    gatePatterns: ['Decode/encode a hex number in IEEE 754.', 'Find unknown base b in an arithmetic equation.'],
    keyTakeaways: ['Remember the implicit leading 1 in normalized IEEE 754 mantissas.'],
    conceptTitle: 'Special Values in IEEE 754',
    shortExplanation: 'E = 0 and E = 255 (all 1s) are reserved for zero/subnormals and ±∞/NaN.',
    reasoning: 'Reserving extreme exponent values lets hardware represent underflow smoothly (subnormals) and division by zero (±∞).',
    steps: ['1. E=0, M=0 ⇒ ±0.', '2. E=255, M=0 ⇒ ±∞.', '3. E=255, M≠0 ⇒ NaN.'],
    edgeCases: ['Subnormal numbers use exponent 1 − Bias and leading 0.M instead of 1.M.'],
    related: ['2’s Complement', 'Fixed-Point Arithmetic'],
  }),

  // 3. Computer Organization and Architecture
  'addressing-modes-formats': makeNote({
    title: 'Addressing Modes and Instruction Formats',
    overview:
      'Specifies how operand addresses are computed (immediate, direct, indirect, register, indexed, PC-relative) and how fixed-length instruction opcodes are encoded.',
    definitions: [
      { term: 'PC-Relative Addressing', definition: 'Effective Address = (updated PC) + Offset; supports relocatable code.' },
      { term: 'Expanding Opcode', definition: 'Uses unused opcode bit patterns from multi-address instructions to encode shorter-address instructions.' },
    ],
    formulasAndRules: [
      'For k-bit instruction with n-bit addresses: max 2-addr instructions = x ⇒ remaining (2^(k−2n) − x) · 2^n patterns available for 1-addr.',
    ],
    properties: [
      'Immediate mode requires 0 memory accesses for the operand; Indirect mode requires an extra memory read.',
    ],
    exampleContent: '16-bit instruction, 4-bit register fields: 16 − 8 = 8 opcode bits for 2-addr. Each unused 2-addr opcode gives 16 1-addr opcodes.',
    gatePatterns: ['Count maximum 1-address / 0-address instructions with expanding opcodes.', 'Compute effective address for PC-relative or indexed modes.'],
    keyTakeaways: ['In PC-relative mode, PC is already incremented to the NEXT instruction before adding the offset.'],
    conceptTitle: 'Why use PC-Relative Addressing for Branches?',
    shortExplanation: 'It makes branch targets position-independent and uses small signed offsets instead of full 32/64-bit addresses.',
    reasoning: 'Most loops and conditionals jump to nearby instructions, so an 8- or 16-bit signed offset suffices.',
    steps: ['1. Fetch instruction; PC ← PC + instr_size.', '2. Target = PC + sign_extend(offset).'],
    edgeCases: ['Check whether the offset is in bytes or words.'],
    related: ['RISC vs CISC', 'Instruction Cycle'],
  }),

  'alu-datapath-control': makeNote({
    title: 'ALU, Datapath, and Control Unit',
    overview:
      'Covers single-cycle vs multi-cycle datapaths, hardwired vs microprogrammed control units, and horizontal vs vertical microprogramming.',
    definitions: [
      { term: 'Hardwired Control', definition: 'Uses combinational logic/FSM; fast, used in RISC, hard to modify.' },
      { term: 'Microprogrammed Control', definition: 'Stores control words in a control memory; flexible, used in CISC.' },
    ],
    formulasAndRules: [
      'Horizontal microinstruction: 1 bit per control signal (wide, fast, no decoder).',
      'Vertical microinstruction: encoded fields with k → 2^k decoders (narrower, slower).',
    ],
    properties: [
      'Single-cycle CPU clock period must accommodate the slowest instruction (usually Load).',
    ],
    exampleContent: 'With 64 mutually exclusive control signals, vertical encoding needs ⌈log₂(64)⌉ = 6 bits instead of 64.',
    gatePatterns: ['Calculate microinstruction width or control memory size.', 'Compare single-cycle vs multi-cycle execution time.'],
    keyTakeaways: ['Mutually exclusive signals can be grouped and encoded with log₂(N) bits; independent signals cannot.'],
    conceptTitle: 'Horizontal vs Vertical Microprogramming',
    shortExplanation: 'Horizontal trades wider control memory for zero decoding delay and maximum parallelism; vertical compresses bits using decoders.',
    reasoning: 'Each bit in horizontal directly drives a control line; vertical encodes mutually exclusive actions.',
    steps: ['1. Group mutually exclusive signals.', '2. Use ⌈log₂(group_size + 1)⌉ bits if "none" is needed.'],
    edgeCases: ['Check if a "no-op" state is required in an encoded group.'],
    related: ['Datapath Signals', 'Pipelining'],
  }),

  'instruction-pipelining-hazards': makeNote({
    title: 'Instruction Pipelining and Hazards',
    overview:
      'Overlaps execution of multiple instructions across k stages. GATE tests pipeline speedup, CPI with stalls, and data/control/structural hazards.',
    definitions: [
      { term: 'Pipeline Clock Period', definition: 'max(stage_delays) + latch_overhead.' },
      { term: 'Operand Forwarding', definition: 'Routes ALU output directly back to ALU input of the next instruction, eliminating most RAW stalls.' },
    ],
    formulasAndRules: [
      'Ideal Speedup = k (for k stages) when n ≫ k.',
      'Actual Speedup = (n · T_non_pipelined) / ((k + n − 1 + stalls) · T_pipe).',
      'Average CPI = 1 + Stall_cycles_per_instruction.',
    ],
    properties: [
      'Load-Use hazard (LW followed immediately by dependent ALU op) still causes 1 stall even WITH forwarding.',
    ],
    exampleContent: 'A 5-stage pipeline with 20% branches (2-cycle penalty) has CPI = 1 + 0.2 × 2 = 1.4.',
    gatePatterns: ['Compute speedup with vs without operand forwarding.', 'Count total clock cycles for a given instruction sequence with dependencies.'],
    keyTakeaways: ['Draw a cycle-by-cycle stage table (IF, ID, EX, MEM, WB) for small instruction sequences!'],
    conceptTitle: 'Why does Load-Use still stall 1 cycle with Forwarding?',
    shortExplanation: 'Because a Load instruction only produces its data at the end of MEM, whereas the next instruction needs it at the start of EX.',
    reasoning: 'Data cannot travel backward in time; forwarding from MEM/WB to EX/MEM requires inserting 1 bubble.',
    steps: ['1. LW is in MEM at cycle t.', '2. Dependent ADD waits in ID at cycle t, enters EX at cycle t+1.'],
    edgeCases: ['Branch delay slots and register-file read/write in same cycle (write first half, read second half).'],
    related: ['RAW/WAR/WAW Hazards', 'Branch Prediction'],
  }),

  'cache-memory-mapping': makeNote({
    title: 'Cache Memory Mapping and Replacement',
    overview:
      'Maps main memory blocks to fast SRAM cache lines using Direct, Set-Associative, or Fully Associative mapping. GATE tests Tag/Index/Offset bit splits and AMAT.',
    definitions: [
      { term: 'Address Split', definition: '[ Tag | Index (Set) | Block Offset ].' },
      { term: 'AMAT', definition: 'Average Memory Access Time = Hit_Time + Miss_Rate × Miss_Penalty.' },
    ],
    formulasAndRules: [
      'Number of cache lines = Cache_Size / Block_Size.',
      'Number of sets = Cache_Lines / Associativity (k).',
      'Index bits = log₂(Number of sets); Offset bits = log₂(Block_Size); Tag = Addr_bits − Index − Offset.',
      'Total Tag Directory Size = Cache_Lines × (Tag_bits + Valid + Dirty).',
    ],
    properties: [
      'Fully associative cache has 0 index bits; Direct-mapped has k = 1.',
      'Write-back caches need a Dirty bit; Write-through caches do not.',
    ],
    exampleContent: '32-bit addr, 16 KB fully associative cache, 16 B block ⇒ Offset = 4 bits, Index = 0 bits, Tag = 28 bits.',
    gatePatterns: ['Calculate Tag/Index/Offset bits and total tag memory size.', 'Simulate LRU / FIFO / Optimal replacement on a reference string.'],
    keyTakeaways: ['Tag bits are NOT counted in "Cache Data Size" (e.g. 64 KB cache means 64 KB of data, plus extra tag bits).'],
    conceptTitle: 'Effect of Associativity on Tag Size',
    shortExplanation: 'Doubling associativity halves the number of sets, reducing Index by 1 bit and increasing Tag by 1 bit.',
    reasoning: 'Total Tag + Index bits remain constant (= Address_bits − Offset_bits) for a fixed cache & block size.',
    steps: ['1. Compute Offset = log₂(Block_Size).', '2. Compute Sets = Cache_Size / (Block_Size · k).', '3. Tag = Addr − log₂(Sets) − Offset.'],
    edgeCases: ['VIPT (Virtually Indexed Physically Tagged) caches require Index + Offset ≤ Page_Offset_bits for alias-free lookup.'],
    related: ['TLB', 'Virtual Memory'],
  }),

  'secondary-storage-io': makeNote({
    title: 'Secondary Storage and I/O',
    overview:
      'Covers magnetic disk geometry (tracks, sectors, rotational latency, seek time), DMA data transfer, and interrupt-driven vs programmed I/O.',
    definitions: [
      { term: 'Average Rotational Latency', definition: 'Half the time for one full disk revolution: 0.5 × (60 / RPM) seconds.' },
      { term: 'DMA (Direct Memory Access)', definition: 'Transfers blocks directly between I/O device and RAM without CPU intervention per word.' },
    ],
    formulasAndRules: [
      'Disk Access Time = Seek_Time + Avg_Rotational_Latency + Transfer_Time.',
      'CPU overhead % in Cycle-Stealing DMA = (DMA_transfer_rate / Memory_bus_bandwidth) × 100.',
    ],
    properties: [
      'Interrupt-driven I/O eliminates busy-waiting (polling).',
    ],
    exampleContent: 'At 6000 RPM (100 rev/s ⇒ 10 ms/rev), average rotational latency = 5 ms.',
    gatePatterns: ['Compute disk transfer time or total CPU cycles stolen by DMA.', 'Compare polling vs interrupt overhead.'],
    keyTakeaways: ['Always check whether DMA transfers in bytes or words, and whether burst mode or cycle-stealing is specified.'],
    conceptTitle: 'Cycle-Stealing vs Burst Mode DMA',
    shortExplanation: 'Cycle-stealing steals 1 memory cycle per word while CPU keeps running; burst mode locks the bus for the entire block.',
    reasoning: 'Burst mode maximizes I/O throughput at the cost of stalling the CPU during the burst.',
    steps: ['1. Find bytes/sec produced by I/O.', '2. Divide by bus width to get bus cycles needed per second.'],
    edgeCases: ['If CPU has a cache, CPU may continue executing cache hits while DMA uses the main memory bus.'],
    related: ['Disk Scheduling', 'Interrupts'],
  }),

  // 4. Programming and Data Structures
  'pointers-arrays-strings': makeNote({
    title: 'Pointers, Arrays, and Strings',
    overview:
      'C pointers store memory addresses and support scaled pointer arithmetic. GATE heavily tests 2D array decay (`int (*p)[N]`), string pointer manipulation, and `sizeof` behavior.',
    definitions: [
      { term: 'Array Decay', definition: 'In most expressions, an array `a` decays to a pointer to its first element `&a[0]`, EXCEPT inside `sizeof(a)` and `&a`.' },
    ],
    formulasAndRules: [
      'If `p` is of type `T *`, then `p + k` advances by `k * sizeof(T)` bytes.',
      '`a[i][j]` is equivalent to `*(*(a + i) + j)` = `*( (int *)a + i * COLS + j )`.',
      'Row-major address of `A[i][j]` (0-indexed, R×C): `Base + (i * C + j) * sizeof(elem)`.',
    ],
    properties: [
      '`p - q` (two pointers into the same array) yields the number of elements between them, NOT bytes.',
      'String literals like `"GATE"` reside in read-only memory; modifying them via `char *p` is undefined behavior, while `char s[] = "GATE"` is mutable on the stack.',
    ],
    exampleContent: 'For `int a[3][4]`, `a + 1` skips 4 ints (16 bytes), while `&a + 1` skips the entire 3×4 array (48 bytes).',
    gatePatterns: ['Trace pointer increments `*++p`, `++*p`, `*p++` in C.', 'Compute output of string/2D-array pointer puzzles.'],
    keyTakeaways: ['`*p++` dereferences `p` then increments `p`; `(*p)++` increments the value pointed to by `p`.'],
    conceptTitle: 'Difference between `a`, `&a`, and `a[0]` for a 2D Array `int a[3][4]`',
    shortExplanation: 'All three hold the same starting address, but their pointer types (and +1 step sizes) differ completely.',
    reasoning: 'C pointer arithmetic scales by the pointed-to type: `a[0]` points to an `int` (4B), `a` points to `int[4]` (16B), and `&a` points to `int[3][4]` (48B).',
    steps: ['1. `a[0] + 1` advances by 4 bytes.', '2. `a + 1` advances by 16 bytes.', '3. `&a + 1` advances by 48 bytes.'],
    edgeCases: ['`sizeof(a)` is 48, `sizeof(a[0])` is 16, `sizeof(*a[0])` is 4.'],
    related: ['Dynamic Memory Allocation', 'Function Pointers'],
  }),

  'recursion-scope-rules': makeNote({
    title: 'Recursion and Scope Rules',
    overview:
      'Covers tracing recursive C functions, static vs dynamic scoping, and parameter passing (call-by-value vs call-by-reference).',
    definitions: [
      { term: 'Static (Lexical) Scoping', definition: 'Non-local variables are resolved in the enclosing block where the function is DEFINED (used by C).' },
      { term: 'Dynamic Scoping', definition: 'Non-local variables are resolved in the most recent active caller on the call stack.' },
    ],
    formulasAndRules: [
      'In C, `static` local variables retain their value across recursive calls (shared single memory location).',
      'Total activation records on stack at max depth = recursion depth + 1.',
    ],
    properties: [
      'Tail recursion can be optimized by compilers into a loop using O(1) stack space.',
    ],
    exampleContent: 'If `static int x = 5;` is inside `f(n)`, every recursive call shares and mutates the exact same `x`.',
    gatePatterns: ['Trace the exact printed output of a recursive C function (especially with `static` variables).', 'Compare output under static vs dynamic scoping.'],
    keyTakeaways: ['Draw the recursion tree and mark pre-order vs post-order `printf` statements carefully!'],
    conceptTitle: 'Static Local Variables inside Recursive Functions',
    shortExplanation: 'A `static` local variable is initialized once at program startup and shared across all recursive calls.',
    reasoning: 'Unlike automatic stack variables (which get a fresh copy per stack frame), `static` variables live in the data/BSS segment.',
    steps: ['1. Separate stack-frame parameters from `static` variables.', '2. Update the single `static` variable in execution order.'],
    edgeCases: ['If `x` is modified before the recursive return, all unwinding frames see the final modified value of `x`.'],
    related: ['Activation Records', 'Call Stack'],
  }),

  'stacks-queues-linked-lists': makeNote({
    title: 'Stacks, Queues, and Linked Lists',
    overview:
      'Linear data structures supporting LIFO (stack), FIFO (queue), and dynamic node linking. GATE tests Catalan numbers for stack permutations, infix/postfix, and circular queue conditions.',
    definitions: [
      { term: 'Catalan Number C_n', definition: 'Number of distinct stack-sortable permutations of n elements = C(2n, n) / (n + 1).' },
    ],
    formulasAndRules: [
      'A permutation is stack-realizable iff it avoids the 3-1-2 pattern (for any i < j < k, cannot have p_k < p_i < p_j? Wait: cannot pop high, then low, then middle: 3..1..2!).',
      'Circular Queue of size N: Full when `(rear + 1) % N == front`; Empty when `front == rear` (or count == 0).',
      'Implementing a Queue using 2 Stacks: amortized O(1) per enqueue/dequeue.',
    ],
    properties: [
      'Reversing a singly linked list takes O(n) time and O(1) extra space.',
    ],
    exampleContent: 'Number of stack permutations of 4 elements = C(8,4)/5 = 70/5 = 14.',
    gatePatterns: ['Check which output sequence is NOT possible from a stack.', 'Evaluate postfix/prefix expressions or trace linked list pointer swaps.'],
    keyTakeaways: ['In stack permutations, once a number X is pushed and popped, all smaller unpopped numbers MUST exit in strictly descending order.'],
    conceptTitle: 'Why is 3-1-2 Impossible in Stack Permutations?',
    shortExplanation: 'If 3 is popped first, 1 and 2 must both already be on the stack with 2 above 1, so 2 must be popped before 1.',
    reasoning: 'Inputs arrive in order 1, 2, 3. To pop 3 first, 1 and 2 were pushed before 3, making 2 closer to the top than 1.',
    steps: ['1. Pick any element x in the output.', '2. All elements < x appearing after x must be in decreasing order.'],
    edgeCases: ['Circular doubly linked list insertion/deletion at head/tail takes O(1).'],
    related: ['Expression Trees', 'Catalan Numbers'],
  }),

  'binary-trees-bst-avl': makeNote({
    title: 'Binary Trees, BST, and AVL Trees',
    overview:
      'Hierarchical trees with at most 2 children per node. GATE tests traversal reconstruction, BST properties, and AVL tree height/rotations.',
    definitions: [
      { term: 'AVL Tree', definition: 'Height-balanced BST where |height(L) − height(R)| ≤ 1 at every node.' },
    ],
    formulasAndRules: [
      'Minimum nodes in an AVL tree of height h: N(h) = N(h−1) + N(h−2) + 1 (N(0)=1, N(1)=2) ⇒ h = O(log n).',
      'In a non-empty full/strict binary tree (0 or 2 children): Leaves = Internal_nodes + 1.',
      'Preorder + Inorder (or Postorder + Inorder) uniquely determines a binary tree (with distinct keys).',
    ],
    properties: [
      'Inorder traversal of any BST produces keys in strictly sorted (non-decreasing) order.',
    ],
    exampleContent: 'Minimum nodes in an AVL tree of height 4 (root at height 4, leaf at 0) = N(4) = 12.',
    gatePatterns: ['Find minimum/maximum nodes in an AVL tree of height h.', 'Reconstruct postorder from preorder & inorder.', 'Verify valid BST search sequences.'],
    keyTakeaways: ['Always check whether tree height is defined as 0 or 1 for a single-node tree in the question!'],
    conceptTitle: 'Valid BST Search Sequences',
    shortExplanation: 'Every step in a BST search path narrows the valid interval (low, high) for all subsequent keys in the sequence.',
    reasoning: 'Moving left from x sets upper bound < x; moving right sets lower bound > x.',
    steps: ['1. Start with (−∞, +∞).', '2. At each key k, verify k ∈ (low, high).', '3. Update low or high based on target comparison.'],
    edgeCases: ['Preorder + Postorder alone does NOT uniquely determine a general binary tree (only full binary trees).'],
    related: ['B+ Trees', 'Red-Black Trees'],
  }),

  'heaps-hashing': makeNote({
    title: 'Heaps and Hashing',
    overview:
      'Binary heaps implement priority queues in O(log n) using arrays; hash tables provide O(1) average lookup with collision resolution.',
    definitions: [
      { term: 'Binary Min-Heap', definition: 'Complete binary tree where parent ≤ children; array children of i (0-indexed) are 2i+1 and 2i+2.' },
    ],
    formulasAndRules: [
      'Building a heap (`buildHeap`) on n elements takes O(n) time (NOT O(n log n)).',
      'Max element in a min-heap of n elements MUST be in the leaves (indices ⌊n/2⌋ to n−1).',
      'Load factor α = n / m. Expected unsuccessful search in chaining = 1 + α.',
    ],
    properties: [
      'Double hashing avoids both primary and secondary clustering.',
    ],
    exampleContent: 'Finding the maximum in a 1023-element min-heap requires checking all 512 leaves ⇒ 511 comparisons.',
    gatePatterns: ['Trace heapify / insert / delete-min on an array.', 'Simulate linear/quadratic probing or double hashing.'],
    keyTakeaways: ['`buildHeap` is O(n) because most nodes are near the bottom and sift down very few levels.'],
    conceptTitle: 'Why is Build-Heap O(n) instead of O(n log n)?',
    shortExplanation: 'Half the nodes are leaves (0 work), a quarter sift at most 1 level, and only 1 root sifts log n levels.',
    reasoning: 'Summing work across heights ∑ (n / 2^(h+1)) · h converges to O(n).',
    steps: ['1. Start from last non-leaf ⌊n/2⌋ − 1 down to 0.', '2. Sift down each node.'],
    edgeCases: ['Inserting n elements one-by-one into an empty heap IS O(n log n) in worst case.'],
    related: ['Heapsort', 'Priority Queues'],
  }),

  // 5. Algorithms
  'asymptotic-complexity-recurrences': makeNote({
    title: 'Asymptotic Complexity and Recurrences',
    overview:
      'Big-O, Ω, Θ, o, ω notations compare function growth rates; Master Theorem and recursion trees solve divide-and-conquer recurrences.',
    definitions: [
      { term: 'Master Theorem', definition: 'For T(n) = aT(n/b) + f(n), compare f(n) against n^(log_b a).' },
    ],
    formulasAndRules: [
      'Case 1: f(n) = O(n^(log_b a − ε)) ⇒ T(n) = Θ(n^(log_b a)).',
      'Case 2: f(n) = Θ(n^(log_b a) log^k n) ⇒ T(n) = Θ(n^(log_b a) log^(k+1) n).',
      'Case 3: f(n) = Ω(n^(log_b a + ε)) + regularity ⇒ T(n) = Θ(f(n)).',
    ],
    properties: [
      'Growth order: 1 < log log n < log n < n^ε < n < n log n < n² < 2^n < n! < n^n.',
    ],
    exampleContent: 'T(n) = 2T(n/2) + n log n falls in Master Theorem Case 2 (k = 1) ⇒ Θ(n log² n).',
    gatePatterns: ['Rank functions by asymptotic growth.', 'Solve recurrences like T(n) = T(√n) + 1 using substitution m = log n.'],
    keyTakeaways: ['Master Theorem does NOT apply when a is not constant or f(n) is not polynomially separated (except Case 2 log^k n).'],
    conceptTitle: 'Solving T(n) = T(√n) + c',
    shortExplanation: 'Substitute n = 2^m so √n = 2^(m/2), turning it into S(m) = S(m/2) + c = Θ(log m) = Θ(log log n).',
    reasoning: 'Repeatedly taking square roots halves the exponent log₂ n at each step.',
    steps: ['1. Let m = log₂ n.', '2. Rewrite T(2^m) = T(2^(m/2)) + c.', '3. Apply Master Theorem to S(m).'],
    edgeCases: ['Check base case T(2) = O(1).'],
    related: ['Recursion Trees', 'Amortized Analysis'],
  }),

  'searching-sorting-algorithms': makeNote({
    title: 'Searching and Sorting Algorithms',
    overview:
      'Covers comparison-based sorting (Quicksort, Mergesort, Heapsort, Insertion Sort), linear-time sorts (Counting/Radix), and Ω(n log n) lower bounds.',
    definitions: [
      { term: 'Stable Sort', definition: 'Preserves the relative order of equal keys (Mergesort, Insertion, Counting).' },
      { term: 'In-Place Sort', definition: 'Uses O(1) or O(log n) auxiliary space (Quicksort, Heapsort, Insertion).' },
    ],
    formulasAndRules: [
      'Any comparison sort requires Ω(n log n) comparisons in the worst case (decision tree has n! leaves ⇒ height ≥ log₂(n!)).',
      'Quicksort: Avg O(n log n), Worst O(n²) (when array is already sorted with first/last pivot).',
      'Randomized Quicksort or median-of-medians pivot guarantees O(n log n) worst-case.',
    ],
    properties: [
      'Insertion sort runs in O(n + I) where I is the number of inversions (great for nearly sorted arrays).',
    ],
    exampleContent: 'Mergesort is stable and O(n log n) worst-case, but requires O(n) extra space.',
    gatePatterns: ['Compare best/avg/worst time, space, and stability of sorting algorithms.', 'Count swaps or comparisons for a given input.'],
    keyTakeaways: ['Mergesort is optimal for linked lists (O(1) extra space) and external sorting.'],
    conceptTitle: 'Why is Quicksort Faster in Practice than Mergesort?',
    shortExplanation: 'Quicksort is in-place with great cache locality and small inner-loop constants, avoiding O(n) array allocations.',
    reasoning: 'Sequential scanning during Partition hits L1/L2 cache lines efficiently.',
    steps: ['1. Partition rearranges around pivot in-place.', '2. Recurse on smaller/larger halves.'],
    edgeCases: ['With all elements equal, naive Lomuto/Hoare partition can behave differently — Hoare splits evenly!'],
    related: ['Order Statistics', 'Inversions'],
  }),

  'greedy-dynamic-programming': makeNote({
    title: 'Greedy and Dynamic Programming',
    overview:
      'Greedy makes locally optimal choices (Huffman, Fractional Knapsack, Activity Selection); DP solves overlapping subproblems bottom-up/memoized (0/1 Knapsack, LCS, MCM).',
    definitions: [
      { term: 'Optimal Substructure', definition: 'Optimal solution to a problem contains optimal solutions to its subproblems.' },
    ],
    formulasAndRules: [
      'Huffman Coding: O(n log n) using a min-heap; produces an optimal prefix-free binary code.',
      'Matrix Chain Multiplication (MCM) of n matrices: O(n³) time, O(n²) space.',
      'LCS of lengths m, n: O(mn) time; 0/1 Knapsack of capacity W: O(nW) pseudo-polynomial time.',
    ],
    properties: [
      '0/1 Knapsack cannot be solved greedily; Fractional Knapsack CAN (sort by value/weight).',
    ],
    exampleContent: 'For matrices 10×20, 20×30, 30×40: ((A1 A2) A3) costs 10·20·30 + 10·30·40 = 18,000 scalar multiplications.',
    gatePatterns: ['Compute Huffman code length or optimal MCM cost.', 'Trace DP table for LCS / Subset Sum / Knapsack.'],
    keyTakeaways: ['In Huffman coding, if frequencies are sorted, a 2-queue approach runs in O(n) time.'],
    conceptTitle: 'Greedy vs Dynamic Programming',
    shortExplanation: 'Greedy commits to one choice before solving subproblems; DP evaluates all choices and picks the best.',
    reasoning: 'Greedy works only when the "greedy-choice property" holds (e.g., Activity Selection sorted by finish time).',
    steps: ['1. Check if overlapping subproblems exist.', '2. Test a counterexample for greedy; if one exists, use DP.'],
    edgeCases: ['Coin change is greedy for canonical coin systems (1, 5, 10, 25) but needs DP in general (1, 3, 4 for 6).'],
    related: ['Spanning Trees', 'Shortest Paths'],
  }),

  'bfs-dfs-topological-sort': makeNote({
    title: 'BFS, DFS, and Topological Sort',
    overview:
      'Graph traversals in O(V + E) time. BFS finds unweighted shortest paths; DFS classifies edges (tree, back, forward, cross) and finds SCCs and topological orders.',
    definitions: [
      { term: 'Back Edge', definition: 'Edge (u, v) in DFS where v is an ancestor of u; exists iff the graph has a cycle.' },
    ],
    formulasAndRules: [
      'In an undirected graph, DFS has ONLY tree edges and back edges (no forward or cross edges).',
      'Topological sort exists iff the directed graph is a DAG.',
      'Tarjan / Kosaraju finds Strongly Connected Components (SCCs) in O(V + E).',
    ],
    properties: [
      'BFS on an undirected graph has no back edges; every non-tree edge connects vertices at the same level or adjacent levels.',
    ],
    exampleContent: 'A DAG with n vertices has at least 1 topological order and at most n! (if edgeless).',
    gatePatterns: ['Identify valid BFS/DFS traversal orders or topological sorts.', 'Classify edges in a directed DFS tree.'],
    keyTakeaways: ['Cycle in directed graph ⇔ Back edge in DFS.'],
    conceptTitle: 'Why do Undirected Graphs Have No Cross Edges in DFS?',
    shortExplanation: 'If u and v are connected, whichever is visited first cannot finish until the other is explored as its descendant.',
    reasoning: 'Undirected edges are bidirectional, so any edge from u to an unvisited or active v must make v a descendant or ancestor.',
    steps: ['1. Start DFS at u.', '2. Explore all neighbors before finishing u.'],
    edgeCases: ['Disconnected graphs require an outer loop over all vertices (forming a DFS forest).'],
    related: ['Articulation Points', 'Bridges'],
  }),

  'shortest-paths-mst': makeNote({
    title: 'Shortest Paths and MST',
    overview:
      'Covers Prim’s and Kruskal’s MST algorithms, Dijkstra’s single-source shortest path (non-negative weights), Bellman-Ford (negative weights), and Floyd-Warshall (all-pairs).',
    definitions: [
      { term: 'Cut Property', definition: 'The minimum-weight edge crossing any cut of G belongs to some MST (unique if weights are distinct).' },
    ],
    formulasAndRules: [
      'Kruskal: O(E log E); Prim (binary heap): O((V + E) log V).',
      'Dijkstra (binary heap): O((V + E) log V) — fails with negative edge weights.',
      'Bellman-Ford: O(VE) — detects negative-weight cycles.',
      'Floyd-Warshall: O(V³) — all-pairs shortest paths.',
    ],
    properties: [
      'If all edge weights in G are distinct, the MST is UNIQUE.',
      'Adding a constant c to every edge weight can change shortest paths (if path lengths differ in edge count), but NEVER changes the MST!',
    ],
    exampleContent: 'Adding +10 to all edges keeps the MST identical because every spanning tree has V−1 edges, adding 10(V−1) to all.',
    gatePatterns: ['Count distinct MSTs in a graph with repeated weights.', 'Trace Dijkstra vs Bellman-Ford on negative edges.'],
    keyTakeaways: ['Increasing all edge weights by a constant preserves MSTs, NOT shortest paths.'],
    conceptTitle: 'Why Does Dijkstra Fail on Negative Edges?',
    shortExplanation: 'Dijkstra greedily finalizes the closest unvisited vertex assuming future paths cannot shrink its distance.',
    reasoning: 'With negative edges, a longer path through another unvisited vertex can later reduce the distance to an already-finalized vertex.',
    steps: ['1. Use Bellman-Ford when negative edges exist.', '2. Run V−1 relaxations; a V-th relaxation indicates a negative cycle.'],
    edgeCases: ['A single negative edge from the source only does not break Dijkstra if no negative cycles exist? Wait: still can if another path goes through a negative edge to an earlier-popped node.'],
    related: ['Union-Find', 'DAG Shortest Path'],
  }),

  // 6. Theory of Computation
  'dfa-nfa-regex': makeNote({
    title: 'DFA, NFA, and Regular Expressions',
    overview:
      'Regular languages are recognized by DFA/NFA and described by regular expressions. GATE tests minimum DFA states, Myhill-Nerode theorem, and closure properties.',
    definitions: [
      { term: 'Myhill-Nerode Theorem', definition: 'Minimum states in a DFA for L equals the number of equivalence classes of indistinguishability (≡_L).' },
    ],
    formulasAndRules: [
      'An n-state NFA can require up to 2^n states in an equivalent DFA.',
      'Regular languages are closed under Union, Intersection, Complement, Concatenation, Kleene Star, Reversal, and Homomorphism.',
      'Pumping Lemma: Used ONLY to prove a language is NOT regular.',
    ],
    properties: [
      'Every finite language is regular.',
      'To complement a DFA, swap accepting and non-accepting states (make sure DFA is complete!).',
    ],
    exampleContent: 'Binary strings divisible by 5 require a minimum of 5 DFA states (remainders 0, 1, 2, 3, 4).',
    gatePatterns: ['Find minimum number of states in a DFA.', 'Convert between DFA and Regular Expression.'],
    keyTakeaways: ['Never complement an NFA by just swapping final/non-final states—convert to a complete DFA first!'],
    conceptTitle: 'Myhill-Nerode State Minimization',
    shortExplanation: 'Two prefixes x and y are distinguishable if some suffix z puts xz ∈ L and yz ∉ L (or vice versa).',
    reasoning: 'Distinguishable prefixes cannot share the same DFA state because the same future input z must lead to different outcomes.',
    steps: ['1. Find pairwise distinguishable strings.', '2. Each equivalence class needs 1 state.'],
    edgeCases: ['Remember to include a dead/trap state when counting complete DFA states if needed.'],
    related: ['Arden’s Theorem', 'Pumping Lemma'],
  }),

  'cfg-pushdown-automata': makeNote({
    title: 'CFG and Pushdown Automata',
    overview:
      'Context-Free Grammars (CFGs) and Pushdown Automata (PDAs) define Context-Free Languages (CFLs). GATE tests ambiguity, CNF, DPDA vs NPDA, and closure properties.',
    definitions: [
      { term: 'Ambiguous Grammar', definition: 'A CFG that generates at least one string with two or more distinct parse trees.' },
    ],
    formulasAndRules: [
      'CFLs are closed under Union, Concatenation, Star, Reversal — NOT closed under Intersection or Complement!',
      'DCFLs (accepted by DPDA) ARE closed under Complement, but NOT under Union or Intersection.',
      'CFL ∩ Regular = CFL (always regular-intersection closed!).',
    ],
    properties: [
      'NPDA is strictly more powerful than DPDA (e.g., even-length palindromes {ww^R} require NPDA).',
      'In Chomsky Normal Form (A → BC | a), deriving a string of length n takes exactly 2n − 1 steps.',
    ],
    exampleContent: '{a^n b^n c^n | n ≥ 0} is NOT context-free, while {a^n b^n c^m} IS context-free.',
    gatePatterns: ['Classify languages as Regular, DCFL, CFL, or non-CFL.', 'Test closure properties of CFL and DCFL.'],
    keyTakeaways: ['CFL ∩ Regular is ALWAYS CFL—a favorite GATE trick to prove non-CFLs by intersecting with a regular set!'],
    conceptTitle: 'Why is NPDA Strictly More Powerful than DPDA?',
    shortExplanation: 'A DPDA cannot guess the midpoint of a palindrome ww^R without a center marker, whereas an NPDA can.',
    reasoning: 'Without knowing where w ends and w^R begins, a deterministic machine cannot decide when to switch from pushing to popping.',
    steps: ['1. {w c w^R} has a center marker c ⇒ DCFL.', '2. {w w^R} has no marker ⇒ CFL, not DCFL.'],
    edgeCases: ['Inherently ambiguous CFLs have NO unambiguous CFG.'],
    related: ['CYK Algorithm', 'Pumping Lemma for CFL'],
  }),

  'turing-machines-re-sets': makeNote({
    title: 'Turing Machines and Recursively Enumerable Sets',
    overview:
      'Turing Machines recognize Recursively Enumerable (RE) languages and decide Recursive (decidable) languages.',
    definitions: [
      { term: 'Recursive (Decidable)', definition: 'TM halts (accept or reject) on EVERY input.' },
      { term: 'Recursively Enumerable (RE)', definition: 'TM halts and accepts strings in L, may loop forever on strings not in L.' },
    ],
    formulasAndRules: [
      'L is Recursive iff BOTH L and L\' (complement) are RE.',
      'Recursive languages are closed under Union, Intersection, Complement, Concatenation, Star.',
      'RE languages are closed under Union, Intersection, Concatenation, Star — NOT under Complement!',
    ],
    properties: [
      'Multi-tape, non-deterministic, and single-tape TMs all have identical computational power.',
    ],
    exampleContent: 'A_TM = {⟨M, w⟩ | M accepts w} is RE but NOT Recursive (its complement is not RE).',
    gatePatterns: ['Determine closure properties of Recursive and RE languages.', 'Apply "L and L\' are RE ⇔ L is Recursive".'],
    keyTakeaways: ['Countable vs Uncountable: There are countably many TMs (|ℕ|) but uncountably many languages (2^ℕ), so non-RE languages exist.'],
    conceptTitle: 'Why is L Recursive iff Both L and L\' are RE?',
    shortExplanation: 'Run the recognizer for L and the recognizer for L\' in parallel (dovetailing); one of them MUST halt and accept.',
    reasoning: 'Every string x is in either L or L\', so simulating both machines step-by-step guarantees termination.',
    steps: ['1. Simulate M_L and M_{L\'} alternating 1 step each.', '2. If M_L accepts, accept; if M_{L\'} accepts, reject.'],
    edgeCases: ['If only L is RE, M_L may loop forever when x ∉ L.'],
    related: ['Universal Turing Machine', 'Reductions'],
  }),

  'undecidability-rices-theorem': makeNote({
    title: 'Undecidability and Rice’s Theorem',
    overview:
      'Identifies problems that no algorithm can solve for all inputs. Rice’s Theorem makes any non-trivial semantic property of RE languages undecidable.',
    definitions: [
      { term: 'Rice’s Theorem', definition: 'Every non-trivial property of the language L(M) recognized by a TM M is undecidable.' },
    ],
    formulasAndRules: [
      'Undecidable for TMs: Halting (HALT_TM), Acceptance (A_TM), Emptiness (E_TM), Equivalence (EQ_TM), Regularity of L(M).',
      'Undecidable for CFGs: Ambiguity, Equivalence (L(G1)=L(G2)), Universality (L(G)=Σ*).',
      'Decidable for CFGs: Membership, Emptiness, Finiteness.',
      'Decidable for DFAs: Membership, Emptiness, Finiteness, Equivalence.',
    ],
    properties: [
      'Bounded-step TM properties (e.g., "M takes > 2021 steps") ARE decidable because only finite input prefixes matter!',
    ],
    exampleContent: 'Checking if a CFG is ambiguous is undecidable, while checking if a CFG is empty is decidable.',
    gatePatterns: ['Classify problems on DFAs, CFGs, and TMs as Decidable vs Undecidable.', 'Spot syntactic vs semantic TM properties.'],
    keyTakeaways: ['Rice’s Theorem applies ONLY to semantic properties of L(M), NOT syntactic properties of M (like "M has 5 states").'],
    conceptTitle: 'Syntactic vs Semantic Properties of Turing Machines',
    shortExplanation: 'Syntactic properties depend on M’s description (states, transitions) and are decidable; semantic properties depend on L(M) and are undecidable if non-trivial.',
    reasoning: 'By inspecting M’s encoding, we can count states or steps in finite time, whereas predicting L(M) requires solving the Halting Problem.',
    steps: ['1. Check if two TMs with the same L(M) must always agree on the property.', '2. If yes and it’s non-trivial ⇒ Undecidable by Rice’s Theorem.'],
    edgeCases: ['Post Correspondence Problem (PCP) is undecidable over |Σ| ≥ 2, decidable over |Σ| = 1.'],
    related: ['Halting Problem', 'Mapping Reduction'],
  }),

  // 7. Compiler Design
  'lexical-top-down-parsing': makeNote({
    title: 'Lexical Analysis and Top-Down Parsing',
    overview:
      'Lexical analysis tokenizes source code using longest-match + rule priority; LL(1) top-down parsing uses FIRST and FOLLOW sets to build a deterministic predictive table.',
    definitions: [
      { term: 'LL(1) Grammar', definition: 'Left-to-right scan, Leftmost derivation, 1-token lookahead; must be unambiguous, left-factored, and free of left recursion.' },
    ],
    formulasAndRules: [
      'Eliminate immediate left recursion A → Aα | β by: A → βA\', A\' → αA\' | ε.',
      'LL(1) table entry M[A, a]: add A → α for each a ∈ FIRST(α); if ε ∈ FIRST(α), add A → α for each b ∈ FOLLOW(A).',
    ],
    properties: [
      'No left-recursive or ambiguous grammar can ever be LL(1).',
    ],
    exampleContent: 'In C, `a+++++b` is tokenized greedily (longest match) as `a ++ ++ + b`, causing a syntax error.',
    gatePatterns: ['Compute FIRST and FOLLOW sets.', 'Fill in missing entries of an LL(1) parsing table.'],
    keyTakeaways: ['FOLLOW sets NEVER contain ε; only FIRST sets can contain ε.'],
    conceptTitle: 'Why Can’t Left-Recursive Grammars Be LL(1)?',
    shortExplanation: 'A top-down parser expanding A → Aα immediately loops infinitely without consuming any input token.',
    reasoning: 'Because A appears at the leftmost position of its own production, predictive expansion keeps choosing A → Aα forever.',
    steps: ['1. Check for A ⇒+ Aα.', '2. Rewrite using right-recursive helper A\'.'],
    edgeCases: ['Indirect left recursion (A → Bα, B → Aβ) must also be eliminated.'],
    related: ['Recursive Descent', 'Left Factoring'],
  }),

  'bottom-up-parsing': makeNote({
    title: 'Bottom-Up Parsing (LR, SLR, LALR)',
    overview:
      'Shift-reduce parsers construct a rightmost derivation in reverse. GATE tests the power hierarchy and shift-reduce / reduce-reduce conflicts.',
    definitions: [
      { term: 'LR(0) / SLR(1) / LALR(1) / CLR(1)', definition: 'Increasingly powerful deterministic bottom-up parsers.' },
    ],
    formulasAndRules: [
      'Grammar power hierarchy: LL(1) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1) (and LR(0) ⊂ SLR(1)).',
      'LALR(1) has the exact same number of states as LR(0)/SLR(1), obtained by merging CLR(1) states with identical LR(0) cores.',
    ],
    properties: [
      'SLR(1) places reductions A → α only on FOLLOW(A), whereas LR(0) reduces on ALL terminals.',
      'Merging CLR(1) states in LALR(1) can introduce Reduce-Reduce conflicts, NEVER Shift-Reduce conflicts.',
    ],
    exampleContent: 'SLR(1) < LALR(1) < CLR(1): every SLR(1) grammar is LALR(1), and every LALR(1) grammar is CLR(1).',
    gatePatterns: ['Compare state counts and conflict types among LR(0), SLR(1), LALR(1), CLR(1).', 'Count LR(0) items or conflicts in a small grammar.'],
    keyTakeaways: ['LALR(1) merging can ONLY create R-R conflicts, never S-R conflicts!'],
    conceptTitle: 'Why Can LALR(1) Create Reduce-Reduce Conflicts?',
    shortExplanation: 'Merging two CLR(1) states unions their lookahead sets, which can make two distinct reductions overlap on the same lookahead.',
    reasoning: 'If state 1 reduces A → α on {a} and B → β on {b}, and state 2 reverses them, merging makes both reduce on {a, b}.',
    steps: ['1. Check if two states have identical LR(0) cores.', '2. Union lookaheads and check for overlapping reductions.'],
    edgeCases: ['Operator precedence grammars can parse some ambiguous expressions cleanly.'],
    related: ['Viable Prefixes', 'Handle Pruning'],
  }),

  'syntax-directed-translation': makeNote({
    title: 'Syntax-Directed Translation',
    overview:
      'Attaches semantic rules (attributes) to grammar productions. GATE tests S-attributed vs L-attributed definitions and evaluation orders.',
    definitions: [
      { term: 'S-Attributed SDD', definition: 'Uses ONLY synthesized attributes (computed bottom-up during LR parsing).' },
      { term: 'L-Attributed SDD', definition: 'Uses synthesized attributes and inherited attributes depending ONLY on parent or left siblings (computed in a single left-to-right DFS).' },
    ],
    formulasAndRules: [
      'Every S-attributed definition is also L-attributed.',
    ],
    properties: [
      'Synthesized attributes depend only on children; inherited attributes depend on parent and/or siblings.',
    ],
    exampleContent: 'In `A → B C`, `C.i = B.s` is L-attributed (left-to-right), while `B.i = C.s` is NOT L-attributed.',
    gatePatterns: ['Trace the printed output or computed value of an SDT on an expression.', 'Classify SDT as S-attributed or L-attributed.'],
    keyTakeaways: ['Draw the annotated parse tree and evaluate bottom-up / DFS according to semantic action placement.'],
    conceptTitle: 'S-Attributed vs L-Attributed in Parsing',
    shortExplanation: 'S-attributed works directly with bottom-up LR parsers; L-attributed works with top-down LL parsers in one left-to-right pass.',
    reasoning: 'Bottom-up LR parsers reduce children before parents, naturally computing synthesized attributes.',
    steps: ['1. Check if any inherited attribute exists.', '2. If yes, check that no attribute depends on a right sibling.'],
    edgeCases: ['Post-order print actions in an SDT emit Reverse Polish (postfix) notation.'],
    related: ['Parse Trees', 'Type Checking'],
  }),

  'intermediate-code-liveness': makeNote({
    title: 'Intermediate Code, SSA, and Liveness',
    overview:
      'Covers Three-Address Code (TAC), Static Single Assignment (SSA), Basic Blocks, Control Flow Graphs (CFGs), and Liveness Analysis for register allocation.',
    definitions: [
      { term: 'Basic Block', definition: 'Maximal straight-line sequence of instructions with 1 entry (leader) and 1 exit.' },
      { term: 'SSA Form', definition: 'Every variable is assigned exactly once; φ (phi) functions merge values at control-flow joins.' },
      { term: 'Live Variable', definition: 'A variable v is live at point p if its current value may be read along some path from p before being overwritten.' },
    ],
    formulasAndRules: [
      'Liveness Dataflow Equations (Backward): OUT[B] = ⋃_{S ∈ succ(B)} IN[S]; IN[B] = use[B] ∪ (OUT[B] − def[B]).',
      'Minimum registers needed = chromatic number of the interference graph (variables live simultaneously cannot share a register).',
    ],
    properties: [
      'Dead code elimination removes assignments to variables that are NOT live immediately after the assignment.',
    ],
    exampleContent: 'If a, b, c are all live at the same program point, at least 3 registers are needed.',
    gatePatterns: ['Count basic blocks or leaders in TAC.', 'Compute live-in/live-out sets and minimum registers needed.', 'Count φ-nodes in SSA.'],
    keyTakeaways: ['Liveness flows BACKWARD in the CFG; Reaching Definitions flow FORWARD.'],
    conceptTitle: 'Computing Minimum Registers via Liveness',
    shortExplanation: 'Two variables interfere if one is live at the definition of the other; the interference graph’s chromatic number gives min registers.',
    reasoning: 'Simultaneously live variables must hold distinct values at the same time and cannot occupy the same register.',
    steps: ['1. Compute IN/OUT sets backward.', '2. Build interference edges between co-live variables.', '3. Find clique/chromatic number.'],
    edgeCases: ['Recomputing dead variables or algebraic simplifications can reduce live ranges.'],
    related: ['Loop Optimization', 'DAG Representation'],
  }),

  // 8. Operating Systems
  'processes-threads-scheduling': makeNote({
    title: 'Processes, Threads, and CPU Scheduling',
    overview:
      'Covers process states, `fork()` trees, user vs kernel threads, and CPU scheduling algorithms (FCFS, SJF, SRTF, Round Robin, Priority).',
    definitions: [
      { term: 'Turnaround Time (TAT)', definition: 'Completion_Time − Arrival_Time.' },
      { term: 'Waiting Time (WT)', definition: 'Turnaround_Time − Burst_Time.' },
    ],
    formulasAndRules: [
      'n consecutive `fork()` calls create 2^n total processes (2^n − 1 child processes).',
      'SRTF (preemptive SJF) minimizes average waiting time among all scheduling algorithms.',
    ],
    properties: [
      'Threads in the same process share code, data, and heap/open files, but have their own registers and stack.',
      'FCFS can suffer from the Convoy Effect; Priority scheduling can cause Starvation (solved by Aging).',
    ],
    exampleContent: '5 sequential `fork()` calls create 2⁵ − 1 = 31 child processes.',
    gatePatterns: ['Compute avg TAT/WT using Gantt charts for SRTF or Round Robin.', 'Count processes created by `fork()` expressions like `fork() && fork()`.'],
    keyTakeaways: ['In `fork()`: returns 0 to child, > 0 (child PID) to parent! Remember short-circuiting in `&&` and `||`.'],
    conceptTitle: 'Short-Circuiting with `fork()` in C',
    shortExplanation: '`fork() && fork()` only executes the second `fork()` in the parent (where the first `fork()` returned non-zero).',
    reasoning: 'In the child, the first `fork()` returns 0, making `&&` short-circuit immediately without calling the second `fork()`.',
    steps: ['1. Draw parent/child branches at each `fork()`.', '2. Track return values: 0 for child, >0 for parent.'],
    edgeCases: ['Buffered `printf` without `\\n` before `fork()` gets duplicated into the child buffer!'],
    related: ['Context Switch', 'IPC'],
  }),

  'semaphores-deadlocks': makeNote({
    title: 'Semaphores, Mutexes, and Deadlocks',
    overview:
      'Synchronization primitives prevent race conditions; deadlocks occur when 4 Coffman conditions hold simultaneously.',
    definitions: [
      { term: 'Counting Semaphore', definition: 'Wait(S): S--; if S < 0 block. Signal(S): S++; if S ≤ 0 wake one process.' },
      { term: '4 Coffman Conditions', definition: 'Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.' },
    ],
    formulasAndRules: [
      'With n processes each needing max k instances of a single resource type, min instances to guarantee deadlock-freedom = n(k − 1) + 1.',
      'Binary semaphore / mutex enforces mutual exclusion; condition variables avoid busy-waiting.',
    ],
    properties: [
      'Banker’s algorithm checks for a Safe Sequence (avoidance), not detection.',
    ],
    exampleContent: '3 processes each needing max 4 tape drives: min drives to avoid deadlock = 3(4−1) + 1 = 10.',
    gatePatterns: ['Trace semaphore values or find race conditions in `P(S)`/`V(S)` orderings.', 'Find min resources to prevent deadlock / run Banker’s safety check.'],
    keyTakeaways: ['Acquiring locks in a global fixed order breaks Circular Wait and prevents deadlock.'],
    conceptTitle: 'Why Must Mutex Lock Come Inside or Outside?',
    shortExplanation: 'Acquiring a full/empty counting semaphore AFTER acquiring the mutex causes deadlock if the buffer is full/empty.',
    reasoning: 'A producer holding the mutex while sleeping on `empty` prevents the consumer from ever entering to signal `empty`.',
    steps: ['1. Always wait on resource counting semaphores (`empty`/`full`) BEFORE acquiring `mutex`.'],
    edgeCases: ['Peterson’s solution works for 2 processes on sequentially consistent memory.'],
    related: ['Readers-Writers', 'Dining Philosophers'],
  }),

  'paging-segmentation-tlb': makeNote({
    title: 'Paging, Segmentation, and TLB',
    overview:
      'Translates virtual addresses to physical addresses via page tables and Translation Lookaside Buffers (TLB).',
    definitions: [
      { term: 'Effective Memory Access Time (EMAT)', definition: 'h(t_TLB + t_mem) + (1 − h)(t_TLB + 2·t_mem) for 1-level paging.' },
    ],
    formulasAndRules: [
      'Page offset bits = log₂(Page_Size); Virtual Page Number (VPN) bits = VA_bits − Offset_bits.',
      'Page Table Size = (2^VPN_bits) × Page_Table_Entry_Size.',
      'Multi-level paging keeps page table pages within 1 physical frame.',
    ],
    properties: [
      'Paging eliminates external fragmentation; internal fragmentation averages half a page per process.',
    ],
    exampleContent: '32-bit VA, 4 KB page (12-bit offset), 4 B PTE ⇒ 2²⁰ entries × 4 B = 4 MB page table.',
    gatePatterns: ['Compute page table size and number of levels.', 'Calculate EMAT given TLB hit ratio and memory access time.'],
    keyTakeaways: ['Page offset bits NEVER change during virtual-to-physical translation!'],
    conceptTitle: 'Multi-Level Paging Formula',
    shortExplanation: 'Each level of page table is sized to fit inside a single page frame (Page_Size / PTE_Size entries).',
    reasoning: 'Contiguous 4 MB page tables are hard to allocate; splitting VPN into 10+10 bits lets each table sit in a 4 KB frame.',
    steps: ['1. Entries per page = Page_Size / PTE_Size.', '2. Bits per level = log₂(Entries per page).'],
    edgeCases: ['Inverted page tables scale with physical RAM size instead of virtual address space.'],
    related: ['TLB Shootdown', 'Segmentation'],
  }),

  'virtual-memory-page-replacement': makeNote({
    title: 'Virtual Memory and Page Replacement',
    overview:
      'Demand paging loads pages on page faults. GATE tests FIFO, Optimal, and LRU page fault counts, Belady’s Anomaly, and thrashing.',
    definitions: [
      { term: 'Belady’s Anomaly', definition: 'Increasing the number of allocated frames actually INCREASES page faults (occurs in FIFO, never in LRU/Optimal).' },
    ],
    formulasAndRules: [
      'Stack algorithms (LRU, Optimal) satisfy the inclusion property and NEVER suffer from Belady’s anomaly.',
      'EMAT with page fault rate p: (1 − p)·t_mem + p·t_page_fault_service.',
    ],
    properties: [
      'Thrashing occurs when the sum of working sets exceeds available physical frames.',
    ],
    exampleContent: 'Classic Belady sequence `1,2,3,4,1,2,5,1,2,3,4,5` has 9 faults with 3 frames vs 10 faults with 4 frames in FIFO.',
    gatePatterns: ['Count page faults for FIFO, LRU, and Optimal on a reference string.', 'Calculate EMAT with page fault service time.'],
    keyTakeaways: ['Notice that even a tiny page-fault rate p = 0.001 dominates EMAT because disk/SSD fault service is ~milliseconds vs nanoseconds!'],
    conceptTitle: 'Why LRU Never Suffers from Belady’s Anomaly',
    shortExplanation: 'At every step, the set of pages in k frames under LRU is always a subset of the pages in k + 1 frames.',
    reasoning: 'LRU depends only on recency ranking, which is independent of frame count k.',
    steps: ['1. Maintain recency stack.', '2. Top k elements are in k frames; top k+1 are in k+1 frames.'],
    edgeCases: ['MRU (Most Recently Used) and Random can also avoid or exhibit anomalies depending on rules; LRU & Optimal are guaranteed stack algorithms.'],
    related: ['Working Set Model', 'Copy-on-Write'],
  }),

  // 9. Computer Networks
  'framing-error-control-mac': makeNote({
    title: 'Framing, Error Control, and MAC',
    overview:
      'Data link layer handles framing, CRC error detection, sliding window protocols (Stop-and-Wait, Go-Back-N, Selective Repeat), and CSMA/CD.',
    definitions: [
      { term: 'Efficiency (Stop-and-Wait)', definition: 'U = 1 / (1 + 2a), where a = Tp / Tt (propagation delay / transmission time).' },
      { term: 'CSMA/CD Minimum Frame', definition: 'Tt ≥ 2·Tp ⇒ Min_Frame_Size ≥ 2 · Tp · Bandwidth.' },
    ],
    formulasAndRules: [
      'Sliding Window max utilization = min(1, W / (1 + 2a)).',
      'Sequence number bits k: Go-Back-N max window = 2^k − 1; Selective Repeat max window = 2^(k−1).',
      'CRC with r-bit generator appends r zeros and outputs r check bits (modulo-2 XOR division).',
    ],
    properties: [
      'Pure ALOHA max throughput = 1/(2e) ≈ 18.4%; Slotted ALOHA = 1/e ≈ 36.8%.',
    ],
    exampleContent: 'Generator X³ + X + 1 (1011) appends 3 zeros to message before XOR division.',
    gatePatterns: ['Compute CRC check bits.', 'Calculate Stop-and-Wait / GBN / SR throughput or min CSMA/CD frame size.'],
    keyTakeaways: ['In Selective Repeat, sender window + receiver window ≤ 2^k (normally 2^(k−1) each).'],
    conceptTitle: 'Why Does CSMA/CD Require Tt ≥ 2·Tp?',
    shortExplanation: 'A sender must still be transmitting when a collision signal from the farthest end of the cable arrives back.',
    reasoning: 'Worst-case collision happens just before the first bit reaches the far end (time Tp), and the jam takes another Tp to return.',
    steps: ['1. Compute Tt = L / R.', '2. Set L / R ≥ 2 · (d / v).'],
    edgeCases: ['Bit stuffing inserts a 0 after five consecutive 1s in HDLC (`01111110` flag).'],
    related: ['Exponential Backoff', 'Hamming Distance'],
  }),

  'ipv4-subnetting-routing': makeNote({
    title: 'IPv4 Addressing, Subnetting, and Routing',
    overview:
      'Covers CIDR subnetting, longest prefix matching, IPv4 fragmentation, and routing algorithms (Distance Vector vs Link State).',
    definitions: [
      { term: 'CIDR /n', definition: 'First n bits are Network ID; remaining 32 − n bits are Host ID (2^(32−n) − 2 usable hosts).' },
    ],
    formulasAndRules: [
      'Longest Prefix Matching: When multiple routes match a destination IP, pick the one with the largest prefix length (/n).',
      'IPv4 Fragmentation: Every non-last fragment’s data payload MUST be a multiple of 8 bytes (Fragment Offset is in units of 8 bytes).',
    ],
    properties: [
      'Distance Vector (Bellman-Ford) can suffer from Count-to-Infinity; Link State (OSPF/Dijkstra) avoids it.',
    ],
    exampleContent: 'Mask 255.255.255.252 (/30) has block size 4: 100.10.5.5 and .6 are in .4/30, while .2 is in .0/30.',
    gatePatterns: ['Determine if two IPs share a subnet.', 'Compute IP fragment offsets and MF flags.', 'Apply longest prefix matching.'],
    keyTakeaways: ['Always subtract the 20-byte IP header BEFORE rounding fragment payload down to a multiple of 8!'],
    conceptTitle: 'IPv4 Fragmentation Offset Rule',
    shortExplanation: 'Fragment Offset stores `byte_offset / 8` because the header field is 13 bits wide while Total Length is 16 bits.',
    reasoning: '13 bits × 8 = 16 bits (65,536 bytes max IP packet).',
    steps: ['1. Max data per fragment = floor((MTU − 20) / 8) × 8.', '2. Offset = cumulative_data_bytes / 8.'],
    edgeCases: ['Don’t-Fragment (DF) = 1 drops packets larger than MTU with ICMP error.'],
    related: ['ARP / NAT', 'BGP / OSPF'],
  }),

  'tcp-flow-congestion-control': makeNote({
    title: 'TCP Flow Control and Congestion Control',
    overview:
      'TCP provides reliable, in-order byte-stream delivery using 3-way handshake, sliding window flow control (rwnd), and AIMD congestion control (cwnd).',
    definitions: [
      { term: 'Effective Window', definition: 'min(cwnd, rwnd).' },
    ],
    formulasAndRules: [
      'Slow Start: cwnd doubles every RTT (exponential) until cwnd ≥ ssthresh.',
      'Congestion Avoidance (AIMD): cwnd increases by +1 MSS per RTT (linear).',
      'On Timeout: ssthresh = cwnd / 2, cwnd = 1 MSS (back to Slow Start). On 3 Dup ACKs (Fast Recovery): ssthresh = cwnd / 2, cwnd = ssthresh.',
    ],
    properties: [
      'SYN and FIN flags each consume 1 sequence number even with 0 payload bytes.',
    ],
    exampleContent: 'If cwnd = 32 KB and a timeout occurs, ssthresh becomes 16 KB and cwnd resets to 1 MSS.',
    gatePatterns: ['Trace cwnd across RTTs with timeout / 3-dup-ACK events.', 'Compute sequence/ACK numbers during 3-way handshake and data transfer.'],
    keyTakeaways: ['Timeout drops cwnd to 1 MSS; 3 Duplicate ACKs halve cwnd (Fast Retransmit/Recovery).'],
    conceptTitle: 'TCP Sequence & ACK Numbers',
    shortExplanation: 'ACK number = next expected byte sequence number (cumulative acknowledgment).',
    reasoning: 'If bytes 100..199 arrive cleanly, the receiver sends ACK = 200.',
    steps: ['1. SYN at seq = x ⇒ SYN-ACK has ack = x + 1.', '2. Sending k bytes at seq = s ⇒ next seq = s + k.'],
    edgeCases: ['UDP has an 8-byte fixed header and no connection/congestion control.'],
    related: ['Wrap-Around Time', 'Silly Window Syndrome'],
  }),

  'dns-http-smtp': makeNote({
    title: 'DNS, HTTP, and SMTP',
    overview:
      'Application-layer protocols: DNS (UDP/53), HTTP (TCP/80, stateless, persistent vs non-persistent), and SMTP (TCP/25, push protocol).',
    definitions: [
      { term: 'Non-Persistent HTTP', definition: 'Opens a new TCP connection per object (2 RTTs per object: 1 TCP + 1 HTTP).' },
      { term: 'Persistent HTTP', definition: 'Reuses a single TCP connection for multiple objects (1 RTT per object after initial handshake).' },
    ],
    formulasAndRules: [
      'Non-persistent HTTP for N objects (with 1 base HTML + N−1 embedded): 2N RTTs.',
      'Persistent HTTP (without pipelining) for N objects: 1 (TCP) + N RTTs.',
    ],
    properties: [
      'HTTP is stateless (uses cookies for state); SMTP transfers 7-bit ASCII text.',
      'DNS uses iterative queries between local resolver and root/TLD/authoritative servers.',
    ],
    exampleContent: 'Fetching 1 HTML + 4 images over non-persistent serial HTTP takes 2 × 5 = 10 RTTs.',
    gatePatterns: ['Calculate total RTTs for HTTP with DNS lookup.', 'Match protocol port numbers and transport layer (TCP vs UDP).'],
    keyTakeaways: ['DNS is primarily UDP port 53 (TCP for zone transfers or >512 B responses).'],
    conceptTitle: 'Persistent vs Pipelined HTTP RTTs',
    shortExplanation: 'Persistent reuses TCP (1 RTT per object); pipelined sends all embedded requests back-to-back in 1 RTT total.',
    reasoning: 'Eliminating per-object 3-way handshakes halves latency for web pages with many assets.',
    steps: ['1. Count DNS RTTs (if uncached).', '2. Add 1 RTT for TCP handshake + object RTTs.'],
    edgeCases: ['Parallel non-persistent connections reduce wall-clock RTTs depending on connection limit.'],
    related: ['IMAP / POP3', 'TLS Handshake'],
  }),

  // 10. General Aptitude
  'data-interpretation-percentages': makeNote({
    title: 'Data Interpretation and Percentages',
    overview:
      'Tests fast calculation of ratios, percentage changes, averages, and reading bar/pie/line charts accurately.',
    definitions: [
      { term: 'Successive % Change', definition: 'Net % change for +a% then +b% is a + b + (ab)/100.' },
    ],
    formulasAndRules: [
      'If A is x% more than B, then B is [x / (100 + x)] × 100% less than A.',
      'Ratio divisibility: If A : B = p : q (coprime), total items = (p + q)·k.',
    ],
    properties: [
      'Percentage points (absolute difference) ≠ Percentage change (relative difference).',
    ],
    exampleContent: 'A price rises 25% then drops 20%: net change = +25 − 20 − (500/100) = 0%.',
    gatePatterns: ['Find valid totals from integer ratios.', 'Read percentage growth from charts/tables.'],
    keyTakeaways: ['Use integer divisibility of (p + q) to eliminate options in seconds!'],
    conceptTitle: 'Successive Percentage Shortcut',
    shortExplanation: 'Multiply scaling factors directly: +25% is ×1.25 and −20% is ×0.80, giving 1.25 × 0.80 = 1.00.',
    reasoning: 'Percentages act multiplicatively on the current base value.',
    steps: ['1. Convert each % change to a multiplier (1 ± r/100).', '2. Multiply them together.'],
    edgeCases: ['Watch out for "percent of total" vs "percent increase over previous year".'],
    related: ['Averages & Mixtures', 'Logarithms'],
  }),

  'time-speed-work-syllogisms': makeNote({
    title: 'Time, Speed, Work, and Syllogisms',
    overview:
      'Covers relative speed, work-rate LCM method, Venn-diagram syllogisms, and spatial folding/rotation.',
    definitions: [
      { term: 'Average Speed (Equal Distances)', definition: 'Harmonic mean: 2·v1·v2 / (v1 + v2).' },
    ],
    formulasAndRules: [
      'Work: If A takes x days and B takes y days, together = xy / (x + y) days.',
      'Opposite direction relative speed = v1 + v2; Same direction = |v1 − v2|.',
    ],
    properties: [
      'In syllogisms, draw minimal Venn diagrams and check if a conclusion holds in ALL valid diagrams.',
    ],
    exampleContent: 'Going at 60 km/h and returning at 40 km/h gives avg speed = 2(60)(40)/(60+40) = 48 km/h (NOT 50!).',
    gatePatterns: ['Work & pipes with alternating turns.', 'Syllogisms ("Some A are B", "No B is C").', 'Paper folding / mirror / cube rotation.'],
    keyTakeaways: ['Average speed over equal distances is NEVER the arithmetic mean!'],
    conceptTitle: 'LCM Method for Time & Work',
    shortExplanation: 'Assume total work = LCM of individual days so daily efficiencies become clean integers.',
    reasoning: 'Avoiding fractions speeds up alternating-day and pipe-leakage problems.',
    steps: ['1. Total work W = LCM(days).', '2. Efficiency_i = W / days_i.', '3. Sum efficiencies.'],
    edgeCases: ['Subtract efficiency for outlet/emptying pipes.'],
    related: ['Permutations', 'Blood Relations'],
  }),

  'grammar-vocabulary-comprehension': makeNote({
    title: 'Grammar, Vocabulary, and Comprehension',
    overview:
      'Verbal Aptitude tests subject-verb agreement, tenses, prepositions, sentence completion, and short reading-comprehension inference.',
    definitions: [
      { term: 'Subject-Verb Agreement', definition: 'Verb agrees with the true head noun, ignoring prepositional phrases ("The quality of apples IS good").' },
    ],
    formulasAndRules: [
      'Either A or B / Neither A nor B: verb agrees with the CLOSER noun B.',
      'Each / Everyone / Neither / None (singular): takes a singular verb.',
      'Less = uncountable (less water); Fewer = countable (fewer students).',
    ],
    properties: [
      'In RC questions, avoid extreme/unsupported extrapolations ("always", "never", "only").',
    ],
    exampleContent: '"Neither the students nor the teacher WAS present." (closer noun "teacher" is singular).',
    gatePatterns: ['Fill in the blanks with exact prepositions or contextual vocabulary.', 'Infer the author’s main conclusion from a short paragraph.'],
    keyTakeaways: ['Read the full sentence before picking a word—contrast words like "although/yet/however" flip the tone!'],
    conceptTitle: 'Contrast Clues in Sentence Completion',
    shortExplanation: 'Signal words ("despite", "whereas", "albeit") indicate the blank contrasts with the rest of the sentence.',
    reasoning: 'GATE verbal blanks are almost always solvable from logical polarity (+ / −) of conjunctions.',
    steps: ['1. Identify contrast vs support conjunctions.', '2. Predict the polarity before looking at options.'],
    edgeCases: ['Watch out for "affect" (verb) vs "effect" (noun), and "its" vs "it’s".'],
    related: ['Critical Reasoning', 'Analogies'],
  }),
};

module.exports = allSubjectsNotesData;
