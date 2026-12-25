# 示範版 → Power Apps 移植對照(.msapp、SharePoint、Forms、Teams、Automate、HIS)

> 最後更新:2026-12-25。對應示範版 `demo/index.html` v2.39。已由兩位獨立審查對照官方資料與示範版程式核對過一輪(24 處修正)。
> 每件事標一個狀態:✅ 已向官方來源確認|🔶 只看到官方文件摘要或社群說法,動工前再開原文確認|🧪 要用真手機試|❓ 查不到。
> 建議都標 💡,由您決定。本檔**沒有新增任何臨床門檻**;門檻一律放 `AlertConfig`,值待科部簽核。

## 1. 先看結論

1. **做得到**:畫面、操作流程、提醒都能在 Power Apps 重做。不能把 HTML 直接轉成 .msapp,要照本檔逐頁重建。
2. **會變的四件事**:漸層改單色、特效改成兩色交替閃動、病人問卷改用 Microsoft Forms(沒有卡通人體點圖)、趨勢圖改用控制項自繪(D5,外觀比示範版簡單)。示範版 v2.35 起已把按鍵和閃動改成 Power Apps 做得出來的樣子;v2.39 起除了燈箱與 logo,畫面不再用漸層,色票可直接抄成 `Theme`。
3. **要流暢,關鍵在資料**:首頁只讀「一位病人一列」的 `Census`,不要每張卡各自去查事件。
4. **HIS 先唯讀、先小範圍**:第一階段只要床位、姓名、手術、主治。資訊室給不了時,全部欄位都能手填,App 照常運作。
5. **先花半天做真機測試**(第 9 節),過了再建其餘畫面。
6. **App 與 Teams 提醒都不能取代電話與呼叫鈴**:手機鎖屏、關通知或 App 沒開時,🚨 可能不響(第 5、7 節)。
7. 本檔還有 2 件事要您決定,列在第 13 節。

## 2. 怎麼做出 .msapp

| 路線 | 做法 | 優點 | 代價 | 狀態 |
|---|---|---|---|---|
| **A. 官方 canvas 編輯外掛 + Claude Code** 💡 建議 | 您在 Studio 建一個空白 App 並存檔;Claude 直接在開著的 Studio 裡加畫面和公式 | 做完就是一般 canvas app,可匯出 .msapp;錯誤當場看得到 | 要在**您的電腦**上跑(需 .NET 10 SDK、Studio 分頁全程開著、打開「共同編輯」);**受院方資料政策管制,管理員可以封鎖,要先問資訊室**;資料來源要由人加,存檔與發佈也由人按 🔶 | ✅ 2026-09-01 正式推出 |
| B. 解包 → 改文字檔 → 打包 | `pac canvas unpack --layout SourceCode` 得到 `.pa.yaml`,Claude 改完再 pack | 走 GitHub,換手清楚 | 要先有 Studio 存過的 App;資料來源仍要在 Studio 加;打包後**必須用 Studio 開啟驗證**;官方文件對這條路說法不一致 | ✅ 工具可用,🔶 支援範圍 |
| C. 在 Studio 貼程式碼 | 一頁一頁複製貼上 | 不必裝工具 | 手動、慢 | 🔶 |
| D. Code Apps(React) | 幾乎原樣保留現在的 HTML 畫面和動畫 | 最像示範版 | **不是 .msapp**;每位使用者要 Premium 或隨用隨付 🔶;需管理員開啟 🔶;不能離線 🔶 | ✅ 2026-02-05 正式推出,🔶 授權細節 |

雲端這裡的 Claude 開不了您的 Studio,所以 A 路線要在您的電腦上用 Claude Code。

## 3. 資料清單(SharePoint)

原則沿用已定案的 D4、D10、D17:首頁只讀 `Census`;`Events` 只新增、用 `IsVoid` 作廢;短期用 SharePoint。

### Patients(一位一列)
`PatientKey`(索引)、`MRN`、`FullName`、`BirthYear`、`Sex`、`BedCode`(如 8H-122)、`Bld`、`Ward`(索引)、`Dept`、`AttendingEmail`(索引)、`SurgeonName`、`Surgery`、`SurgCat`、`OpTime`、`Anes`、`ASA`、`Allergy`、`Cr`、`eGFR`、`Liver`、`OSA`、`Anticoag`、`PLT`、`INR`、`Hb`、`ChronicOpioid`、`HandoverNote`、`ConsentSigned`、`QrVersion`(PCA 版 / 神經阻斷版)、`QrIssuedAt`、`Height`、`Weight`、`OneDay`、`PainSites`、`Qualities`、`Incision`、`PainDepth`、`IsClosed`(索引)、`ClosedAt`、`HisSyncedAt`

HIS 第二階段再加:`HisRR`、`HisSpO2`、`HisHR`、`HisBP`、`HisTemp`、`HisVitalAt`(測量時間)、`LabAt`(檢驗時間)。畫面取 HIS、訪視、複評中時間最新的一筆。

### Modalities(病人 × 止痛模組)
`ModalityId`、`PatientKey`(索引)、`Type`(IV-PCA / PCEA / cNB / NB)、`RecipeCode`、`C`、`B`、`L`、`U`、`BlockCode`、`Side`、`StartAt`、`EndAt`、`IsPaused`、`PlacedBy`、`PumpMode`、`BlockPlace`、`CatheterSite`;PCEA 另有 `EntryLevel`、`EpiduralDepth_cm`、`CatheterDepth_cm`、`SkinMark`、`TestDose`、`BlockLevel`

### Events(只新增)
| 欄位 | 內容 |
|---|---|
| `PatientKey`、`EventTime`(都設索引) | 趨勢圖與指標查 `PatientKey = 這位 && EventTime >= 窗口起點`。**還沒處理完的事不套時間窗**:🚨、病人呼叫、設備問題另外查這位的全部紀錄,再用 `RefEventId` 比對;找不到對應「解除」的 S 事件,就是還沒解除(N26) |
| `ModalityId` | 哪一台幫浦 / 哪一個阻斷。幫浦抄錄、換藥袋、參數變更、暫停 / 恢復**必填**,兩台幫浦分開算;KPI 以第一個幫浦計算(N13) |
| `EventType` | SCORE 評估 / READ 幫浦抄錄 / EVT 事件 |
| `Cat`、`Tag`、`Detail`、`Grade` | M / C / S / E / F 與內容 |
| `NrsRest`、`NrsMove`、`NrsCough`、`FAS`、`POSS`、`RR`、`SpO2`、`MpRU`、`MpLU`、`MpRL`、`MpLL`、`Satisfaction` | 評估值,空白就是沒填 |
| `PainSites`、`OtherSites`、`Qualities` | 疼痛部位與性質,和分數存在同一筆 SCORE |
| `PumpTotal`、`PumpDemand`、`PumpDelivery`、`PumpResidual`、`IsReset` | **原始累計值**;換藥袋用 `IsReset`,不覆寫舊值 |
| `Source`、`ActorEmail`、`LoggedAt`、`LateReason` | 誰、何時寫、是不是補登(D16)。`Source` 固定四個值:**APS / 病房 / 病人 / 家屬**。只有 APS、病房算「醫護評估」;病人和家屬自填會改燈色,但**不消掉 ⏱ 逾期,也不消掉病人呼叫** |
| `SubmitId` | 同一次送出用同一個代碼(問卷用 Forms 回應編號),重送前先查,避免重複 |
| `RefEventId`、`RefType` | 這筆在回應哪一筆:接手 / 解除 / 設備已處理 / 已到場。設備問題「已當場處理」:同時再寫一筆「設備已處理」,否則 ⚠ 會一直亮 |
| `IsVoid`、`VoidReason`、`VoidBy`、`VoidAt` | 作廢;**唯一允許修改的四欄**,計算一律排除已作廢的紀錄(D17) |

`ActorEmail` 必須由 App 明確寫入 `User().Email`。由流程代寫時,SharePoint 的「建立者」會變成流程擁有者 🔶。

### Census(首頁快照,一位一列)
- **識別與模組**:`PatientKey`、`BedCode`、`Bld`、`Ward`、`Dept`、`AttendingName`、`AttendingEmail`、`FullName`、`MRN`、`Age`、`Sex`、`Surgery`、`OpTime`、`ModText`(主模組)、`ModTypes`(全部模組,篩選用)、`ModCount`(顯示「+n」)、`ModStartAt`(今日新收)、`IsClosed`(索引)、`ClosedAt`(今日結案)
- **分數**:`LastNrsRest`、`LastNrsMove`、`LastNrsCough`、`PrevNrsRest`、`LastScoreAt`、`LastScoreSource`、`LastStaffScoreAt`、`LastStaffNrs`、`LastApsScoreAt`、`LastWardScoreAt`。今日查房「已訪」:APS 看 `LastApsScoreAt`,病房看 `LastWardScoreAt`;之後又有新的 🚨、紅燈或病人呼叫,就回到待訪。
- **安全事件**:`SafetyCount`(還有幾件未解除,0 = 沒有)、`SafetyTag`(最新一件)、`SafetySince`(最早一件的時間,排序用)、`SafetyLatestAt`(最新一件的時間)、`ClaimBy`、`ClaimAt`(只記最新一件的接手,有新的 🚨 就清空)
- **其他待辦與狀態**:`CallSince`、`SleepySince`、`EquipTag`、`RecheckSince`、`IsPaused`、`BagEmptyAt`、`BagChangedAt`、`LastReadAt`(不含換袋歸零那筆)、`Demand4h`、`Delivery4h`、`Rebound`、`SfxText`、`RiskText`、`HandoverNote`、`UpdatedAt`

**怎麼算**
- **只存時間點,不存「幾分鐘前」**;「36 分前」「逾期」由 App 用現在時間算,快照不更新也不會錯。
- 例外:`Demand4h`、`Delivery4h`、`SfxText` 是一段時間的統計,**會過期**。F4 每輪把過期的清掉;App 顯示前也先看 `LastReadAt`,近 4 h 沒有新抄錄就顯示「待抄錄」,`BagChangedAt` 較新就顯示「換袋待抄」,不顯示舊數字。
- **「最新」一律比 `EventTime`**,時間相同再比清單編號,且只看 `IsVoid=false`。補登的時間比 `LastScoreAt` 舊,就不更新最新分數。

**誰更新、怎麼寫** 💡
- App 寫完 `Events` 後立刻更新同一位的 `Census`(**送出的那支手機**馬上亮;別人的首頁要等下一次更新,所以同時發 Teams 卡片);Automate 再重算一次當後援。只靠 Automate,🚨 會晚幾秒到幾分鐘才亮 🔶。
- **亮燈可以直接寫;熄燈一定先重查 `Events`**:確認這位沒有其他還沒處理的,才能熄 🚨。病人呼叫、想睡、設備也一樣。
- App 和 F3 會寫同一列:只寫這次有變的欄位,不整列覆寫;F3 每次重讀這位全部未作廢的事件再算,寫回前再看一次 `UpdatedAt`,比它開始計算的時間新就重算一次。寫入被拒時重讀、重算、再寫 🔶🧪,仍失敗就告訴使用者,不可略過。
- **作廢後立刻重算這位的 `Census`**:作廢的若是「解除」,🚨 要重新亮。未解除的 S 事件不能直接作廢,要先解除。

### 其他
`Notifications`(🔔 清單,每個收件角色一列:`PatientKey`、`RefEventId`(對應哪一筆事件)、`Level`、`Text`、`ToRole`、`ToWard`(索引)、`ToEmail`、`CreatedAt`(索引)、`SentAt`、`DedupKey`(事件 ID + `ToRole` 合成一欄,設「強制唯一值」,同一件事不會重發 🔶))、`NotificationReads`(誰讀過)、`AlertConfig`、`KpiSnapshots`、`PcaRecipes`、`PcaPresets`、`NbBlocks`、`NbRecipes`、`Dict_Dept`、`Roster`、`AuditLog`

給當科的提醒,`ToEmail` 填該病人的 `AttendingEmail`,只發給這位主治。🔔 清單依病人**現在的**病房顯示,不看發送當時的 `ToWard`。

**權限**:清單設定只能選「全部」或「自己建立的」,沒有「只看本病房」 🔶;逐筆設權限或各病房分開清單雖可行,但每次轉床都要改,容易漏,💡 不建議。第一階段由 App 篩選 + 清單群組權限 + 稽核(N16),屬管理措施:**有清單權限的人直接打開 SharePoint,仍看得到全部病人**,要請資安確認可否接受。真正的列級安全要 Dataverse(N16、D10)。

## 4. 畫面對照

| 示範版 | Power Apps 畫面 | 主要控制項 | 讀 / 寫 | 差異 |
|---|---|---|---|---|
| 登入選角色 | 不需要 | `User().Email` 查 `Roster` 得角色、病房 | 讀 Roster | 正式版自動辨識身分 |
| 首頁卡片 | `scrDash` | 直向 Gallery,`WrapCount=2`;頂部固定容器 | 讀 `colCensus` | 卡片頂部改單色;陰影、圓角原生支援 ✅ |
| 紅黃綠、⏱、🚨、⚡ | 同上 | Button + 變數;數字用 `CountIf(colCensus,…)` | 無 | 選取狀態用外框與底色,不靠光暈 |
| 搜尋、篩選 | 同上 | Text input(`DelayOutput=true`)、Combobox | 無 | 在 `colCensus` 內篩,不查伺服器 |
| 詳情卡 | `scrDetail` | 捲動容器 + 固定底列 | 開啟時讀這位的 Events | 浮層改成整頁,返回較單純 |
| 趨勢圖 | 同上 | **Gallery 自繪(D5 已定案)**:底色分帶、分數點、事件標記;連線可先不畫(母專案 `ui-flows` 3.6) | `colEvt` | 外觀比示範版簡單;點標記看內容。💡 替代案:用 Image 顯示 SVG(`EncodeUrl`)加透明按鈕,線條較完整,但有人回報手機上看不到 🔶🧪;**改用 SVG 等於重議 D5,要您先同意**,沒決定前照 D5 |
| 解除警示、確認窗 | 同頁容器 `Visible` | Checkbox、Number input | 寫 Events + Census | 相同 |
| APS 訪視三段 | `scrVisit` | 三個容器切換;分數鍵用 11 格 Gallery | 一次寫多筆 `Events`,順序與失敗處理照第 5 節規則 5 | 肌力 − / + 照做 |
| 快速評估 | `scrQuick` | 同上 | 同上 | 相同 |
| 今日查房、交班摘要 | `scrRounds`、`scrHandover` | Gallery + 進度條 | 讀 `colCensus`;「今日結案」另查 `Filter(Census, IsClosed=true && ClosedAt >= Today())` | 相同;複製用 `Copy()`;傳送呼叫流程 |
| 資訊頁 | `scrInfo` | 三個分頁容器 | Patients、Modalities | 身體圖改「清單選部位 + 圖片顯示」(D6) |
| 🔔 清單 | `scrNotes` | Gallery | 🚨 未解除、病人呼叫、到期待辦讀 `colCensus`;「近 12 小時提醒」讀 `Notifications` | 相同 |
| 病人登錄 / 結案 | `scrUnit` | Text input、Combobox、確認容器 | 寫 Patients、Modalities、Events、Census | 有未解除的 🚨,要先解除或寫理由才能結案 |
| 最近結案 | `scrRecent` | Gallery | 讀 Census(`IsClosed=true`);復原另寫一筆 F | 相同 |
| 指標 5 格、進階、下鑽 | 詳情同頁、`scrKpi` | Gallery | 讀 `KpiSnapshots`,由 F3 重算後寫入(N15) | 影子模式,不作警報(D9) |
| 紀錄清單、作廢 | 詳情同頁 | Gallery | 填作廢四欄 | 病房只能作廢自己記的;未解除的 🚨 要先解除 |
| 圖示說明 | `scrHelp` | 文字 | 無 | 相同 |
| 病人掃碼問卷 | Microsoft Forms | — | 見第 6 節 | 外觀由 Forms 決定 |

**未送出保護**:用 `UpdateContext({dirty:true})` 記錄有沒有改過,離開前跳確認容器。手機返回鍵的行為 🧪。

**姓名遮蔽(D15)**:照示範版,每次開 App 先遮蔽(王○明),點 logo 切換;訪視、快速評估、登錄、結案一律顯示全名,方便核對病人。看板 P9 已裁決維持(2026-12-25)。遮蔽只是畫面效果,不是資安防線。

## 5. 動畫與流暢

| 示範版效果 | Power Apps 做法 | 狀態 |
|---|---|---|
| 換頁滑入 | `Navigate(…, ScreenTransition.Cover)`、`Fade`;沒有速度設定 | 🔶 |
| 🚨 頂部閃動 | Timer 每 700 毫秒切換變數,`Fill` 兩色交替;整頁共用**一個** Timer | 🔶;Timer 最短間隔 ❓ |
| 按下變深 | 傳統 Button 的 `PressedFill` | 可做 |
| 載入中 | Gallery `LoadingSpinner`、新式 Spinner | 🔶 |
| 進度條 | 新式 Progress bar | ✅ 2026-09 |
| 漸層、掃光、模糊 | **不做**,改單色 | 找不到原生設定 ❓ |
| SVG 動畫 | **不依賴**;有人回報 iPhone App 內不會動 | 🔶🧪 |
| 聲音、震動 | **不列入安全設計**;手機能否自動播放不明 | ❓ |

**流暢的八條規則**
1. 首頁只 `ClearCollect(colCensus, Filter(Census, IsClosed=false))` 一次,之後全部在記憶體裡篩。
2. Gallery 裡**不放** `LookUp` 或 `Filter(Events…)`,標籤要用的欄位先算好放 `Census`。
3. 詳情抓兩批,都先用 `PatientKey`(索引)縮小、由新到舊排序:①時間窗內的事件(圖切到 4 h / 12 h 只縮小畫圖範圍,不少抓,因為指標要看 24–48 小時);②還沒處理完的 🚨、病人呼叫、設備問題與它們的回應,**不限時間**。🔔 只抓近 12 小時、給我的提醒。**收進記憶體時一次預設最多 500 列,超過的會漏掉而且不報錯** 🔶。
4. 設定值放 `App.Formulas`;`App.OnStart` 只留必要的。
5. 送出順序固定:①`Events`(**S 事件排第一筆**)→ ②`Notifications` → ③`Census` → ④畫面上的 `colCensus`。
   - 🚨 **可以先亮,不可以先熄**:解除警示要等①③都成功,燈才熄。
   - ①失敗:保留填寫內容,顯示「沒有存進去,請再送一次」。
   - ①成功、②③失敗:**不還原,也不請使用者重送**;由 F3、F4 補。
   - 一次寫多筆時逐筆檢查,只補寫失敗的那幾筆。
6. 一頁控制項盡量少;社群經驗值約 300 個以內(不是官方上限)🔶。
7. 卡片內不放 SharePoint 圖片 🔶;圖示先用內建圖示或文字符號,SVG 圖示通過第 9 節第 1 項再用 🔶🧪。
8. 定時更新用 Timer,間隔讀 `AlertConfig`(N20 為 5 分),畫面打開時也重讀一次。**Timer 只在目前畫面跑,App 進背景或鎖屏就停** 🔶🧪,所以首頁、詳情、🔔 清單、訪視、快速評估每頁各放一個;回到 App 時若已超過間隔,先顯示「資料停在幾點」並立刻重讀。使用者正在捲動或填表時,新資料先放暫存的 `colNew`,停手後才換上、重排卡片;**但只要有新的 🚨,每個畫面頂部都立刻跳出橫條**,不等停手(示範版 H10 也是新的 🚨 立即重排)。**App 沒開在畫面上時,不能靠它提醒 🚨**。

**斷線**:SharePoint 沒有內建離線 🔶。做法是顯示「資料停在幾點」並保留未送出的內容;`SaveData` 在瀏覽器和 Teams 內上限 1 MB 🔶。

## 6. Microsoft Forms(病人端)

| 題 | 內容 | 題型 | 寫到 Events |
|---|---|---|---|
| 1 | 休息時幾分(必填) | 選擇題 0–10 | SCORE.NrsRest |
| 2 | 活動時幾分 | 選擇題 0–10 | NrsMove |
| 3 | 主要疼痛部位 → 哪一側 → 細部 | 圖片選項 + 分支(只能往後跳)🔶 | 同一筆 SCORE 的 `PainSites` |
| 4–5 | 其他部位、疼痛感覺 | 複選 | 同一筆 SCORE 的 `OtherSites`、`Qualities` |
| 6 | 其他不適(含想睡;**神經阻斷版**加問耳鳴、金屬味、口周麻) | 複選 | 每項一筆 C;自覺徵兆照現行規則 |
| 7 | 按了幫浦還是痛 | 選擇;神經阻斷版加一個選項「我沒有幫浦」,選它不寫事件 | C |
| 8 | 需要醫護來看我 | 選擇 | C「病人呼叫」→ 🟠 |
| 9 | 填寫者 | 本人 / 家屬 | 這次每一筆的 `Source`(本人 → 病人;家屬 → 家屬) |
| 10 | 病人代碼 | 由 QR 預填 | PatientKey |

- **分兩份問卷(2026-12-24 定)**:「PCA 版」不問耳鳴、金屬味、口周麻;「神經阻斷版」加問這三項。每位病人本來就要一張自己的 QR,App 產生 QR 時依這位的模組自動選版本,不必人工挑;只要有 NB 或 cNB(含同時有 PCA),一律給神經阻斷版。Forms 的分支只看填寫者的答案 🔶,所以不用「一份問卷自動分支」。
  - **住院中途加做阻斷**:App 在新增模組時跳出「請重印 QR,收回舊的」;F1 收到 PCA 版的回應時查 `Modalities`,這位若已有 NB / cNB,就通知 APS「QR 版本過期,請重印」。舊 QR 沒辦法從系統端單獨作廢 🔶。
  - PCEA 歸哪一版,等您回答看板「待決定」Q-R15(PCEA 要不要也問這三項)。
- 預填的代碼**病人改得到**,也不能隱藏 🔶。流程要核對代碼存在且未結案,對不上就通知 APS,不寫入。代碼用亂碼,**不放病歷號或姓名**。
- 匿名填寫不能上傳照片 🔶。
- 頁首固定寫:緊急請按呼叫鈴;幫浦請本人按,家屬不要代按。

## 7. Automate 流程與 Teams

| 流程 | 觸發 | 動作 |
|---|---|---|
| F1 病人回報 | Forms 新回應 → 取回應內容 🔶(兩份問卷各一個觸發;表單要用**院方公司帳號**建立;群組表單要手動填表單 ID) | 核對代碼與問卷版本 → 寫 Events(S 事件先寫)→ 需要時**新增 `Notifications`** → 更新 Census |
| F2 發提醒 | Notifications 新增一筆 | 依 `Level` 與收件欄位發 Teams 卡片,發出後填 `SentAt`;🔴 卡片不放關閉選項(D13) |
| F3 快照後援 | Events 新增**或修改**(作廢屬於修改) | 重讀這位全部未作廢的事件,重算 Census 並寫入 `KpiSnapshots`;未解除的 🚨、病人呼叫、設備問題不套時間窗;**S 事件若還沒有 `Notifications`,補一列** |
| F4 定時巡邏 | 每 5–15 分 | 讀一次 `Census`,**不逐位查 `Events`**:①**後備(D1)**:一次查近期的 S 事件,沒有提醒、沒有 `SentAt`,或 Census 沒亮的就補上;②逾期、藥袋將盡,只進清單;③清掉過期的 4 h 統計 |
| F5 交班 | App 按「發到 Teams」 | 把交班摘要貼到 APS 頻道,姓名遮蔽 |
| F6 HIS 帶入 | 定時 | 見第 8 節;床號、病房、主治有變時,**同時更新 `Patients` 和 `Census`**(登錄頁手動修改也一樣) |

- 訪視和快速評估由 App 自己新增 `Notifications`;手機中途斷線時由 F3、F4 補。
- **每日用量**:Microsoft 365 隨附授權每人每 24 小時約 6,000 次動作,流程算在擁有者名下 🔶。F4 若每 5 分鐘逐位各查一次,30 位就是 8,640 次,會超過。

**Teams 卡片**:等級、床號、遮蔽姓名、一句原因、時間、「開啟病人」。連結帶 `PatientKey`,App 用 `Param()` 直接開到那位 🔶。App 若嵌在 Teams 裡,有人回報代碼帶不進去 🔶🧪,💡 連結先開 Power Apps 手機 App。
- 手機連結自 2026-05-01 起要含環境 ID;App 已開著時要加 `restartApp=true` 才會讀新參數 🔶。
- 「我來處理」建議在 App 內按,不在卡片上按:「等待回覆」卡片只收第一個人的回應 🔶。
- 私人頻道不支援;卡片約 28 KB 上限 🔶。
- **Power Apps 推播當輔助**:只送到 30 天內開過 App 的人;共用手機模式下會關閉 🔶。
- **🔴「永不靜音」(D13)系統無法單獨保證**:一般 Teams 卡片不能標成「緊急」,要標得改用「Send a Microsoft Graph HTTP request」動作 🔶;手機關通知或在安靜時段可能不響 🧪;清單觸發可能慢幾秒到幾分鐘,微軟沒有保證時間 🔶。所以 🔴 走 Teams + App 內清單兩條路,值班手機的通知設定要另訂規定,**都不能取代現行的電話與呼叫鈴**。

## 8. HIS 介接(給資訊室)

**原則**:只讀不寫回;先少量欄位;每個欄位都有手填備援;資料不離開院內與 Microsoft 365(要用其他服務須先問您)。

| 做法 | 說明 | 需要 | 優缺點 |
|---|---|---|---|
| **甲. 院內閘道讀資料庫檢視表** 💡 首選 | 資訊室開一個唯讀 View,排程流程每幾分鐘帶入 SharePoint | On-premises data gateway、Premium | 只需對外連線,不開內部連入埠 🔶;閘道區域要與環境相同 🔶 |
| 乙. HIS 提供 API / FHIR | 流程定時呼叫自訂連接器,寫入 SharePoint | Premium;要透過閘道或對外 API;**自訂連接器不支援 client credentials(系統對系統)登入** 🔶;現成 FHIR 連接器能否接院內伺服器 ❓ | 格式較標準;更新速度和甲差不多;資訊室工最多 |
| 丙. HIS 定時匯出檔案 | 檔案放進指定位置,流程讀檔寫清單 | 用 File System 連接器**和甲一樣要閘道與 Premium**,單檔上限 30 MB 🔶;不裝閘道的放法 ❓ | 不必開資料庫連線;會有延遲;授權不比甲省 |
| 丁. 手動登錄 | 照現在示範版的登錄頁 | 無 | 隨時可用;各做法的備援 |

不建議用桌面機器人(RPA)抓 HIS 畫面:畫面一改就壞。

**分三階段**
1. **第一階段**:住院床位、姓名、病歷號、年齡、性別、科別、主治、手術名稱與時間。病人用病歷號對應;轉床時自動改床號與病房,並同步 `Census`,新病房馬上看得到這位和未解除的 🚨。
2. **第二階段**:生命徵象(RR、SpO2、HR、BP、體溫)、檢驗(Cr、eGFR、Hb、PLT、INR)、過敏。每個值都帶**測量時間**,App 顯示「幾點測的」;不因為是舊值就自動亮 🚨。
3. **第三階段**:PCA 醫囑(要先確認是否為結構化欄位)、護理紀錄的疼痛與鎮靜分數。

**對 App 流暢度的影響**:App 只讀 SharePoint,不直接連 HIS。HIS 慢或停機時,畫面照開,只顯示「HIS 資料停在幾點」。

### 請資訊室回答

| # | 問題 | 為什麼要問 |
|---|---|---|
| 1 | HIS 資料庫類型?能否開唯讀 View 或 API?**API 用哪種登入方式?**能否提供測試環境? | 決定甲 / 乙 / 丙 |
| 2 | 能否安裝 On-premises data gateway?由誰維護?對外 443 是否放行? | 甲的前提 |
| 3 | 住院與轉床資料多久更新一次?轉床當下 HIS 是否立刻改? | 避免床號錯人 |
| 4 | 病歷號、住院號哪個是唯一值?同一人再入院怎麼區分? | 對應病人 |
| 5 | 科別、病房、棟別的代碼表?主治醫師能否對應到院內信箱? | 當科只看自己的病人 |
| 6 | 生命徵象有沒有測量時間?儀器直傳還是護理師輸入?RR 是人工數的嗎? | 判讀舊值 |
| 7 | PCA 醫囑單是不是結構化欄位(藥、濃度、C / B / L / U)? | 第三階段是否可行 |
| 8 | 幫浦廠牌型號?能否匯出按壓紀錄? | 減少手抄(連廠商雲端要先另案討論) |
| 9 | 目前的 Microsoft 365 方案?Power Apps / Automate Premium 有幾個?環境與資料政策誰管?**是否允許用 Claude Code 的 canvas 編輯外掛(開發時只接假資料)?** | 授權、可用連接器、開發路線 |
| 10 | 病人姓名、病歷號可否存 SharePoint?保存期限、稽核、匿名 Forms 是否允許?第一階段只靠 App 篩選,有清單權限的人可直接看到全部病人,可否接受? | 資安與個資核准 |
| 11 | 是否已有 Teams 的 APS、病房、各科頻道?病房用共用手機還是個人手機? | 通知怎麼送得到 |
| 12 | 停機與更版時間?聯絡窗口? | 備援流程 |

### v2.38 新增功能怎麼搬

| 功能 | Power Apps / Automate 做法 |
|---|---|
| Bromage(右腿、左腿各 0–3) | 兩列水平 Gallery 或 Radio,寫入 `ScoreEvents` 的 `BromR`、`BromL` 兩個數字欄 |
| 雙腿無力不重複發 | Automate 觸發後查同一病人前一筆肌力紀錄:前一筆已無力、已發過、且沒更差才略過 |
| 疼痛提醒合併成一則、寫第幾次 | Notifications 清單同病人同原因更新同一列(`Count`、`FirstAt`);有處置或低於門檻就重新起算 |
| 資料只涵蓋幾小時 | 在 KpiSnapshots 多存一欄 `CoverageH`,畫面只做文字組合 |
| 單次阻斷時間軸 | 三個 Rectangle(底、範圍、目前位置),寬度用公式算;範圍讀 `BlockDict` 的 `WinFrom`、`WinTo`,空白就顯示「待填」 |
| 施打時間 | `Modalities.StartAt` 允許空白;空白時不計時,不用建立時間代替 |
| 防跌、抗凝血提醒 | 由 `Modalities` 類型與 `BlockDict` 的「下肢」欄推得,不另存 |

### v2.39 外觀怎麼搬

| 功能 | Power Apps 做法 |
|---|---|
| 色票 | `App.Formulas` 放一個 record:`Theme = If(gblNight, {c0:…, x1:…}, {c0:…, x1:…});`,控制項寫 `Fill = Theme.c0`,不寫死色碼。色碼直接抄 `demo/index.html` 開頭的 `:root,.day` 與 `body.night` 兩行 |
| 深色開關 | `Set(gblNight, true); SaveData(Table({v:true}), "psrTheme")`;開 App 時 `LoadData` 讀回。瀏覽器與 Teams 內上限 1 MB,只存一個開關夠用 🧪 |
| 2 / 4 / 6 欄 | 首頁 Gallery `WrapCount = If(App.Width >= 1180, 6, App.Width >= 744, 4, 2)`;App 設定要關「縮放至適合大小」 |
| 其他畫面維持 430 | 外層容器 `Width = Min(Parent.Width, 430)`,水平置中 |
| 燈箱立體感 | 做成一張 PNG / SVG 底圖,數字用 Label 疊上 |

## 9. 正式開工前的半天真機測試 🧪

> 逐項清單(示範版 13 項、Power Apps 9 項,附可貼上的公式)在 `docs/DEVICE-TEST.zh-TW.md`;結果可直接點在開發看板「真機」頁。

用一頁測試 App,在 Android 與 iPhone 各跑一次:

1. Gallery 自繪趨勢圖順不順、字清不清楚;SVG 圖示與 SVG 趨勢圖看不看得到(「Optimize for devices」開與關各一次)
2. 30 張卡的 Gallery 捲動順不順
3. Timer 兩色閃動順不順;切到背景或鎖屏再回來,閃動和資料更新會不會繼續
4. 趨勢圖上的事件標記點得準不準(自繪的標記、疊在 SVG 圖上的透明按鈕各測一次)
5. 手機返回鍵做什麼
6. Teams 卡片連結能不能直接開到指定病人(App 已開 / 未開)
7. 🔴 Teams 訊息在鎖屏、安靜時段會不會響,從送出到響隔多久;Power Apps 推播在個人手機與共用手機收不收得到
8. Forms QR 預填、分支、圖片選項
9. 兩人同時改同一位、App 和流程同時寫同一列會怎樣
10. 關 Wi-Fi 後送出會怎樣

第 1–4、9 項有一項不行,就先改做法再建其他畫面。

## 10. 授權(2026-12 查;金額為美國公告價,請向經銷商確認)

| 情況 | 需要 |
|---|---|
| 只用 SharePoint、Forms、Teams、Automate 標準連接器 | 院方的 Microsoft 365 方案若含 Power Apps 與 Power Automate 使用權,就不必加購 🔶(先問第 8 節第 9 題)。**不含** Premium、自訂連接器、院內資料傳輸 ✅ |
| 連 HIS(閘道、SQL、自訂連接器) | 至少流程擁有者要 Power Automate Premium 🔶(公告價 US$15 / 月 ✅) |
| 「一個有授權的流程帶入 HIS,其他人只讀 SharePoint」 | 官方常見問答看似允許 🔶,授權條文又寫間接使用者也要有授權 ✅ → **請取得 Microsoft 或經銷商書面答覆** |
| App 本身用到 Premium 連接器、自訂連接器、院內閘道、Dataverse 或 Code Apps 🔶 | 每位使用者 Power Apps Premium(US$20 / 人 / 月 ✅),或隨用隨付(US$10 / 活躍使用者 / App / 月 ✅) |
| 舊的每 App US$5 方案 | 2026-01-02 起不賣新客戶;例外:透過雲端解決方案供應商(CSP)購買,或原本就有的企業合約(EA)續約 ✅ → 請問經銷商院方屬於哪一種 |

## 11. 建議順序 💡

1. 給資訊室第 8 節的 12 題,同時做第 9 節真機測試
2. 建 `Roster`、`Patients`、`Modalities`、`Events`、`Census`、`Notifications`、`AlertConfig`(先放假資料)
3. 首頁 → 詳情 → 快速評估 → 解除警示(這四頁能動,就能試用)
4. Forms + F1、F2
5. 訪視紀錄、查房、交班、資訊頁
6. HIS 第一階段
7. 科部簽核門檻 → 小範圍試辦

## 12. 還查不到、不能當已知的事

SVG 動畫在手機 App 的行為、Timer 最短間隔、下拉更新、震動、SharePoint 兩人同改的實際結果、不裝閘道的檔案路線、院內 FHIR 能否用現成連接器、Teams 緊急訊息重複通知多久。其中 **Timer 最短間隔、兩人同改**會影響第 3 步,**Teams 緊急訊息**會影響第 4 步,要先通過第 9 節第 3、7、9 項;其餘不影響第 3–5 步先做。

## 13. 要您決定的事

1. **走哪條路線做 .msapp**(第 2 節):💡 A,但要先問資訊室准不准用。
2. ~~趨勢圖~~ **已定(2026-12-24)**:先照 D5 用控制項自繪;真機測試時加測 SVG 圖片,兩種手機都看得到、點得準,再回來談要不要重議 D5。
3. ~~耳鳴、金屬味、口周麻怎麼問~~ **已定(2026-12-24)**:分「PCA 版」「神經阻斷版」兩份,App 產生 QR 時自動選(第 6 節)。
4. **姓名是否預設遮蔽**(裁決清單 P9,原本就待決)。
