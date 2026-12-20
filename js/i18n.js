/* HK Math Lab (S1–S3) — Bilingual Strings, Curriculum Metadata & Quick Checks
   Edit this file to customize English / Cantonese wording or quiz questions. */
window.HKMath = window.HKMath || {};

window.HKMath.STRANDS = {
  number: { en: "S1–S3 · Number & Algebra", yue: "初中 · 數與代數" },
  geometry: { en: "S1–S3 · Shape, Space & Measures", yue: "初中 · 度量、圖形與空間" },
  data: { en: "S1–S3 · Data Handling", yue: "初中 · 數據處理" },
  core_alg: { en: "HKDSE Core · Number & Algebra", yue: "必修部分 · 數與代數" },
  core_geo: { en: "HKDSE Core · Shape & Space", yue: "必修部分 · 圖形與空間" },
  core_data: { en: "HKDSE Core · Data Handling", yue: "必修部分 · 數據處理" },
  m1: { en: "Extended M1 · Calculus & Stats", yue: "延伸 M1 · 微積分與統計" },
  m2: { en: "Extended M2 · Algebra & Calculus", yue: "延伸 M2 · 代數與微積分" },
};

window.HKMath.UI = {
  en: {
    brandTitle: "HK Math Lab",
    brandSub: "S1–S6 · Core, M1 & M2 (41 Topics)",
    navViz: "Visualizers",
    navRev: "Half-Yearly Revision",
    searchPlaceholder: "Search 41 topics (e.g. Poisson, Matrix)...",
    allGrades: "All",
    hideValues: "Hide Values",
    showValues: "Show Values",
    classDemo: "Class Demo",
    exitDemo: "Exit Demo",
    resetBtn: "Reset",
    copyLink: "Copy Link",
    copied: "Copied!",
    liveFormulaLabel: "Live Expression",
    takeawayTitle: "Concept Takeaway",
    tabHints: "Hints",
    tabQuiz: "Quick Check",
    tabChallenge: "Challenge",
    nextHint: "Show Next Hint",
    allHints: "All 3 hints shown",
    revealSol: "Reveal Idea",
    hideSol: "Hide Idea",
    quizTitle: "Self-Study Quick Check",
    quizRight: "Correct!",
    quizWrong: "Try again",
    footerText:
      "HK Math Lab · Hong Kong S1–S3, HKDSE Core, M1 & M2 bilingual visualizers · Plain HTML, CSS & Canvas JS.",
  },
  yue: {
    brandTitle: "HK Math Lab · 數學實驗室",
    brandSub: "中一至中六 · 必修、M1 及 M2（41 個課題）",
    navViz: "互動圖表",
    navRev: "期中試溫習",
    searchPlaceholder: "搜尋 41 個課題（如：矩陣、泊松）...",
    allGrades: "全部",
    hideValues: "遮蓋答案",
    showValues: "顯示答案",
    classDemo: "課堂投影",
    exitDemo: "離開投影",
    resetBtn: "重設",
    copyLink: "複製連結",
    copied: "已複製！",
    liveFormulaLabel: "即時算式",
    takeawayTitle: "重點概念",
    tabHints: "逐步提示",
    tabQuiz: "小挑戰",
    tabChallenge: "進階思考",
    nextHint: "顯示下一個提示",
    allHints: "已顯示全部 3 個提示",
    revealSol: "顯示思路",
    hideSol: "收起思路",
    quizTitle: "自學小挑戰",
    quizRight: "答啱咗！",
    quizWrong: "再試吓",
    footerText:
      "HK Math Lab · 專為香港中一至中六、HKDSE 必修、M1 及 M2 自學同課堂示範設計 · 純 HTML、CSS 及 Canvas JS。",
  },
};

window.HKMath.TOPICS = [
  // ================= STRAND 1: NUMBER & ALGEBRA =================
  {
    id: "directed",
    strand: "number",
    grade: "S1",
    short: { en: "Directed Numbers", yue: "有向數與數線" },
    title: {
      en: "Directed Numbers & Number Line",
      yue: "有向數與數線運算",
    },
    subtitle: {
      en: "Visualize adding and subtracting positive and negative integers as jumps",
      yue: "用數線箭嘴睇清楚正負數加減點樣郁",
    },
    hint: {
      en: "Adjust start number a, operation, and b to trace the jump.",
      yue: "拉動起點 a、加減號同數值 b，睇吓箭嘴跳去邊。",
    },
    legend: [
      ["#1d5fa7", { en: "Start (a)", yue: "起點 a" }],
      ["#c44a32", { en: "Jump (±b)", yue: "移動 ±b" }],
      ["#187a6e", { en: "Result", yue: "結果" }],
    ],
    quiz: {
      en: {
        q: "What is (−3) − (−5)?",
        opts: ["−8", "2", "−2"],
        ans: 1,
        exp: "Subtracting a negative is adding a positive: −3 + 5 = 2.",
      },
      yue: {
        q: "(−3) − (−5) 等於幾多？",
        opts: ["−8", "2", "−2"],
        ans: 1,
        exp: "減負數即係加正數：−3 + 5 = 2。",
      },
    },
  },
  {
    id: "percent",
    strand: "number",
    grade: "S1–S3",
    short: { en: "Percentages & Interest", yue: "百分數與利息" },
    title: {
      en: "Percentages, Profit/Discount & Interest",
      yue: "百分數：折扣盈虧與單／複利息",
    },
    subtitle: {
      en: "Compare Cost → Marked Price → Selling Price, or Simple vs Compound Interest",
      yue: "比較成本、標價、售價，或者睇單利息同複利息嘅增長分別",
    },
    hint: {
      en: "Switch mode between Profit/Discount bars and Interest growth.",
      yue: "可以切換「盈虧／折扣」模式同「利息增長」圖表。",
    },
    legend: [
      ["#1d5fa7", { en: "Cost / Compound", yue: "成本 / 複利息" }],
      ["#187a6e", { en: "Selling / Simple", yue: "售價 / 單利息" }],
      ["#c44a32", { en: "Profit / Loss", yue: "賺蝕差額" }],
    ],
    quiz: {
      en: {
        q: "An item costs $100, is marked up 40%, then sold at 25% off. Selling price?",
        opts: ["$115", "$105", "$100"],
        ans: 1,
        exp: "Marked price = $140. After 25% discount: 140 × 0.75 = $105 (a 5% profit).",
      },
      yue: {
        q: "貨品成本 $100，標價加 40%，再七五折賣出。售價係幾多？",
        opts: ["$115", "$105", "$100"],
        ans: 1,
        exp: "標價係 $140。七五折（即減 25%）後：140 × 0.75 = $105，賺咗 5%。",
      },
    },
  },
  {
    id: "ratio",
    strand: "number",
    grade: "S1–S2",
    short: { en: "Ratios & Proportion", yue: "比例與正反比例" },
    title: {
      en: "Ratios, Rates & Direct/Inverse Proportion",
      yue: "比例分享、正比例與反比例",
    },
    subtitle: {
      en: "Divide a total quantity in ratio a : b, or inspect y = kx vs y = k/x",
      yue: "將總數按 a : b 分份數，或者比較 y = kx 同 y = k/x",
    },
    hint: {
      en: "Change a, b, and Total to see each share update immediately.",
      yue: "改動 a、b 同總數，即刻睇到每份佔幾多。",
    },
    legend: [
      ["#1d5fa7", { en: "Part a / Direct", yue: "a 份 / 正比例" }],
      ["#c44a32", { en: "Part b / Inverse", yue: "b 份 / 反比例" }],
    ],
    quiz: {
      en: {
        q: "If y is inversely proportional to x and y = 6 when x = 2, find y when x = 3.",
        opts: ["9", "4", "1"],
        ans: 1,
        exp: "For inverse proportion, x × y is constant: k = 2 × 6 = 12, so y = 12 / 3 = 4.",
      },
      yue: {
        q: "如果 y 與 x 成反比例，當 x = 2 時 y = 6。問當 x = 3 時 y 係幾多？",
        opts: ["9", "4", "1"],
        ans: 1,
        exp: "反比例嘅積係常數：k = 2 × 6 = 12，所以 y = 12 ÷ 3 = 4。",
      },
    },
  },
  {
    id: "indices",
    strand: "number",
    grade: "S2–S3",
    short: { en: "Laws of Indices", yue: "指數定律" },
    title: {
      en: "Laws of Indices & Zero/Negative Powers",
      yue: "指數定律與零／負整數指數",
    },
    subtitle: {
      en: "See why exponents add, subtract, multiply, and why a⁰ = 1",
      yue: "睇清楚點解指數會相加、相減、相乘，仲有點解 a⁰ = 1",
    },
    hint: {
      en: "Pick a rule and adjust base a and exponents m, n.",
      yue: "揀一條定律，再拉動底數 a 同指數 m、n。",
    },
    legend: [
      ["#1d5fa7", { en: "Factor group m", yue: "指數 m 組" }],
      ["#c44a32", { en: "Factor group n", yue: "指數 n 組" }],
      ["#187a6e", { en: "Simplified", yue: "化簡結果" }],
    ],
    quiz: {
      en: {
        q: "Simplify (2³)² ÷ 2⁴.",
        opts: ["2¹ = 2", "2² = 4", "2⁶ = 64"],
        ans: 1,
        exp: "(2³)² = 2⁶. Then 2⁶ ÷ 2⁴ = 2^(6−4) = 2² = 4.",
      },
      yue: {
        q: "化簡 (2³)² ÷ 2⁴。",
        opts: ["2¹ = 2", "2² = 4", "2⁶ = 64"],
        ans: 1,
        exp: "(2³)² = 2⁶，之後 2⁶ ÷ 2⁴ = 2^(6−4) = 2² = 4。",
      },
    },
  },
  {
    id: "equation",
    strand: "number",
    grade: "S1–S3",
    short: { en: "Equations & Inequalities", yue: "一次方程與不等式" },
    title: {
      en: "Linear Equations & Inequalities",
      yue: "一元一次方程（天秤）與不等式",
    },
    subtitle: {
      en: "Keep the balance scale level for ax + b = c, or watch inequality signs flip!",
      yue: "用天秤睇解方程步驟，或者睇不等式乘／除負數時要轉向！",
    },
    hint: {
      en: "Switch between Balance Scale (S1–S2) and Inequality Ray (S3).",
      yue: "切換「天秤解方程」或者「不等式數線」。",
    },
    legend: [
      ["#1d5fa7", { en: "LHS / Unknown x", yue: "左式 / 未知數 x" }],
      ["#187a6e", { en: "RHS / Solution", yue: "右式 / 解區間" }],
    ],
    quiz: {
      en: {
        q: "Solve −2x ≤ 6.",
        opts: ["x ≤ −3", "x ≥ −3", "x ≥ 3"],
        ans: 1,
        exp: "Dividing both sides by a negative (−2) reverses the inequality sign: x ≥ −3.",
      },
      yue: {
        q: "解不等式 −2x ≤ 6。",
        opts: ["x ≤ −3", "x ≥ −3", "x ≥ 3"],
        ans: 1,
        exp: "兩邊同時除以負數 (−2) 嗰陣，不等號一定要反轉：x ≥ −3。",
      },
    },
  },
  {
    id: "simul",
    strand: "number",
    grade: "S2",
    short: { en: "Simultaneous Equations", yue: "聯立二元一次方程" },
    title: {
      en: "Simultaneous Linear Equations (Graphical)",
      yue: "圖解法解聯立二元一次方程",
    },
    subtitle: {
      en: "Find the intersection point of two straight lines — or see parallel/coincident cases",
      yue: "睇兩條直線嘅交點：一個解、無解（平行）定係無限個解（重合）",
    },
    hint: {
      en: "Slide m and c for each line to see when they intersect, run parallel, or overlap.",
      yue: "調校兩條線嘅斜率 m 同截距 c，試吓整出平行線或重合線！",
    },
    legend: [
      ["#1d5fa7", { en: "Line 1", yue: "直線 1" }],
      ["#c44a32", { en: "Line 2", yue: "直線 2" }],
      ["#187a6e", { en: "Solution (x, y)", yue: "交點解" }],
    ],
    quiz: {
      en: {
        q: "When do two linear equations have NO solution?",
        opts: ["Same slope, different y-intercept", "Different slopes", "Same slope and same y-intercept"],
        ans: 0,
        exp: "Equal slopes with different y-intercepts give parallel lines that never meet.",
      },
      yue: {
        q: "兩條聯立一次方程喺咩情況下「無解」？",
        opts: ["斜率相同，y 截距唔同", "斜率唔同", "斜率同 y 截距都相同"],
        ans: 0,
        exp: "斜率一樣但 y 截距唔同，兩條線會平行，永遠唔會相交。",
      },
    },
  },
  {
    id: "poly",
    strand: "number",
    grade: "S2–S3",
    short: { en: "Polynomials & Factoring", yue: "多項式與因式分解" },
    title: {
      en: "Polynomials, Identities & Algebra Tiles",
      yue: "多項式展開、恆等式與因式分解",
    },
    subtitle: {
      en: "Build (x + p)(x + q) visually using the area model",
      yue: "用面積模型（代數磚塊）一目了然睇 (x + p)(x + q) 點展開",
    },
    hint: {
      en: "Try p = q for perfect squares (x+p)², or q = −p for difference of squares x² − p².",
      yue: "試吓設 p = q 睇完全平方，或者設 q = −p 睇平方差公式！",
    },
    legend: [
      ["#1d5fa7", { en: "x² tile", yue: "x² 塊" }],
      ["#187a6e", { en: "+x tiles", yue: "+x 塊" }],
      ["#c44a32", { en: "−x / const", yue: "負項/常數" }],
    ],
    quiz: {
      en: {
        q: "Which identity equals x² − 9?",
        opts: ["(x − 3)²", "(x + 3)(x − 3)", "(x + 9)(x − 1)"],
        ans: 1,
        exp: "Difference of squares: a² − b² = (a + b)(a − b), so x² − 3² = (x + 3)(x − 3).",
      },
      yue: {
        q: "邊一條係 x² − 9 嘅因式分解？",
        opts: ["(x − 3)²", "(x + 3)(x − 3)", "(x + 9)(x − 1)"],
        ans: 1,
        exp: "平方差公式：a² − b² = (a + b)(a − b)，所以 x² − 9 = (x + 3)(x − 3)。",
      },
    },
  },

  // ================= STRAND 2: MEASURES, SHAPE & SPACE =================
  {
    id: "angles",
    strand: "geometry",
    grade: "S1–S2",
    short: { en: "Angles & Parallel Lines", yue: "角與平行線" },
    title: {
      en: "Angles & Parallel Lines (Transversal)",
      yue: "平行線與截線角（F / Z / C 型）",
    },
    subtitle: {
      en: "Explore Corresponding (F), Alternate (Z), and Interior (C) angles live",
      yue: "拖動截線角度，即刻睇同位角、內錯角同同旁內角",
    },
    hint: {
      en: "Drag the slider or line handle and toggle F / Z / C angle pairs.",
      yue: "切換同位角、內錯角或同旁內角，再轉動截線試吓！",
    },
    legend: [
      ["#1d5fa7", { en: "Parallel AB ∥ CD", yue: "平行線 AB ∥ CD" }],
      ["#c44a32", { en: "Angle α", yue: "角 α" }],
      ["#187a6e", { en: "Paired angle", yue: "對應角" }],
    ],
    quiz: {
      en: {
        q: "For parallel lines, interior angles on the same side of a transversal always:",
        opts: ["Are equal", "Add up to 180°", "Add up to 90°"],
        ans: 1,
        exp: "Interior angles (C-shape) are supplementary: α + β = 180°.",
      },
      yue: {
        q: "平行線嘅同旁內角（C 型角）永遠有咩關係？",
        opts: ["相等", "加埋等於 180°", "加埋等於 90°"],
        ans: 1,
        exp: "同旁內角互補：α + β = 180°。",
      },
    },
  },
  {
    id: "triangles",
    strand: "geometry",
    grade: "S1–S2",
    short: { en: "Triangles & Similarity", yue: "三角形與相似圖形" },
    title: {
      en: "Triangles: Angle Sum, Exterior Angle & Similarity",
      yue: "三角形內角和、外角與相似放大",
    },
    subtitle: {
      en: "Drag vertices A, B, C directly — or scale a similar triangle by k",
      yue: "直接拖動頂點 A、B、C，或者調校相似比例 k 睇面積點變 k²",
    },
    hint: {
      en: "Drag any corner of △ABC on the canvas to prove ∠A + ∠B + ∠C = 180°.",
      yue: "喺圖上面拖動 △ABC 嘅任何一隻角，睇住內角和永遠係 180°！",
    },
    legend: [
      ["#1d5fa7", { en: "Original △ABC", yue: "原三角形" }],
      ["#c44a32", { en: "Exterior angle", yue: "外角" }],
      ["#187a6e", { en: "Similar △ (×k)", yue: "相似三角形" }],
    ],
    quiz: {
      en: {
        q: "If all sides of a triangle are doubled (k = 2), its area becomes:",
        opts: ["2× larger", "4× larger", "8× larger"],
        ans: 1,
        exp: "For similar 2D shapes, Area ratio = k² = 2² = 4.",
      },
      yue: {
        q: "如果三角形每條邊都放大 2 倍 (k = 2)，面積會變大幾多倍？",
        opts: ["2 倍", "4 倍", "8 倍"],
        ans: 1,
        exp: "相似平面圖形嘅面積比例係 k² = 2² = 4 倍。",
      },
    },
  },
  {
    id: "pythagoras",
    strand: "geometry",
    grade: "S2",
    short: { en: "Pythagoras' Theorem", yue: "畢氏定理" },
    title: {
      en: "Pythagoras' Theorem (Visual Area Proof)",
      yue: "畢氏定理：三邊正方形面積證明",
    },
    subtitle: {
      en: "See the actual squares on legs a and b add up to the square on hypotenuse c",
      yue: "直接睇兩條直角邊嘅正方形面積相加，等於斜邊正方形面積",
    },
    hint: {
      en: "Slide a and b, or click classic HKDSE Pythagorean triples (3-4-5, 5-12-13).",
      yue: "拉動 a 同 b，或者撳預設嘅畢氏數組（3-4-5、5-12-13）。",
    },
    legend: [
      ["#1d5fa7", { en: "a²", yue: "a² 面積" }],
      ["#187a6e", { en: "b²", yue: "b² 面積" }],
      ["#c44a32", { en: "c² = a² + b²", yue: "斜邊 c²" }],
    ],
    quiz: {
      en: {
        q: "A right-angled triangle has legs 5 cm and 12 cm. Find the hypotenuse.",
        opts: ["13 cm", "17 cm", "√119 cm"],
        ans: 0,
        exp: "c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.",
      },
      yue: {
        q: "直角三角形嘅兩條直角邊係 5 cm 同 12 cm，斜邊係幾多？",
        opts: ["13 cm", "17 cm", "√119 cm"],
        ans: 0,
        exp: "c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm。",
      },
    },
  },
  {
    id: "transform",
    strand: "geometry",
    grade: "S1–S2",
    short: { en: "Transformations", yue: "坐標變換" },
    title: {
      en: "Transformations & Coordinate Rules",
      yue: "平移、反射、旋轉與放大縮小",
    },
    subtitle: {
      en: "Apply Translation, Reflection, Rotation, or Enlargement to a shape on the plane",
      yue: "即時睇圖形做完變換後嘅位置同坐標規律",
    },
    hint: {
      en: "Select a transformation type and adjust parameters to track vertex A → A′.",
      yue: "揀變換方式，睇住 A 點點樣變成 A′！",
    },
    legend: [
      ["#1d5fa7", { en: "Original ABC", yue: "原圖 ABC" }],
      ["#c44a32", { en: "Image A′B′C′", yue: "像圖 A′B′C′" }],
    ],
    quiz: {
      en: {
        q: "Point (3, −2) is rotated 90° anticlockwise about the origin. New coordinates?",
        opts: ["(2, 3)", "(−2, −3)", "(3, 2)"],
        ans: 0,
        exp: "Rotating 90° anticlockwise about (0, 0) maps (x, y) → (−y, x), giving (2, 3).",
      },
      yue: {
        q: "點 (3, −2) 繞原點逆時針旋轉 90° 後，新坐標係咩？",
        opts: ["(2, 3)", "(−2, −3)", "(3, 2)"],
        ans: 0,
        exp: "逆時針轉 90° 嘅規律係 (x, y) → (−y, x)，所以係 (2, 3)。",
      },
    },
  },
  {
    id: "solid3d",
    strand: "geometry",
    grade: "S1–S3",
    short: { en: "3D Area & Volume", yue: "立體面積與體積" },
    title: {
      en: "3D Solids: Volume & Surface Area",
      yue: "立體圖形：柱體、錐體與球體",
    },
    subtitle: {
      en: "Rotate and resize Cylinder, Cone, Prism, Pyramid, and Sphere live",
      yue: "轉動立體圖形，比較圓柱/圓錐嘅 1/3 體積關係同表面積",
    },
    hint: {
      en: "Drag horizontally on the canvas to rotate the 3D solid.",
      yue: "可以喺圖上面左右拖動旋轉立體圖形！",
    },
    legend: [
      ["#1d5fa7", { en: "3D Solid", yue: "立體形狀" }],
      ["#c44a32", { en: "Height h", yue: "高 h" }],
      ["#187a6e", { en: "Radius / Base", yue: "半徑 / 底邊" }],
    ],
    quiz: {
      en: {
        q: "A cone and a cylinder have the same base radius and height. Cone volume is:",
        opts: ["1/2 of cylinder", "1/3 of cylinder", "1/4 of cylinder"],
        ans: 1,
        exp: "Cone volume = (1/3)πr²h, exactly one-third of the cylinder's πr²h.",
      },
      yue: {
        q: "圓錐同圓柱如果底半徑同高度相同，圓錐體積係圓柱嘅幾分之幾？",
        opts: ["1/2", "1/3", "1/4"],
        ans: 1,
        exp: "圓錐體積 = (1/3)πr²h，啱啱係圓柱體積 πr²h 嘅三分之一。",
      },
    },
  },
  {
    id: "coord",
    strand: "geometry",
    grade: "S2–S3",
    short: { en: "Coordinate Geometry", yue: "坐標幾何" },
    title: {
      en: "Distance, Midpoint, Slope & Straight Lines",
      yue: "距離、中點、斜率與平行／垂直",
    },
    subtitle: {
      en: "Drag points P and Q to compute exact distance, midpoint, slope, and equation",
      yue: "拖動 P 同 Q，一次過睇晒距離、中點、斜率同直線方程",
    },
    hint: {
      en: "Drag P and Q directly on the grid, and toggle parallel/perpendicular lines.",
      yue: "直接拖動藍點 P 同 Q，仲可以開啟平行線或垂直線比較。",
    },
    legend: [
      ["#1d5fa7", { en: "Line PQ", yue: "直線 PQ" }],
      ["#c44a32", { en: "Δy / Δx", yue: "升跌 Δy/Δx" }],
      ["#187a6e", { en: "Midpoint / Ref", yue: "中點/參考線" }],
    ],
    quiz: {
      en: {
        q: "Find the midpoint of P(−2, 1) and Q(4, 5).",
        opts: ["(1, 3)", "(2, 6)", "(3, 2)"],
        ans: 0,
        exp: "Midpoint = ((−2+4)/2, (1+5)/2) = (1, 3).",
      },
      yue: {
        q: "求 P(−2, 1) 同 Q(4, 5) 嘅中點坐標。",
        opts: ["(1, 3)", "(2, 6)", "(3, 2)"],
        ans: 0,
        exp: "中點 = ((−2+4)/2, (1+5)/2) = (1, 3)。",
      },
    },
  },
  {
    id: "trig",
    strand: "geometry",
    grade: "S2–S3",
    short: { en: "Trigonometric Ratios", yue: "三角比 SOH-CAH-TOA" },
    title: {
      en: "Right-Angled Trig Ratios (SOH-CAH-TOA)",
      yue: "直角三角形三角比、仰角與俯角",
    },
    subtitle: {
      en: "See Opposite, Adjacent, Hypotenuse and live sin θ, cos θ, tan θ ratios",
      yue: "睇清楚對邊、鄰邊、斜邊比例，仲有 30°/45°/60° 特殊角",
    },
    hint: {
      en: "Adjust θ and base length, or jump straight to 30° / 45° / 60° presets.",
      yue: "拉動角度 θ，或者撳 30°、45°、60° 特殊角預設掣。",
    },
    legend: [
      ["#c44a32", { en: "Opposite", yue: "對邊 (O)" }],
      ["#187a6e", { en: "Adjacent", yue: "鄰邊 (A)" }],
      ["#1d5fa7", { en: "Hypotenuse", yue: "斜邊 (H)" }],
    ],
    quiz: {
      en: {
        q: "In a right triangle, tan θ = 1. What is the acute angle θ?",
        opts: ["30°", "45°", "60°"],
        ans: 1,
        exp: "When Opposite = Adjacent, tan θ = 1, so θ = 45°.",
      },
      yue: {
        q: "喺直角三角形入面，如果 tan θ = 1，銳角 θ 係幾多度？",
        opts: ["30°", "45°", "60°"],
        ans: 1,
        exp: "對邊等於鄰邊嗰陣 tan θ = 1，所以 θ = 45°。",
      },
    },
  },

  // ================= STRAND 3: DATA HANDLING =================
  {
    id: "stats",
    strand: "data",
    grade: "S1–S3",
    short: { en: "Central Tendency & Charts", yue: "集中趨勢與統計圖" },
    title: {
      en: "Mean, Median, Mode & Statistical Charts",
      yue: "平均數、中位數、眾數與數據圖表",
    },
    subtitle: {
      en: "Compare how outliers pull the Mean far more than the Median",
      yue: "加一個極端值 (Outlier)，睇吓平均數同中位數邊個最易受影響",
    },
    hint: {
      en: "Try the 'With Outlier' preset and switch between Dot Plot, Box Plot, and Stem-and-Leaf.",
      yue: "試吓撳「有極端值」，再切換點圖、箱形圖或幹葉圖！",
    },
    legend: [
      ["#c44a32", { en: "Mean", yue: "平均數" }],
      ["#187a6e", { en: "Median", yue: "中位數" }],
      ["#1d5fa7", { en: "Data / IQR", yue: "數據 / IQR" }],
    ],
    quiz: {
      en: {
        q: "Data: 2, 3, 3, 4, 38. Which measure best represents the typical value?",
        opts: ["Mean (10)", "Median (3)", "Range (36)"],
        ans: 1,
        exp: "The extreme outlier 38 pulls the mean up to 10, while the median (3) stays accurate.",
      },
      yue: {
        q: "數據：2, 3, 3, 4, 38。邊個量度最能代表一般水平？",
        opts: ["平均數 (10)", "中位數 (3)", "分佈域 (36)"],
        ans: 1,
        exp: "極端值 38 會拉高平均數去 10，所以中位數 (3) 較不受影響，最準確。",
      },
    },
  },
  {
    id: "prob",
    strand: "data",
    grade: "S3",
    short: { en: "Probability & Tree", yue: "概率與樹形圖" },
    title: {
      en: "Experimental vs Theoretical Probability & Tree Diagram",
      yue: "實驗概率與理論概率（連樹形圖）",
    },
    subtitle: {
      en: "Run random trials (+1 / +50) and watch experimental probability approach theory",
      yue: "不停抽樣 (+1 / +50)，睇吓實驗概率點樣越嚟越接近理論值",
    },
    hint: {
      en: "Switch between Coloured Balls Bag and Two-Coin Tree Diagram.",
      yue: "可以切換「抽彩球」模擬或者「掟兩次硬幣樹形圖」。",
    },
    legend: [
      ["#1d5fa7", { en: "Experimental", yue: "實驗概率" }],
      ["#c44a32", { en: "Theoretical", yue: "理論概率" }],
    ],
    quiz: {
      en: {
        q: "Two fair coins are tossed. Probability of getting exactly ONE head?",
        opts: ["1/4", "1/2", "3/4"],
        ans: 1,
        exp: "Out of 4 outcomes {HH, HT, TH, TT}, 2 have one head (HT, TH) → 2/4 = 1/2.",
      },
      yue: {
        q: "掟兩枚均勻硬幣，剛好出現「一次公」嘅概率係幾多？",
        opts: ["1/4", "1/2", "3/4"],
        ans: 1,
        exp: "4 個等可能結果 {HH, HT, TH, TT} 入面有 2 個（HT、TH），所以係 2/4 = 1/2。",
      },
    },
  },
];
