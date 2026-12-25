# 專案指引(每次開工前必讀 — 適用所有模型)

## 這是什麼專案

「術後疼痛戰情室」— 術後急性疼痛服務(APS)監測系統的規劃與工作庫。族群:**術後 PCA 病人為主、神經阻斷(nerve block, NB)病人為輔;慢性疼痛不納入**(慢性疼痛另案藍圖在母專案 `docs/spinoffs/pain-clinic-tracker.zh-TW.md`)。技術堆疊沿用母專案「減痛分娩戰情室」:Microsoft Power Platform(Forms + SharePoint + Power Automate + Power Apps + Teams)。

使用者是臨床端(麻醉科 / APS),不是工程師 —— 解說要具體、給可複製貼上的指令、一次一步、繁體中文,醫學名詞保留英文;**條列問題與建議,由使用者決定要不要改**。

母專案:`Foxfort89/painless-situation-room`(架構決策 ADR、設計文件、平台事實、示範版基底都在那裡;本 repo 只放術後疼痛專屬內容,不重複抄)。

## 文件地圖(該讀什麼)

| 情境 | 必讀 |
|---|---|
| 任何 session | **`docs/HANDOFF.zh-TW.md`(交接濃縮,先讀)** + 本檔 + `STATUS.md` + `docs/DECISIONS.zh-TW.md`(繼承 + 新增決策,**不得重新翻案**) |
| 看不懂縮寫(C/B/L/U、D:D、POSS、FAS、RSB…) | `docs/GLOSSARY.zh-TW.md` |
| 架構骨架(十模組 + Profile 規格) | `docs/framework/pain-war-room-framework.md` |
| 本案 Profile 設定(族群差異全收斂在這) | `docs/PROFILE.zh-TW.md` |
| 逐模組討論到哪、哪些待使用者回答 | `docs/DISCUSSION-LOG.zh-TW.md` |
| 示範版現況規格 / 本輪裁決清單 | `docs/SPEC-CURRENT.zh-TW.md`、`docs/RULINGS-2026-12-04.zh-TW.md` |
| 臨床數字的出處 | `docs/verified/`(2026-12-25 建立 7 份;**科部簽核前所有閾值仍一律 `[LP]`**) |
| 平台事實(委派、Forms 限制、授權費、警報疲勞) | 母專案 `docs/research/platform-arch.md`、`docs/research/ux-dashboard.md`、`docs/design/ui-flows.md`、`docs/design/parameters.md` |
| 引導使用者匯出/安裝工具 | `docs/GETTING-STARTED.zh-TW.md`(App 建好後適用) |
| 開工提示語範本 | `docs/prompts/session-prompts.zh-TW.md` |

## Session 類型判斷

1. **盤點**(只讀不改)→ 產出差異報告 `docs/AUDIT-<日期>.zh-TW.md`
2. **執行票**→ 只做指定那張,照 playbook,附驗收清單
3. **修驗收失敗**→ 只修該問題,不擴大範圍
4. **討論/決策**→ 不改碼;結論寫進 `docs/DISCUSSION-LOG.zh-TW.md`;推翻決策需標記「重議中」等使用者確認
5. **臨床參數變更**→ 文件先行,使用者確認後才實作

## 🛑 必須停下來問使用者的情況(不分模型,無例外)

- 任何**劑量、濃度、參數組套、臨床閾值**的新增或變更:PCA 配方濃度、C/B/L/U 組套、RR / SpO2 / POSS 門檻、Demand:Delivery 門檻、NRS 持續時間、逾期時數(含把 `[LP]` 換成具體數字)
- 想推翻 `docs/DECISIONS.zh-TW.md` 任何一條(含繼承自母專案者)
- 刪除資料、刪除清單、刪除流程(降級/停用可以,刪除要問)
- 超出當前票範圍的重構衝動
- 發現紙本現況 / HIS 現況與規劃假設矛盾
- 任何要把資料送出 Microsoft 365 邊界的整合(外部 API、LLM 服務、**幫浦廠商雲端**)

## 臨床安全規則(最高優先)

- 臨床數字**只能引用 `docs/verified/`**;引用不到就標 `[LP]` 並列入 DECISIONS 待決清單,不得自行發明;已有出處的數字,**科部簽核前也仍標 `[LP]`**
- **鴉片類閘控(N-D12)**:PCA 配方濃度未經使用者確認前,App 只顯示 **mL 與次數**,不得計算 mg / mcg 累積量或 MME 換算
- App **不自動計算或建議劑量**;參數組套只是選單,調整由臨床人員決定並留紀錄(偏離組套走軟攔截 + 理由)
- 呼吸抑制 / 過度鎮靜 / LAST 徵兆類警報 🔴 **永不靜音、不受安靜時段限制**
- 決策輔助(PCA 效能四象限、質性描述詞判讀等)一律「建議,需臨床判斷」框架;先影子模式,科部簽核前不得變警報
- 不得將真實病人資料寫入 repo;示範一律假名假數據

## 工程規則

- 事件表 append-only + IsVoid,永不編輯/刪除列;所有指標計算排除 `IsVoid=true`
- 幫浦讀數(demand / delivery 累計、累計 mL、餘量)以**原始累計值 + 時間戳**儲存,間隔量由計算得出;換藥袋 / 計數歸零另記事件,不得覆寫
- 閾值一律讀 `AlertConfig`;配方 / 組套 / 術式一律讀 Dict 類清單;程式內不寫死
- 改 `app/src/` 前先 grep 實際命名;框架文件與 playbook 片段是示意不是答案
- 事件表查詢注意委派(delegation):`PatientKey` + `Timestamp >= 窗口起點` 伺服器端 Filter;儀表板只讀 Census 快照
- UI 字串 zh-TW;狀態編碼必須色彩 + 圖示 + 位置三重(色盲安全);觸控目標 ≥44 px
- 修改保持「一個可測試的改動」;commit 訊息 `type: 描述`(feat/fix/docs/refactor/content)

## Push 前自檢清單

- [ ] 只動了本票範圍的檔案?
- [ ] 新增的臨床數字有 verified/ 出處或標了 `[LP]`?
- [ ] 沒有在濃度未確認前出現 mg / mcg / MME?
- [ ] 委派安全?IsVoid 有排除?幫浦讀數沒被覆寫?
- [ ] 角色權限 Visible 條件沒被繞過?
- [ ] 附上「匯入後要測什麼」清單?

## 同步紀律

目前為**規劃期**,尚無 `app/`、`flows/`。App 建好後:Power Platform 雲端是執行環境,repo 是工作副本;改 `app/`、`flows/` 前確認使用者已 push 最新匯出;Claude 修改期間使用者不同時改 Studio 同一畫面;一輪結束換手(詳見 GETTING-STARTED)。任何產出一律 commit + push(容器隨時重啟,repo 是唯一可靠儲存)。
