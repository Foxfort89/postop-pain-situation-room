# 紙本 APS 訪視表 — 結構轉錄與 App 欄位對應

> **來源**:使用者 2026-10-11 提供的兩張紙本照片(PCA 紀錄單、神經阻斷紀錄單)。本檔只轉錄**表單結構、印刷內容與填寫習慣**;照片含真實病人的手寫內容,依 CLAUDE.md 規則**不存入 repo**,手寫數值亦不抄錄。
> **用途**:DISCUSSION-LOG §2.5 / §2.7「App 涵蓋紙本所有元素」的對照基準。配方濃度為紙本**印刷值**,仍需使用者確認為現行版本後才解除 N-D12 閘。

---

## 一、PCA 紀錄單(IV-PCA 與 PCEA 共用一張)

### 1.1 表頭(每位病人一次)

| 紙本欄位 | 印刷內容 | App 對應 | 備註 |
|---|---|---|---|
| PCA 藥物處方 | ☐ IV Morphine 100 mL(Morphine 100 mg + DHBP 5 mg + N/S 93 mL)(1 mL = 1 mg) | `PcaRecipes.M` | 紙本印刷,❓ 待確認現行 |
| | ☐ IV Fentanyl 100 mL(Fentanyl 2 mg + DHBP 5 mg + N/S 58 mL)(1 mL = 20 mcg) | `PcaRecipes.F` | 紙本印刷,❓ 待確認現行 |
| 進針:T/L ___ | 硬膜外穿刺節位 | PCEA 模組 `EntryLevel` | 只有 PCEA 用 |
| 皮下 ___ cm | 皮膚到硬膜外腔深度 | `EpiduralDepth_cm` | |
| 深度 ___ cm | 導管置入深度 | `CatheterDepth_cm` | |
| skin mark ___ | 皮膚刻度 | `SkinMark` | |
| by Dr. ___ | 施打醫師 | `Operator` | |
| Test Dose ___ | 試驗劑量 | `TestDose` | |
| Level ___ | 阻斷平面 | `BlockLevel`(皮節模組) | |
| MODE | ☐ Continuous Only ☐ PCA + continuous ☐ PCA Only | `PumpMode`(三選一) | |
| ☐ 一日止痛 + 電子同意書 | | `OneDayPackage`、`EConsent` | ❓「一日止痛」定義 |
| ★ 特殊交班事項 | 自由文字 | F 事件 `交班` 或模組備註 | |
| Give Clinician Bolus ___ mL | 醫護 bolus 量 | M 事件 `RB{mL}` | 紙本只記一次;App 每次一筆事件 |

### 1.2 訪視列(每次訪視一列)

| # | 紙本欄位 | 填寫習慣(觀察) | App 欄位 | 寫入 |
|---|---|---|---|---|
| 1 | Date/time | 日期時間 | `VisitTime` | F 訪視 |
| 2 | PCA DOSE (mL) | bolus 量 | `B` | 參數快照;變更 → M |
| 3 | 4 Hour Limit (mL) | **以「兩數/斜線」寫在同一格**,疑為「lockout 分鐘 / 4 h 上限 mL」❓ 待確認 | `L`、`U` 分成兩欄 | 參數快照;變更 → M |
| 4 | Continuous Rate (mL) | 數字 + 箭頭標示調整 | `C` | 參數快照;變更 → M |
| 5 | Total Dose (mL) | 幫浦累計給藥量 | `PumpTotal_mL`(累計) | 幫浦抄錄 |
| 6 | Demand/Delivery | 累計按壓 / 累計給藥 | `Demand_cum`、`Delivery_cum` | 幫浦抄錄 |
| 7 | NRS (Mobilization) | 可寫範圍(如 a~b/10) | `NRS_move` | SCORE |
| 8 | NRS (Rest) | | `NRS_rest` | SCORE |
| 9 | Dizziness | 0–3 分級 | `Dizziness_grade` | C(≥1) |
| 10 | Respire | 呼吸次數 | `RR` | 評估;< `[LP]` → S |
| 11 | Nausea/Vomiting | 0–3 分級,寫法「噁/嘔」 | `Nausea_grade`、`Vomiting_grade` | C(≥1) |
| 12 | Itching | 0–3 | `Itching_grade` | C(≥1) |
| 13 | Urinary retention | 自解 / Foley / 滯留 | `Urinary`(選項) | C(滯留) |
| 14 | Muscle power | **畫火柴人,四肢各標 0–5** | `MP_RU / LU / RL / LL`(四格) | 評估;異常 → S / C |
| 15 | Satisfaction / 備註 | ☐E ☐G ☐F ☐P + 自由文字(休息可忍受、可下床、remove…) | `Satisfaction`、`Note`、`Ambulated` | F;remove → 結案 |

### 1.3 紙本沒有、建議 App 新增(💡 待科部決定)

- **鎮靜分數 POSS**:紙本只有 RR,沒有鎮靜評估;鴉片類呼吸抑制的前哨是鎮靜
- **SpO2**:可由 HIS 生命徵象帶入
- **FAS 功能活動分數**:紙本以「可下床」自由文字表達,改為 A / B / C 結構化
- **疼痛部位與性質**(§2.6)
- **幫浦藥袋餘量**(預估耗盡用)
- 時間戳與訪視者自動(登入身分)

---

## 二、神經阻斷紀錄單

### 2.1 表頭

| 紙本欄位 | App 對應 | 備註 |
|---|---|---|
| 地點 / Time out | `BlockPlace`、`TimeOut` | |
| 施打部位(例:Bil rectus sheath block) | `BlockType` + `Laterality` | 自 `NbBlocks` 清單選 |
| 藥物/劑量(例:Ropivacaine 0.25% + Bosmin 1:200,000 + Dexamethasone __ mg,20 mL each side) | `NbRecipe`(文字 + 結構欄) | ❓ dexamethasone 每側 2.5 mg(總 5 mg)或每側 5 mg |
| Medicine | `OtherMeds` | |
| 護理人員 | `Nurse` | |
| ☐ 電子同意書 | `EConsent` | |
| ★ 特殊交班事項 | F 交班 | |

### 2.2 訪視列

| 紙本欄位 | App 欄位 | 備註 |
|---|---|---|
| Date/time | `VisitTime` | |
| NRS (Mobilization) | `NRS_move` | |
| NRS (Rest) | `NRS_rest` | |
| **深呼吸 / 咳嗽痛** | `NRS_cough`(0–10) | NB 單特有;胸腹阻斷的關鍵動態痛 |
| Urinary retention | `Urinary` | |
| Muscle power | `MP_×4` 火柴人 | NB 運動評估 |
| Satisfaction / 備註 | `Satisfaction`、`Note` | 觀察到的自由文字類型:阻斷開始感覺痛的時間、持續時數、麻木不適有無、已回報醫師 → App 結構化為 `BlockOffsetTime`(自動算時效)、`Numbness`、F `通知當科` |

---

## 三、共用註腳(直接進選項清單 `Instruments`)

- **手術分類**:1 頭、頸部 / 2 胸腔 / 3 上腹部(含腎臟)/ 4 下腹部(含婦產科、膀胱、會陰、輸尿管、直腸)/ 5 脊椎 / 6 四肢 → `SurgeryCategory`;用於 NB 清單分組與**身體圖預填**
- **噁心、嘔吐、暈眩程度**:0 無 / 1 輕微(有感但不需藥物)/ 2 中度(產生且需藥物)/ 3 重度(藥物處理後未改善)→ C 事件 `grade`
- **Muscle power(MRC)**:0 無法觸覺肌肉收縮 / 1 可觸覺收縮但關節未動 / 2 無抵抗地心引力可水平移動 / 3 可抵抗地心引力完整關節活動 / 4 可抵抗中等阻力 / 5 可抵抗正常阻力 → `MP` 選項

---

## 四、紙本 → App 的三個結構性改變

1. **一列多事件**:紙本一列 = App 的 SCORE + 幫浦抄錄 + 參數快照 + 0~n 筆 C / M / S / F 事件,一次送出。
2. **累計值不覆寫**:Total Dose、Demand / Delivery 存原始累計,間隔量由 App 算;換袋 / 歸零記 E 事件,否則 Δ 會變負。
3. **參數變更顯性化**:紙本用箭頭與塗改,App 以 M 事件 `B0.8→1`、`L8→6` 留痕,趨勢圖上可見。

---

## 五、待確認(❓)

1. 「4 Hour Limit」格內兩數斜線,是「lockout 分鐘 / 4 h 上限 mL」嗎?
2. 兩配方印刷值是否為**現行**版本?Morphine 配方標示 100 mg + DHBP 5 mg + N/S 93 mL,總量請確認。確認後才解除 N-D12。
3. 「一日止痛」是什麼?(自費套餐、單日 PCA、或其他)
4. NB dexamethasone 劑量:每側 2.5 mg 或每側 5 mg?
5. 紙本觀察到 Fentanyl 設定由 `0/0.8/8/10` 起始、調整為 `0.3/0.8/8/15`;加上你說的 `0/1/8/12`、`0.5/1.2/8/14`。請給**標準組套清單與適用情境**(見 `docs/dict/pca-recipes-presets.zh-TW.md`)。
6. 紙本沒有鎮靜分數:要不要加 POSS(§1.3)?
