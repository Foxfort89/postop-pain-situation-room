# 專案狀態快照(STATUS)

> 最後更新:2026-12-24。**接手請先讀 `docs/HANDOFF.zh-TW.md`**(交接濃縮:位置、改版與發佈流程、規則、待辦),再讀 `CLAUDE.md`。本檔保留進度歷程。

## 一句話

「術後疼痛戰情室」:術後 PCA(主)+ 神經阻斷 NB(輔)的 APS 監測 App,沿用減痛分娩戰情室的 Power Platform 架構;**目前在規劃期,逐模組討論中**,尚無 App 原始碼。

## 進度

- ✅ 2026-10-10 開案:第 1 輪討論(2.1–2.8)完成;repo 建立、骨架搬入
- ✅ 2026-10-11 第 2 輪:八點回覆、紙本訪視表轉錄、Profile v0.2、決策 N13–N18
- ✅ 2026-10-11 第 3 輪:權限分層與兩幫浦定案、AQS 授權擬定;**示範版 v1 發布**(Artifact:https://claude.ai/artifact/VN4JvskRS53wETKMLy2G1c;原始碼 `demo/index.html`)
- ✅ 2026-10-11 第 4 輪:儀表板依手機實測回饋改版(燈號多選鈕、篩選收合、精簡卡片一屏 8 張)→ 示範版 v2;第 5 輪標頭單列化 + 疼痛下降曲線圖騰 → v2.1;第 6 輪灰燈 ⏱ 說明 + 詳情卡「結案 · 登出」+ **手機全螢幕 PWA**(https://foxfort89.github.io/painless-demo/postop/,放在公開 repo painless-demo/postop)→ v2.2;第 7 輪燈號 = NRS、灰燈 / 安全事件分離晶片、更名「疼痛戰情室」、笑臉圖騰 → v2.3;第 8 輪登入插圖 + 全域光影風格統一 → v2.4;第 9 輪身體圖重繪(77 區塊拼接)+ 病人端風格同步 → v2.5;第 10 輪紅綠燈改真實燈箱 → v2.6;第 11 輪示範病人擴充至 30 位 → v2.7;第 12 輪移除笑臉 mark、字中藏臉不勉強 → v2.8;第 13 輪燈珠內寫總數 → v2.9;第 14 輪床號改 `樓層棟別-床號` 格式 + 紅綠燈重製(亮 / 暗取代選取框、燈珠 32 px、燈箱美術)→ v2.10;第 15 輪科別清單 14 科 + 示範病人重新分科 → v2.11;第 16 輪分數選取依 NRS 上色 → v2.12;第 17 輪身體圖平滑人體輪廓 + 精緻五官 → v2.13;第 18 輪臉部卡通化 → v2.14;第 19 輪示範病人調整為 20 位 → v2.15;第 20 輪 PCA / NB 二擇一、首頁卡片單列主模組 → v2.16;第 21 輪移除左緣色條、警示卡頂部燈條閃亮 → v2.17;第 22 輪卡片頂部床號 / 姓名 / 年齡性別(M/F)同列 → v2.18;第 23 輪卡片超框修正(信標不推擠、C/B/L/U 上下排列)→ v2.19;第 24 輪卡片頂部姓名 / 年齡性別放大並平均分布 → v2.20;第 25 輪安全事件詳卡閃爍 + 已處理 · 解除警示流程 → v2.21;第 26 輪解除警示確認鈕缺項提示 → v2.22;第 27 輪雙層藝術字 logo(疼痛 / 戰情室)→ v2.23;第 28 輪 logo 五字等大 → v2.24;第 29 輪分數趨勢箭號 + 活動痛小膠囊 → v2.25;第 30 輪箭號黑色、病人端部位不預選 + 淺橘紅示意 → v2.26;第 31 輪安全事件未解除不熄燈、POSS 選填、科別加其他、logo 修正 → v2.27;第 32 輪示範病人 30 位 + 警示 / 逾期 / 未評估 / cNB 展示情境 → v2.28;第 33 輪首頁 NB 改四大區塊、術式配方移至詳情卡 → v2.29;第 34 輪開發看板 Artifact + 詳情卡一屏 / 固定動作列 / 橫幅一行 → v2.30;第 35 輪訪視表分段、資訊頁緊湊、轉場、⚡ 需處理、膠囊三色 → **v2.31**;決策 N20–N27
- 📝 2026-10-11 **2026 AI 應用競賽參賽說明書 v0.1**(應用賽-團體組,作品「疼痛戰情室」):`docs/competition/`(md + docx + 示範截圖);待填報名個資、待決定公開示範版處置。
- 🌐 2026-12-04 repo 改為公開;公開示範版改由本 repo 的 GitHub Pages 提供:`pwa/`(手機全螢幕 PWA,內容同最新版),repo 首頁 `index.html` 自動轉址至 `pwa/`。網址:https://foxfort89.github.io/postop-pain-situation-room/ (需在 Settings → Pages 開啟 main / root)。
- 🔎 2026-12-24 第 36 輪 **v2.31 完整盤點**(只讀不改):`docs/AUDIT-2026-12-24.zh-TW.md`,48 項已放上開發看板待裁決;建議下一輪先修 R1–R6(安全顯示)。
- ✅ 2026-12-24 第 37 輪 **v2.32–v2.37**:盤點 48 項中可直接做的全部完成(安全顯示、資料正確、呼叫與提醒、首頁質感、查房與交班);新增 Power Apps 移植對照 `docs/PORTING-POWERAPPS.zh-TW.md`。
- ✅ 2026-12-25 第 38 輪 **v2.38**:看板 17 項裁決落地(SpO2 與 PCEA 雙腿無力 🔴、Bromage、疼痛提醒合併、資料涵蓋時數、阻斷時間軸、防跌、代按、抗凝血提醒);`docs/verified/` 7 份;看板加「待決定」「真機」兩頁。
- ✅ 2026-12-25 第 39 輪 **v2.39**:外觀大整理(一張色票、字級 5 級、圓角 3 級、紫色只留給安全事件)、夜班深色模式、平板 4 欄 / 桌機 6 欄。
- 🔜 下一步(卡在使用者 side):
  1. 手機實際操作 v2.39(看板「真機」頁);回答看板「待決定」20 題;把移植文件第 8 節 12 題給資訊室
  2. 晚點細作:NB 術式圈選、PCA 標準組套、PCEA 配方、紙本六個待確認(`docs/paper-forms.zh-TW.md` §五)
- 🔜 之後:回頭檢視大分類 → Profile v0.3 → 科部簽核數字 → Phase 0 票(SharePoint 清單 + Forms + Automate + Canvas)

## 資產地圖

| 東西 | 位置 |
|---|---|
| **開發看板(裁決 / 進度 / 規格,可互動)** | https://claude.ai/artifact/18wrEDNaN8j53srRuj5uBi(原始檔副本 `docs/board/pain-dev-board.html`) |
| 示範版 v2.31 完整盤點(48 項、按鍵規格、提醒分級表) | `docs/AUDIT-2026-12-24.zh-TW.md`(截圖在 `docs/board/img/`) |
| Power Apps 移植對照(msapp / SharePoint / Forms / Teams / HIS) | `docs/PORTING-POWERAPPS.zh-TW.md` |
| 本案設定檔草稿 v0.2 | `docs/PROFILE.zh-TW.md` |
| HTML 示範版 v2.39(假資料,30 位病人) | `demo/index.html`(唯一原始檔);公開網址 https://foxfort89.github.io/postop-pain-situation-room/ (`pwa/`);Artifact https://claude.ai/artifact/VN4JvskRS53wETKMLy2G1c |
| 紙本訪視表轉錄與欄位對應 | `docs/paper-forms.zh-TW.md` |
| 詞條種子(NB 術式、PCA 配方/組套) | `docs/dict/` |
| 逐模組討論紀錄(含待答) | `docs/DISCUSSION-LOG.zh-TW.md` |
| 決策(繼承 + 新增) | `docs/DECISIONS.zh-TW.md` |
| 框架原文 | `docs/framework/pain-war-room-framework.md` |
| 母專案(架構、設計文件、平台事實、示範版基底) | `Foxfort89/painless-situation-room`;示範版 Artifact https://claude.ai/artifact/PgSc49YoGQ1C8rPkp7EjHS |
| 慢性疼痛另案藍圖(本案不納入) | 母專案 `docs/spinoffs/pain-clinic-tracker.zh-TW.md` |

## 待使用者決策(集中在 DECISIONS 末節)

配方現行確認(解鎖 mg / mcg)、所有 `[LP]` 閾值與 AQS 權重、三層階層拍板、當科醫師範圍與資安接受度、NB 清單圈選、PCA 標準組套、紙本六個待確認、部位樹深度、家屬代填、預設遮蔽。

## 新對話接續方式

任何裝置開新對話,貼:
「打開 Foxfort89/postop-pain-situation-room,讀 CLAUDE.md、STATUS.md、docs/DISCUSSION-LOG.zh-TW.md,繼續術後疼痛戰情室的逐模組討論」
或用 `docs/prompts/session-prompts.zh-TW.md` 的對應範本。

## 與使用者的協作默契(自母專案繼承)

- 一步一步帶、每步給可複製貼上的指令與點擊路徑、繁體中文;使用者為麻醉科臨床人員(非工程師),常換裝置(兩台電腦 + 手機)。
- 條列問題與建議,標「建議」,由使用者決定;臨床數字不自行發明。
- 會議文件偏好正式格式(docx / pptx),交付時同時 push 進 `docs/meetings/`。
- 任何產出一律 commit + push;使用者上傳的檔案收到後立即存進 repo。
