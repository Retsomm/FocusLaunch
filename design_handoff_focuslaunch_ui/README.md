# Handoff：FocusLaunch UI 改版（最終版）

## Overview
FocusLaunch 是一款「宇宙漫遊」主題的番茄鐘（Phaser 4 + React 19 + Electron）。本次改版把原本的扁平卡通星空，重做為 **冷冽藍青科幻 / 寫實 3D 太空 / 玻璃儀表 HUD** 風格。

本交付包涵蓋使用者最終選定的兩個畫面：
- **SCREEN 01 — 起始畫面（宇宙任務）**：方向 A「居中任務（穩健升級）」
- **SCREEN 02 — 遊戲主畫面 HUD**：佈局 A「經典右側塢」＋ 計時器 V3「半圓儀表」

## 設計圖預覽（照著做）
> 完整原寸截圖在 `screens/`。Markdown 預覽器會直接顯示下圖。

### SCREEN 01 · 起始畫面
![起始畫面](screens/01-start-screen.png)

### SCREEN 02 · 遊戲主畫面 HUD
![遊戲主畫面 HUD](screens/02-mission-hud.png)

## About the Design Files
本資料夾中的 `.html` / `.jsx` 是 **以 HTML/React 製作的「設計參考稿」**，用來示範最終的外觀與行為，**不是要直接複製進專案的生產程式碼**。

任務是：**在 FocusLaunch 既有的環境（Phaser 4 + React 19 + Electron）中，依既有架構與元件慣例，重現這些設計稿**。具體分工：
- **Phaser canvas（畫布層）**：負責會動的太空場景——星空、星雲、行星、飛行中的火箭。設計稿中 SCREEN 02 的背景（星雲、右下環帶行星、置中火箭）是「目標氛圍與配色」的示意，請用 Phaser 的著色器 / sprite / 粒子去達成等效視覺；不要把這些當成 DOM 來實作。
- **React DOM 疊層（HUD 層）**：頂部列、右側計時塢、左下狀態膠囊、起始畫面卡片、待辦清單、商店——這些是浮在 canvas 之上的 React 元件，請依設計稿像素級重現。

> 配色與字體是統一的設計系統，canvas 與 DOM 兩層都要採用同一組 token（見下方 Design Tokens），才不會兩層脫節。

## Fidelity
**High-fidelity（hifi）**。顏色、字體、間距、圓角、陰影皆為最終值，請依本文件像素級重現 DOM 疊層。`.jsx` 檔可直接讀取每個元件的精確樣式值（皆為 inline style）。

---

## Design Tokens

### 顏色 Colors
| Token | 值 | 用途 |
|---|---|---|
| `void0` | `#03060f` | 最深太空底 |
| `void1` | `#060c1c` | 主背景 |
| `void2` | `#0a1430` | 背景上緣（頂部漸層較亮處）|
| `cyan` | `#5fd4ff` | 主強調色（按鈕、輝光、強調文字）|
| `cyanDim` | `#2a7fb8` | 星雲、暗部青 |
| `teal` | `#3fe0d0` | 次強調（進度、狀態燈、已探索）|
| `ice` | `#bfeaff` | 高光、active 文字 |
| `blue` | `#4a78ff` | 星雲、火箭焰心 |
| `steel` | `#8fb4d9` | 行星環、中性圖示 |
| `gold` | `#ffd27a` | 宇宙幣、獎勵 |
| `textHi` | `#eaf4ff` | 主文字 |
| `textMid` | `#9fc0e0` | 次文字 |
| `textDim` | `#5f7ba0` | 輔助 / 說明文字 |
| `glassBorder` | `rgba(150,210,255,0.16)` | 玻璃面板邊框 |
| `glassBorderHi` | `rgba(160,220,255,0.32)` | 強調玻璃邊框 |

### 字體 Typography
- 載入（Google Fonts）：`Exo 2`(200/400/600/700/800)、`Orbitron`(500/700/900)、`Noto Sans TC`(400/500/700/900)
- **介面字體**：`"Exo 2", "Noto Sans TC", system-ui, sans-serif`
- **數字 / 等寬**：`"Orbitron", "Exo 2", monospace`（時鐘、計時、里程、數值）
- 中文標題慣用較寬字距：`letter-spacing` 0.14–0.18em。

### 間距 / 圓角 / 陰影
- 圓角：膠囊 `999`、按鈕主 `12` / 次 `11`、玻璃面板 `18`、面板內子卡 `12–14`。
- 玻璃面板陰影：`0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)`；發光態再加 `0 0 40px rgba(95,212,255,0.12)`。
- 玻璃面板 `backdrop-filter: blur(14px)`。
- 面板頂部有一道青色 sheen：`linear-gradient(90deg, transparent, rgba(95,212,255,0.4), transparent)`，高 1px。

---

## 共用元件 Components（精確樣式）

### GlassPanel（玻璃面板）
```
border-radius: 18px; padding: 18–22px;
background: linear-gradient(155deg, rgba(22,41,77,0.62), rgba(8,20,40,0.66));
border: 1px solid rgba(150,210,255,0.16);   /* hi 態：0.32 */
box-shadow: 0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08);
/* glow 態追加： , 0 0 40px rgba(95,212,255,0.12) */
backdrop-filter: blur(14px);
```

### PrimaryBtn（主要按鈕，如「出發」「開始專注」）
```
border-radius: 12px; font-weight: 700; letter-spacing: 0.02em;
color: #03101e;
background: linear-gradient(180deg, rgba(95,212,255,0.95), rgba(31,143,214,0.95));
border: 1px solid rgba(95,212,255,0.55);
box-shadow: 0 8px 24px rgba(95,212,255,0.4), inset 0 1px 0 rgba(255,255,255,0.5);
text-shadow: 0 1px 0 rgba(255,255,255,0.25);
尺寸：sm 8/14px·13px ｜ md 12/22px·15px ｜ lg 15/30px·17px
hover（建議）：亮度 +6%，box-shadow 外擴 1.1×
```

### GhostBtn（次要按鈕，如「重設」「自訂時長」、頂部導覽）
```
border-radius: 11px; font-weight: 600; letter-spacing: 0.02em;
color: #9fc0e0;                         /* active: #bfeaff */
background: rgba(13,29,56,0.5);          /* active: rgba(95,212,255,0.16) */
border: 1px solid rgba(150,210,255,0.16);/* active: rgba(95,212,255,0.5) */
box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
/* active 追加： 0 0 18px rgba(95,212,255,0.22) */
尺寸：sm 7/12px·12.5px ｜ md 10/16px·14px
```

### Pill（狀態膠囊，如「已探索 0」「引擎待命」、宇宙幣）
```
padding: 5px 11px; border-radius: 999px; font-size: 12.5px; font-weight: 700;
color: <accent>;  background: <accent>@0.14;  border: 1px solid <accent>@0.32;
左側可帶 13px 線性圖示。accent 依語意：teal/cyan/steel/gold。
```

### Seg（分段控制，計時預設 25/15/5 分）
```
容器：display:flex; gap:3px; padding:3px; border-radius:12px;
      background: rgba(6,16,31,0.7); border:1px solid rgba(150,210,255,0.16);
每段：flex:1; text-align:center; white-space:nowrap; padding:7px 14px;
      border-radius:9px; font-size:13px; font-weight:700;
選中：background: linear-gradient(180deg, rgba(95,212,255,0.9), rgba(31,143,214,0.9));
      color:#04121f; box-shadow:0 4px 14px rgba(95,212,255,0.35);
未選：color:#9fc0e0; background:transparent;
```

### 圖示 Icons（皆為 inline SVG 線性圖示，**不使用 emoji**）
24×24 viewBox、stroke 1.7、round cap/join、`fill:none`。已備：`rocket, list, cart, clock, coin, globe, play, reset, plus, check, star, bolt, target, chevron, gear`。完整 path 見 `reference/ui.jsx` 的 `Ico`。實作時用同等風格的線性圖示集即可（如 Lucide）。

---

## SCREEN 01 — 起始畫面（宇宙任務）

**用途**：開啟 App / 一段專注結束後的入口，按「開始專注」進入主畫面。

**畫布尺寸**：以 1280×800 設計，實際全螢幕置中、可隨視窗縮放（建議內容固定設計寬、外層 letterbox）。

**佈局**：垂直置中欄，由上而下：
1. **火箭 + 光暈**：金屬火箭高約 150px。後方兩層光環——外層 `radial-gradient(circle, rgba(95,212,255,0.22), transparent 68%)` 直徑 220px；內層 1px 環 `border: 1px solid rgba(95,212,255,0.25)` 直徑 200px。
2. **主標題**「宇宙任務」：`Exo 2` 800、約 62px、`letter-spacing:0.16em`；文字用 `linear-gradient(180deg,#fff,#bfeaff 55%,#5fd4ff)` 做漸層填色（`background-clip:text`）；`text-shadow: 0 0 36px rgba(95,212,255,0.55), 0 2px 4px rgba(0,0,0,0.6)`。
3. **副標**「深度專注 · 探索宇宙」：約 13–14px、`color:#9fc0e0`、`letter-spacing:0.4em`。
4. **主按鈕**「開始專注」(lg，帶 rocket 圖示)，見 PrimaryBtn。
5. **提示行**：「按下出發，展開 25 分鐘的深空航行」13px、`color:#5f7ba0`、`letter-spacing:0.18em`。

**背景（Phaser 達成）**：
- 底色：`radial-gradient(ellipse 120% 90% at 50% -10%, #0a1430, #060c1c 45%, #03060f)`（頂部略亮）。
- 星空：三層程序化星點（小/中/亮），亮星帶 ice 輝光，少量暖色星（#ffd9a0 / #bcd4ff / #ffb38a）。
- 星雲：兩團大範圍模糊 radial-gradient（cyanDim+blue、teal+cyan），`blur 70–80px`、透明度 0.22–0.35，做景深。
- **地平線行星**：超大球體（設計值 1500px）置於畫面下方（y≈155%）只露上緣，做「站在行星上」的地平線感；球體光影見下節。
- 右上一顆小伴星（≈70px，teal 系，輕微 blur）。
- 四角 HUD 角標：2px、`rgba(95,212,255,0.5)`、邊長 34px、外距 26px、外圓角 8px。
- 整體 vignette：`radial-gradient(ellipse 90% 80% at 50% 45%, transparent 50%, rgba(0,0,0,0.55))`。

**互動**：「開始專注」→ 進入 SCREEN 02 並開始倒數。hover 火箭可加極輕微上浮 / 焰光呼吸（選配）。

---

## SCREEN 02 — 遊戲主畫面 · 任務 HUD

**用途**：專注進行中的主畫面。背景是航行的太空場景，右側為計時控制塢。

**畫布尺寸**：1280×720 設計、全螢幕縮放。

### 頂部列 TopBar（React DOM，固定高 56px）
```
position: 上緣固定; padding: 0 18px;
background: linear-gradient(180deg, rgba(6,16,31,0.85), rgba(6,16,31,0.35));
border-bottom: 1px solid rgba(150,210,255,0.16); backdrop-filter: blur(10px);
```
- **左**：teal 狀態燈（9px 圓，`box-shadow:0 0 10px #3fe0d0`）+ 系統時間 `19:03:18`（Orbitron 16px #bfeaff）+「系統時間」12px #5f7ba0。
- **中**：Pill「已探索 0」(teal, globe 圖示) + Pill 宇宙幣「0」(gold, coin 圖示)。
- **右**：四顆 GhostBtn(sm)：`待辦清單`(list)、`火箭升級商店`(cart)、`太空`(rocket, **active 態**)、`碼表`(clock)。

### 右側計時塢 TimerPanelGauge（React DOM）
GlassPanel(glow)、寬 300px，定位 `top:72px; right:18px`。內容由上而下：
1. 標題列：clock 圖示(cyan) +「任務計時」13px 700 #9fc0e0 `letter-spacing:0.18em`。
2. Seg「25 分 / 15 分 / 5 分」（預設選中 25 分），整列寬。
3. GhostBtn(sm)「自訂時長」(gear 圖示)，整列寬置中，下方間距 18px。
4. **半圓儀表（V3）**：220×132 SVG。
   - 軌道弧：`M14 124 A 96 96 0 0 1 206 124`，stroke `rgba(255,255,255,0.07)`、寬 11、round cap。
   - 進度弧：同 path，stroke `linear-gradient(90deg,#3fe0d0,#5fd4ff)`（SVG `linearGradient`），寬 11、round cap；用 `stroke-dasharray = π·96`、`stroke-dashoffset = len·(1-pct)` 控制；疊一層 `feGaussianBlur stdDeviation=3` 做輝光。
   - 中央數字：Orbitron 44px 700 #eaf4ff、`text-shadow:0 0 24px rgba(95,212,255,0.5)`；下方狀態字「準備起飛」11px #5f7ba0 `letter-spacing:0.2em`（倒數中可改「航行中」）。
5. 動作列：PrimaryBtn「出發」(rocket，flex:1) + GhostBtn「重設」(reset)。
6. 分隔線（1px glassBorder）+ 說明「任務進行中會出現隨機宇宙事件，途經星球即可收集宇宙幣。」11.5px #5f7ba0。

### 左下狀態膠囊（React DOM）
`bottom:14px; left:18px`，兩顆 Pill：「引擎待命」(cyan, bolt)、「座標 KEPLER-9」(steel, target)。

**背景（Phaser 達成）**：同 SCREEN 01 的星空 / 星雲系統；右下一顆 ≈300px 帶環行星、上方一顆小伴星；**置中偏下一架飛行中的金屬火箭**（設計示意尺寸高 150px、可帶尾焰）。

**互動 / 狀態（建議實作）**：
- 選 Seg 預設 → 重置倒數總長與顯示（25:00 / 15:00 / 05:00）。
- 「自訂時長」→ 開啟自訂輸入（沿用同套玻璃彈窗風格）。
- 「出發」→ 開始倒數：進度弧由 0 增長、數字每秒更新、狀態字改「航行中」、按鈕轉「暫停」；火箭由待命轉為航行（尾焰加強）。
- 「重設」→ 回 `pct:0`、顯示總長、狀態「準備起飛」。
- 倒數歸零 → 觸發抵達 / 收集宇宙幣結算（沿用既有遊戲邏輯）。
- `pct` = 已過時間 / 總時間（0→1）。

---

## State Management（建議）
| State | 說明 |
|---|---|
| `screen` | `'start' \| 'mission'` |
| `presetMinutes` | 25 / 15 / 5 / 自訂 |
| `totalSeconds` / `remainingSeconds` | 倒數總長與剩餘 |
| `running` | 是否航行中（驅動 pct、焰光、按鈕文字）|
| `coins` / `explored` | 宇宙幣、已探索星球數（頂部列顯示）|
| `todos[]` | 待辦（沿用既有資料模型）|
| `upgrades{}` | 各升級等級（商店）|

`pct = (totalSeconds - remainingSeconds) / totalSeconds`。

## Assets
- **字體**：Google Fonts（Exo 2 / Orbitron / Noto Sans TC）。離線環境請把字檔內嵌進專案。
- **圖示**：全為 inline 線性 SVG（見 `reference/ui.jsx`），可改用既有圖示庫的等價圖示。
- **火箭 / 行星 / 星雲**：設計稿以純 CSS（球體漸層 + 模糊）示意「目標外觀」；正式以 Phaser 資產達成。**無外部點陣圖檔需求**。

## Files（本資料夾）
- `screens/01-start-screen.png`、`screens/02-mission-hud.png` — 兩個最終畫面的原寸截圖（照著做的視覺基準）。
- `FocusLaunch-Final.standalone.html` — 可離線開啟的最終兩畫面設計圖（單檔；需連線載入字體）。
- `reference/FocusLaunch Final.html` — 同上的原始檔（載入下列 jsx）。
- `reference/space.jsx` — 太空背景系統：球體光影 `Planet`、星雲 `Nebula`、星空 `Starfield`、`SpaceScene`、`BG` 色票。
- `reference/ui.jsx` — 共用元件：`GlassPanel/PrimaryBtn/GhostBtn/Pill/Seg/TimerRing/Ico/Rocket`（皆含精確 inline 樣式值）。
- `reference/start-screens.jsx` — `StartA`（本案採用）等起始畫面。
- `reference/game-hud.jsx` — `TopBar`、`GameBackdrop`、HUD 佈局。
- `reference/final.jsx` — `TimerPanelGauge`（半圓計時）、`HudFinal`（最終主畫面）。

> 提示：直接讀 `reference/*.jsx` 取得任何顏色 / 尺寸 / 陰影的精確值——每個元件的樣式都寫成 inline style，無需反推。
