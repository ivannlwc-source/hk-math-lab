# HK Math Lab (S1–S6) · 香港中學及 HKDSE 互動數學實驗室

Complete bilingual (**English / 粵語**) interactive mathematics visualizer website covering the entire **Hong Kong Secondary Mathematics Curriculum**:
- **16 S1–S3 Junior Secondary** topics
- **15 HKDSE Core (Compulsory Part, S4–S6)** topics
- **5 Extended Part M1 (Calculus & Statistics)** topics
- **5 Extended Part M2 (Algebra & Calculus)** topics

Live site (GitHub Pages): **https://ivannlwc-source.github.io/hk-math-lab/**

---

## Features
- **EN / 粵 Toggle:** Switch titles, labels, controls, concept notes, and self-check quizzes between English and Cantonese.
- **Track Filters & Search:** Filter by `All`, `S1–S3`, `Core`, `M1`, or `M2`, plus instant bilingual search.
- **Class Demo Mode (`課堂投影`):** Hides sidebar and enlarges the canvas/equations for classroom Smartboards/projectors.
- **Hide Values (`遮蓋答案`):** Masks answers on canvas & formula panel for live classroom questioning.
- **Self-Study Quick Check (`自學小挑戰`):** Built-in bilingual mini-quiz with instant explanation on every single topic.
- **Zero Build Step:** Plain HTML, CSS & Canvas JS — works double-clicked locally (`file://`) and hosted on GitHub Pages.

---

## Complete Curriculum Map (41 Topics)

### S1–S3 Junior Secondary (16 Topics)
- **Number & Algebra:** Directed Numbers · Percentages & Interest · Ratios & Proportion · Laws of Indices · Equations & Inequalities · Simultaneous Equations · Polynomials & Factoring
- **Shape, Space & Measures:** Angles & Parallel Lines (F/Z/C) · Triangles & Similarity · Pythagoras' Theorem · Transformations · 3D Area & Volume · Coordinate Geometry · Trig Ratios (SOH-CAH-TOA)
- **Data Handling:** Central Tendency & Charts (Dot / Box / Stem-Leaf) · Probability & Tree Diagram

### HKDSE Core — Compulsory Part S4–S6 (15 Topics)
- **Number & Algebra:** Quadratic Functions & Δ · Complex Numbers (Argand Plane) · Exponential & Log Functions · Remainder & Factor Theorem · Variations · AS / GS & S∞ · Function Transformations · Linear Programming
- **Shape & Space:** Circle Geometry Theorems (Centre / Same Segment / Cyclic Quad / Tangent-Chord) · Equations of Circles & Intersections · Locus in 2D · Unit Circle, CAST & Trig Graph Transforms · Sine Rule, Cosine Rule, Area & SSA Ambiguous Case
- **Data Handling:** Permutations (nPr), Combinations (nCr) & Pascal's Triangle · Standard Deviation, z-Score & Normal Distribution

### Extended Part M1 — Calculus & Statistics (5 Topics)
- Derivatives, Tangent Slope & Turning Points · Definite Integral & Trapezoidal Rule · Binomial Distribution B(n, p) · Poisson Distribution Po(λ) · Confidence Intervals for μ

### Extended Part M2 — Algebra & Calculus (5 Topics)
- Limits (sin x / x) & First Principles · Chain & Product Rules (eᵏˣ, sin kx) · Volume of Revolution (Disk Method) · 2×2 Matrices & det(A) Linear Transforms · Vectors: Dot Product, Projection & |u × v|

---

## File Guide (Easy to Edit)
- `index.html` — Page shell
- `styles.css` — Design system & Classroom Demo styles
- `js/i18n.js` — S1–S3 metadata, strands, UI strings & quizzes
- `js/i18n-dse.js` — HKDSE Core, M1 & M2 metadata & quizzes
- `js/core.js` — Shared Canvas drawing helpers
- `js/viz-number.js`, `js/viz-geometry.js`, `js/viz-data.js` — S1–S3 visualizers
- `js/viz-dse-core-alg.js`, `js/viz-dse-core-geo.js`, `js/viz-dse-core-data.js` — HKDSE Core visualizers
- `js/viz-dse-m1.js`, `js/viz-dse-m2.js` — Extended Part M1 & M2 visualizers
- `js/app.js` — Main app controller
