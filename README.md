# HK Math Lab (S1–S3) · 香港初中數學互動視覺化

A bilingual (**English / 粵語**) interactive visualizer website covering the full **Hong Kong Junior Secondary (S1–S3)** Mathematics curriculum — designed for both **student self-study** and **classroom projector demonstration**.

完全免費、唔使裝軟件、純 HTML / CSS / JavaScript 製作嘅**香港中一至中三數學互動網站**，支援**中英雙語**、**課堂投影模式**、**遮蓋答案提問**同埋**自學小挑戰**！

---

## Included S1–S3 Topics (16 Interactive Visualizers)

### Strand 1: Number & Algebra 數與代數
1. **Directed Numbers & Number Line** 有向數與數線 (S1)
2. **Percentages, Profit/Discount & Interest** 百分數：折扣盈虧與單／複利息 (S1–S3)
3. **Ratios, Rates & Direct/Inverse Proportion** 比例分享與正／反比例 (S1–S2)
4. **Laws of Indices** 指數定律與零／負整數指數 (S2–S3)
5. **Linear Equations & Inequalities** 一元一次方程（天秤）與不等式數線 (S1–S3)
6. **Simultaneous Linear Equations** 圖解法解聯立二元一次方程 (S2)
7. **Polynomials & Factorization** 多項式展開、恆等式與代數磚塊面積模型 (S2–S3)

### Strand 2: Measures, Shape & Space 度量、圖形與空間
8. **Angles & Parallel Lines** 平行線截線角：F / Z / C 型 (S1–S2)
9. **Triangles & Similarity** 三角形內角和、外角與相似放大 (S1–S2)
10. **Pythagoras' Theorem** 畢氏定理正方形面積證明 (S2)
11. **Transformations & Symmetry** 平移、反射、旋轉與放大縮小 (S1–S2)
12. **3D Area & Volume** 圓柱、圓錐、方錐、球體（可旋轉！） (S1–S3)
13. **Coordinate Geometry** 距離、中點、斜率與平行／垂直 (S2–S3)
14. **Right-Angled Trig Ratios** SOH-CAH-TOA、特殊角及仰角／俯角 (S2–S3)

### Strand 3: Data Handling 數據處理
15. **Central Tendency & Charts** 平均數、中位數、眾數、點圖、箱形圖、幹葉圖 (S1–S3)
16. **Probability & Tree Diagram** 抽彩球實驗概率 vs 理論概率、雙硬幣樹形圖 (S3)

---

## Classroom & Self-Study Features
- **EN / 粵 Toggle:** Switch all titles, controls, concept notes, and quiz explanations between English and Cantonese.
- **Class Demo Mode (`課堂投影`):** Hides the sidebar, enlarges the canvas and equation text for classroom Smartboards/projectors.
- **Hide Values (`遮蓋答案`):** Masks answers on canvas & formula panel so you can ask students first before revealing!
- **Self-Study Quick Check (`自學小挑戰`):** Built-in concept quiz with instant explanation on every topic.

---

## How to Host on GitHub Pages
1. Create a **Public** repository on GitHub (e.g. `hk-math-lab`).
2. Upload all files in this folder (`index.html`, `styles.css`, `.nojekyll`, `README.md`, and the `js/` folder).
3. Go to **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
   - Click **Save**
4. Wait ~1 minute and your live link will appear at `https://<your-username>.github.io/hk-math-lab/`!

---

## File Guide (Easy to Edit!)
- `index.html` — Page layout
- `styles.css` — Colors, typography, mobile/projector layout
- `js/i18n.js` — All English/Cantonese titles, descriptions, and quiz questions
- `js/core.js` — Shared Canvas drawing tools
- `js/viz-number.js` — Strand 1 visualizers
- `js/viz-geometry.js` — Strand 2 visualizers
- `js/viz-data.js` — Strand 3 visualizers
- `js/app.js` — Main app controller
