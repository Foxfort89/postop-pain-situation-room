# Profile 設定檔 — 術後疼痛戰情室(PCA + NB)

> **用途**:框架文件第 3 節的 Profile 規格,填入本案族群的值。換族群只改這一份;示範版與 Power Apps 都以此為準。
> **狀態**:草稿 v0.1(2026-10-10,第 1 輪討論後)。標記:✅ 使用者定案 · 💡 建議待定 · `[LP]` 閾值待簽核 · `[待提供]` 院內事實待使用者提供。
> 臨床數字一律不得自行填入;濃度未確認前 N-D12 閘控生效。

```jsonc
{
  "name": "術後疼痛戰情室(PCA + NB)",                                    // ✅
  "population": { "primary": "術後 PCA", "secondary": "神經阻斷 NB", "excluded": ["慢性疼痛"] },  // ✅

  "unit": {
    "label": "病人",                                                   // ✅ 單一病人,不是床
    "codeFormat": "<棟>-<病房>-<床>",                                    // 💡 例 C-7A-12;棟別代碼 [待提供]
    "sortBy": ["燈號(紅>橘>灰>黃>綠)", "最久未評估優先"],                 // 💡 不以床號排序 ✅
    "filters": ["棟別多選(全/C/H/K/A/I/B)", "模式", "燈號", "我的病人", "病歷號/姓名搜尋"],  // 棟別 ✅,其餘 💡
    "subtitle": ["術式(短)", "POD", "當科"],                             // 💡
    "cardBody": {                                                      // ✅ 不放大按鈕,空間給資訊
      "PCA": ["{配方全文}  {C B L U}", "最近評估時間 · NRS 休/動 · D/D(近 4 h)", "副作用圖示 · 幫浦警報 · 逾期"],
      "NB":  ["{術式+側別}  {配方短碼}", "最近評估時間 · NRS 休/動 · 施打後時數", "運動恢復 · 反彈痛 · 逾期"]
    }
  },

  "modes": ["PCA-F", "PCA-M", "PCEA", "NB", "cNB"],                     // 💡 PCEA 歸 PCA 類;cNB 有無 [待提供]

  "score": {
    "primary":   { "key": "nrs_rest", "label": "NRS 休息", "min": 0, "max": 10 },
    "secondary": { "key": "nrs_move", "label": "NRS 活動(咳嗽/翻身/下床)" },
    "functional":{ "key": "fas", "label": "FAS", "options": ["A", "B", "C"] },   // 💡
    "sedation":  { "key": "poss", "label": "POSS", "min": 0, "max": 4 },        // 💡 PCA 必填
    "thresholds": { "yellow": 4, "red": 7 },                            // 沿母專案;[LP] 科部確認
    "overdueHours": "[LP] 建議 6"                                       // 灰態
  },

  "categories": [                                                      // 💡 N4a 草案,架構建完後回頭再議
    { "code": "M", "en": "Medication",  "zh": "止痛調整",   "colorChart": "#4f8df5", "colorUI": "#2E5BBA" },
    { "code": "C", "en": "Complaint",   "zh": "主訴/副作用", "colorChart": "#f05a5a", "colorUI": "#C0392B" },
    { "code": "S", "en": "Safety",      "zh": "安全事件",   "colorChart": "#a86cf0", "colorUI": "#6C3FB8", "alwaysRed": true },
    { "code": "E", "en": "Equipment",   "zh": "設備/管路",  "colorChart": "#f0a33c", "colorUI": "#C77A12" },
    { "code": "F", "en": "Follow-up",   "zh": "訪視/聯繫",  "colorChart": "#3fbf7f", "colorUI": "#1E8E5A" }
  ],

  "abbr": {                                                            // 💡 §2.4,口語待確認
    "modeTokens": { "PCA-F": "Fentanyl IV-PCA", "PCA-M": "Morphine IV-PCA", "PCEA": "硬膜外 PCA", "NB": "單次神經阻斷", "cNB": "連續神經阻斷" },
    "recipeTokens": { "F{n}": "Fentanyl {n} mcg/mL [待提供]", "M{n}": "Morphine {n} mg/mL [待提供]" },
    "paramFormat": "C{mL/h} B{mL} L{min} U{mL/4h}",                    // 卡片
    "presetFormat": "{C}/{B}/{L}/{U}",                                 // 下拉與口語
    "changeFormat": "{param}{old}→{new} | +{param}{new} | {param}{old}→0",
    "chartBox": { "bolus↑": "B↑", "lockout↓": "L↓", "continuous+": "C+", "rescue": "RB" },
    "rescue": "RB{mL}",
    "oralSuggest": "+PO {原文}",
    "nb": { "block": "{縮寫} {R|L|Bil}", "recipe": "{藥}{%}+{添加物}… {mL}×{側數}", "cont": "Cont {藥}{%}@{mL/h}" },
    "displayFormat": "{模式膠囊}  {配方全文}  {參數}",                    // 卡片用全文,圖上才用短碼
    "failSafe": "解析不到的 token 原樣顯示,不猜"
  },

  "dict": {                                                            // ✅ 結構;內容 [待提供]
    "pcaRecipes":  [ { "key": "F", "drug": "Fentanyl", "conc": "[待提供]", "total_mL": "[待提供]" },
                     { "key": "M", "drug": "Morphine", "conc": "[待提供]", "total_mL": "[待提供]" } ],
    "pcaPresets":  [ { "name": "0/1/8/12",     "C": 0,   "B": 1,   "L": 8, "U": 12, "indication": "[待提供]" },
                     { "name": "0.5/1.2/8/14", "C": 0.5, "B": 1.2, "L": 8, "U": 14, "indication": "[待提供]" } ],
    "nbBlocks":    "[待提供] 自 GLOSSARY 候選圈選",
    "nbRecipes":   [ { "text": "ropivacaine 0.25% + bosmin 1:200,000 + dexamethasone 5 mg, 20 mL each side", "short": "R0.25%+Bos+Dx5 20×2" } ],
    "his": { "pcaOrderStructured": "❓ 待問資訊室", "fallbackMapping": "App 端清單" }
  },

  "quickAction": { "onCard": false, "inDetail": "快速評估(NRS 休/動 + 一個副作用勾選)" },   // ✅ 卡片無;詳情卡內 💡

  "chart": {                                                           // 💡 N7
    "windowOptions": ["4h", "12h", "24h", "72h", "全程"],
    "defaultWindow": "24h",
    "nowOffset": { "4h": "30m", "12h": "1h", "24h": "2h", "72h": "6h" },
    "tickAuto":   { "4h": "30m", "12h": "1h", "24h": "2h", "72h": "6h" },
    "tickManual": ["15m", "30m", "60m", "120m"],                       // 窗 ≤12h 時可選
    "layers": ["NRS 休息(實線)", "NRS 活動(虛線淡色)", "五類事件虛線+方框", "底部 demand/h 條", "RR/SpO2 小帶(若 HIS 帶入)"]
  },

  "kpis": {                                                            // ❓ 三選;公式見 DISCUSSION-LOG §2.5
    "candidates": ["K1 Demand:Delivery + demand/h", "K2 近 4h 消耗 vs U", "K3 24h 消耗 mL", "K4 NRS 控制率", "K5 調整/rescue 次數", "K6 距上次評估", "K7 副作用負擔", "K8 預估藥袋耗盡"],
    "nb": ["阻斷時效", "反彈痛標記", "運動恢復"],
    "shadowMode": ["PCA 效能四象限"]                                    // D9
  },

  "infoTabs": [                                                        // ✅ 方向;欄位 💡
    { "title": "病人資訊", "sections": [
        { "title": "基本(HIS)",   "fields": ["姓名", "病歷號", "棟-病房-床", "年齡", "性別", "身高", "體重", "BMI", "當科", "主治"] },
        { "title": "手術(HIS)",   "fields": ["術式", "手術日時", "麻醉方式", "ASA", "POD(自動)"] },
        { "title": "風險脈絡",     "fields": ["過敏(NSAID/opioid)", "Cr/eGFR", "肝功能", "OSA/STOP-BANG", "慢性鴉片類使用", "抗凝血劑+最後給藥時間", "PLT/INR/aPTT", "Hb"] },
        { "title": "生命徵象(HIS 護理紀錄)", "fields": ["RR", "SpO2", "HR", "BP", "Temp", "鎮靜分數", "護理 NRS", "排尿/導尿", "排氣", "下床"] } ] },
    { "title": "疼痛評估(質性+量性)", "sections": [
        { "title": "量性", "fields": ["NRS 休息", "NRS 活動", "FAS", "POSS", "替代量表(FACES/VRS/CPOT/FLACC/PAINAD)", "緩解%(結案)", "滿意度(結案)"] },
        { "title": "質性", "fields": ["描述詞多選:切口/體感型 · 內臟型 · 神經型", "切口處/切口以外", "表淺/深部"] },
        { "title": "部位", "fields": ["區域晶片圖(著色=最新 NRS,圖示=質性)", "皮節模式切換"] } ] }
  ],

  "bodyMap": {                                                         // 💡 N9
    "clinicianSide": { "type": "region-chips + dermatome-switch", "touchTarget": "≥44px(D6)" },
    "patientSide":   { "phase0": "Forms 階層分支(大區→側別→細部,附參考圖)", "phase2": "Power Pages SVG 一鍵點圖" },
    "regionTree": "見 DISCUSSION-LOG §2.6(頭頸/胸/腹/會陰骨盆/上肢/下肢 → 側別 → 細部)",
    "prefill": "手術部位自動預填"
  },

  "form": {                                                            // 💡 §2.7;欄位 🕐 待紙本
    "primaryAction": "APS 訪視紀錄",
    "fields": ["時間", "NRS 休/動", "FAS", "POSS", "RR", "SpO2", "副作用勾選", "幫浦讀數(demand 累計/delivery 累計/累計 mL/餘量)", "設備狀況", "調整(參數/配方/rescue/建議當科)", "衛教", "備註", "訪視者"],
    "writes": ["SCORE", "F 訪視", "M/C/E/S(依勾選)"],
    "pumpReadings": "累計值+時間存原始,間隔量計算;換袋/歸零記 E"
  },

  "feedback": {                                                        // 💡 §2.8
    "binding": "一人一 QR(PCA 裝機時綁定,Forms pre-fill)",
    "fields": ["NRS 現在(休息)", "NRS 動(咳嗽/翻身)", "疼痛部位(部位樹,預填)", "性質(多選)", "不適(噁心/嘔吐/癢/頭暈/想睡/排尿困難/麻木/無力)", "按了 PCA 沒改善", "需要人員來看"],
    "nbExtra": ["耳鳴/金屬味/口周麻(LAST 自覺)"],
    "banner": "請病人本人按壓,家屬請勿代按",
    "familyProxyAllowed": "❓"
  },

  "alerts": [                                                          // 💡 全部 [LP];路由 D13
    { "name": "呼吸抑制/過度鎮靜",   "condition": "RR<[LP] 或 SpO2<[LP] 或 POSS≥[LP] 或 naloxone", "level": "🔴", "channel": "APS 值班+病房站", "mutable": false },
    { "name": "LAST 徵兆",           "condition": "S 事件 LAST 或病人自述耳鳴/金屬味/口周麻",      "level": "🔴", "channel": "APS 值班+病房站", "mutable": false },
    { "name": "疼痛未控",            "condition": "NRS≥7 持續 >[LP] min 或連續 2 次 ≥7",          "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "需要人員",            "condition": "病人端勾選",                                   "level": "🟠", "channel": "APS+病房站", "mutable": true },
    { "name": "自述想睡/呼吸困難",   "condition": "病人端勾選 → 要求護理立即評估 POSS/RR",          "level": "🟠", "channel": "病房站+APS", "mutable": false },
    { "name": "幫浦警報/管路",       "condition": "E 事件",                                        "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "逾期未評估",          "condition": "距上次評估 >[LP] h",                             "level": "🟡", "channel": "APS 清單", "mutable": true },
    { "name": "藥袋將盡",            "condition": "預估耗盡 <[LP] h",                               "level": "🟡", "channel": "APS 清單", "mutable": true },
    { "name": "反彈痛(NB)",          "condition": "24h 內 NRS 自 ≤3 跳至 ≥7",                       "level": "🟠", "channel": "APS", "mutable": true },
    { "name": "建議當科加強止痛",    "condition": "M +PO 事件",                                     "level": "ℹ️", "channel": "當科(可選)", "mutable": true }
  ],

  "discharge": {                                                       // 💡
    "PCA": { "label": "PCA 移除", "requiredFields": ["移除時間", "總消耗 mL(濃度確認後加 mg/mcg)", "滿意度 0–10", "轉口服方案", "副作用總結", "移除原因"] },
    "NB":  { "label": "阻斷結案", "requiredFields": ["感覺恢復時間", "運動恢復時間", "併發症(無/神經症狀/血腫/LAST/感染)", "導管移除時間(cNB)"] }
  },

  "refresh": { "intervalSec": 300, "automateScanMin": 15 },             // 💡
  "roles": ["APS 醫師", "APS 護理師", "病房護理師", "當科醫師", "管理者"],  // 💡 權限矩陣見 DISCUSSION-LOG
  "privacy": { "maskDefault": "❓ 建議 true(病人散在各棟,螢幕常在走廊);表單情境解遮蔽(D15)" }
}
```

## 與母專案 Profile 的主要差異(一眼看)

| 項目 | 減痛分娩 | 本案 |
|---|---|---|
| 單位 | 床(產房) | 病人(跨棟,棟別篩選) |
| 卡片大按鈕 | 一鍵 `2+8` | 無;空間給模式 / 配方 / 參數 |
| 大分類 | D / C / E / V / P | M / C / S / E / F(草案) |
| 主要處置 | 加藥 | 參數調整、rescue、建議當科、NB 補打 |
| 趨勢窗 | 4 h 固定 | 24 h 預設,4 h 到全程可切,刻度可調 |
| KPI | 加藥間隔 / 無效加藥率 / 反應時間 | D:D、消耗 vs 上限、NRS 控制率…(三選) |
| 身體圖 | 皮節圖 | 區域晶片圖 + 皮節切換;病人端部位樹 |
| 病人端 | 床號 + NRS + 症狀 | 一人一 QR + NRS 休/動 + 部位 + 性質 + 不適 + 呼叫 |
| 最高級警報 | NRS >7 持續 | 呼吸抑制 / 鎮靜 / LAST(永不靜音) |
| 結案 | 生產完登出 | PCA 移除 / 阻斷結案 |
