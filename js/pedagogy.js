/* HK Math Lab (S1–S6) — Differentiated Learning Layer (All 41 Topics)
   - Lower-ability support: 3 progressive hints (Visual Cue → Key Formula → Common Trap)
   - Higher-ability stretch: HKDSE-style Exploration / Extension Challenge + Revealable Solution
   Plain data object so teachers can edit wording anytime! */

window.HKMath = window.HKMath || {};

window.HKMath.PEDAGOGY = {
  // ======================= S1–S3 NUMBER & ALGEBRA =======================
  directed: {
    hints: {
      en: [
        "Find the blue start dot (a) on the number line first — ignore the answer for a moment.",
        "Adding a positive or subtracting a negative jumps RIGHT; adding a negative or subtracting a positive jumps LEFT.",
        "Watch out: (−3) − (−5) has two minus signs together, so rewrite it as −3 + 5 before jumping!",
      ],
      yue: [
        "先喺數線上搵到藍色起點 a，唔使急住計住。",
        "加正數／減負數＝向右跳；加負數／減正數＝向左跳。",
        "避開陷阱：見到連續兩個負號（例如 −(−5)），先改寫做 +5 先至開始計！",
      ],
    },
    challenge: {
      en: {
        q: "Can a − b ever be GREATER than a? Try finding values of a and b on the sliders to prove when this happens.",
        ans: "Yes! Whenever b < 0 (a negative number), subtracting b adds |b|, so a − b > a.",
      },
      yue: {
        q: "a − b 有冇可能「大過」原本嘅 a？試吓拉動滑桿搵出條件。",
        ans: "有！只要 b 係負數 (b < 0)，減去負數就會變成加正數，結果必然大過 a。",
      },
    },
  },
  percent: {
    hints: {
      en: [
        "Look at the dashed vertical reference line: anything longer than the Cost bar is a Profit, shorter is a Loss.",
        "Always multiply step by step: Marked = Cost × (1 + markup%), Selling = Marked × (1 − discount%).",
        "Common trap: +40% then −25% is NOT +15% because the 25% discount is taken off the bigger Marked Price!",
      ],
      yue: [
        "睇住藍色虛線：售價條長過成本就係賺，短過就係蝕。",
        "分兩步乘最安全：標價 = 成本 × (1+加價%)；售價 = 標價 × (1−折扣%)。",
        "避開陷阱：加價 40% 再打七五折（減 25%）唔係賺 15%！因為折扣係乘落「標價」度。",
      ],
    },
    challenge: {
      en: {
        q: "If an item is marked up by 50%, what exact discount % makes the shop break even (0% profit)?",
        ans: "33.3% (1/3 off): Marked = 1.5C, so Selling = 1.5C × (1 − d) = C ⇒ 1 − d = 2/3 ⇒ d = 1/3 ≈ 33.3%.",
      },
      yue: {
        q: "如果貨品先加價 50% 做標價，要減幾多 %（幾多折）先會剛好「打和（唔賺唔蝕）」？",
        ans: "減 33.3%（約六七折）：1.5 × (1 − d) = 1 ⇒ d = 1/3 ≈ 33.3%，絕對唔係減 50%！",
      },
    },
  },
  ratio: {
    hints: {
      en: [
        "Count the total number of equal blocks first (a + b parts).",
        "Divide Total by (a + b) to find the value of 1 single part, then multiply by a and by b.",
        "In Fig 1 vs Fig 2: Direct goes straight through (0, 0), whereas Inverse curves down and NEVER touches the axes.",
      ],
      yue: [
        "第一步先數晒總共有幾多份（a + b 份）。",
        "用總數除以總份數搵出「1 份值幾多」，再分別乘返 a 同 b。",
        "睇左右兩圖：正比例係過原點嘅直線；反比例係曲線，永遠唔會掂到 x 軸或 y 軸。",
      ],
    },
    challenge: {
      en: {
        q: "If x doubles in Fig 1 (Direct) vs Fig 2 (Inverse), what happens to y in each case?",
        ans: "In Direct proportion, y doubles (×2). In Inverse proportion, y is cut in half (÷2) so x·y stays constant.",
      },
      yue: {
        q: "當 x 變大 2 倍時，圖 1（正比例）同圖 2（反比例）嘅 y 會分別點變？",
        ans: "正比例嘅 y 亦會變大 2 倍；反比例嘅 y 會縮細一半（÷2），保持 x·y = k 不變。",
      },
    },
  },
  indices: {
    hints: {
      en: [
        "Count the colored tiles: each tile represents one copy of the base a multiplied together.",
        "Same base multiplying → ADD powers; dividing → SUBTRACT powers; power of a power → MULTIPLY powers.",
        "Common trap: a⁰ = 1 (NOT 0!) and a⁻ⁿ = 1/aⁿ (it is a positive fraction, NOT a negative number!).",
      ],
      yue: [
        "數一數圖入面有幾多塊寫住底數 a 嘅磚塊，乘埋就係答案。",
        "同底相乘＝指數相加；相除＝相減；次方再次方＝指數相乘。",
        "避開陷阱：a⁰ = 1（唔係 0！）；負指數 a⁻ⁿ = 1/aⁿ（係分數，唔係負數！）。",
      ],
    },
    challenge: {
      en: {
        q: "Why does 2³ + 2³ equal 2⁴ instead of 2⁶? Explain using factor tiles.",
        ans: "2³ + 2³ = 2 × 2³ = 2¹ × 2³ = 2⁴. Index laws only add exponents when MULTIPLYING, not adding!",
      },
      yue: {
        q: "點解 2³ + 2³ 等於 2⁴ 而唔係 2⁶？",
        ans: "2³ + 2³ = 2 × 2³ = 2¹ × 2³ = 2⁴。指數定律只適用於乘除，加法唔可以直接加指數！",
      },
    },
  },
  equation: {
    hints: {
      en: [
        "Think of the balance scale: undo the loose number (+b) first before dividing by a.",
        "For inequalities: solid dot ● means 'or equal to' (≤, ≥); open circle ○ means strictly (<, >).",
        "Red alert: whenever you divide or multiply BOTH sides of an inequality by a NEGATIVE number, FLIP the sign!",
      ],
      yue: [
        "睇天秤：先兩邊一齊拎走常數 b，最後先除以 x 嘅系數 a。",
        "不等式數線：實心圓 ● 代表「包括等於」(≤/≥)，空心圓 ○ 代表「唔包」(< / >)。",
        "紅色警報：兩邊同時乘或者除以「負數」嗰陣，不等號方向一定要反轉！",
      ],
    },
    challenge: {
      en: {
        q: "Prove with a concrete number why −2x ≤ 6 flips to x ≥ −3 (test x = 0 and x = −5).",
        ans: "Try x = 0: −2(0) = 0 ≤ 6 (True!), so 0 must be in the solution. Only x ≥ −3 includes 0.",
      },
      yue: {
        q: "用代入數字嘅方法解釋點解 −2x ≤ 6 一定要反轉做 x ≥ −3（試代入 x = 0）。",
        ans: "代 x = 0 入去：−2(0) = 0 ≤ 6 成立！所以答案一定要包含 0，即係 x ≥ −3 而唔係 x ≤ −3。",
      },
    },
  },
  simul: {
    hints: {
      en: [
        "Every point on Line 1 satisfies Equation 1; the green dot is the ONLY point on BOTH lines.",
        "Compare the slopes m₁ and m₂ first: different slopes always meet at 1 point.",
        "Same slope (m₁ = m₂)? Check c₁ vs c₂ — different intercepts mean parallel (no solution)!",
      ],
      yue: [
        "綠點交點同時喺兩條線上面，即係同時滿足兩條方程嘅唯一 (x, y)。",
        "先比較斜率 m₁ 同 m₂：斜率唔同就一定相交於 1 點。",
        "如果 m₁ = m₂，再睇 c₁ 同 c₂：唔同就係平行線（無解），一樣就係重合（無限個解）。",
      ],
    },
    challenge: {
      en: {
        q: "Set sliders so the system has NO solution, then change ONLY one slider to make it have INFINITE solutions.",
        ans: "Make m₁ = m₂ with c₁ ≠ c₂ (parallel, 0 solutions). Then set c₂ = c₁ so the lines overlap completely!",
      },
      yue: {
        q: "先調校滑桿整出「無解」，再只改動一個滑桿令佢變成「無限個解」。",
        ans: "先設 m₁ = m₂ 但 c₁ ≠ c₂（平行無解），再將 c₂ 拉到等於 c₁ 就會完全重合！",
      },
    },
  },
  poly: {
    hints: {
      en: [
        "Multiply each top label by each left label to fill the 4 rectangular boxes.",
        "Add the two x-boxes (px + qx) to get the middle term, and multiply p × q for the bottom-right constant.",
        "Common trap: (x + 3)² is NOT x² + 9 — don't forget the two +3x boxes in the corners (+6x)!",
      ],
      yue: [
        "將上方同左方嘅標籤相乘，就會填滿四個面積格仔。",
        "中間項係兩個 x 格相加 (p + q)x；右下角常數項係 p × q。",
        "避開陷阱：(x + 3)² 唔等於 x² + 9，記住唔好漏咗旁邊兩格 +3x（共 +6x）！",
      ],
    },
    challenge: {
      en: {
        q: "Can you factorize x² + 4 over the real numbers? Check what happens to the p + q and p·q boxes.",
        ans: "No! You'd need p + q = 0 (so q = −p) AND p·q = −p² = +4, impossible for any real p.",
      },
      yue: {
        q: "x² + 4 喺實數範圍內可唔可以因式分解？試用面積格仔解釋。",
        ans: "唔可以！要中間項消去必須 q = −p，但咁樣常數項 p·q = −p² 必定係負數，冇可能等於 +4。",
      },
    },
  },

  // ======================= S1–S3 SHAPE, SPACE & MEASURES =======================
  angles: {
    hints: {
      en: [
        "First check the parallel arrows (>) on AB and CD — these rules ONLY work when lines are parallel!",
        "Look for the letter shape: F = Corresponding (equal), Z = Alternate (equal), C = Interior (add to 180°).",
        "Common trap: Interior (C) angles are NOT equal unless the transversal is 90° — they add up to 180°!",
      ],
      yue: [
        "第一步先確認兩條藍線有平行箭嘴 (AB ∥ CD)，唔平行就唔可以用！",
        "記英文字母形狀：F＝同位角（相等）、Z＝內錯角（相等）、C＝同旁內角（加埋 180°）。",
        "避開陷阱：C 型同旁內角唔係相等，係互補（加埋 180°）！",
      ],
    },
    challenge: {
      en: {
        q: "At what exact angle α do ALL 8 angles formed by the transversal become equal?",
        ans: "α = 90°! When the transversal is perpendicular to AB ∥ CD, both α and 180° − α equal 90°.",
      },
      yue: {
        q: "截線角度 α 要係幾多度，圖中所有 8 隻角先會全部相等？",
        ans: "α = 90°！當截線垂直於平行線時，α 同 180° − α 都係 90°。",
      },
    },
  },
  triangles: {
    hints: {
      en: [
        "Drag one corner slowly and watch the other two angles adjust so the total stays 180°.",
        "Exterior angle = sum of the TWO far interior angles (NOT the angle right next to it!).",
        "Turn on 'Show Similar △' to compare Fig 1 & Fig 2 side by side: angles stay equal, area scales by k².",
      ],
      yue: [
        "慢慢拖動一隻角，睇住另外兩隻角點樣補返數，令總和永遠係 180°。",
        "外角等於「對面兩隻唔相鄰嘅內角」相加，唔好加錯隔離嗰隻！",
        "勾選「顯示相似三角形」睇左右兩圖：所有角唔變，面積縮放倍數係 k²。",
      ],
    },
    challenge: {
      en: {
        q: "If two similar triangles have an area ratio of 9 : 25, what is their perimeter ratio?",
        ans: "3 : 5! Since Area ratio = k² = 9/25, the length (and perimeter) ratio is √(9/25) = 3/5.",
      },
      yue: {
        q: "兩個相似三角形嘅面積比係 9 : 25，佢哋嘅周界比係幾多？",
        ans: "3 : 5！面積比係 k² = 9/25，開方就搵返邊長同周界比 3 : 5。",
      },
    },
  },
  pythagoras: {
    hints: {
      en: [
        "Always find the right-angle square symbol first — the side OPPOSITE it is the longest side (hypotenuse c).",
        "Add the areas of the blue square (a²) and teal square (b²) to get the coral square (c²).",
        "Common trap: don't forget to take the SQUARE ROOT at the end (c = √(a² + b²)), and subtract when finding a leg!",
      ],
      yue: [
        "先搵出直角符號，佢對面最長嗰條邊先係斜邊 c。",
        "將藍色正方形 (a²) 同綠色正方形 (b²) 面積相加，就係紅色斜邊正方形 (c²)。",
        "避開陷阱：最後記得開方根！如果題目叫你搵直角邊，要用斜邊² 減 另一直角邊²。",
      ],
    },
    challenge: {
      en: {
        q: "If a triangle has sides 6, 8, and 11, is it right-angled, acute, or obtuse? Explain using c² vs a² + b².",
        ans: "Obtuse! Because 11² = 121 > 6² + 8² = 100, the angle opposite side 11 opens wider than 90°.",
      },
      yue: {
        q: "一個三角形三邊長 6、8、11，佢係直角、銳角定鈍角三角形？",
        ans: "鈍角三角形！因為 11² = 121 大過 6² + 8² = 100，最長邊對面隻角大過 90°。",
      },
    },
  },
  transform: {
    hints: {
      en: [
        "Track just ONE vertex first (like B → B′) instead of looking at the whole triangle at once.",
        "Reflection across x-axis flips y; reflection across y-axis flips x; 180° rotation flips BOTH signs.",
        "Rotation 90° anticlockwise swaps x and y and negates the new x: (x, y) → (−y, x).",
      ],
      yue: [
        "唔好一次過睇晒成個三角形，先追住一個頂點（例如 B → B′）睇規律！",
        "沿 x 軸反射變 y 號；沿 y 軸反射變 x 號；轉 180° 兩邊一齊變號。",
        "逆時針轉 90° 記法：x 同 y 交換位置，前面加個負號 → (−y, x)。",
      ],
    },
    challenge: {
      en: {
        q: "Reflect (x, y) across the x-axis, then reflect the result across the y-axis. Which single rotation does the exact same thing?",
        ans: "A 180° rotation about the origin! (x, y) → (x, −y) → (−x, −y).",
      },
      yue: {
        q: "先沿 x 軸反射，再沿 y 軸反射，等同邊一種單一旋轉變換？",
        ans: "繞原點旋轉 180°！因為 (x, y) → (x, −y) → (−x, −y)。",
      },
    },
  },
  solid3d: {
    hints: {
      en: [
        "Drag left/right on the canvas to inspect the base shape and vertical height h.",
        "Pointy shapes (Cone, Pyramid) always have a 1/3 in front of their volume formula!",
        "Common trap: for Cone curved surface area (πrl), l is the SLANT height √(r² + h²), NOT vertical height h!",
      ],
      yue: [
        "可以左右拖動立體圖睇清楚底面同垂直高度 h。",
        "記口訣：尖頂立體（圓錐、角錐）體積公式前面永遠有個「1/3」！",
        "避開陷阱：圓錐曲面面積 πrl 入面嘅 l 係斜高 √(r² + h²)，唔係垂直高 h！",
      ],
    },
    challenge: {
      en: {
        q: "If you double BOTH the radius r and height h of a cone, by what factor does its volume multiply?",
        ans: "8× (2³)! Volume ∝ r²h, so (2r)²(2h) = 8r²h.",
      },
      yue: {
        q: "如果將圓錐嘅半徑 r 同高 h 同時放大 2 倍，體積會變成原本嘅幾多倍？",
        ans: "8 倍 (2³)！因為體積正比於 r²h：(2r)²(2h) = 8r²h。",
      },
    },
  },
  coord: {
    hints: {
      en: [
        "Look at the dashed red right triangle: horizontal side is Δx, vertical side is Δy.",
        "Slope m = rise / run = (y₂ − y₁) / (x₂ − x₁); Midpoint averages the x's and averages the y's.",
        "Common trap: don't swap x and y in the slope formula! Vertical lines have Δx = 0 (undefined slope).",
      ],
      yue: [
        "睇紅色虛線直角三角形：打橫係 Δx，打直係 Δy。",
        "斜率 m = Δy ÷ Δx；中點係 (x 平均, y 平均)；距離用畢氏定理 √(Δx² + Δy²)。",
        "避開陷阱：斜率記住係「y 放分子、x 放分母」；垂直線 Δx = 0，斜率未定義。",
      ],
    },
    challenge: {
      en: {
        q: "Drag P and Q to make a horizontal line, then turn on 'Perp.'. Why does m₁ × m₂ = −1 break down here?",
        ans: "A horizontal line has m₁ = 0, and its perpendicular is vertical (m₂ undefined). You cannot multiply 0 × ∞!",
      },
      yue: {
        q: "將 PQ 拖成水平線，再開「垂直」。點解呢度用唔到 m₁ × m₂ = −1？",
        ans: "水平線斜率係 0，佢嘅垂直線係鉛垂線（斜率未定義），呢個係唯一例外情況。",
      },
    },
  },
  trig: {
    hints: {
      en: [
        "Label the 3 sides relative to angle θ first: Hypotenuse (longest), Opposite (across from θ), Adjacent (next to θ).",
        "Use SOH-CAH-TOA: sin = O/H, cos = A/H, tan = O/A.",
        "Change Adjacent A while keeping θ fixed — notice the side lengths change, but sin, cos, tan stay IDENTICAL!",
      ],
      yue: [
        "先對住角度 θ 標好三條邊：斜邊 (H 最長)、對邊 (O 喺 θ 對面)、鄰邊 (A 喺 θ 隔離)。",
        "背口訣 SOH-CAH-TOA：sin = 對/斜，cos = 鄰/斜，tan = 對/鄰。",
        "試吓固定 θ 只改鄰邊 A：邊長會變，但 sin、cos、tan 嘅數值完全唔變！",
      ],
    },
    challenge: {
      en: {
        q: "Compare sin 30° and cos 60° using the preset buttons. Why does sin θ always equal cos(90° − θ)?",
        ans: "The other acute angle in the right triangle is (90° − θ), and its Adjacent side is θ's Opposite side!",
      },
      yue: {
        q: "撳 30° 同 60° 比較 sin 30° 同 cos 60°。點解 sin θ 永遠等於 cos(90° − θ)？",
        ans: "直角三角形另一隻銳角係 90° − θ，佢嘅「鄰邊」剛好就係 θ 嘅「對邊」！",
      },
    },
  },

  // ======================= S1–S3 DATA HANDLING =======================
  stats: {
    hints: {
      en: [
        "Compare the red vertical Mean line with the teal Median line on the Dot Plot.",
        "Always SORT the data from smallest to largest before finding Median, Q1, Q3, or IQR!",
        "Watch how adding one extreme value (45) drags the Mean far right while the Median barely moves.",
      ],
      yue: [
        "對比點圖上面嘅紅色平均線同綠色中位線，睇吓佢哋隔幾遠。",
        "搵中位數、Q1、Q3 同四分位數間距 (IQR) 之前，一定要先由細到大排好數據！",
        "試撳「+ 加入 45」：平均數即刻被拉高，但中位數幾乎唔受影響。",
      ],
    },
    challenge: {
      en: {
        q: "If every student in a class gets +5 bonus marks, what happens to the Mean, Median, Range, and IQR?",
        ans: "Mean and Median increase by +5, while Range and IQR stay UNCHANGED (the spread didn't change!).",
      },
      yue: {
        q: "如果全班每人加 5 分，平均數、中位數、分佈域同 IQR 會點變？",
        ans: "平均數同中位數會各加 5，但分佈域同 IQR 完全唔變（數據離散程度冇變）。",
      },
    },
  },
  prob: {
    hints: {
      en: [
        "Theoretical probability = (favorable balls) ÷ (total balls) — it never changes as you click trials.",
        "Experimental probability = (observed count) ÷ (total trials) — it jumps around when trials are small.",
        "On the 2-Coin Tree: MULTIPLY probabilities along a branch path, and ADD across different winning branches.",
      ],
      yue: [
        "理論概率 = 有利數目 ÷ 總數，唔會隨住抽樣次數而改變。",
        "實驗概率 = 抽中次數 ÷ 總次數，初頭會跳動，但試多幾百次就會貼近理論值！",
        "睇樹形圖記口訣：「順枝相乘，異路相加」。",
      ],
    },
    challenge: {
      en: {
        q: "If you draw 2 balls from the bag WITHOUT replacement (3 Red, 2 Blue), is P(both Red) still (3/5)²?",
        ans: "No! Without replacement the 2nd draw only has 2 Red out of 4 left: (3/5) × (2/4) = 6/20 = 3/10.",
      },
      yue: {
        q: "如果由袋入面（3紅2藍）「不放回」連抽 2 個球，兩個都係紅球嘅概率仲係唔係 (3/5)²？",
        ans: "唔係！第二次只剩 4 個球同 2 個紅球，所以係 (3/5) × (2/4) = 3/10。",
      },
    },
  },

  // ======================= HKDSE CORE (15 TOPICS) =======================
  dse_quad: {
    hints: {
      en: [
        "Read the vertex directly from y = a(x − h)² + k: flip the sign inside brackets for h, keep the sign of k!",
        "Check Δ = b² − 4ac: Δ > 0 crosses x-axis twice; Δ = 0 touches once; Δ < 0 never touches.",
        "Sign of a controls direction: a > 0 smiles (minimum); a < 0 frowns (maximum).",
      ],
      yue: [
        "由頂點式 y = a(x − h)² + k 讀頂點：括號入面反號係 h，出面照抄係 k！",
        "判別式 Δ > 0 有兩個交點；Δ = 0 剛好相切；Δ < 0 唔相交。",
        "a > 0 開口向上（有極小值）；a < 0 開口向下（有極大值）。",
      ],
    },
    challenge: {
      en: {
        q: "Find conditions on a and k so that y = a(x − h)² + k is ALWAYS strictly positive for every real x.",
        ans: "Need a > 0 (opens up) AND k > 0 (minimum value is above the x-axis), which is equivalent to a > 0 and Δ < 0.",
      },
      yue: {
        q: "a 同 k 要滿足咩條件，y = a(x − h)² + k 先會對所有實數 x 都恆大於 0？",
        ans: "要開口向上 (a > 0) 而且頂點喺 x 軸上方 (k > 0)，亦等同 a > 0 同 Δ < 0。",
      },
    },
  },
  dse_complex: {
    hints: {
      en: [
        "Horizontal axis is the Real part (a); vertical axis is the Imaginary part (b) of z = a + bi.",
        "For multiplication, expand like algebra and replace every i² with −1!",
        "To simplify a fraction like 1/(a + bi), multiply top and bottom by the conjugate (a − bi).",
      ],
      yue: [
        "打橫係實部 Re (a)，打直係虛部 Im (b)，即係 z = a + bi。",
        "做複數乘法好似多項式展開，記住將每個 i² 換成 −1！",
        "計複數除法嗰陣，分子分母同乘分母嘅共軛複數 (a − bi) 就可以將分母變實數。",
      ],
    },
    challenge: {
      en: {
        q: "Drag z₂ to (0, 1) (which is i) in Multiply mode. What geometric effect does multiplying z₁ by i have?",
        ans: "Multiplying by i rotates z₁ anticlockwise by 90° about the origin without changing its length!",
      },
      yue: {
        q: "喺乘法模式將 z₂ 拖去 (0, 1)（即係 i）。將任何複數乘以 i，幾何上等於咩變換？",
        ans: "等於繞原點逆時針旋轉 90°，而模長保持不變！",
      },
    },
  },
  dse_explog: {
    hints: {
      en: [
        "Use the 'Show Curves' toggle to look at y = aˣ alone first, then y = logₐx alone, then Both!",
        "y = aˣ is always above the x-axis (y > 0) and passes through (0, 1).",
        "y = logₐx only exists for x > 0 and always passes through (1, 0).",
      ],
      yue: [
        "先揀只顯示 y = aˣ，再睇 y = logₐx，最後先撳「同時對比」睇對稱！",
        "指數函數 y = aˣ 永遠喺 x 軸上面 (y > 0)，必經 (0, 1)。",
        "對數函數 y = logₐx 只有 x > 0 先有定義，必經 (1, 0)。",
      ],
    },
    challenge: {
      en: {
        q: "When 0 < a < 1 (try a = 0.5), do y = aˣ and y = logₐx intersect? Where must any intersection lie?",
        ans: "Yes! Because they are mirror images across y = x, their intersection lies right on the line y = x (around x ≈ 0.64 for a = 0.5).",
      },
      yue: {
        q: "當 a = 0.5 時，y = 0.5ˣ 同 y = log₀.₅x 會唔會相交？交點一定喺邊條線上面？",
        ans: "會！佢哋沿 y = x 對稱，所以交點必定落喺 y = x 上面（大約 x ≈ 0.64）。",
      },
    },
  },
  dse_polyrem: {
    hints: {
      en: [
        "Look at the vertical dashed line from x = k to the curve — its height IS the remainder when dividing by (x − k).",
        "Watch the sign carefully: dividing by (x + 1) means k = −1, NOT +1!",
        "When the dot hits the x-axis (height 0), (x − k) is an exact factor of P(x).",
      ],
      yue: [
        "睇 x = k 條垂直虛線嘅高度，嗰個數值就係除以 (x − k) 嘅餘數！",
        "小心正負號：除以 (x + 1) 即係代入 x = −1，唔好代錯 +1！",
        "當紅點變綠落喺 x 軸上面 (P(k) = 0)，(x − k) 就係因式。",
      ],
    },
    challenge: {
      en: {
        q: "When c = 2, P(x) = x³ − 2x² − x + 2 has 3 integer roots. What value of c makes P(x) divisible by (x − 3)?",
        ans: "Set P(3) = 27 − 18 − 3 + c = 0 ⇒ 6 + c = 0 ⇒ c = −6.",
      },
      yue: {
        q: "要令 P(x) = x³ − 2x² − x + c 可以被 (x − 3) 整除，c 應該係幾多？",
        ans: "設 P(3) = 27 − 18 − 3 + c = 0 ⇒ c = −6。",
      },
    },
  },
  dse_variation: {
    hints: {
      en: [
        "Translate keywords straight to algebra: 'varies directly' → kx; 'inversely' → k/x; 'partly' → k₁ + k₂(...).",
        "Partial variation ALWAYS has TWO different constants (k₁ and k₂) — never reuse the same k!",
        "Plug in the given (x, y) pairs to form simultaneous equations for k₁ and k₂.",
      ],
      yue: [
        "將題目字眼翻譯成算式：「正變」→ kx；「反變」→ k/x；「一部分…一部分…」→ k₁ + k₂(…)。",
        "部分變分一定要設兩個唔同常數 k₁、k₂，千祈唔好兩邊都寫同一個 k！",
        "代入兩組 (x, y) 數據解聯立方程就搵到 k₁ 同 k₂。",
      ],
    },
    challenge: {
      en: {
        q: "In y = k₁ + k₂x, if x increases by 20%, does y also increase by 20%?",
        ans: "No! Because of the constant part k₁, percentage change in y depends on the actual value of x.",
      },
      yue: {
        q: "喺部分變分 y = k₁ + k₂x 入面，如果 x 增加 20%，y 會唔會都剛好增加 20%？",
        ans: "唔會！因為有常數部分 k₁，y 嘅百分數變化唔再等於 20%。",
      },
    },
  },
  dse_seq: {
    hints: {
      en: [
        "Check if consecutive terms have a constant DIFFERENCE (AS: +d) or constant RATIO (GS: ×r).",
        "AS nth term: a + (n−1)d. GS nth term: a·rⁿ⁻¹ (watch the n − 1 power!).",
        "Sum to infinity S∞ = a/(1−r) ONLY exists for GS when −1 < r < 1!",
      ],
      yue: [
        "先睇相鄰兩項：加減相同係等差 (AS, d)；乘除相同係等比 (GS, r)。",
        "留意通項係 (n−1)：AS 係 a + (n−1)d，GS 係 a·rⁿ⁻¹。",
        "只有等比數列而且 −1 < r < 1 先至可以用無限項和 S∞ = a/(1−r)！",
      ],
    },
    challenge: {
      en: {
        q: "Set GS with a = 12 and r = −0.5. Why do the bars alternate positive/negative yet S∞ still converges?",
        ans: "Because |r| = 0.5 < 1! The alternating terms shrink toward 0 and converge to S∞ = 12 / (1 − (−0.5)) = 8.",
      },
      yue: {
        q: "喺 GS 試吓設 a = 12、r = −0.5。點解正負交替但無限項和仍然會收斂？",
        ans: "因為 |r| = 0.5 < 1！各項大小不斷縮細至 0，收斂去 S∞ = 12 ÷ 1.5 = 8。",
      },
    },
  },
  dse_ftrans: {
    hints: {
      en: [
        "Compare the grey dashed parent curve with the solid blue transformed curve.",
        "Inside brackets moves horizontally (x − h goes RIGHT); outside moves vertically (+k goes UP).",
        "Negative A flips the entire graph upside down across the x-axis.",
      ],
      yue: [
        "用灰色虛線原圖做對比，睇藍色實線點樣郁。",
        "括號入面反方向（x − h 向右移）；括號出面正方向（+k 向上移）。",
        "當 A 係負數，成條曲線會沿 x 軸上下反轉。",
      ],
    },
    challenge: {
      en: {
        q: "Does translating up by 2 then reflecting across the x-axis give the same graph as reflecting first then translating up by 2?",
        ans: "No! Up 2 then reflect gives −(f(x) + 2) = −f(x) − 2; reflect then up 2 gives −f(x) + 2. Order matters!",
      },
      yue: {
        q: "「先向上移 2 再沿 x 軸反射」同「先反射再向上移 2」結果係咪一樣？",
        ans: "唔一樣！前者變成 −f(x) − 2，後者係 −f(x) + 2，變換次序好重要！",
      },
    },
  },
  dse_linprog: {
    hints: {
      en: [
        "The blue shaded polygon contains EVERY (x, y) point that obeys all the inequalities at once.",
        "Slide P upward: the red dashed line stays parallel and sweeps across the feasible polygon.",
        "Only test the corner vertices (or integer points near the optimal corner) to find Max / Min P!",
      ],
      yue: [
        "藍色區域入面嘅點先係同時滿足所有約束條件嘅可行解。",
        "拉動 P 滑桿，紅色虛線會保持平行向目標方向推進。",
        "搵極值唔使試晒所有點，只要代入可行區域嘅幾個頂點（或鄰近整數點）就搞掂！",
      ],
    },
    challenge: {
      en: {
        q: "Switch Objective P to 'x + y'. Notice TWO corners give the exact same maximum P = 7! Why?",
        ans: "Because the objective line x + y = P is PARALLEL to the constraint boundary x + y ≤ 7, so every point along that entire edge is optimal!",
      },
      yue: {
        q: "將目標函數切換去「x + y」。點解會有兩個頂點同時得到最大值 7？",
        ans: "因為目標線 x + y = P 同約束邊界 x + y ≤ 7 完全平行，成條邊上面所有點都係最佳解！",
      },
    },
  },
  dse_circle: {
    hints: {
      en: [
        "Always check whether a vertex is at the CENTRE O or on the CIRCUMFERENCE first!",
        "Centre angle = 2 × Circumference angle on the SAME arc. Diameter AB always makes 90° at C.",
        "In Tangent-Chord mode, the tangent line meets the radius OA at 90°, and ∠BAT equals the angle in the opposite segment.",
      ],
      yue: [
        "第一步先睇清楚隻角嘅頂點喺「圓心 O」定係喺「圓周上面」！",
        "同弧所對：圓心角 = 2 × 圓周角；直徑對住嘅圓周角永遠係 90°。",
        "弦切角定理：切線同弦夾住嘅角，等於對面弓形入面嘅圓周角。",
      ],
    },
    challenge: {
      en: {
        q: "In 'Centre 2×' mode, drag C onto the MINOR arc AB so ∠AOB becomes a reflex angle (> 180°). Does ∠AOB = 2∠ACB still work?",
        ans: "Yes! Reflex ∠AOB is still exactly 2 × obtuse ∠ACB — this is actually how you prove opposite angles of a cyclic quad sum to 180°!",
      },
      yue: {
        q: "喺「圓心角 2×」將 C 拖入劣弧 AB 令 ∠AOB 變成優角 (>180°)，2 倍關係仲成立嗎？",
        ans: "依然成立！優角 ∠AOB = 2 × 鈍角 ∠ACB，而呢個亦係證明圓內接四邊形對角互補嘅關鍵！",
      },
    },
  },
  dse_circ_eq: {
    hints: {
      en: [
        "From (x − h)² + (y − k)² = r², remember the right side is r² (take the square root for radius r!).",
        "From general form x² + y² + Dx + Ey + F = 0: Centre = (−D/2, −E/2), r = √(h² + k² − F).",
        "Compare centre-to-line distance d with radius r: d < r (2 pts), d = r (tangent, 1 pt), d > r (0 pts).",
      ],
      yue: [
        "標準式 (x − h)² + (y − k)² = r² 右邊係半徑平方，搵半徑記得開方！",
        "一般式圓心係 (−D/2, −E/2)，半徑係 √(h² + k² − F)。",
        "用圓心到直線距離 d 比較半徑 r：d < r 相交 2 點；d = r 相切；d > r 相離。",
      ],
    },
    challenge: {
      en: {
        q: "For general form x² + y² + Dx + Ey + F = 0, when does it represent a 'point circle' or an 'imaginary (no) circle'?",
        ans: "When h² + k² − F = 0 it collapses to a single point (r = 0); when h² + k² − F < 0 no real circle exists!",
      },
      yue: {
        q: "一般式 x² + y² + Dx + Ey + F = 0 喺咩情況下係「點圓」或者「虛圓（唔存在）」？",
        ans: "當 h² + k² − F = 0 係點圓 (r = 0)；小於 0 時半徑開方無實解，即係虛圓。",
      },
    },
  },
  dse_locus: {
    hints: {
      en: [
        "Imagine point P leaves an ink trail as you slide t — that complete trail is the locus.",
        "Fixed distance from 1 point → Circle. Equal distance from 2 points → Perpendicular bisector.",
        "Common trap: fixed distance from an infinite line gives TWO parallel lines (one on each side!).",
      ],
      yue: [
        "想像動點 P 行過會留低墨水痕跡，成條路徑就係「軌跡 (Locus)」。",
        "離 1 個定點定距 → 圓；離 2 個定點等距 → 垂直平分線。",
        "避開陷阱：離一條無限直線定距，答案一定係「一對（兩條）」平行線！",
      ],
    },
    challenge: {
      en: {
        q: "What is the locus of P if PA ⊥ PB for two fixed points A and B?",
        ans: "A circle with AB as its DIAMETER (excluding points A and B themselves), by converse of angle in a semi-circle!",
      },
      yue: {
        q: "如果動點 P 滿足 PA ⊥ PB（A、B 為定點），P 嘅軌跡係咩圖形？",
        ans: "以 AB 為直徑嘅圓（唔包括 A、B 兩點），因為半圓上的圓周角係 90°！",
      },
    },
  },
  dse_trig_wave: {
    hints: {
      en: [
        "Use Fig 1 (Unit Circle) to check the sign using CAST: All (I), Sin (II), Tan (III), Cos (IV).",
        "Use Fig 2 (Wave) to read amplitude A (max height) and period = 360° ÷ k (for sin/cos).",
        "Bigger k makes the wave wiggle FASTER (shorter period), NOT wider!",
      ],
      yue: [
        "睇圖 1 單位圓記 CAST 象限正負：All (I)、Sin (II)、Tan (III)、Cos (IV)。",
        "睇圖 2 波浪圖：A 控制波峰高度（振幅），週期 = 360° ÷ k（tan 係 180° ÷ k）。",
        "避開陷阱：k 愈大波浪會壓得愈密（週期愈短），唔係拉闊！",
      ],
    },
    challenge: {
      en: {
        q: "For y = 2 − 3 cos(2θ), find the maximum value, minimum value, and period without drawing.",
        ans: "Since −1 ≤ cos(2θ) ≤ 1: Max = 2 − 3(−1) = 5, Min = 2 − 3(1) = −1, Period = 360°/2 = 180°.",
      },
      yue: {
        q: "唔畫圖直接求 y = 2 − 3 cos(2θ) 嘅最大值、最小值同週期。",
        ans: "因為 −1 ≤ cos(2θ) ≤ 1：最大值 = 2 − 3(−1) = 5，最小值 = 2 − 3(1) = −1，週期 = 180°。",
      },
    },
  },
  dse_tri_rule: {
    hints: {
      en: [
        "Use Sine Rule when you have an opposite Angle-Side pair; use Cosine Rule for SAS or SSS.",
        "Area = ½ab sin C always uses TWO sides and the INCLUDED angle strictly between them.",
        "Turn on SSA 2-figure view: when given an angle and the opposite side is shorter than the adjacent side (h < a < b), check BOTH acute B₁ and obtuse 180° − B₁!",
      ],
      yue: [
        "有「對邊對角」用正弦公式；已知兩邊夾角 (SAS) 或三邊 (SSS) 用餘弦公式。",
        "三角形面積 ½ab sin C 必須係兩條邊同佢哋中間「夾住」嗰隻角！",
        "開 SSA 兩解圖睇：題目俾兩邊一非夾角且 h < a < b，記住檢查銳角 B₁ 同鈍角 180°−B₁！",
      ],
    },
    challenge: {
      en: {
        q: "What does Cosine Rule c² = a² + b² − 2ab cos C turn into when C = 90°?",
        ans: "Since cos 90° = 0, the −2ab cos C term vanishes and it becomes Pythagoras' Theorem: c² = a² + b²!",
      },
      yue: {
        q: "當夾角 C = 90° 時，餘弦公式 c² = a² + b² − 2ab cos C 會變成邊條熟悉嘅定理？",
        ans: "因為 cos 90° = 0，最後一項消失，直接變返畢氏定理 c² = a² + b²！",
      },
    },
  },
  dse_comb: {
    hints: {
      en: [
        "Ask yourself ONE question first: 'If I swap the chosen people, is it a DIFFERENT outcome?' Yes → P, No → C.",
        "Each number in Pascal's Triangle is the sum of the two numbers directly above it.",
        "Notice symmetry across every row: C(n, r) always equals C(n, n − r)!",
      ],
      yue: [
        "先問自己一句：「調換次序算唔算另一個結果？」算 → 排列 P；唔算 → 組合 C。",
        "帕斯卡三角形每一格都等於上面兩格相加。",
        "每一行都左右對稱：C(n, r) 永遠等於 C(n, n − r)！",
      ],
    },
    challenge: {
      en: {
        q: "Add all numbers in Row n of Pascal's Triangle (e.g. Row 5: 1+5+10+10+5+1). Why is the sum always 2ⁿ?",
        ans: "Each of the n items has 2 choices (picked or not picked), so the total number of subsets is 2ⁿ = (1 + 1)ⁿ!",
      },
      yue: {
        q: "將帕斯卡三角形第 n 行所有數字相加（例如第 5 行 = 32），點解總和永遠係 2ⁿ？",
        ans: "每個物件都有「揀」或「唔揀」2 個選擇，總子集數就係 2ⁿ（亦係二項式展開 (1+1)ⁿ）！",
      },
    },
  },
  dse_normal: {
    hints: {
      en: [
        "The total area under the bell curve equals 1 (100%), split 50% left and 50% right of μ.",
        "Standardize any score x using z = (x − μ) / σ to compare scores across different tests!",
        "Memorize the 68-95-99.7% rule: ±1σ ≈ 68%, ±2σ ≈ 95%, ±3σ ≈ 99.7%.",
      ],
      yue: [
        "常態曲線下面總面積係 1 (100%)，平均數 μ 左右各佔 50%。",
        "唔同考試分數要用標準分 z = (x − μ) ÷ σ 先可以公平比較表現！",
        "背熟經驗法則：±1σ ≈ 68%，±2σ ≈ 95%，±3σ ≈ 99.7%。",
      ],
    },
    challenge: {
      en: {
        q: "Using the 68-95-99.7% rule, roughly what percentage of students score ABOVE μ + 2σ?",
        ans: "About 2.5%! 95% lie within ±2σ, leaving 5% split equally into the two tails → 2.5% in the upper tail.",
      },
      yue: {
        q: "用 68-95-99.7% 法則估算，大約有幾多 % 學生分數高過 μ + 2σ？",
        ans: "大約 2.5%！中間 ±2σ 佔 95%，淨低 5% 平均分畀左右兩尾，所以右尾係 2.5%。",
      },
    },
  },

  // ======================= EXTENDED PART M1 (5 TOPICS) =======================
  m1_diff: {
    hints: {
      en: [
        "Look at Fig 1 (top) and Fig 2 (bottom) along the same red dashed vertical line!",
        "When Fig 1 slopes UP, Fig 2 is ABOVE zero (f′ > 0). When Fig 1 slopes DOWN, Fig 2 is BELOW zero (f′ < 0).",
        "Click the 'Max x=−1' and 'Min x=1' buttons: notice Fig 2 crosses 0 right under both turning points!",
      ],
      yue: [
        "沿住條紅色垂直虛線上下對照睇圖 1（原函數）同圖 2（導函數）！",
        "圖 1 向上斜 → 圖 2 喺 0 上面 (f′ > 0)；圖 1 向下斜 → 圖 2 喺 0 下面 (f′ < 0)。",
        "撳「極大」同「極小」掣：圖 1 切線打平嗰一刻，下面圖 2 啱啱穿過 0！",
      ],
    },
    challenge: {
      en: {
        q: "Can a point satisfy f′(x₀) = 0 and still NOT be a local max or min? Give a famous example.",
        ans: "Yes! y = x³ at x = 0 has f′(0) = 0 AND f″(0) = 0, but it's a horizontal point of inflection (keeps rising).",
      },
      yue: {
        q: "有冇可能 f′(x₀) = 0，但嗰一點既唔係極大又唔係極小？舉一個例子。",
        ans: "有！y = x³ 喺 x = 0 時 f′(0) = 0，但左右斜率都係正，係一個水平拐點 (point of inflection)。",
      },
    },
  },
  m1_integ: {
    hints: {
      en: [
        "Each green slice is a trapezoid with width Δx = (b − a) / n.",
        "Trapezoidal Rule doubles EVERY interior y-value, while the first and last endpoints count once: (Δx/2)[y₀ + 2(y₁+…+yₙ₋₁) + yₙ].",
        "Check concavity: if the curve bends UP (f″ > 0), straight trapezoid tops sit above the curve → Over-estimate!",
      ],
      yue: [
        "每格綠色梯形闊度係 Δx = (b − a) ÷ n。",
        "梯形法則口訣：「頭尾乘 1，中間全部乘 2」，再乘以 Δx ÷ 2。",
        "判斷高估／低估睇二階導數 f″：f″ > 0（凹向上）會高估；f″ < 0（凹向下）會低估！",
      ],
    },
    challenge: {
      en: {
        q: "Look at the Error readout at n = 4, then double n to 8, then 16. By roughly what factor does the error shrink each time you double n?",
        ans: "By a factor of 4 (1/2²)! Trapezoidal Rule error is O(1/n²), so doubling n cuts error to one-quarter.",
      },
      yue: {
        q: "記低 n = 4 嘅誤差，再加倍去 n = 8 同 16。每次將 n 加倍，誤差大約縮細幾多倍？",
        ans: "大約縮細 4 倍！因為梯形法則誤差同 1/n² 成正比。",
      },
    },
  },
  m1_binom: {
    hints: {
      en: [
        "Binomial B(n, p) needs 4 conditions: fixed n trials, only 2 outcomes, independent trials, constant p.",
        "Coral bars add up P(X = k) + P(X = k+1) + … + P(X = n). Often 1 − P(X < k) is faster to compute!",
        "Formulas to remember: E(X) = np and Var(X) = np(1 − p).",
      ],
      yue: [
        "二項分佈 B(n, p) 要符合：固定次數 n、只有成功/失敗、獨立試驗、機率 p 不變。",
        "計 P(X ≥ k) 有時用「1 − P(X < k)」會快好多！",
        "必背公式：E(X) = np，Var(X) = np(1 − p)。",
      ],
    },
    challenge: {
      en: {
        q: "For fixed n = 10, which value of p maximizes the variance Var(X) = np(1 − p)?",
        ans: "p = 0.5! Since p(1 − p) = −(p − 0.5)² + 0.25, uncertainty (variance) peaks when success and failure are 50/50.",
      },
      yue: {
        q: "固定 n = 10，p 係幾多嗰陣方差 Var(X) = np(1 − p) 會達到最大值？",
        ans: "p = 0.5！因為 p(1 − p) 喺 0.5 時最大，結果最難估計。",
      },
    },
  },
  m1_poisson: {
    hints: {
      en: [
        "Poisson counts how many independent events happen in a fixed time or space interval (e.g. calls per hour).",
        "Scale λ proportionally if the time interval changes (e.g. λ = 3 per hour ⇒ λ = 1.5 per 30 mins)!",
        "Notice the red dashed mean line always sits at λ, and Var(X) = λ too.",
      ],
      yue: [
        "泊松分佈用來計固定時間或空間內發生獨立事件嘅次數（例如每小時電話數）。",
        "如果題目改咗時間長度，記得先按比例調整 λ（半小時就除 2）！",
        "特點：平均數 E(X) 同方差 Var(X) 都係 λ。",
      ],
    },
    challenge: {
      en: {
        q: "If X ~ Po(λ) has P(X = 1) = P(X = 2), solve for λ!",
        ans: "e^(−λ) λ¹ / 1! = e^(−λ) λ² / 2! ⇒ λ = λ²/2 ⇒ λ = 2 (since λ > 0).",
      },
      yue: {
        q: "如果 X ~ Po(λ) 滿足 P(X = 1) = P(X = 2)，求 λ 嘅數值。",
        ans: "約去 e^(−λ) 後得 λ = λ²/2 ⇒ λ = 2（因 λ > 0）！",
      },
    },
  },
  m1_ci: {
    hints: {
      en: [
        "A Confidence Interval gives a plausible range (x̄ − E, x̄ + E) for the unknown population mean μ.",
        "Higher confidence (99% vs 90%) requires a WIDER net (larger z*).",
        "Larger sample size n shrinks Standard Error σ/√n, making the interval NARROWER and more precise.",
      ],
      yue: [
        "置信區間係用樣本平均數 x̄ 加減誤差 E，去估計未知母體平均數 μ 嘅範圍。",
        "置信水平愈高（99% 比 90%），個網要撒得愈闊（z* 愈大）。",
        "樣本數 n 愈大，標準誤 σ/√n 愈細，區間就會愈窄愈準確。",
      ],
    },
    challenge: {
      en: {
        q: "Does a 95% CI (95.1, 104.9) mean 'there is a 95% probability that μ moves into this interval'?",
        ans: "Careful! μ is a FIXED number, not random. It means 95% of intervals built from repeated random samples will capture μ.",
      },
      yue: {
        q: "95% 置信區間 (95.1, 104.9) 係咪代表「μ 有 95% 機率跌入呢個區間」？",
        ans: "嚴格嚟講唔係！μ 係固定常數，正確理解係：重複抽樣整出嚟嘅區間有 95% 會包住真正嘅 μ。",
      },
    },
  },

  // ======================= EXTENDED PART M2 (5 TOPICS) =======================
  m2_limit: {
    hints: {
      en: [
        "A secant cuts through TWO points P and Q separated by h; a tangent touches ONLY at P.",
        "Slide h down to 0.05 and watch Q approach P — the red secant snaps onto the green tangent!",
        "In sin(x)/x mode: x MUST be in radians! In degrees, lim sin(x°)/x = π/180 ≠ 1.",
      ],
      yue: [
        "割線經過 P、Q 兩點（相距 h）；切線只掂住 P 一點。",
        "將 h 拉到 0.05，紅線割線就會貼齊綠線切線！",
        "lim(x→0) sin(x)/x = 1 嘅前提係 x 必須用「弧度 (radian)」！",
      ],
    },
    challenge: {
      en: {
        q: "Evaluate lim (x → 0) [1 − cos(x)] / x² using double-angle formula 1 − cos x = 2 sin²(x/2).",
        ans: "2 sin²(x/2) / x² = (1/2) · [sin(x/2)/(x/2)]² → (1/2) × 1² = 1/2!",
      },
      yue: {
        q: "利用半角公式 1 − cos x = 2 sin²(x/2)，求 lim (x → 0) [1 − cos(x)] / x²。",
        ans: "改寫做 (1/2) · [sin(x/2)/(x/2)]²，極限係 1/2！",
      },
    },
  },
  m2_chain: {
    hints: {
      en: [
        "Fig 1 (top) shows f(x) and its tangent; Fig 2 (bottom) plots the exact derivative f′(x) right below it!",
        "Chain Rule: differentiate the OUTSIDE function first, then multiply by the derivative of the INSIDE (×k).",
        "Product Rule for u·v: u′v + uv′ — never multiply the two derivatives together!",
      ],
      yue: [
        "上下兩圖垂直對齊：圖 1 切線斜率幾多，下面圖 2 綠點高度就係幾多！",
        "連鎖律：先微出面，再乘返入面嘅導數（所以多出一個因子 k）。",
        "積法則 (uv)′ = u′v + uv′，千祈唔好寫成 u′·v′！",
      ],
    },
    challenge: {
      en: {
        q: "Switch to f(x) = x·e^(−0.5x). Use Fig 2 to locate the exact x where f(x) reaches its global maximum!",
        ans: "Set f′(x) = (1 − 0.5x)e^(−0.5x) = 0. Since e^(−0.5x) > 0 always, 1 − 0.5x = 0 ⇒ x = 2!",
      },
      yue: {
        q: "切去 f(x) = x·e^(−0.5x)，對照圖 2 搵出 f(x) 達到最高點嘅精確 x 坐標。",
        ans: "設 f′(x) = (1 − 0.5x)e^(−0.5x) = 0，因指數項恆正，所以 x = 2 係極大點！",
      },
    },
  },
  m2_vol_rev: {
    hints: {
      en: [
        "Picture slicing the 3D solid vertically like a loaf of bread — every slice is a thin circular disk.",
        "Each disk has radius r = y = f(x), so its cross-section area is πr² = π[f(x)]².",
        "Common trap: don't forget the π outside AND remember to SQUARE f(x) before integrating!",
      ],
      yue: [
        "將立體垂直切成一片片薄圓盤，每片半徑就係高度 y = f(x)。",
        "每片圓盤面積係 πr² = π[f(x)]²，由 a 積到 b 就係體積。",
        "避開陷阱：記得乘 π，而且要先將 f(x) 平方先至做積分！",
      ],
    },
    challenge: {
      en: {
        q: "Select '0.5x' (a straight line through O) with b = 4. Check that the integral matches the S3 cone volume formula (1/3)πr²h!",
        ans: "Here r = f(4) = 2 and h = 4. Cone formula: (1/3)π(2²)(4) = 16π/3 ≈ 5.33π — matches the integral V = 5.33π!",
      },
      yue: {
        q: "揀「0.5x」同 b = 4，驗證旋轉體積分答案係咪完全等於初中圓錐公式 (1/3)πr²h！",
        ans: "呢度 r = 2、h = 4，圓錐體積 = (1/3)π(2²)(4) = 16π/3 ≈ 5.33π，同積分結果完全吻合！",
      },
    },
  },
  m2_matrix: {
    hints: {
      en: [
        "Column 1 [a, c]ᵀ tells you where the blue arrow î = (1, 0) moves; Column 2 [b, d]ᵀ moves the red arrow ĵ = (0, 1).",
        "The shaded parallelogram is the transformed unit square — its area is ALWAYS |det(A)| = |ad − bc|!",
        "Click 'det=0': when the two arrows line up, area becomes 0 and A has NO inverse (singular).",
      ],
      yue: [
        "第一直行 [a, c] 係藍箭嘴 (1,0) 嘅新位置；第二直行 [b, d] 係紅箭嘴 (0,1) 嘅新位置。",
        "陰影平行四邊形嘅面積永遠等於 |det(A)| = |ad − bc|！",
        "撳「det=0」：兩支箭嘴重疊成一條線，面積變零，所以矩陣冇逆矩陣。",
      ],
    },
    challenge: {
      en: {
        q: "What does a NEGATIVE determinant (det(A) < 0) mean geometrically? Try setting a = −1, b = 0, c = 0, d = 1.",
        ans: "A negative determinant means the transformation FLIPS orientation (a reflection — turning the 2D plane inside-out)!",
      },
      yue: {
        q: "如果行列式係負數 (det(A) < 0)，幾何上代表咩意思？試設 a = −1, b = 0, c = 0, d = 1。",
        ans: "負行列式代表平面被「翻轉咗」（包含反射變換），左右方向倒轉！",
      },
    },
  },
  m2_vector: {
    hints: {
      en: [
        "Dot product u·v = u₁v₁ + u₂v₂ is a NUMBER (scalar). When u·v = 0, the two vectors are 90° perpendicular!",
        "Look at the dashed green perpendicular drop: it shows the projection of v onto u.",
        "The shaded green parallelogram area equals the magnitude of the cross product |u × v| = |u₁v₂ − u₂v₁|.",
      ],
      yue: [
        "點積 u·v = u₁v₁ + u₂v₂ 係一個純量數字；u·v = 0 即係兩個向量互相垂直 (90°)！",
        "綠色虛線垂直落去 u 上面嘅位置就係投影 (Projection)。",
        "綠色陰影平行四邊形嘅面積剛好等於叉積大小 |u × v|！",
      ],
    },
    challenge: {
      en: {
        q: "When is the dot product u · v NEGATIVE? Drag v to check what angle θ makes u · v < 0.",
        ans: "Whenever the angle θ between u and v is OBTUSE (90° < θ ≤ 180°), because cos θ < 0!",
      },
      yue: {
        q: "點積 u · v 幾時會變做「負數」？拖動 v 驗證夾角 θ 嘅範圍。",
        ans: "當 u 同 v 嘅夾角 θ 係鈍角 (90° < θ ≤ 180°) 時，cos θ < 0，所以 u · v < 0！",
      },
    },
  },
};
