# Profile 設定檔 — 術後疼痛戰情室(PCA + NB)

> **用途**:框架文件第 3 節的 Profile 規格,填入本案族群的值。換族群只改這一份;示範版與 Power Apps 都以此為準。
> **狀態**:草稿 **v0.2**(2026-10-11,第 2 輪討論後)。標記:✅ 使用者定案 · 💡 建議待定 · `[LP]` 閾值待簽核 · `[待提供]` 院內事實待使用者提供 · ❓ 待確認。
> 臨床數字一律不得自行填入;濃度未確認前 N-D12 閘控生效。

```jsonc
{
  "name": "術後疼痛戰情室(PCA + NB)",                                    // ✅
  "population": { "primary": "術後 PCA", "secondary": "神經阻斷 NB", "excluded": ["慢性疼痛"] },  // ✅

  // ── 資料階層:病人 → 止痛模組(可多個並存)→ 事件 ─────────────────── 💡 N13
  "hierarchy": {
    "L1": "病人(卡片)",
    "L2": "止痛模組 modality:一位病人 0..n 個;通常 1 個幫浦型 + 0..n 個阻斷型(例 IV-PCA·F + Bil RSB)",
    "L3": "事件(SCORE / 幫浦抄錄 / M C S E F),可選擇掛在某模組下"
  },
  "modalities": {
    "types": {
      "IVPCA": { "label": "IV-PCA",  "pumpBased": true,  "route": "IV",         "recipes": "PcaRecipes(F/M)", "params": "C B L U", "card": "幫浦模組卡" },
      "PCEA":  { "label": "PCEA",    "pumpBased": true,  "route": "Epidural",   "recipes": "[待提供]",        "params": "C B L U", "extra": ["EntryLevel", "EpiduralDepth_cm", "CatheterDepth_cm", "SkinMark", "TestDose", "BlockLevel(皮節)"], "card": "幫浦模組卡" },
      "cNB":   { "label": "連續阻斷", "pumpBased": true,  "route": "Perineural", "recipes": "NbRecipes",       "params": "C B L U", "extra": ["BlockType", "Laterality", "CatheterSite"], "card": "幫浦模組卡" },
      "NB":    { "label": "單次阻斷", "pumpBased": false, "route": "Perineural", "recipes": "NbRecipes",       "extra": ["BlockType", "Laterality", "BlockTime", "TimeOut", "BlockPlace"], "card": "阻斷模組卡" }
    },
    "pumpMode": ["CONT", "PCA+CONT", "PCA"],                            // 紙本 MODE 三選一
    "concurrentPumps": "✅ 罕見但可能(例 PCEA + IV-PCA);PCA 類與 NB 類通常二擇一,卡片顯示一列主模組 + 「+n」(N25)"
  },

  "unit": {
    "label": "病人",                                                   // ✅
    "codeFormat": "<樓層><棟別>-<床號>",                                // ✅ 例 8H-122、9C-102;病房 = 樓層+棟別(第 14 輪,N23)
    "sortBy": ["燈號(紅>橘>灰>黃>綠)", "最久未評估優先"],                 // 💡
    "filters": {                                                       // ✅ 多系統篩選,AND 組合,記住上次選擇
      "棟別": "多選(全/C/H/K/A/I/B)",
      "科別": "多選;清單見 docs/dict/depts.zh-TW.md(14 科,第 15 輪,N24)",
      "醫師": "多選;角色=當科醫師時強制 = 本人且不可解除(見 roles)",
      "模式": "IV-PCA / PCEA / cNB / NB",
      "燈號": "紅/橘/灰/黃/綠",
      "我的病人": "APS 護理師指派",
      "搜尋": "病歷號 / 姓名"
    },
    "subtitle": ["術式(短)", "POD", "當科·主治"],                        // 💡
    "cardBody": {                                                      // ✅ 不放大按鈕
      "line1_pump":  "{配方全文}  {C B L U}  {PumpMode}",
      "line2_block": "{術式+側別}  {配方短碼}  施打後 {h} 小時",
      "line3_state": "最近評估 {時間} · NRS 休/動 · D/D(近 4 h)",
      "line4_icons": "副作用等級圖示 · 幫浦警報 · 逾期(灰態)"
    }
  },

  "score": {
    "primary":    { "key": "nrs_rest",  "label": "NRS 休息", "min": 0, "max": 10 },
    "secondary":  { "key": "nrs_move",  "label": "NRS 活動(咳嗽/翻身/下床)" },
    "cough":      { "key": "nrs_cough", "label": "深呼吸/咳嗽痛", "for": ["NB", "cNB", "PCEA"] },   // 紙本 NB 單
    "functional": { "key": "fas", "label": "FAS", "options": ["A", "B", "C"] },                   // 💡 新增
    "sedation":   { "key": "poss", "label": "POSS", "min": 0, "max": 4 },                         // 💡 紙本無,建議新增
    "rr":         { "key": "rr", "label": "呼吸次數" },                                            // 紙本 Respire
    "motor":      { "key": "mp", "label": "Muscle power(MRC 0–5)", "limbs": ["RU", "LU", "RL", "LL"], "ui": "火柴人四格晶片" },
    "satisfaction": { "key": "sat", "options": ["E", "G", "F", "P"], "when": "每次訪視(紙本)+ 結案" },
    "thresholds": { "yellow": 4, "red": 7 },                            // 沿母專案;[LP]
    "overdueHours": "[LP] 建議 6"
  },

  "categories": [                                                      // 💡 N4a 草案,架構建完後回頭再議
    { "code": "M", "en": "Medication", "zh": "止痛調整",   "colorChart": "#4f8df5", "colorUI": "#2E5BBA" },
    { "code": "C", "en": "Complaint",  "zh": "主訴/副作用", "colorChart": "#f05a5a", "colorUI": "#C0392B", "grade": "0–3(紙本分級)" },
    { "code": "S", "en": "Safety",     "zh": "安全事件",   "colorChart": "#a86cf0", "colorUI": "#6C3FB8", "alwaysRed": true },
    { "code": "E", "en": "Equipment",  "zh": "設備/管路",  "colorChart": "#f0a33c", "colorUI": "#C77A12" },
    { "code": "F", "en": "Follow-up",  "zh": "訪視/聯繫",  "colorChart": "#3fbf7f", "colorUI": "#1E8E5A" }
  ],

  "abbr": {                                                            // token ✅ 定案:F / M / bos / U
    "modeTokens":   { "IV-PCA": "靜脈 PCA", "PCEA": "硬膜外 PCA", "cNB": "連續神經阻斷", "NB": "單次神經阻斷" },
    "drugTokens":   { "F": "Fentanyl", "M": "Morphine", "R": "ropivacaine", "B": "bupivacaine", "L": "lidocaine", "bos": "Bosmin 1:200,000", "Dx": "dexamethasone (mg)" },
    "recipeShort":  { "F20": "Fentanyl 20 mcg/mL ❓", "M1": "Morphine 1 mg/mL ❓" },
    "paramFormat":  "C{mL/h} B{mL} L{min} U{mL/4h}",                    // 卡片
    "presetFormat": "{C}/{B}/{L}/{U}",                                  // 下拉與口語
    "changeFormat": "{param}{old}→{new} | +{param}{new} | {param}{old}→0",
    "chartBox":     { "bolus↑": "B↑", "lockout↓": "L↓", "continuous+": "C+", "rescue": "RB" },
    "rescue":       "RB{mL}",
    "oralSuggest":  "+PO {原文}",
    "nb":           { "block": "{縮寫} {R|L|Bil}", "recipe": "{藥}{%}+bos+Dx{mg} {mL}×{側數}", "cont": "Cont {藥}{%}@{mL/h}" },
    "displayFormat": "{模式膠囊}  {配方全文}  {參數}",
    "failSafe":     "解析不到的 token 原樣顯示,不猜"
  },

  "dict": {                                                            // 種子檔:docs/dict/
    "pcaRecipes":  "docs/dict/pca-recipes-presets.zh-TW.md §一(紙本印刷值 ❓ 待確認)",
    "pcaPresets":  "同上 §三(候選 ❓ 待標準清單)",
    "nbBlocks":    "docs/dict/nb-blocks.zh-TW.md(草稿 ❓ 待圈選)",
    "nbRecipes":   [ { "text": "ropivacaine 0.25% + bosmin 1:200,000 + dexamethasone ❓ mg, 20 mL each side", "short": "R0.25%+bos+Dx? 20×2" } ],
    "surgeryCategory": ["1 頭頸", "2 胸腔", "3 上腹(含腎)", "4 下腹(含婦產/膀胱/會陰/輸尿管/直腸)", "5 脊椎", "6 四肢"],   // 紙本註腳
    "sideEffectGrade": { "0": "無", "1": "輕微不需藥物", "2": "中度需藥物", "3": "重度藥物後未改善" },                    // 紙本註腳
    "his": { "pcaOrderStructured": "❓ 待問資訊室", "fallbackMapping": "App 端清單" }
  },

  "quickAction": { "onCard": false, "inDetail": "快速評估(NRS 休/動 + 一個副作用勾選)" },   // ✅

  "chart": {                                                           // 💡 N7
    "windowOptions": ["4h", "12h", "24h", "72h", "全程"],
    "defaultWindow": "24h",
    "nowOffset": { "4h": "30m", "12h": "1h", "24h": "2h", "72h": "6h" },
    "tickAuto":   { "4h": "30m", "12h": "1h", "24h": "2h", "72h": "6h" },
    "tickManual": ["15m", "30m", "60m", "120m"],
    "layers": ["NRS 休息(實線)", "NRS 活動 / 咳嗽痛(虛線淡色)", "五類事件虛線+方框", "底部 demand/h 條", "RR/SpO2 小帶(若 HIS 帶入)"]
  },

  "kpis": {                                                            // 💡 N15 三層 + 下鑽 + 綜合分數
    "tierA_card":   ["燈號", "NRS 休/動", "D/D 近 4 h", "距上次評估", "副作用圖示"],          // 狀態,非 KPI
    "tierB_detail": {
      "pump":  ["AQS 綜合分數(試算)", "K1 D:D + demand/h", "K2 近 4 h 消耗 vs U", "K4 NRS 控制率 24 h", "K7 副作用負擔"],
      "block": ["AQS 綜合分數(試算)", "NB-1 阻斷時效", "NB-2 反彈痛", "K4 NRS 控制率 24 h", "K7 副作用負擔"]
    },
    "tierC_advanced": ["K3 24 h 消耗 mL", "K5 調整/rescue 次數", "K6 距上次評估", "K8 預估藥袋耗盡", "反應時間中位數", "評估依從率", "NB-3 運動恢復", "全程 AQS"],
    "drilldown": "每個 KPI 可點 → 全螢幕該 KPI 時間趨勢(自模組開始,4 h 分箱)+ 事件標記;資料來自 KpiSnapshots 快照表",
    "composite": {
      "name": "AQS 止痛品質分數(0–100)",
      "windows": { "bedside": "24 h 滾動", "department": "全程" },
      "domains": [
        { "key": "A", "zh": "疼痛控制", "weight": "35 [LP]", "calc": "休息痛 ≤3 的評估比例 ×20 + 活動/咳嗽痛 ≤4 的比例 ×15" },
        { "key": "B", "zh": "功能恢復", "weight": "15 [LP]", "calc": "FAS A=15 / B=8 / C=0(或 可下床 + MP 正常)" },
        { "key": "C", "zh": "副作用負擔", "weight": "20 [LP]", "calc": "20 − Σ(各副作用最高等級 × 權重);任一等級 3 扣滿" },
        { "key": "D", "zh": "幫浦效率 / 阻斷效果", "weight": "10 [LP]", "calc": "PCA:D:D 合理區間 + 未連續命中上限 + 調整後 NRS 下降;NB:時效達標 + 無反彈痛" },
        { "key": "E", "zh": "服務時效", "weight": "10 [LP]", "calc": "q4h 內有評估 + 病人回報→處置中位時間 + 無逾期" },
        { "key": "F", "zh": "病人觀點", "weight": "10 [LP]", "calc": "滿意度 E=10 / G=7 / F=3 / P=0" }
      ],
      "safetyCap": "窗內任一 S 事件 → 總分上限 50 並顯示紅標;不可被其他面向平均掉",
      "missingData": "面向無資料 → 不計入,總分按可得面向重新標準化,顯示「資料不足」",
      "display": "大數字 + 六段組成條(看出哪一面向拖低)+ 點擊 → 分數時間趨勢",
      "shadow": "D9:影子模式 ≥3 個月,以 APS 護理師 E/G/F/P 與事後審查校準權重;不可當警報;不用於個人績效"
    },
    "quadrant": {
      "placement": "不另做圖;詳情卡 KPI 列下方一個「PCA 狀態」膠囊,只對幫浦型模組顯示",
      "labels": ["需求高·受限 → 檢討 B↑/L↓(先看 POSS/RR)", "痛·按少 → 衛教/評估", "不痛·按多 → 代按/焦慮/習慣", "穩定 → 考慮降階"],
      "shadow": true
    }
  },

  "infoTabs": [                                                        // ✅ 方向;欄位 💡
    { "title": "病人資訊", "sections": [
        { "title": "基本(HIS)",   "fields": ["姓名", "病歷號", "棟-病房-床", "年齡", "性別", "身高", "體重", "BMI", "當科", "主治", "開刀醫師"] },
        { "title": "手術(HIS)",   "fields": ["術式", "手術分類 1–6", "手術日時", "麻醉方式", "ASA", "POD(自動)"] },
        { "title": "風險脈絡",     "fields": ["過敏(NSAID/opioid)", "Cr/eGFR", "肝功能", "OSA/STOP-BANG", "慢性鴉片類使用", "抗凝血劑+最後給藥時間", "PLT/INR/aPTT", "Hb"] },
        { "title": "生命徵象(HIS 護理紀錄)", "fields": ["RR", "SpO2", "HR", "BP", "Temp", "鎮靜分數", "護理 NRS", "排尿/導尿", "排氣", "下床"] },
        { "title": "同意與交班",   "fields": ["電子同意書", "一日止痛 ❓", "特殊交班事項"] } ] },
    { "title": "止痛模組", "sections": [
        { "title": "幫浦模組(IV-PCA / PCEA / cNB)", "fields": ["配方", "PumpMode", "C B L U", "起始時間", "PCEA:進針 T/L、皮下 cm、深度 cm、skin mark、test dose、Level(皮節)", "cNB:術式、側別、導管位置", "施打醫師"] },
        { "title": "阻斷模組(NB)", "fields": ["術式+側別", "配方", "地點/Time out", "施打時間", "施打醫師", "阻斷時效(自動)"] } ] },
    { "title": "疼痛評估(質性+量性)", "sections": [
        { "title": "量性", "fields": ["NRS 休息", "NRS 活動", "深呼吸/咳嗽痛", "FAS", "POSS", "RR", "Muscle power ×4(火柴人)", "替代量表(FACES/VRS/CPOT/FLACC/PAINAD)", "滿意度 E/G/F/P"] },
        { "title": "質性", "fields": ["描述詞多選:切口/體感型 · 內臟型 · 神經型", "切口處/切口以外", "表淺/深部", "麻木範圍(NB)"] },
        { "title": "部位", "fields": ["區域晶片圖(著色=最新 NRS,圖示=質性;手術分類預填)", "皮節模式切換(PCEA/NB)"] } ] }
  ],

  "bodyMap": {                                                         // 💡 N9
    "clinicianSide": { "type": "region-chips + dermatome-switch", "touchTarget": "≥44px(D6)", "prefill": "手術分類 1–6 → 大區" },
    "patientSide":   { "phase0": "Forms:每個選項附卡通縮圖(大區 → 側別 → 細部,單選分支 + 多選其他部位)", "phase2": "Power Pages SVG 一鍵點圖" },
    "regionTree": "見 DISCUSSION-LOG 第 1 輪 §2.6"
  },

  "form": {                                                            // 💡 紙本數位化,欄位見 docs/paper-forms.zh-TW.md
    "primaryAction": "APS 訪視紀錄",
    "sections": {
      "評估":   ["時間(自動)", "NRS 休/動", "深呼吸/咳嗽痛(NB)", "FAS", "POSS", "RR", "SpO2(HIS)", "Muscle power ×4", "滿意度 E/G/F/P"],
      "副作用": ["噁心 0–3", "嘔吐 0–3", "暈眩 0–3", "搔癢 0–3", "排尿:自解/Foley/滯留", "麻木不適(NB)"],
      "幫浦":   ["Total Dose 累計 mL", "Demand 累計", "Delivery 累計", "藥袋餘量", "參數快照 C B L U(異動 → M 事件)", "設備狀況"],
      "處置":   ["rescue bolus RB{mL}", "參數變更", "配方更換", "建議當科 +PO", "NB 補打 / 導管 bolus"],
      "其他":   ["衛教", "通知當科 / 回報醫師", "交班備註", "可下床", "移除 → 結案"]
    },
    "writes": ["SCORE", "幫浦抄錄", "參數快照", "F 訪視", "M/C/E/S(依勾選)"],
    "pumpReadings": "累計值+時間存原始,間隔量計算;換袋/歸零記 E"
  },

  "feedback": {                                                        // ✅ 獨立問卷 + Automate 串回;細節 💡
    "platform": "MS Forms(零授權);Phase 2 Power Pages",
    "binding": "一人一 QR(PCA 裝機時列印;Forms pre-fill 帶 PatientKey 於最後一題「勿修改」)",
    "fields": ["NRS 現在(休息)", "NRS 動(咳嗽/翻身)", "主要疼痛部位(單選,六大區卡通縮圖)→ 分支:側別 + 細部縮圖", "其他疼痛部位(多選)", "性質(多選)", "不適(噁心/嘔吐/癢/頭暈/想睡/排尿困難/麻木/無力)", "按了 PCA 沒改善", "需要人員來看", "填寫者:本人/家屬 ❓"],
    "nbExtra": ["耳鳴/金屬味/口周麻(LAST 自覺)"],
    "banner": "請病人本人按壓,家屬請勿代按",
    "flow": "Forms 回應 → Power Automate(When a new response is submitted → Get response details)→ 寫 Events(SCORE + 每個症狀一筆 C)→ 更新 Census → 條件 → Teams 卡片;全部 standard connector"
  },

  "alerts": [                                                          // 💡 全部 [LP];路由 D13
    { "name": "呼吸抑制/過度鎮靜",   "condition": "RR<[LP] 或 SpO2<[LP] 或 POSS≥[LP] 或 naloxone", "level": "🔴", "channel": "APS 值班+病房站", "mutable": false },
    { "name": "LAST 徵兆",           "condition": "S 事件 LAST 或病人自述耳鳴/金屬味/口周麻",      "level": "🔴", "channel": "APS 值班+病房站", "mutable": false },
    { "name": "PCEA 高位阻滯/運動阻滯", "condition": "Level ≥[LP] 或兩腿 Bromage=3 或兩腿 MRC<[LP](門檻待定,第 38 輪)","level": "🔴", "channel": "APS 值班+病房站", "mutable": false },
    { "name": "疼痛未控",            "condition": "NRS≥7 持續 >[LP] min 或連續 2 次 ≥7",          "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "需要人員",            "condition": "病人端勾選",                                   "level": "🟠", "channel": "APS+病房站", "mutable": true },
    { "name": "自述想睡/呼吸困難",   "condition": "病人端勾選 → 要求護理立即評估 POSS/RR",          "level": "🟠", "channel": "病房站+APS", "mutable": false },
    { "name": "幫浦警報/管路",       "condition": "E 事件",                                        "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "副作用重度",          "condition": "任一副作用等級 3",                               "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "逾期未評估",          "condition": "距上次評估 >[LP] h",                             "level": "🟡", "channel": "APS 清單", "mutable": true },
    { "name": "藥袋將盡",            "condition": "預估耗盡 <[LP] h",                               "level": "🟡", "channel": "APS 清單", "mutable": true },
    { "name": "反彈痛(NB)",          "condition": "24 h 內 NRS 自 ≤3 跳至 ≥7",                      "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "建議當科加強止痛",    "condition": "M +PO 事件",                                     "level": "ℹ️", "channel": "當科(可選)", "mutable": true }
  ],

  "discharge": {                                                       // 💡
    "pump":  { "label": "幫浦移除", "requiredFields": ["移除時間", "總消耗 mL(濃度確認後加 mg/mcg)", "滿意度", "轉口服方案", "副作用總結", "移除原因"] },
    "block": { "label": "阻斷結案", "requiredFields": ["感覺恢復時間", "運動恢復時間", "併發症(無/神經症狀/血腫/LAST/感染)", "導管移除時間(cNB)"] }
  },

  "dataLists": [                                                       // 💡 SharePoint 清單(Phase 0)
    "Patients(收案主檔,含 AttendingId / SurgeonId / Dept / Building)",
    "Modalities(病人 × 模組:類型、配方、參數現值、起訖)",
    "Events(append-only + IsVoid:SCORE / READ 幫浦抄錄 / M C S E F)",
    "Census(一病人一列快照,儀表板只讀;D4)",
    "KpiSnapshots(病人 × KPI × 時間,Automate 每小時或每事件後寫;下鑽趨勢與科級報表用)",
    "PcaRecipes / PcaPresets / NbBlocks / NbRecipes / Instruments(選項與分級)",
    "AlertConfig / Roster / AuditLog"
  ],

  "refresh": { "intervalSec": 300, "automateScanMin": 15 },             // 💡
  "roles": {                                                           // 💡 N16
    "APS 醫師":    { "scope": "全部", "write": "全部" },
    "APS 護理師":  { "scope": "全部", "write": "訪視、抄錄、rescue(依授權)、衛教、結案" },
    "病房護理師":  { "scope": "本病房", "write": "評估、副作用、設備、代填回饋" },
    "當科醫師":    { "scope": "❓ 本人主治 或 本科全部", "write": "唯讀 + 回覆「已開立」", "enforce": "App 強制醫師/科別篩選,不可解除" },
    "管理者":      { "scope": "全部", "write": "AlertConfig、名冊、清單設定" },
    "securityNote": "Phase 0 為 App 層強制篩選 + 清單權限 + 稽核(政策層);真正的列級安全需 Dataverse(D10,Phase 2)"
  },
  "privacy": { "maskDefault": "❓ 建議 true;表單情境解遮蔽(D15)" }
}
```

## 與母專案 Profile 的主要差異(一眼看)

| 項目 | 減痛分娩 | 本案 |
|---|---|---|
| 單位 | 床(產房) | 病人(跨棟;棟別 / 科別 / 醫師多系統篩選) |
| 資料階層 | 床 → 事件 | 病人 → 止痛模組(可多個)→ 事件 |
| 卡片大按鈕 | 一鍵 `2+8` | 無;空間給模式 / 配方 / 參數 |
| 大分類 | D / C / E / V / P | M / C / S / E / F(草案) |
| 主要處置 | 加藥 | 參數調整、rescue、建議當科、NB 補打 |
| 趨勢窗 | 4 h 固定 | 24 h 預設,4 h 到全程可切,刻度可調 |
| KPI | 3 個固定 | 三層 + 每個可下鑽趨勢 + AQS 綜合分數(影子) |
| 身體圖 | 皮節圖 | 區域晶片圖 + 皮節切換;病人端卡通縮圖選項 |
| 病人端 | 床號 + NRS + 症狀 | 一人一 QR + NRS 休/動 + 部位 + 性質 + 不適 + 呼叫 |
| 最高級警報 | NRS >7 持續 | 呼吸抑制 / 鎮靜 / LAST / 高位阻滯(永不靜音) |
| 結案 | 生產完登出 | 幫浦移除 / 阻斷結案 |
