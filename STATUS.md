# 專案狀態快照(STATUS)

> 最後更新:2026-10-10。接手任何工作前先讀 `CLAUDE.md`;本檔是「現在進行到哪」的濃縮。

## 一句話

「術後疼痛戰情室」:術後 PCA(主)+ 神經阻斷 NB(輔)的 APS 監測 App,沿用減痛分娩戰情室的 Power Platform 架構;**目前在規劃期,逐模組討論中**,尚無 App 原始碼。

## 進度

- ✅ 2026-10-10 開案:族群定位、單位卡、大分類、詞條、簡寫、趨勢/KPI、資訊分頁、表單、病人端 第一輪討論完成,結論與待答問題見 `docs/DISCUSSION-LOG.zh-TW.md`
- ✅ 骨架文件:CLAUDE / README / STATUS / DECISIONS / PROFILE 草稿 / DISCUSSION-LOG / GLOSSARY / 框架原文 / 提示語範本
- ⏸ **repo 建立**:Claude 的 GitHub App 權限無法新建 repo,需使用者在 GitHub 手動建立 `postop-pain-situation-room`(私有),之後 Claude 以 add_repo 接上並把本骨架整包搬入
- 🔜 下一步(卡在使用者 side,任一項到手即可推進):
  1. 貼**紙本 APS 訪視表**的欄位結構(對應 2.5 / 2.7,決定表單與幫浦抄錄欄位)
  2. 提供 **PCA 配方實際濃度**(Fentanyl / Morphine)與**常用參數組套全清單**(含適用情境)
  3. 提供 **NB 術式清單與配方**(圈選 GLOSSARY 內縮寫)
  4. 確認**棟別代碼**與是否需要病房層篩選
  5. 回答 DISCUSSION-LOG 內標 ❓ 的問題
- 🔜 之後:Profile 定稿 → HTML 示範版(另建新 Artifact,以母專案示範版為程式基底)→ 回頭檢視大分類 → Phase 0 票

## 資產地圖

| 東西 | 位置 |
|---|---|
| 本案設定檔草稿 | `docs/PROFILE.zh-TW.md` |
| 逐模組討論紀錄(含待答) | `docs/DISCUSSION-LOG.zh-TW.md` |
| 決策(繼承 + 新增) | `docs/DECISIONS.zh-TW.md` |
| 框架原文 | `docs/framework/pain-war-room-framework.md` |
| 母專案(架構、設計文件、平台事實、示範版基底) | `Foxfort89/painless-situation-room`;示範版 Artifact https://claude.ai/artifact/PgSc49YoGQ1C8rPkp7EjHS |
| 慢性疼痛另案藍圖(本案不納入) | 母專案 `docs/spinoffs/pain-clinic-tracker.zh-TW.md` |

## 待使用者決策(集中在 DECISIONS 末節)

配方濃度確認(解鎖 mg / mcg 計算)、所有 `[LP]` 閾值、KPI 三選、簡寫口語確認、部位樹深度、病人端是否開放家屬填、儀表板預設遮蔽。

## 新對話接續方式

任何裝置開新對話,貼:
「打開 Foxfort89/postop-pain-situation-room,讀 CLAUDE.md、STATUS.md、docs/DISCUSSION-LOG.zh-TW.md,繼續術後疼痛戰情室的逐模組討論」
或用 `docs/prompts/session-prompts.zh-TW.md` 的對應範本。

## 與使用者的協作默契(自母專案繼承)

- 一步一步帶、每步給可複製貼上的指令與點擊路徑、繁體中文;使用者為麻醉科臨床人員(非工程師),常換裝置(兩台電腦 + 手機)。
- 條列問題與建議,標「建議」,由使用者決定;臨床數字不自行發明。
- 會議文件偏好正式格式(docx / pptx),交付時同時 push 進 `docs/meetings/`。
- 任何產出一律 commit + push;使用者上傳的檔案收到後立即存進 repo。
