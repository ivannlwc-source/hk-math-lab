/* HK Math Lab — Half-Yearly Exam Revision Data (Junior Secondary S2–S3)
   3 High-Yield Topics: Laws of Indices, Change of Subject, Factorization.
   Concise, exam-focused, bilingual (EN / 粵) with Red & Green box highlights.
   Markup helper tokens supported in formulas/steps:
     [[r:...]] -> Red highlight box (target / error / negative)
     [[g:...]] -> Green highlight box (kept / correct / positive) */

window.HKMath = window.HKMath || {};

window.HKMath.REVISION = [
  // =========================================================================
  // TOPIC 1: LAWS OF INDICES (指數定律)
  // =========================================================================
  {
    id: "indices",
    vizId: "indices",
    title: { en: "Laws of Indices", yue: "指數定律" },
    badge: { en: "Topic 1 · S2–S3 Core", yue: "課題 1 · 初中必考" },
    summary: {
      en: "Master all 8 index laws, negative/zero powers, and negative-base sign rules in 3 minutes.",
      yue: "3 分鐘溫晒 8 條指數定律、零／負指數，同埋負底數正負號陷阱。",
    },
    rules: [
      {
        name: { en: "1. Multiply (same base)", yue: "1. 同底相乘" },
        formula: "a[[g:ᵐ]] × a[[r:ⁿ]] = a[[g:ᵐ]][[r:+ⁿ]]",
        note: { en: "Keep base, ADD powers", yue: "底數不變，指數相加" },
      },
      {
        name: { en: "2. Divide (same base)", yue: "2. 同底相除" },
        formula: "a[[g:ᵐ]] ÷ a[[r:ⁿ]] = a[[g:ᵐ]][[r:−ⁿ]]",
        note: { en: "Keep base, SUBTRACT powers", yue: "底數不變，指數相減" },
      },
      {
        name: { en: "3. Power of a power", yue: "3. 次方再次方" },
        formula: "(a[[g:ᵐ]])[[r:ⁿ]] = a[[g:ᵐ]][[r:×ⁿ]]",
        note: { en: "MULTIPLY powers", yue: "指數相乘" },
      },
      {
        name: { en: "4. Product / Quotient power", yue: "4. 積／商的次方" },
        formula: "(ab)[[r:ⁿ]] = a[[r:ⁿ]]b[[r:ⁿ]] · (a/b)[[r:ⁿ]] = a[[r:ⁿ]]/b[[r:ⁿ]]",
        note: { en: "Distribute n to EVERY factor (incl. numbers!)", yue: "派次方俾括號內「每一個」因數（包括係數！）" },
      },
      {
        name: { en: "5. Zero index", yue: "5. 零指數" },
        formula: "a[[g:⁰]] = [[g:1]]   (a ≠ 0)",
        note: { en: "Anything (non-zero) to power 0 is 1", yue: "任何非零數嘅 0 次方都係 1" },
      },
      {
        name: { en: "6. Negative index", yue: "6. 負整數指數" },
        formula: "a[[r:⁻ⁿ]] = [[g:1 / aⁿ]]   ·   (a/b)[[r:⁻ⁿ]] = (b/a)[[g:ⁿ]]",
        note: { en: "Flip top ↔ bottom to make index positive!", yue: "分子分母倒轉，負指數即刻變正！" },
      },
      {
        name: { en: "7. Negative base sign", yue: "7. 負底數正負號" },
        formula: "(−a)[[g:even]] = [[g:+]]aⁿ  ·  (−a)[[r:odd]] = [[r:−]]aⁿ",
        note: { en: "Watch brackets: (−2)² = +4, but −2² = −4!", yue: "留意括號：(−2)² = +4，但 −2² = −4！" },
      },
      {
        name: { en: "8. Different bases", yue: "8. 不同底數處理" },
        formula: "4ⁿ = ([[g:2²]])ⁿ = [[g:2²ⁿ]]  ·  9ⁿ = [[g:3²ⁿ]]",
        note: { en: "Rewrite into prime bases (2, 3, 5) first!", yue: "先統一化做質數底（2, 3, 5）再計！" },
      },
    ],
    traps: [
      {
        wrong: "2³ × 2⁴ = 4⁷",
        right: "2³ × 2⁴ = 2⁷",
        why: { en: "Never multiply the base — keep 2 and add powers.", yue: "底數唔好相乘！保持 2，只加指數。" },
      },
      {
        wrong: "(3x²)³ = 3x⁶",
        right: "(3x²)³ = 27x⁶",
        why: { en: "Remember to cube the coefficient 3 too (3³ = 27)!", yue: "記得前面係數 3 都要三次方 (3³ = 27)！" },
      },
      {
        wrong: "5x⁰ = 0  or  1",
        right: "5x⁰ = 5(1) = 5",
        why: { en: "Power 0 applies ONLY to x, not 5 (unless (5x)⁰ = 1).", yue: "0 次方只係跟住 x，所以係 5 × 1 = 5。" },
      },
      {
        wrong: "x⁻² = −x²",
        right: "x⁻² = 1 / x²",
        why: { en: "A negative index means reciprocal, NOT a minus sign!", yue: "負指數代表倒數（落分母），唔係變負數！" },
      },
    ],
    examples: [
      {
        level: { en: "Lv 1 · Basic", yue: "Lv 1 · 基礎" },
        prompt: { en: "Simplify and express with positive indices:", yue: "化簡並以正指數表示：" },
        expr: "(2x³y⁻¹)² ÷ (4x⁴y)",
        steps: [
          {
            math: "= ([[g:2²]]·x[[g:⁶]]·y[[r:⁻²]]) ÷ (4x⁴y¹)",
            explain: { en: "Expand outer power 2 onto EVERY factor (2² = 4).", yue: "將外層 2 次方派俾每一個因數（包括 2² = 4）。" },
          },
          {
            math: "= ([[g:4]]/[[g:4]]) · x[[g:⁶⁻⁴]] · y[[r:⁻²⁻¹]]",
            explain: { en: "Divide numbers and subtract powers for same bases.", yue: "數字相除，同底數嘅指數相減。" },
          },
          {
            math: "= x[[g:²]] y[[r:⁻³]] = [[g:x² / y³]]",
            explain: { en: "Move negative power y⁻³ to the denominator as y³.", yue: "將負指數 y⁻³ 移落分母變成正指數 y³！" },
          },
        ],
      },
      {
        level: { en: "Lv 2 · Exam Standard", yue: "Lv 2 · 考試必考" },
        prompt: { en: "Simplify (express with positive indices):", yue: "化簡（以正指數表示）：" },
        expr: "(a⁻² b³)⁻³ / (a⁵ b⁻⁴)",
        steps: [
          {
            math: "Numerator = a[[g:⁽⁻²⁾⁽⁻³⁾]] b[[r:⁽³⁾⁽⁻³⁾]] = a[[g:⁶]] b[[r:⁻⁹]]",
            explain: { en: "Multiply each power inside by −3 carefully (watch signs!).", yue: "分子括號內每個指數乘以 −3，小心負負得正！" },
          },
          {
            math: "= a[[g:⁶⁻⁵]] · b[[r:⁻⁹⁻⁽⁻⁴⁾]] = a[[g:¹]] · b[[r:⁻⁵]]",
            explain: { en: "Subtract denominator powers: −9 − (−4) = −9 + 4 = −5.", yue: "減去分母指數：−9 − (−4) = −9 + 4 = −5。" },
          },
          {
            math: "= [[g:a / b⁵]]",
            explain: { en: "Keep positive a on top, flip b⁻⁵ to denominator.", yue: "正指數 a 留分子，b⁻⁵ 放落分母變 b⁵。" },
          },
        ],
      },
      {
        level: { en: "Lv 3 · Prime Base Trick", yue: "Lv 3 · 進階轉底題" },
        prompt: { en: "Evaluate without a calculator:", yue: "不用計算機求值：" },
        expr: "(8ⁿ × 4²ⁿ⁻¹) / 16ⁿ",
        steps: [
          {
            math: "= (([[g:2³]])ⁿ × ([[g:2²]])²ⁿ⁻¹) / ([[g:2⁴]])ⁿ",
            explain: { en: "Convert 8, 4, 16 all into prime base 2.", yue: "全部轉做質數底 2：8=2³、4=2²、16=2⁴。" },
          },
          {
            math: "= (2[[g:³ⁿ]] × 2[[g:⁴ⁿ⁻²]]) / 2[[r:⁴ⁿ]]",
            explain: { en: "Multiply powers: 2(2n − 1) = 4n − 2 (don't forget −1!).", yue: "展開次方：2(2n−1) = 4n−2（千祈唔好漏乘 −1！）。" },
          },
          {
            math: "= 2[[g:(3n+4n−2)−4n]] = [[g:2³ⁿ⁻²]]",
            explain: { en: "Combine top powers then subtract bottom 4n.", yue: "分子相加再減分母 4n，得出 2³ⁿ⁻²！" },
          },
        ],
      },
    ],
    drill: [
      {
        q: { en: "Simplify (−2a³)² × a⁻⁴.", yue: "化簡 (−2a³)² × a⁻⁴。" },
        opts: ["−4a²", "4a²", "4a¹⁰"],
        ans: 1,
        exp: { en: "(−2)² = +4, (a³)² = a⁶, then a⁶ × a⁻⁴ = a² → 4a².", yue: "(−2)² = +4，(a³)² = a⁶，再加指數 6−4 = 2 → 4a²。" },
      },
      {
        q: { en: "Express (x² / y⁻³)⁻² with positive indices.", yue: "以正指數表示 (x² / y⁻³)⁻²。" },
        opts: ["1 / (x⁴y⁶)", "y⁶ / x⁴", "x⁴ / y⁶"],
        ans: 0,
        exp: { en: "x⁻⁴ / y⁶ = 1 / (x⁴y⁶). Both x⁴ and y⁶ end up in the denominator!", yue: "分子變 x⁻⁴、分母變 y⁶，x⁻⁴ 落埋分母 → 1/(x⁴y⁶)。" },
      },
      {
        q: { en: "What is 3⁰ + 3⁻¹?", yue: "3⁰ + 3⁻¹ 等於幾多？" },
        opts: ["4/3", "1/3", "−2"],
        ans: 0,
        exp: { en: "3⁰ = 1 and 3⁻¹ = 1/3, so 1 + 1/3 = 4/3.", yue: "3⁰ = 1，3⁻¹ = 1/3，加埋等於 4/3。" },
      },
      {
        q: { en: "Simplify 9ˣ ÷ 3ˣ⁺¹.", yue: "化簡 9ˣ ÷ 3ˣ⁺¹。" },
        opts: ["3ˣ⁺¹", "3ˣ⁻¹", "3⁻¹"],
        ans: 1,
        exp: { en: "9ˣ = (3²)ˣ = 3²ˣ. Subtract: 2x − (x + 1) = x − 1 → 3ˣ⁻¹.", yue: "9ˣ = 3²ˣ，減指數 2x − (x+1) = x−1 → 3ˣ⁻¹。" },
      },
    ],
  },

  // =========================================================================
  // TOPIC 2: CHANGE OF SUBJECT (變換主項)
  // =========================================================================
  {
    id: "subject",
    vizId: "equation",
    title: { en: "Change of Subject", yue: "公式變換主項" },
    badge: { en: "Topic 2 · S2–S3 Core", yue: "課題 2 · 初中必考" },
    summary: {
      en: "Follow the 5-step Red/Green box routine: spot the red target, clear fractions, group, factorize, divide!",
      yue: "跟實 5 步紅綠框口訣：鎖定紅色主項 → 去分母 → 拆括號 → 移項抽公因數 → 除走係數！",
    },
    rules: [
      {
        name: { en: "Step 1 · Clear Fractions", yue: "第 1 步 · 先去分母" },
        formula: "[[g:A]] = ([[r:x]] + b) / [[g:c]]  ⇒  [[g:Ac]] = [[r:x]] + b",
        note: { en: "Multiply both sides by the denominator (or cross-multiply).", yue: "兩邊同乘分母（或者交叉相乘），即刻變平面式！" },
      },
      {
        name: { en: "Step 2 · Expand Brackets", yue: "第 2 步 · 拆開括號" },
        formula: "a([[r:x]] − b) = c  ⇒  a[[r:x]] − ab = c",
        note: { en: "Free the red target if it is trapped inside brackets.", yue: "如果紅色主項困喺括號入面，先拆括號放佢出嚟。" },
      },
      {
        name: { en: "Step 3 · Group Red vs Green", yue: "第 3 步 · 紅放左，綠放右" },
        formula: "[[r:ax − cx]] = [[g:d − b]]",
        note: { en: "Move ALL target terms to ONE side, others to the other side (flip signs!).", yue: "所有含主項嘅紅框搬埋同一邊，其餘綠框搬去另一邊（記得變號！）。" },
      },
      {
        name: { en: "Step 4 · Factorize Target", yue: "第 4 步 · 抽出主項" },
        formula: "[[r:x]][[g:(a − c)]] = [[g:d − b]]",
        note: { en: "When target appears TWICE, take it out as a common factor!", yue: "主項出現兩次或以上？用因式分解抽佢出嚟，變返得一個！" },
      },
      {
        name: { en: "Step 5 · Divide (or √ / Square)", yue: "第 5 步 · 除走綠框" },
        formula: "[[r:x]] = [[g:(d − b) / (a − c)]]",
        note: { en: "Check final answer: target MUST NOT appear on the RHS!", yue: "最後檢查：等號右邊絕對唔可以再見到主項！" },
      },
    ],
    traps: [
      {
        wrong: "ax + b = c  ⇒  x = c/a − b",
        right: "ax = c − b  ⇒  x = (c − b) / a",
        why: { en: "Divide the ENTIRE side by a, not just c! Move +b first.", yue: "除 a 要成條右式一齊除，所以先移走 +b 最安全！" },
      },
      {
        wrong: "1/a + 1/b = 1/x  ⇒  x = a + b",
        right: "(b + a)/(ab) = 1/x  ⇒  x = ab / (a + b)",
        why: { en: "NEVER flip fractions individually! Combine into ONE fraction first.", yue: "千祈唔可以逐個分數倒轉！要先通分合併成一個分數先倒轉！" },
      },
      {
        wrong: "3x = y + x  ⇒  x = (y + x) / 3",
        right: "3x − x = y  ⇒  2x = y  ⇒  x = y / 2",
        why: { en: "Subject x cannot stay on the right side — collect ALL x terms first!", yue: "右邊仲有 x 就唔算完成！必須先搬晒去左邊合併。" },
      },
      {
        wrong: "a − x = b  ⇒  x = b − a",
        right: "a − b = x  ⇒  x = a − b",
        why: { en: "Watch the minus in front of x! Move −x to the right to make +x.", yue: "小心 x 前面有負號！將 −x 移去右邊變 +x 最唔易錯。" },
      },
    ],
    examples: [
      {
        level: { en: "Lv 1 · Brackets & Fractions", yue: "Lv 1 · 分數與括號" },
        prompt: { en: "Make x the subject:", yue: "令 x 成為主項：" },
        expr: "y = (2x − 3) / 5",
        steps: [
          {
            math: "[[g:5y]] = 2[[r:x]] − 3",
            explain: { en: "Multiply both sides by 5 to clear the fraction.", yue: "兩邊同乘 5 去掉分母。" },
          },
          {
            math: "[[g:5y + 3]] = 2[[r:x]]",
            explain: { en: "Move −3 to the green side (becomes +3).", yue: "將 −3 移過去變 +3。" },
          },
          {
            math: "[[r:x]] = [[g:(5y + 3) / 2]]",
            explain: { en: "Divide the whole green expression by 2.", yue: "整舊綠框一齊除以 2 就搞掂！" },
          },
        ],
      },
      {
        level: { en: "Lv 2 · Subject Appears Twice!", yue: "Lv 2 · 必考（主項出現兩次）" },
        prompt: { en: "Make x the subject:", yue: "令 x 成為主項：" },
        expr: "y = (x + 2) / (x − 1)",
        steps: [
          {
            math: "y([[r:x]] − 1) = [[r:x]] + 2  ⇒  [[r:xy]] − [[g:y]] = [[r:x]] + [[g:2]]",
            explain: { en: "Clear denominator (x − 1) and expand brackets.", yue: "先乘走分母 (x − 1)，再拆開括號。" },
          },
          {
            math: "[[r:xy − x]] = [[g:y + 2]]",
            explain: { en: "Put all RED x-terms on the left, GREEN terms on the right.", yue: "含 x 嘅紅框放左邊，其他綠框放右邊。" },
          },
          {
            math: "[[r:x]][[g:(y − 1)]] = [[g:y + 2]]  ⇒  [[r:x]] = [[g:(y + 2) / (y − 1)]]",
            explain: { en: "Factor out x, then divide by (y − 1)!", yue: "抽出公因數 x，再除走 (y − 1)！" },
          },
        ],
      },
      {
        level: { en: "Lv 3 · Reciprocal Formula", yue: "Lv 3 · 進階倒數公式" },
        prompt: { en: "Make f the subject (Lens formula):", yue: "令 f 成為主項（必考倒數題）：" },
        expr: "1/u + 1/v = 1/f",
        steps: [
          {
            math: "[[g:(v + u) / (uv)]] = 1 / [[r:f]]",
            explain: { en: "Combine LHS into ONE single fraction using common denominator uv.", yue: "先將左邊通分合併成「一個」分數 (v+u)/(uv)！" },
          },
          {
            math: "[[r:f]] = [[g:uv / (u + v)]]",
            explain: { en: "Now both sides are single fractions — safely flip both upside down!", yue: "兩邊都係單一分數，依家先可以一齊上下倒轉！" },
          },
        ],
      },
    ],
    drill: [
      {
        q: { en: "Make b the subject of A = (1/2)bh.", yue: "令 b 成為 A = (1/2)bh 嘅主項。" },
        opts: ["b = 2A / h", "b = A / (2h)", "b = 2A − h"],
        ans: 0,
        exp: { en: "Multiply by 2: 2A = bh, then divide by h → b = 2A / h.", yue: "先乘 2 得 2A = bh，再除以 h → b = 2A/h。" },
      },
      {
        q: { en: "Make x the subject of ax + 3 = bx + 7.", yue: "令 x 成為 ax + 3 = bx + 7 嘅主項。" },
        opts: ["x = 4 / (a + b)", "x = 4 / (a − b)", "x = 10 / (a − b)"],
        ans: 1,
        exp: { en: "ax − bx = 7 − 3 ⇒ x(a − b) = 4 ⇒ x = 4 / (a − b).", yue: "移項得 ax − bx = 4，抽 x 得 x(a−b) = 4 → 4/(a−b)。" },
      },
      {
        q: { en: "Make y the subject of 3x − 2y = 6.", yue: "令 y 成為 3x − 2y = 6 嘅主項。" },
        opts: ["y = (3x − 6) / 2", "y = (6 − 3x) / 2", "y = 3x − 3"],
        ans: 0,
        exp: { en: "Move −2y right & 6 left: 3x − 6 = 2y ⇒ y = (3x − 6) / 2.", yue: "將 −2y 搬去右邊：3x − 6 = 2y → (3x − 6)/2。" },
      },
      {
        q: { en: "Make a the subject of k = (a + 1) / (a − 2).", yue: "令 a 成為 k = (a + 1) / (a − 2) 嘅主項。" },
        opts: ["a = (2k + 1) / (k − 1)", "a = (2k − 1) / (k + 1)", "a = (1 − 2k) / (k − 1)"],
        ans: 0,
        exp: { en: "ka − 2k = a + 1 ⇒ a(k − 1) = 2k + 1 ⇒ a = (2k + 1)/(k − 1).", yue: "ka − 2k = a + 1 ⇒ a(k−1) = 2k+1 → (2k+1)/(k−1)。" },
      },
    ],
  },

  // =========================================================================
  // TOPIC 3: FACTORIZATION (因式分解)
  // =========================================================================
  {
    id: "factor",
    vizId: "poly",
    title: { en: "Factorization", yue: "因式分解" },
    badge: { en: "Topic 3 · S2–S3 Core", yue: "課題 3 · 初中必考" },
    summary: {
      en: "Always follow the 4-Step Decision Order: 1. HCF → 2. Identities → 3. Grouping → 4. Cross Method!",
      yue: "記實 4 步優先次序：1. 抽公因數 (HCF) → 2. 恆等式 → 3. 分組 → 4. 十字相乘法！",
    },
    rules: [
      {
        name: { en: "Priority 1 · Common Factor (HCF)", yue: "第 1 優先 · 抽公因數" },
        formula: "[[g:k]]a + [[g:k]]b = [[g:k]](a + b)",
        note: { en: "ALWAYS check for HCF first (numbers + letters + negative sign)!", yue: "無論幾多項，第一步永遠先睇有冇公因數可以抽！" },
      },
      {
        name: { en: "Priority 2A · Diff. of 2 Squares", yue: "第 2A · 平方差（2 項）" },
        formula: "[[g:a²]] [[r:− b²]] = ([[g:a]] + [[r:b]])([[g:a]] [[r:− b]])",
        note: { en: "2 terms separated by MINUS! (Note: a² + b² cannot be factored!)", yue: "兩項中間係減號！記住 a² + b² 係分解唔到！" },
      },
      {
        name: { en: "Priority 2B · Perfect Square", yue: "第 2B · 完全平方（3 項）" },
        formula: "a² [[g:± 2ab]] + b² = (a [[g:±]] b)²",
        note: { en: "Check if middle term equals ±2 × √first × √last.", yue: "檢查頭尾係咪完全平方，中間係咪 ±2ab。" },
      },
      {
        name: { en: "Priority 3 · Grouping (4 terms)", yue: "第 3 · 分組法（4 項）" },
        formula: "[[g:ax + ay]] + [[r:bx + by]] = [[g:a]](x+y) + [[r:b]](x+y) = (x+y)([[g:a]]+[[r:b]])",
        note: { en: "Split 2 + 2 (or 3 + 1 using a² − b²!) to reveal a matching bracket.", yue: "分成 2+2 組（或 3+1 配平方差！），抽出相同括號。" },
      },
      {
        name: { en: "Priority 4 · Cross Method (ax²+bx+c)", yue: "第 4 · 十字相乘法（3 項）" },
        formula: "x² + ([[g:p]]+[[r:q]])x + [[g:p]][[r:q]] = (x + [[g:p]])(x + [[r:q]])",
        note: { en: "Cross-multiply green & red diagonal boxes to match middle term bx!", yue: "交叉相乘紅綠斜線，加埋要剛好等於中間項 bx！" },
      },
      {
        name: { en: "Final Check · Factor Completely!", yue: "最後檢查 · 分解到最盡！" },
        formula: "x⁴ − 16 = (x² + 4)[[r:(x² − 4)]] = (x² + 4)[[g:(x + 2)(x − 2)]]",
        note: { en: "Inspect every bracket at the end — can any bracket factor again?", yue: "寫完答案望多眼每個括號，睇吓仲可唔可以再拆！" },
      },
    ],
    traps: [
      {
        wrong: "2x² − 18 = (2x − 6)(x + 3)",
        right: "2x² − 18 = 2(x² − 9) = 2(x + 3)(x − 3)",
        why: { en: "Always pull out HCF = 2 FIRST, or you leave an unfactored bracket!", yue: "唔抽公因數 2 出嚟，(2x − 6) 冇抽盡會扣分！" },
      },
      {
        wrong: "x² + 9 = (x + 3)²",
        right: "x² + 9 cannot be factorized",
        why: { en: "(x + 3)² = x² + 6x + 9. Sum of two squares does NOT factor!", yue: "(x+3)² 會多咗 +6x，平方「和」係分解唔到！" },
      },
      {
        wrong: "ax − ay − bx + by = a(x−y) − b(x+y)",
        right: "= a(x − y) − b(x − y) = (a − b)(x − y)",
        why: { en: "Factoring out −b flips +by into −y inside the bracket!", yue: "抽負數 −b 出嚟，括號入面 +by 要變號做 −y！" },
      },
      {
        wrong: "x² − 5x + 6 = (x − 6)(x + 1)",
        right: "x² − 5x + 6 = (x − 2)(x − 3)",
        why: { en: "Product must be +6 (same signs!), not −6: (−2)(−3) = +6 & sum = −5.", yue: "常數係 +6 要同號！(−2)(−3) = +6 且加埋 = −5。" },
      },
    ],
    examples: [
      {
        level: { en: "Lv 1 · HCF + Diff. of Squares", yue: "Lv 1 · 抽公因數＋平方差" },
        prompt: { en: "Factorize completely:", yue: "完全因式分解：" },
        expr: "3x² − 12y²",
        steps: [
          {
            math: "= [[g:3]](x² − 4y²)",
            explain: { en: "Step 1: Take out common factor 3 first!", yue: "第 1 步：先抽公因數 3 出嚟！" },
          },
          {
            math: "= 3([[g:x]]² − [[r:(2y)]]²)",
            explain: { en: "Spot Difference of Two Squares: 4y² = (2y)².", yue: "認出平方差：4y² = (2y)²。" },
          },
          {
            math: "= [[g:3(x + 2y)(x − 2y)]]",
            explain: { en: "Apply a² − b² = (a + b)(a − b). Fully factored!", yue: "套用 a² − b² = (a+b)(a−b)，完成！" },
          },
        ],
      },
      {
        level: { en: "Lv 2 · Cross Method (a > 1)", yue: "Lv 2 · 十字相乘法 (a > 1)" },
        prompt: { en: "Factorize:", yue: "因式分解：" },
        expr: "2x² − 7x + 3",
        steps: [
          {
            math: "Split 2x² = [[g:2x]] · [[g:x]]   &   +3 = [[r:(−1)]] · [[r:(−3)]]",
            explain: { en: "Constant is +3 and middle is −7x → both factors must be NEGATIVE.", yue: "常數正 (+3)、中間負 (−7x)，所以兩個常數都係負數。" },
          },
          {
            math: "Cross check: ([[g:2x]])([[r:−3]]) + ([[g:x]])([[r:−1]]) = [[r:−6x − x]] = −7x ✓",
            explain: { en: "Verify diagonal products add up exactly to −7x!", yue: "交叉相乘檢查：−6x + (−x) = −7x，中晒！" },
          },
          {
            math: "= [[g:(2x − 1)(x − 3)]]",
            explain: { en: "Read straight across each row (NOT diagonally!).", yue: "記住「打橫讀」寫括號：(2x − 1)(x − 3)！" },
          },
        ],
      },
      {
        level: { en: "Lv 3 · 3 + 1 Grouping (Exam Boss)", yue: "Lv 3 · 必考 3+1 分組題" },
        prompt: { en: "Factorize:", yue: "因式分解：" },
        expr: "x² − 6x + 9 − y²",
        steps: [
          {
            math: "= [[g:(x² − 6x + 9)]] [[r:− y²]]",
            explain: { en: "2+2 grouping fails here — spot the 3-term perfect square first!", yue: "2+2 分唔到！認出頭三項係完全平方！" },
          },
          {
            math: "= [[g:(x − 3)²]] [[r:− y²]]",
            explain: { en: "Factor the green group into (x − 3)².", yue: "將頭三項寫成 (x − 3)²，依家變成平方差！" },
          },
          {
            math: "= [[g:(x − 3 + y)(x − 3 − y)]]",
            explain: { en: "Apply A² − B² = (A + B)(A − B) with A = (x − 3) and B = y.", yue: "用 A² − B² = (A+B)(A−B) 直接拆開！" },
          },
        ],
      },
    ],
    drill: [
      {
        q: { en: "Factorize x² − 5x − 14.", yue: "因式分解 x² − 5x − 14。" },
        opts: ["(x − 7)(x + 2)", "(x + 7)(x − 2)", "(x − 14)(x + 1)"],
        ans: 0,
        exp: { en: "(−7)(+2) = −14 and −7 + 2 = −5 → (x − 7)(x + 2).", yue: "(−7)(+2) = −14，而且 −7 + 2 = −5 → (x − 7)(x + 2)。" },
      },
      {
        q: { en: "Factorize 4a² − 25b² completely.", yue: "完全因式分解 4a² − 25b²。" },
        opts: ["(4a − 5b)(a + 5b)", "(2a − 5b)²", "(2a + 5b)(2a − 5b)"],
        ans: 2,
        exp: { en: "(2a)² − (5b)² = (2a + 5b)(2a − 5b).", yue: "(2a)² − (5b)² = (2a + 5b)(2a − 5b)。" },
      },
      {
        q: { en: "Factorize 2x² − 8 completely.", yue: "完全因式分解 2x² − 8。" },
        opts: ["2(x² − 4)", "2(x + 2)(x − 2)", "(2x + 4)(x − 2)"],
        ans: 1,
        exp: { en: "Pull out HCF 2 first: 2(x² − 4) = 2(x + 2)(x − 2).", yue: "先抽 2 得 2(x² − 4)，再用平方差拆盡做 2(x+2)(x−2)。" },
      },
      {
        q: { en: "Factorize x² − y² + 2x − 2y.", yue: "因式分解 x² − y² + 2x − 2y。" },
        opts: ["(x − y)(x + y + 2)", "(x + y)(x − y + 2)", "(x − y)(x − y + 2)"],
        ans: 0,
        exp: { en: "(x+y)(x−y) + 2(x−y) = (x − y)(x + y + 2).", yue: "頭兩項用平方差：(x+y)(x−y) + 2(x−y)，抽 (x−y) → (x−y)(x+y+2)。" },
      },
    ],
  },
];
