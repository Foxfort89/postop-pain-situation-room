# 真機測試

這份給拿手機測的人照著做。分兩段:**A 段**測示範版,任何人都能做;**B 段**測 Power Apps,要有院內 Microsoft 365 帳號。

- 結果記在開發看板的「真機」頁(每一項點「正常」或「有問題」),或直接寫在這份檔案後面。
- **到目前為止,示範版只在電腦上模擬過手機寬度,沒有用真手機測過。** B 段的公式也還沒有在院內環境跑過。
- 測試只用假名假資料。

## A 段:示範版(約 15 分鐘,Android 和 iPhone 各一次)

網址:https://foxfort89.github.io/postop-pain-situation-room/

| # | 做什麼 | 應該看到 |
|---|---|---|
| A1 | Android 用 Chrome、iPhone 用 Safari 打開 → 選單或分享鈕 → 加到主畫面 → 從圖示打開 | 全螢幕,沒有網址列 |
| A2 | 首頁從頭滑到底,再滑回來 | 不卡;床號、姓名、數字沒被切掉 |
| A3 | 看最上面 🚨 卡片 10 秒;再到手機設定開「減少動態效果」回來看 | 平常深淺交替,床號一直看得清;開了之後不閃 |
| A4 | 點一張卡 → 切 4h / 12h / 24h → 點圖上的事件標籤 | 一次點中,跳出那一筆 |
| A5 | 點卡片右上鉛筆 → 點疼痛 5,再改 8 → 送出 | 不會點到隔壁;首頁變 8 |
| A6 | 打開「APS 訪視紀錄」→ 點 RR、SpO2、Total mL | 跳出數字鍵盤;正在填的格子沒被擋住 |
| A7 | 打開詳情按返回(iPhone 從左邊滑);表單填一半再返回 | 詳情會關、不會離開 App;表單會先問「還沒送出」 |
| A8 | 停在首頁鎖屏 2 分鐘再解鎖 | 畫面還在,時間會自己更新 |
| A9 | 開飛航模式,從圖示重新打開 | 仍然打得開 |
| A10 | 系統字體調到最大,看首頁和訪視表單 | 可以變大或不變,但不能疊在一起 |
| A11 | 首頁「病人掃碼視角」,請沒看過的人自己填 | 不用解釋就填得完 |
| A12 | 篩選 → 畫面 → 深色(夜班),關燈看;關掉再打開 | 不刺眼、紅黃綠紫分得出來;重開後仍是深色 |
| A13 | 平板或電腦打開同一個網址 | 平板 4 欄、電腦 6 欄;床號、姓名、參數都沒被切掉 |

**最重要的是 A3、A5、A6、A7。** 這四項有問題要先修。

## B 段:Power Apps(約半天)

### 先準備(一次就好)

1. 到 make.powerapps.com → 建立 → 空白畫布應用程式 → 選「手機」→ 名稱 `疼痛測試`。
2. SharePoint 建一個清單 `TestList`,加一欄文字欄 `Note`,先新增一列(這列的 ID 會是 1)。
3. 回到 App,左邊「資料」加入 `TestList`。

以下公式可以直接貼。貼到哪個屬性,寫在公式前面。

### B1 30 張卡捲動

按鈕 `OnSelect`:

```
ClearCollect(colT, ForAll(Sequence(30), {Id: Value, Bed: "8H-" & (100 + Value), N: Mod(Value * 7, 11)}))
```

插入「垂直圖庫」,`Items` 填 `colT`。圖庫裡放一個標籤和一個圓形:

- 標籤 `Text`:`ThisItem.Bed`
- 圓形 `Fill`:

```
If(ThisItem.N >= 7, RGBA(224,58,47,1), ThisItem.N >= 4, RGBA(242,183,5,1), RGBA(59,165,93,1))
```

**應該看到**:快速滑動不卡,卡片不會先空白再出現。

### B2 趨勢圖:自繪和 SVG 各一張

自繪:插入「水平圖庫」,`Items` 填 `FirstN(colT, 8)`,`TemplateSize` 填 `40`,高度 120。裡面放一個圓形(寬高 12):

- 圓形 `Y`:`100 - ThisItem.N * 9`
- 圓形 `OnSelect`:`Notify(ThisItem.Bed & " 分數 " & ThisItem.N)`

SVG:插入「影像」,`Image` 填:

```
"data:image/svg+xml;utf8," & EncodeUrl("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 120'><polyline points='10,90 60,60 110,70 160,30 210,50 260,20' fill='none' stroke='#2e5bba' stroke-width='4'/><text x='10' y='115' font-size='14'>08:00</text></svg>")
```

**應該看到**:兩張圖在兩種手機都清楚,自繪的圓點一次就點中。設定 → 顯示裡的「Optimize for devices」開、關各看一次。

### B3 兩色閃動

插入「計時器」:`Duration` 填 `700`,`Repeat` 填 `true`,`AutoStart` 填 `true`,`Visible` 填 `false`,`OnTimerEnd` 填:

```
UpdateContext({locOn: !locOn})
```

放一個矩形,`Fill` 填:

```
If(locOn, RGBA(122,31,31,1), RGBA(224,58,47,1))
```

**應該看到**:節奏穩定。切到別的 App 再回來、鎖屏再回來,都會繼續閃。

### B4 返回鍵

新增第二個畫面 `Screen2`,第一頁放按鈕 `OnSelect`:`Navigate(Screen2, ScreenTransition.Cover)`。到第二頁後按手機返回鍵,**記下實際發生什麼**。

### B5 Teams 連結開到指定病人

1. 第二頁放一個標籤,`Text` 填 `Param("bed")`。
2. 左邊點「App」,`StartScreen` 填:

```
If(IsBlank(Param("bed")), Screen1, Screen2)
```

3. 發佈後,到 App 的「詳細資料」複製網頁連結,後面加上 `&bed=8H-105`,用 Teams 傳給自己。

**應該看到**:App 沒開和已經開著時,點連結都到第二頁,而且顯示 8H-105。

### B6 Teams 提醒會不會響

用 Power Automate 建一個手動觸發的流程,動作選「在聊天或頻道中張貼訊息」,傳給自己。鎖屏時送一次,安靜時段再送一次。**記下會不會響、隔幾秒。** 這項決定 🚨 能不能靠 Teams;不能的話要保留電話。

### B7 Forms 問卷

1. 建一份 Forms:第一題「代碼」(文字),第二題「哪裡痛」,第三題依第二題分支。
2. 右上「…」→ 取得預先填入的 URL → 代碼填 `T001` → 產生連結,再做成 QR。

**應該看到**:手機掃了以後代碼已經是 T001,分支正確。

### B8 兩人同時改

按鈕一(改同一列)`OnSelect`:

```
Patch(TestList, LookUp(TestList, ID = 1), {Note: User().FullName & " " & Text(Now(), "hh:mm:ss")})
```

按鈕二(新增一列)`OnSelect`:

```
Patch(TestList, Defaults(TestList), {Title: "事件", Note: User().FullName & " " & Text(Now(), "hh:mm:ss")})
```

兩支手機同時按。**應該看到**:按鈕二兩筆都在。按鈕一可能只剩最後一筆,或其中一支出現錯誤,請記下來。

### B9 斷線送出

按鈕 `OnSelect`:

```
IfError(
  Patch(TestList, Defaults(TestList), {Title: "斷線測試"}),
  Notify("沒有存進去,請再送一次", NotificationType.Error),
  Notify("已存", NotificationType.Success)
)
```

關掉 Wi-Fi 和行動網路再按。**應該看到**:出現「沒有存進去」,畫面上填的內容還在。

### 怎麼判斷

B1、B2、B3、B8 只要有一項不行,就先改做法,再開始做其他畫面。原因寫在 `docs/PORTING-POWERAPPS.zh-TW.md` 第 9 節。
