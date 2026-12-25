# 交接檔(HANDOFF)— 下一個 session 先讀這份

> 最後更新:2026-12-24。讀完本檔 → `CLAUDE.md`(規則)→ `docs/DECISIONS.zh-TW.md`(已定案,不得翻案)。細節歷程在 `docs/DISCUSSION-LOG.zh-TW.md`(第 1–37 輪)。

## 1. 一句話現況

「疼痛戰情室」= 術後 PCA(主)+ 神經阻斷 NB(輔)的 APS 監測 App。目前是**互動示範版 v2.38(假資料 30 位)**,尚未建 Power Apps 正式版。已參加 2026 AI 應用競賽(應用賽-團體組),說明書與決賽海報已完成,比賽已於 11/22 結束(結果未記錄)。

## 2. 東西在哪

| 東西 | 位置 |
|---|---|
| 示範版**唯一原始檔** | `demo/index.html`(單一 HTML:`<style>` + 畫面標記 + 一個 `<script>`)。⚠️ 舊的分段工作檔(part2–5)隨舊容器消失,**直接改這個檔** |
| 公開手機版(PWA) | `pwa/`(index.html 外殼 + manifest + sw.js + icons);repo 首頁 `index.html` 轉址到 `pwa/` |
| **公開網址** | https://foxfort89.github.io/postop-pain-situation-room/ (repo 已公開、GitHub Pages:main / root,有 `.nojekyll`) |
| Claude Artifact 版(公開連結) | https://claude.ai/artifact/VN4JvskRS53wETKMLy2G1c(用 Artifact 工具發佈 `demo/index.html` 同路徑即更新) |
| 舊公開位置(已停用) | `Foxfort89/painless-demo` 的 `postop/`(repo 已改私人,不必再更新) |
| 競賽文件 | `docs/competition/`:說明書 v0.3(docx + md)、決賽海報 A1(png/jpg)、海報原始檔 `poster-src/`、示範截圖 `fig/` |
| **開發看板 Artifact(先看)** | https://claude.ai/artifact/18wrEDNaN8j53srRuj5uBi — 使用者在此裁決;開工前用 ArtifactData `list` collection `rulings` 讀裁決,完成後回填 `status`(dev / live)並在 `log` 加版本;頁面改版發佈 `docs/board/pain-dev-board.html` 的副本路徑(scratchpad 不存在時先從 repo 複製) |
| **最新盤點(2026-12-24,v2.31)** | `docs/AUDIT-2026-12-24.zh-TW.md` — 48 項;可直接做的已在 v2.32–v2.38 完成,剩下要使用者決定的列在 DISCUSSION-LOG 第 38 輪與看板「待決定」頁。看板頁面現在是多檔(`docs/board/pain-dev-board.html` = index.html,`docs/board/img/*.jpg` = img/),用 `mcp__claude-artifacts__publish_files` 更新,只改頁面時截圖會保留 |
| **Power Apps 移植對照** | `docs/PORTING-POWERAPPS.zh-TW.md`(畫面、動畫、清單欄位、Forms、流程、Teams、HIS 12 題、授權、真機測試);改示範版時先看做法能不能搬 |
| **即時規格 / 裁決清單** | `docs/SPEC-CURRENT.zh-TW.md`(示範版現況)、`docs/RULINGS-2026-12-04.zh-TW.md`(待您裁決) |
| 規格與詞條 | `docs/PROFILE.zh-TW.md`、`docs/dict/`(科別、NB 術式含四大區塊對應、PCA 配方)、`docs/paper-forms.zh-TW.md` |

## 3. 改示範版的標準流程(每輪都照做)

1. 改 `demo/index.html`:CSS 加在 `</style>` 前(後寫的覆蓋前面);JS 改那個 `<script>` 內的函式。主要函式:`render()`(首頁卡片)、`modRow()`(止痛模式列)、`nrsBlock()`(分數圓 + 趨勢)、`drawDetail()`(詳情卡)、`bodySVG()`(身體圖)、`openAck()/saveAck()`(解除警示)、`logEvt()`(**所有寫入唯一入口**,對應正式版寫 Events)、`notify()`(提醒,對應 Notifications + Teams)、`confirmBox()`(共用確認窗)、`needP()`(⚡ 條件)、`rounds()/handData()`(查房、交班)、`dirty()/leave()`(未送出保護)、`GEN` 陣列(產生的假病人)。
2. 測試(Playwright:`require('/opt/node22/lib/node_modules/playwright')`,`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`):登入後 30 張卡、無 pageerror;320 / 360 / 375 / 412 px 寬「精簡 / 詳細」兩種密度都不超框;逐一打開詳情卡與資訊頁,不得出現 NaN / undefined。
3. 發佈三處:
   - Artifact:發佈 `demo/index.html`(同路徑 = 同網址)。
   - PWA:把 `pwa/index.html` 的 `<body>` 到最後一個 `<script>`(SW 註冊)之間換成新的 `demo/index.html` 內容;`pwa/sw.js` 兩處版本字串(`postop-demo-xxxxxxxx`、`版本 xxxxxxxx`)改成新檔的 sha1 前 8 碼。
   - commit + push(main)。Pages 約 1 分鐘自動建置;用 `gh api repos/Foxfort89/postop-pain-situation-room/actions/runs` 確認最新一筆 `completed success`。
4. 記錄:`docs/DISCUSSION-LOG.zh-TW.md` 新增一輪(你說的 / 已改 / 待你確認)、`STATUS.md` 版本號、需要時加 `DECISIONS` 新條目。commit 訊息 `type: 描述`,不放模型名稱。

## 4. 一定要記得的規則(摘自 CLAUDE.md)

- 臨床數字只能引用 `docs/verified/`(第 38 輪建立 7 份)→ 科部簽核前,所有閾值仍是 `[LP]` 示範值;**新增或改任何劑量、濃度、閾值、時間規則前先問使用者**。
- N-D12:配方濃度未確認前只顯示 mL 與次數,不算 mg / mcg / MME。
- 不得放真實病人資料(示範一律假名);**repo 現在是公開的**,任何新檔案都會被看見。
- 事件只增不改(append-only);解除警示 = 新增一筆事件,不改原事件。
- 刪除資料 / 清單 / 流程、送資料出 Microsoft 365 邊界(外部 AI、API)前都要先問。
- 使用者是臨床醫師,不寫程式:回覆用繁體中文、具體、一次一步,條列建議由使用者決定。

## 5. 近期已定案(詳見 DECISIONS)

- N22 卡片燈號 = 最新休息痛 NRS;逾期 ⏱ 與安全事件 🚨 獨立標示。
- N23 床號 `樓層棟別-床號`(8H-122);N24 科別 15 項(含「其他」)。
- N25 PCA 類與 NB 類通常二擇一,首頁一列主模組。
- N26 安全事件解除:僅 APS 醫師 / 護理;**未解除不熄燈**;複評 RR、SpO2 必填,POSS 選填。
- N27 首頁 NB 只顯示四大區塊(頭頸 / 軀幹 / 上肢 / 下肢),術式與配方在詳情卡。
- 首頁卡片:床號 / 姓名 / 年齡 M·F 同列;分數右側黑色 ▲▼━ 趨勢;活動痛為圓下緣小膠囊;病人問卷部位不預選、示意區淺橘紅。

## 6. 等使用者決定 / 下一步候選

- **20 題待使用者決定**:看板「待決定」頁(答案存 `rulings/Q-*`),摘要見 DISCUSSION-LOG 第 38 輪。已答兩題:趨勢圖先照 D5,真機測試加測 SVG 後再談;病人問卷分「PCA 版」「神經阻斷版」兩份,產生 QR 時依模組自動選。未回答前不得自行決定。
- 做到一半:v2.39 = V8 配色字級收斂、B9 深色模式、H9 大螢幕。還沒做:P6 詞條圈選清單;P1–P4 未裁決。
- 下一個實作步驟:資訊室回覆 12 題 + 半天真機測試(移植文件第 8、9 節)→ 建 SharePoint 清單。
- 臨床待確認:PCA 配方濃度(解鎖 N-D12)、NB 清單圈選與預設配方、PCA 標準組套、PCEA 配方、紙本六個待確認、AQS 權重、科別代碼是否沿用 HIS。
- 移植限制(已告知使用者):病人問卷正式版走 Microsoft Forms,卡通人體圖等效果無法搬;App 端身體圖在 Power Apps 需改「清單選部位 + 圖片顯示」。
- 正式版路線:SharePoint 清單 → Forms → Power Automate → Power Apps(pac unpack/pack 原始碼流程,見母專案 GETTING-STARTED)→ Teams。建置前先確認微軟當時可用的原始碼工具。

## 7. 踩過的坑

- 新增元件前先查 id / class 有沒有重複(`c-safe` 曾同時是燈號計數與結案警告框)。
- 浮層 z-index:浮動鈕 30 → 一般浮層 60 → 確認窗 70;新增浮動元件要低於 60。
- 鉛筆等小鈕加大時會擠掉姓名,320 px 要量一次。

- GitHub Pages 用 Jekyll 會被文件裡的 `{%` 弄壞 → 根目錄必須保留 `.nojekyll`。
- Android / Claude App 會自動放大文字 → 已加 `text-size-adjust:100%`;固定寬度的元素改用實際文字寬度。
- CSS class 名稱勿與既有的撞(曾把 logo 命名 `hdr` 撞到標頭樣式)。
- 雲端容器連不到 github.io,無法自己開公開網址驗證 → 請使用者用手機確認;Pages 設定頁只有使用者本人能開(要登入 Foxfort89)。
- `gh` 只能用 repo 範圍的 REST API(`gh api repos/...`);Pages API 路徑被擋。
- SendUserFile 單張圖片長邊上限 8000 px → 大圖用 zip 傳。
