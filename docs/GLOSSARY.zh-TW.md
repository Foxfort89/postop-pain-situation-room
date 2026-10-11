# 詞彙表(接手前先讀,避免誤解)

## 專案內部用語

| 詞 | 意思 |
|---|---|
| 戰情室 | 本專案的 Power Apps 儀表板 App |
| 單位 / 單位卡 | 儀表板上的一張卡 = **一位病人**(不是床;病人散在各棟) |
| 棟別篩選 | 儀表板頂部的 全 / C / H / K / A / I / B 多選膠囊 |
| 模式 | 止痛模式:`PCA-F`(Fentanyl IV-PCA)、`PCA-M`(Morphine IV-PCA)、`PCEA`(硬膜外 PCA)、`NB`(單次神經阻斷)、`cNB`(連續神經阻斷) |
| 配方 | PCA 藥袋內容(藥 + 濃度 + 總量)或 NB 注射內容(藥 + % + 添加物 + 每側 mL) |
| 參數 / 組套 | PCA 幫浦四參數 **C / B / L / U**;「組套」= 預先定義的一組四參數(如 `0/1/8/12`) |
| `C0 B1 L8 U12` | **C**ontinuous 0 mL/h、**B**olus 1 mL、**L**ockout 8 min、**U**pper limit 12 mL / 4 h(卡片顯示格式);口語 / 下拉用斜線 `0/1/8/12` |
| `RB2` | 醫護 **r**escue **b**olus 2 mL |
| `B1→1.2`、`L8→6`、`+C0.5`、`C0.5→0` | 參數變更的簡寫:舊→新;新增 `+`;停用 `→0` |
| `+PO` | 建議當科加開口服止痛(藥名劑量用原文,不縮寫) |
| Demand / Delivery(D:D) | 幫浦記錄的「按壓次數 / 實際給藥次數」;差值 = 被 lockout 擋掉的按壓。以**累計值 + 時間**抄錄,間隔量由 App 計算 |
| 幫浦抄錄 | APS 訪視時從幫浦螢幕抄下 demand 累計、delivery 累計、累計 mL、藥袋餘量(原為紙本) |
| 事件表 / event log | append-only 主清單,一列 = 一個事件(SCORE / MED / EVT) |
| Census 清單 | 「一病人一列」的現況快照表,儀表板只讀它(D4) |
| 大分類 M / C / S / E / F | 止痛調整 / 主訴副作用 / 安全事件 / 設備管路 / 訪視聯繫(草案,見 DISCUSSION-LOG §2.2) |
| `[LP]` | Local-Policy 佔位閾值:文獻或科部尚未給數字,上線前需簽核 |
| `[待提供]` | 使用者尚未提供的院內事實(濃度、組套、術式清單、棟別) |
| 影子模式 | 指標照算照存,但不觸發任何警報,供回溯驗證 |
| 軟攔截 soft-stop | 顯示警告、可一鍵越過、越過必留紀錄;絕不硬擋 |
| 認領 / Ack | 醫護在 Teams 卡片按「我來處理」;寫回事件表 |
| 灰態 | 卡片逾期未評估的狀態(不是綠色,「過期不是穩定」) |
| N-D12 閘 | 配方濃度未確認前不得顯示 mg / mcg / MME |
| 止痛模組 modality | 一位病人身上的一個止痛手段:IV-PCA / PCEA / cNB(幫浦型)或 NB(阻斷型);可多個並存 |
| 幫浦抄錄 READ | 事件型別:Total Dose、Demand、Delivery 累計 + 藥袋餘量 |
| KpiSnapshots | 病人 × KPI × 時間的快照表,供 KPI 下鑽趨勢與科級報表;Automate 寫入 |
| AQS | 止痛品質分數 0–100(六面向加權、S 事件上限 50、影子模式);見 PROFILE kpis.composite |
| Tier A / B / C | KPI 三層:卡片狀態 / 詳情預設 5 格 / 進階展開 |
| PCA 狀態膠囊 | 四象限分類的呈現方式(需求高·受限 / 痛·按少 / 不痛·按多 / 穩定),影子模式 |
| 紙本 | `docs/paper-forms.zh-TW.md` 轉錄的 PCA 紀錄單與神經阻斷紀錄單 |

## 臨床詞彙(工程側需要的最低限度)

| 詞 | 意思 | 對本專案的意義 |
|---|---|---|
| PCA | Patient-controlled analgesia,病人自控止痛幫浦(本案以 IV 為主) | 核心對象 |
| PCEA | 硬膜外 PCA | 視為 PCA 的一種模式(有 C/B/L/U) |
| Lockout | 兩次有效給藥間的最短間隔(分鐘) | 參數 L |
| 4 h limit | 每 4 小時最大給藥量 | 參數 U |
| PCA by proxy / 代按 | 家屬或他人替病人按壓 | 安全事件 S;衛教重點 |
| NRS 休息 / 活動 | 0–10 疼痛分數,靜態 / 動態(咳嗽、翻身、下床) | 燈號用休息痛,活動痛並列 |
| FAS | Functional Activity Score(A 不受限 / B 輕度受限 / C 因痛無法做),ANZCA 急性疼痛指引 | 建議納入核心評估 |
| Wong-Baker FACES / VRS / CPOT / FLACC / PAINAD | 表情量表 / 口語分級 / 重症無法溝通 / 兒童 / 失智 | 替代量表(見 §2.6) |
| POSS | Pasero Opioid-induced Sedation Scale,鴉片類鎮靜分級 | 呼吸抑制的前哨;S 類門檻 `[LP]` |
| 呼吸抑制 | RR 過低 / SpO2 過低 / 過度鎮靜 | 🔴 永不靜音 |
| Naloxone | 鴉片類拮抗劑 | 給予即 S 事件 |
| PONV | 術後噁心嘔吐 | C 類最常見 |
| 尿滯留 / 搔癢 / 便秘 / 嗜睡 | 鴉片類副作用 | C 類 |
| NB / nerve block | 周邊神經阻斷(單次或連續導管) | 次要族群 |
| RSB / TAP / ESP / QL / FNB / ACB / iPACK / PopB / ISB / SCB / AXB / PENG / PECS / SAPB | rectus sheath / transversus abdominis plane / erector spinae plane / quadratus lumborum / femoral / adductor canal / iPACK / popliteal sciatic / interscalene / supraclavicular / axillary / PENG / pectoral / serratus anterior plane block | 術式縮寫候選,**請使用者圈選實際使用者** |
| Bosmin | epinephrine(腎上腺素)商品名,NB 配方添加物(1:200,000) | 簡寫 `Bos`(待確認) |
| Dexamethasone(Dx) | NB 配方添加物,延長阻斷 | 簡寫 `Dx5` = 5 mg |
| Rebound pain / 反彈痛 | 阻斷消退後疼痛急升 | NB 的關鍵 KPI 與警報 `[LP]` |
| LAST | 局麻藥全身毒性(耳鳴、金屬味、口周麻、抽搐、心律不整) | 🔴 永不靜音 |
| Bromage | 下肢運動阻滯分級 | NB / PCEA 運動恢復、跌倒防護 |
| 皮節 dermatome | 每節脊神經支配的皮膚帶 | 醫護端身體圖的切換模式 |
| 切口痛 / 非切口痛 | 疼痛在手術切口處 vs 其他部位(如腹腔鏡肩痛、擺位背痛) | 部位樹的全域屬性,影響處置方向 |
| POD | Post-operative day,術後第幾天 | 卡片副標,由手術日自動算 |
| MME | Morphine milligram equivalent | N-D12 閘控,濃度確認前不算 |
| DHBP | droperidol(Dehydrobenzperidol),紙本 PCA 配方內的止吐添加物 5 mg | 配方成分;PONV 分級仍要記 |
| 一日止痛 | 紙本表頭勾選項 | ❓ 定義待使用者說明 |
| 手術分類 1–6 | 頭頸 / 胸腔 / 上腹(含腎)/ 下腹(含婦產、膀胱、會陰、輸尿管、直腸)/ 脊椎 / 四肢(紙本註腳) | NB 清單分組、身體圖預填 |
| 副作用 0–3 分級 | 0 無 / 1 輕微不需藥物 / 2 中度需藥物 / 3 重度藥物後未改善(紙本註腳,用於噁心、嘔吐、暈眩) | C 事件 grade;AQS C 面向 |
| MRC muscle power | 0–5 肌力分級(紙本註腳);護理師以火柴人標四肢 | NB / PCEA 運動評估;App 火柴人四格晶片 |
| 深呼吸 / 咳嗽痛 | 紙本 NB 單的動態痛欄位 | 胸腹阻斷的關鍵指標 |
| PumpMode | 紙本 MODE:Continuous Only / PCA + continuous / PCA Only | 幫浦模組屬性 |
| 進針 T/L、皮下、深度、skin mark、Test dose、Level | 紙本 PCEA 表頭欄位 | PCEA 模組資訊;Level 進皮節模組 |
