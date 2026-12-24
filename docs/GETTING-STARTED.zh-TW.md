# 上手指南:把 App 原始碼接上這個 repo(一步一步)

> **注意**:本案目前為規劃期,尚未在 Power Apps 建立 App;本指南在 App 建好後適用。工具鏈與母專案完全相同。

> 適用情境:換了一台新電腦、或第一次做匯出。全程只需要做一次安裝;之後每輪循環只有第 4~6 步。

## 第 1 步:安裝工具(每台電腦一次)

**GitHub Desktop**(圖形介面收發 repo,不用背 git 指令)
1. https://desktop.github.com 下載安裝,登入 GitHub 帳號。
2. File → Clone repository → 選 `Foxfort89/postop-pain-situation-room`。
3. 記下本機路徑(預設 `C:\Users\<你>\Documents\GitHub\postop-pain-situation-room`)。

**Power Platform CLI(`pac`)**
1. https://aka.ms/PowerAppsCLI 下載 MSI,一路 Next 安裝。
2. `Win + R` → 輸入 `cmd` → Enter,輸入 `pac help` 確認有反應。

## 第 2 步:匯出 Canvas App(.msapp)

1. 到 https://make.powerapps.com,確認右上角環境正確。
2. 左側「應用程式」→ 開啟「術後疼痛戰情室」App 進入 **Studio 編輯模式**。
3. Studio 左上「檔案」→「另存新檔」→「這部電腦」→ 下載得到 `.msapp` 檔。
4. 把它放到 repo 資料夾的 `app/` 底下(檔名建議改成英文,如 `postop.msapp`)。

## 第 3 步:匯出 Power Automate 流程

1. 到 https://make.powerautomate.com → 我的流程。
2. 每條流程(依本案實際流程名)→「⋯」→「匯出」→「套件 (.zip)」。
3. 解壓 zip,找到裡面的 `definition.json`。
4. 放入 repo:`flows/<流程名>/definition.json`(一條流程一個資料夾)。

## 第 4 步:解包 App 成文字原始碼

開 `cmd`,執行(路徑照你實際的改):

```
cd C:\Users\<你>\Documents\GitHub\postop-pain-situation-room
pac canvas unpack --msapp app\postop.msapp --sources app\src --layout SourceCode
```

成功後 `app\src\` 會出現 `.pa.yaml` 文字檔和一個 `.msapr` 檔。`.pa.yaml` 是 App 的畫面與公式;`.msapr` 裝著資料來源,**不要刪**,打包時一定要有。

> 沒加 `--layout SourceCode` 會得到舊格式 `.fx.yaml`,微軟已宣布淘汰(2026-12 查)。其他做法見 `docs/PORTING-POWERAPPS.zh-TW.md` 第 2 節。

## 第 5 步:push 上雲端

1. 開 GitHub Desktop,左側會列出所有變更。
2. 左下 Summary 填:`chore: 匯入 App 與 flow 現況`,按 **Commit to main**。
3. 按上方 **Push origin**。完成 —— Claude 現在讀得到你的程式碼了。

## 第 6 步:叫 Claude 接手

任何裝置開 claude.ai,新對話說:

> 打開 Foxfort89/postop-pain-situation-room,原始碼已 push,請照 DISCUSSION-LOG 與 PROFILE 盤點差異,然後開第一張票。

---

## 之後每輪循環(熟了以後 5 分鐘)

| 誰 | 做什麼 |
|---|---|
| 你 | (若你在 Studio 有改過)重新匯出 msapp → `pac canvas unpack … --layout SourceCode` → GitHub Desktop commit+push「這是現況」 |
| Claude | 改原始碼 → push + 附「匯入後要測什麼」 |
| 你 | GitHub Desktop 按 **Pull origin** → `pac canvas pack --sources app\src --msapp app\postop.msapp` → Studio「開啟」→「瀏覽」匯入 msapp → 存檔發佈到**測試環境** → 實測 → 回報結果 |

**規則**:Claude 修改期間不要同時在 Studio 改同一畫面;一輪結束再換手。

## 常見問題

- `pac` 說找不到指令 → 重開一個新的 cmd 視窗(安裝後舊視窗讀不到)。
- pack 後匯入報錯 → 把錯誤訊息截圖給 Claude,不要硬改。
- 忘記現在進行到哪 → 看 repo 的 commit 紀錄與 Issues,或直接問 Claude。
