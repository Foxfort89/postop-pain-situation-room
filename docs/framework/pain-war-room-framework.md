# 疼痛控制戰情室 框架交接檔
## Pain-Control War Room Framework — 從「減痛分娩戰情室」抽象出的可重用架構

> 用途：貼到另一個專案的 Claude 對話，依本檔把同一套架構套用到 **術後 PCA（Acute Pain Service）** 或 **神經阻斷（Regional block）** 族群，建出新的 PowerApps 規劃與 HTML 示範版。
> 原始專案：減痛分娩戰情室 App（Microsoft PowerApps，院內 HIS `upcaepidural_s1` 整合）。本檔只保留「可抽換」的概念，族群專屬內容以「設定檔」方式列出。

---

## 0. 給新對話 Claude 的開場

你好，我是麻醉科醫師。我已經做過一個 PowerApps 醫療輔助程式「減痛分娩戰情室」，並把它的架構抽象成這份框架文件。現在要用同一套架構替**另一個疼痛控制族群**（術後 PCA 或 神經阻斷，我會告訴你是哪一個）建一個新的 App 規劃與 HTML 示範版。

請遵守：
- 使用者是醫護人員（麻醉科 / 急性疼痛服務 APS / 病房護理師），多裝置支援
- 回覆用繁體中文，醫學名詞保留英文；**條列問題與建議，由我決定要不要改**，可標註「建議」
- 先讀完本檔第 1–3 節（框架）與第 4 節（目標族群的 Profile 草稿），然後問我第 8 節的待決策事項，再開始建構
- 示範版 Artifact 請**另建新的**（不要覆蓋原網址）；可先用 Artifact read 讀取原版作為程式基底：https://claude.ai/artifact/PgSc49YoGQ1C8rPkp7EjHS

---

## 1. 框架總覽

```
┌──────────────────────────────────────────────────────────────────────┐
│  L4 自動化 / 整合   Power Automate 掃描 → Teams 推播 │ HIS 詞條字典 API │
├──────────────────────────────────────────────────────────────────────┤
│  L3 畫面            登入 → 儀表板(單位卡) → 詳情浮動卡(趨勢+事件+KPI)     │
│                     → 資訊分頁(+身體圖模組) → 完整表單 / 快速動作          │
│                     → 單位設定(登錄/結案) → 病人端 QR 回饋                │
├──────────────────────────────────────────────────────────────────────┤
│  L2 核心模型        Unit(床/病人) · Event(SCORE/MED/EVT) · Dictionary    │
│                     · Category(大分類) · Profile(族群設定檔)             │
├──────────────────────────────────────────────────────────────────────┤
│  L1 資料層          SharePoint List / Dataverse：Units, Events, Dict,    │
│                     Assessments, AuditLog                               │
└──────────────────────────────────────────────────────────────────────┘
```

**一句話**：所有族群共用同一套「單位卡 → 事件時間軸 → 快速動作 → 推播」骨架；族群差異全部收斂到一份 **Profile 設定檔**（第 3 節），改 Profile 就能換族群。

---

## 2. 可重用的核心模組（10 個）

每個模組列出：目的 / 通用規則 / **Profile 可調參數** / 原版實作位置（HTML 示範版的函式名）。

### 2.1 單位卡儀表板（Unit Card Dashboard）
- 目的：一眼看全病房，燈號分流，最常用動作一鍵完成。
- 通用規則：2 欄卡片；卡片 header 色 = 最新分數燈號（紅/黃/綠/灰＝無資料）；header 文字 = 單位代碼＋姓名；右上「編輯」→ 單位設定；點姓名列 → 資訊分頁；點卡片本文 → 詳情浮動卡；底部大按鈕 = 快速動作；本文兩行 = `上次處置時間` + `簡寫 : 實際量`。
- Header：logo（點擊切換姓名遮蔽）、燈號計數膠囊（點擊立即重整）、問候、推播開關、登出。
- **Profile 參數**：`unit.label`（床 / 病人）、`unit.subtitle`（PCA 模式 / 術式+POD / block 種類）、`score.thresholds`（黃、紅門檻）、`quickAction`（一鍵配方或動作）、`refresh.intervalSec`。
- 原版：`render()`、`cls()`、`manualRefresh()`、`toggleMask()`。

### 2.2 事件模型與大分類（Event Model & Categories）
- 通用事件結構（所有族群相同）：
  ```
  SCORE {t, type:'SCORE', s, s2?, sym?[]}        // 疼痛分數(可含第二分數如活動痛), 自述症狀
  MED   {t, type:'MED',   cat, tag, vol, orderId} // 藥物/設定變更
  EVT   {t, type:'EVT',   cat, tag, id | text}    // 非藥物事件(主訴/處置/安全/設備…)
  ```
- 大分類 = 趨勢圖上「不同顏色的垂直虛線 + 線頂簡寫方框」，hover/tap 展開原文；同時間點自動堆疊。
- **Profile 參數**：`categories[]`：`{code, en, zh, colorChart, colorUI}`（減痛分娩為 D/C/E/V/P 五類；其他族群重新定義，建議 5–6 類以內）。
- 原版：`CAT_COLOR`、`CAT_COLOR_UI`、`CAT_NAME`、`drawDetail()` 事件層、`showTip()`。

### 2.3 院內詞條結構化（HIS Dictionary Integration）
- 核心決策（已與資訊室談定的做法，可直接複用）：**不改詞條畫面文字**，在詞條字典表新增兩欄：
  ```
  app_tag  varchar(20)  App 顯示簡寫
  cat      char(1)      大分類代碼
  ```
  API 回傳 `order_id, display_text, app_tag, cat, actual_volume, timestamp`；App 寫回只送 `order_id + 實際量 + 時間 + 操作者`，HIS 自行查表組裝原文。
- 備案：資訊室不加欄位 → App 端維護 `order_id → app_tag → cat` 對照表（SharePoint List）。
- **Profile 參數**：`his.sheetName`（對應醫囑單）、`dict[]`（詞條清單）、`fallbackMapping`（備案對照表）。
- 原版：`RECIPES`（藥物類，含 tag/cat/sub/total/text/mix）、`DICT`（非藥物類，含 id/cat/tag/text）。

### 2.4 簡寫規則引擎（Abbreviation Rules）
- 原則：簡寫要符合**該族群臨床口語**，不是為了系統好看。先盤點醫護怎麼口頭講配方，再寫規則。
- 減痛分娩的規則（範例）：`X+X` 對半 = Lidocaine；`X+Y` = Ropivacaine + NS；`X+Y+Z` = Fentanyl + Ropi + NS；前綴 `B`/`M`/`L`、`SA:`、`Cont:`。
- 顯示格式：`簡寫 : 實際量`（實際量為獨立欄位，不寫進簡寫）。
- **Profile 參數**：`abbr.rules[]`（型態 → 解讀）、`abbr.prefixes{}`、`abbr.displayFormat`。
- 原版：`parseTag()`（自訂簡寫展開成可讀配方）。

### 2.5 詳情浮動卡：趨勢圖 + 事件層 + KPI
- 浮在儀表板上（header 仍可見），右上圓形 ✕；深色圖表面板；分數折線 + 彩色事件虛線；時間窗可前後平移；下方 3 個 KPI；最下方主要動作按鈕（原版：加藥表單）。
- 通用規則：窗口大小與現在時刻位置由 Profile 決定；KPI 由 Profile 定義公式；「現在」刻度黃色。
- **Profile 參數**：`chart.windowMin`（減痛分娩 240；術後 PCA 建議 1440；神經阻斷 建議 4320）、`chart.nowOffsetMin`（原版 +60）、`kpis[]`：`{label, formula, badIf}`。
- 原版：`drawDetail()`（含 KPI：平均加藥間隔、無效加藥率、平均反應時間）。

### 2.6 資訊分頁 + 身體圖模組（Info Tabs + Body Map）
- 兩個分頁（原版：產婦資訊 / 減痛資訊），每頁數個白色欄位區塊 + 日期時間列 + 儲存變更。
- 身體圖為**可抽換模組**：原版是皮節圖（Block Level 上下界 → 皮節帶填色；點人形圖示開啟）。其他族群可換成「區域圖」（肢體/軀幹區塊）或省略。
- **Profile 參數**：`infoTabs[]`（每頁的欄位定義：label/unit/type/options）、`bodyMap.type`：`'dermatome' | 'region' | 'none'`、`bodyMap.fields`。
- 原版：`openInfo()`、`saveInfo()`、`drawDerm()`（向量皮節圖，`DG` 幾何）、`openDerm()`。

### 2.7 完整表單 / 快速動作（Full Form / Quick Action）
- 完整表單：單位選擇 + 姓名唯讀 + 主要處置下拉（簡寫＋原文，右側實際量可改）+ 分數評估列 + 其他紀錄下拉（依大分類分組）+ 操作時間 + 確認送出；送出同時可寫入 MED / SCORE / EVT 三種事件。
- 快速動作：確認頁顯示單位、簡寫膠囊、配方原文、容量；一鍵送出。
- **Profile 參數**：`form.primaryAction`（加藥 / 補打 / 調整設定）、`form.scoreInputs[]`（NRS 休息 / 活動；Bromage…）、`quickAction.default`。
- 原版：`openForm()`、`submitFull()`、`openQuick()`、`confirmQuick()`、`fillEvtSelect()`。

### 2.8 病人端回饋 + 推播規則（QR Feedback + Alerts）
- 病人掃 QR → MS Forms 風格表單（床號、分數、不適症狀）→ 寫入 SCORE（+ 症狀時寫一筆 EVT cat=C）→ 即時更新燈號。
- 推播：Power Automate 定時掃描（原版每 10 分鐘），符合條件 → Teams 推播；App 內有「推播開關」（示範：危急警報實務上不可靜音）。推播橫幅顯示在畫面**最上方**。
- **Profile 參數**：`feedback.fields[]`、`alerts[]`：`{name, condition, durationMin, channel, mutable}`。
- 原版：`submitPatient()`、`toast('teams',…)`、`setInterval` 模擬。

### 2.9 單位設定與結案（Unit Setting & Discharge）
- 「編輯」→ 單位設定頁：姓名 / 病歷號（原病人自動帶入；新病人登錄）；「清空」= 結案（兩段確認），清空後卡片轉灰色空單位，大按鈕帶 ⚠；登出紀錄寫雲端後台。
- **Profile 參數**：`discharge.label`（生產完登出 / PCA 移除 / catheter 移除）、`discharge.requiredFields`（例：移除時間、滿意度、併發症）。
- 原版：`openBed()`、`saveBed()`、`clearBed()`。

### 2.10 隱私、權限、刷新
- 姓名遮蔽：單一全域變數，所有姓名欄位引用；給藥確認頁**強制顯示全名**（安全優先）。
- 角色：登入時 `Set(gRole, …)`；各 Screen 以 `Visible = gRole in […]` 控制。
- 刷新：Timer（原版 1 分鐘）與手動重整共用同一個 `ClearCollect` 函式，避免重複呼叫資料來源。
- **Profile 參數**：`roles[]`、`refresh.intervalSec`、`privacy.maskDefault`。

---

## 3. Profile 設定檔規格（換族群只改這一份）

```jsonc
{
  "name": "族群名稱",
  "unit": { "label": "床|病人", "codeFormat": "701-1", "subtitle": ["PCA 模式"] },
  "score": {
    "primary": { "key": "nrs_rest", "label": "NRS 休息", "min": 0, "max": 10 },
    "secondary": { "key": "nrs_move", "label": "NRS 活動" },        // 可省略
    "thresholds": { "yellow": 4, "red": 7 }
  },
  "categories": [ { "code": "D", "en": "Drug", "zh": "加藥", "colorChart": "#4f8df5", "colorUI": "#2E5BBA" } ],
  "abbr": { "rules": [], "prefixes": {}, "displayFormat": "{tag} : {vol} mL" },
  "dict": { "drugs": [], "others": [] },                               // 對應 HIS 詞條 + app_tag/cat
  "quickAction": { "type": "recipe|bolus|rescue", "default": "2+8" },
  "chart": { "windowMin": 240, "nowOffsetMin": 60 },
  "kpis": [ { "label": "", "formula": "", "badIf": "" } ],
  "infoTabs": [ { "title": "", "sections": [ { "title": "", "fields": [] } ] } ],
  "bodyMap": { "type": "dermatome|region|none", "fields": [] },
  "form": { "primaryAction": "加藥", "scoreInputs": [], "otherRecordGroups": ["C","E","V"] },
  "feedback": { "fields": [] },
  "alerts": [ { "name": "", "condition": "", "durationMin": 0, "channel": "Teams", "mutable": true } ],
  "discharge": { "label": "", "requiredFields": [] },
  "refresh": { "intervalSec": 60, "automateScanMin": 10 },
  "roles": ["麻醉科", "APS", "病房護理", "管理者"],
  "privacy": { "maskDefault": false }
}
```

---

## 4. 三個族群的 Profile 對照（減痛分娩 = 現況；其餘兩者 = 建議草稿，待你定案）

| 項目 | 減痛分娩（現況） | 術後 PCA（建議） | 神經阻斷（建議） |
|---|---|---|---|
| 單位 | 產房床位 | 跨病房病人；副標：術式 / POD / IV-PCA 或 PCEA | 病人；副標：block 種類 / single-shot 或 continuous / 施打時間 |
| 主分數 | NRS（產婦自填或護理評估） | NRS **休息** + NRS **活動**（燈號以休息痛，活動痛並列） | NRS 休息/活動 + **motor block**（Bromage 或肢體量表） |
| 燈號門檻 | ≥4 黃、≥7 紅 | 休息 ≥4 黃、≥7 紅（建議） | 同左；motor block 異常另標示 |
| 大分類 | D 加藥 / C 主訴 / E 硬脊膜管路 / V 生命徵象 / P PCA 設定 | **D** Drug（bolus/rescue）/ **P** PCA setting 變更 / **C** Complaint（PONV、搔癢、便秘、尿滯留）/ **S** Safety（RR<10、SpO2<92、鎮靜 POSS≥3、naloxone）/ **E** Equipment（pump 警報、管路、IV 滲漏）/ **V** Visit（APS 查房、衛教） | **B** Block（施打/補打/rescue block）/ **D** Drug（catheter bolus、infusion 調整、系統性止痛）/ **C** Complaint（麻木不適、rebound pain）/ **S** Safety（LAST 徵兆、跌倒風險、神經症狀、血腫）/ **E** Equipment（catheter 滲漏/脫落、pump）/ **M** Motor（motor block 評估、下床） |
| 簡寫範例 | `2+8`、`1+2+7`、`5+5`、`B2.5+7.5`、`Cont:6+10+134` | 藥物濃度 `M1`（morphine 1 mg/mL）、`F10`（fentanyl 10 mcg/mL）；設定 `B1/L8/4h20`（bolus 1 mg / lockout 8 min / 4 h limit 20 mg）；PCEA 沿用 `2+8` 系列 | 藥物 `R0.5%20`（ropivacaine 0.5% 20 mL）、`B0.25%15`；infusion `Cont:R0.2%@6`（0.2% 6 mL/h）；block 縮寫 ISB / SCB / AXB / FNB / ACB / PopB / TAP / ESP / QL |
| 實際量欄位 | mL | mg 或 mL（依藥物）、demands/deliveries 次數 | mL、infusion rate |
| 快速動作 | 一鍵 `2+8` | 一鍵「rescue bolus」或「記錄 APS 評估（NRS 休息/活動 + 鎮靜）」 | 一鍵「catheter bolus」或「感覺/運動評估」 |
| 趨勢窗 | 4 h（現在 −3h ~ +1h） | **24 h**，刻度每 4 h（配合 q4h 評估） | **72 h**，刻度每 12 h（追 onset / offset / rebound） |
| KPI（3 個） | 平均加藥間隔 / 無效加藥率 / 平均反應時間 | 24 h 總消耗量（mg）/ Demand:Delivery 比 / rescue 次數（或 PONV 發生） | block 持續時間（onset→offset）/ rebound pain 出現時間 / rescue opioid 用量 |
| 資訊分頁 | 產婦資訊（GA、G/P/A、身高體重 BMI、dilation、vital）/ 減痛資訊（Epidural procedure、Block level、Side effects） | 手術資訊（術式、麻醉方式、手術日、POD、過敏）/ PCA 資訊（藥物濃度、basal、bolus、lockout、4 h limit、reservoir 餘量、起始時間）+ 副作用（PONV、搔癢、尿滯留、鎮靜分數） | 阻斷資訊（種類、single/continuous、藥物劑量、超音波/神經刺激、施打者、時間）/ 評估（感覺範圍、motor、catheter 設定、副作用/併發症） |
| 身體圖 | 皮節圖（dermatome，動態填色） | `none` 或「疼痛部位圖」（身體區域點選） | `region`：上肢/下肢/軀幹神經分布區塊圖；ESP/TAP 可沿用皮節圖 |
| 病人端回饋 | 床號、NRS、不適症狀（胸悶、心悸、噁心、皮膚癢、耳鳴） | 床號、NRS 休息/活動、噁心嘔吐、搔癢、嗜睡、頭暈 | 床號、NRS、麻木範圍是否改變、肢體無力、金屬味/耳鳴/口周麻（LAST） |
| 推播（Teams） | NRS >7 持續 >50 min | 休息 NRS ≥7 持續 >60 min；**RR<10 / SpO2<92 / 鎮靜 ≥3 立即**；pump 警報；>6 h 無評估 | rebound pain NRS ≥7；LAST 徵兆立即；single-shot motor block >24 h 未恢復；catheter 滲漏/脫落 |
| 結案 | 生產完登出（清空床位、寫雲端紀錄） | PCA 移除（移除時間、轉口服、滿意度） | catheter 移除 / 感覺運動恢復確認、併發症回報 |
| 自動刷新 | 1 min；Automate 10 min 掃描 | 5 min；Automate 15 min（建議） | 10 min；Automate 30 min（建議） |

> 粗體為該族群最關鍵的安全差異（術後 PCA 的呼吸抑制/鎮靜；神經阻斷的 LAST 與 motor block）。

---

## 5. 資料表範本（SharePoint List / Dataverse）

### 5.1 通用表（所有族群相同欄位）
| 表 | 欄位 |
|---|---|
| **Units** | UnitCode, PatientName, MRN, Active(bool), Subtitle, QuickActionTag, ProfileKey, CreatedAt, DischargedAt |
| **Events** | UnitCode, Timestamp, Type(SCORE/MED/EVT), Score, Score2, Cat, Tag, OrderId, Vol, Text, Symptoms, Operator, Source(App/HIS/QR) |
| **Dict** | OrderId, DisplayText, AppTag, Cat, Sub, Total, Mix, Active |
| **AuditLog** | UnitCode, Action, Before, After, Operator, Timestamp |

### 5.2 族群差異表（放進 Assessments 的 JSON 欄或各自一表）
| 族群 | 專屬欄位 |
|---|---|
| 減痛分娩 | GA, G/P/A, Height, Weight, Dilation, Effacement, Station, Vitals, EpiduralSpace, CatheterDepth, TestDose, PCAMode, BlockLevel(RU/LU/RL/LL), Bromage, SideEffects |
| 術後 PCA | Surgery, Anesthesia, SurgeryDate, POD, PCAType(IV/PCEA), Drug, Conc, Basal, Bolus, Lockout, Limit4h, Reservoir, Demands, Deliveries, Sedation(POSS), RR, SpO2, PONV, Pruritus, UrinaryRetention |
| 神經阻斷 | BlockType, Approach(single/continuous), Drug, Conc, VolumeMl, Guidance(US/NS), Operator, BlockTime, OnsetTime, OffsetTime, SensoryRegion[], MotorScore, InfusionRate, CatheterDays, Complications |

委派提醒：Events 會成長最快；查詢一律以 `UnitCode` + `Timestamp >= 窗口起點` 做伺服器端 Filter，避免委派警告；趨勢圖只拉窗口內資料。

---

## 6. 示範 Artifact 改造指南（複製原版 → 改這些）

原版 HTML 示範版的結構是「資料常數 + 畫面函式」，換族群時依序修改：

| 步驟 | 改什麼 | 位置 |
|---|---|---|
| 1 | 標題、logo 文字、示範橫幅、首頁提示 | `<title>`、`.logo`、`.demo-ribbon`、`.hint` |
| 2 | 大分類 | `CAT_COLOR`、`CAT_COLOR_UI`、`CAT_NAME`、趨勢圖 `.legend` |
| 3 | 詞條字典 | `RECIPES`（主要處置）、`DICT`（其他紀錄；`fillEvtSelect()` 的分組） |
| 4 | 簡寫解析 | `parseTag()` 改成該族群規則 |
| 5 | 單位與假資料 | `P[]`（`bed/name/pca/quick/info/block/evs`）、`MRN`、`INFO()` 欄位 |
| 6 | 燈號與分數 | `cls()` 門檻；若有第二分數，`SCORE` 事件加 `s2` 並在卡片/圖上顯示 |
| 7 | 趨勢窗與 KPI | `drawDetail()`：`240*MIN` 與 `60*MIN` 改成 Profile 值；三個 KPI 公式 |
| 8 | 資訊分頁 | `#pane-ob` / `#pane-an` 的欄位 HTML；`openInfo()` / `saveInfo()` 對應 |
| 9 | 身體圖 | `drawDerm()` 與 `DG` 幾何：皮節圖可直接沿用；區域圖請改成「可點選區塊」的 SVG；不需要時移除 `#pane-derm` 與人形按鈕 |
| 10 | 表單與快速動作 | `openForm()` / `submitFull()`（分數輸入列數）、`openQuick()` / `confirmQuick()` |
| 11 | 病人端 | `#scr-patient` 欄位、`submitPatient()` 的 EVT 寫入與推播條件 |
| 12 | 推播模擬 | `setInterval` 內的條件；`toast('teams', …)` 文案 |
| 13 | 單位設定 | `openBed()` / `saveBed()` / `clearBed()` 的標題與結案文案 |

不要改的通用機制：事件層堆疊與 tooltip、浮動詳情卡、header 行為（logo 遮蔽、燈號重整、推播開關、登出）、頂部推播橫幅、兩段式清空。

---

## 7. PowerApps 實作對照

| 框架元件 | PowerApps 對應 |
|---|---|
| Units / Events / Dict | SharePoint List 或 Dataverse；App OnStart `ClearCollect(colDict, Dict)`；Events 以 Filter 分段載入 |
| 儀表板卡片 | Gallery（2 欄，`WrapCount: 2`）；Item 內 `Last(Filter(colEvents, UnitCode=ThisItem.UnitCode, Type="MED")).Tag & " : " & … & " mL"` |
| 燈號 | `With({s: Last(Filter(colEvents, …, Type="SCORE")).Score}, If(IsBlank(s), 灰, s>=紅門檻, 紅, s>=黃門檻, 黃, 綠))` |
| 詳情浮動卡 | 同 Screen 上的 Container（`Visible = gDetailOpen`），不用換 Screen |
| 趨勢圖 + 事件層 | HtmlText 控制項內嵌 SVG（Line Chart 控制項做不到虛線 + 方框 + hover）；資料 `Filter(colEvents, Timestamp >= Now() - windowMin/1440)` |
| 簡寫解析 | `With({p: Split(tag, "+")}, …)` 依規則組字串 |
| 推播 | Power Automate 排程流程：查 Events → 條件 → Teams 貼文；App 內推播開關寫入 Settings 表供流程讀取 |
| 姓名遮蔽 | `Set(gMask, !gMask)`；所有姓名 `If(gMask, Left(Name,1) & "○" & Mid(Name,3), Name)` |
| 角色 | 登入後 `Set(gRole, LookUp(Staff, ID=…).Role)`；Screen/按鈕 `Visible = gRole in ["麻醉科","APS"]` |
| 手動重整 | 與 Timer 共用 `Select(btnRefresh)` 或共用函式（Named formula / UDF） |

---

## 8. 新族群建構前的待決策清單（請新對話 Claude 逐項問我）

1. 目標族群：術後 PCA 還是神經阻斷？單位是「床」還是「病人（跨病房）」？
2. 主分數：只有 NRS，還是休息/活動雙分數？燈號用哪一個？門檻？
3. 大分類：採用第 4 節建議的 5–6 類，還是合併/新增？各類顏色是否沿用（D 藍、C 紅、S 紫、E 橘、P/B 綠…）？
4. 簡寫規則：請提供該族群醫護**實際口頭講法**（例：「morphine 1 的 PCA」「ropi 0.5% 打 20」）讓我寫規則。
5. HIS 整合：該族群在院內有沒有對應的醫囑單/詞條？資訊室是否願意同樣加 `app_tag` / `cat` 兩欄？
6. 趨勢窗與評估頻率：q4h？q8h？窗口 24 h 或 72 h？
7. KPI 三選：從第 4 節挑三個或自訂。
8. 身體圖：不需要 / 皮節圖 / 區域圖？若區域圖，需要哪些區塊（上肢：肩/上臂/前臂/手；下肢：大腿前/內/外、小腿、足…）？
9. 病人端回饋：是否開放？欄位？（術後 PCA 的呼吸抑制不能靠病人自填，需護理評估）
10. 推播：哪些條件屬「不可靜音」？通知對象（APS 值班、病房護理站、主治）？
11. 結案流程：移除 PCA / catheter 時要記錄哪些欄位？
12. 角色與權限：麻醉科 / APS / 病房護理 / 管理者各能看與改什麼？

---

## 9. 已知限制與注意事項

- 示範版為非醫療器材、全虛構資料；正式版請加入免責與版本標示。
- PHI：示範版請勿放真實姓名/病歷號；正式版姓名遮蔽預設值與角色權限要在上線前定案。
- 皮節圖目前為「平滑參數化向量圖」（已發布）；以原圖線稿自動描邊的「真人輪廓版」尚在實驗中（原圖為虛線，自動分割不穩，暫未發布）。神經阻斷若要區域圖，建議直接以向量區塊重畫，不要走影像描邊。
- 趨勢圖資料點過多會拖慢 PowerApps：固定窗口 + 伺服器端 Filter。
- 詞條新增未同步 `app_tag` 時，App 需 fallback 顯示 `cat` 代號，避免空白方框。

---

## 10. 相關檔案與連結

| 檔案 | 內容 |
|---|---|
| https://claude.ai/artifact/PgSc49YoGQ1C8rPkp7EjHS | 減痛分娩戰情室 HTML 示範版（Version 10；可用 Artifact read 取得原始碼作為基底） |
| `減痛分娩戰情室_對話交接文件.md`（Downloads） | 原專案完整脈絡：詞條結構化方案、五大分類、簡寫規則、資料流 |
| `減痛戰情室示範版_簡寫系統優化規格.md`（Downloads） | 示範版簡寫系統的實作規格（RECIPES/DICT/事件層/tooltip 程式碼） |
| 原版 App 截圖 | 登入、儀表板、產婦/減痛資訊、皮節圖、詳情趨勢、加藥表單、快速給藥、床位設定（新專案若需要美術對齊，請我提供） |

---

*文件產生：2026-10-10 · 來源專案：減痛分娩戰情室 App · 目標：術後 PCA / 神經阻斷 族群複製建構*
