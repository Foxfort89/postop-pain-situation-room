# 開工提示語範本(複製貼上即可)

> **用途**:在任何裝置、對任何模型開新對話時,貼上對應範本。範本已內建「該讀什麼、界線在哪、做完的定義」。

## A. 繼續逐模組討論(規劃期最常用)

```
打開 Foxfort89/postop-pain-situation-room。依序讀:CLAUDE.md、STATUS.md、
docs/DISCUSSION-LOG.zh-TW.md、docs/PROFILE.zh-TW.md。
我要繼續討論:[模組編號或主題],我的回答 / 資料如下:
[貼上回答、紙本表結構、配方清單…]
規則:條列問題與建議、標「建議」、由我決定;臨床數字不自行發明,標 [LP] 或 [待提供]。
結論寫進 DISCUSSION-LOG(新一輪),定案同步到 DECISIONS 與 PROFILE,然後 push。
```

## B. 定稿 Profile

```
打開 Foxfort89/postop-pain-situation-room。讀 CLAUDE.md、docs/DISCUSSION-LOG.zh-TW.md、
docs/PROFILE.zh-TW.md、docs/framework/pain-war-room-framework.md 第 3 節。
把 DISCUSSION-LOG 已定案(✅)的項目整理進 PROFILE,版本號 +0.1;
仍為 💡 / ❓ 的保留標記,不要自行決定。push 後列出還缺什麼。
```

## C. 建 HTML 示範版

```
打開 Foxfort89/postop-pain-situation-room。讀 CLAUDE.md、docs/PROFILE.zh-TW.md、
docs/framework/pain-war-room-framework.md 第 6 節(示範版改造指南 13 步)。
以母專案示範版為程式基底(Artifact read https://claude.ai/artifact/PgSc49YoGQ1C8rPkp7EjHS,
或母專案 repo demo/index.html),依 PROFILE 改造,另建新的 Artifact(不覆蓋原網址),
原始碼存到本 repo demo/index.html 並 push。全部假名假數據;濃度未確認前不出現 mg/mcg。
```

## D. 純討論 / 決策(不改碼)

```
打開 Foxfort89/postop-pain-situation-room,讀 CLAUDE.md 與 docs/DECISIONS.zh-TW.md。
我想討論:[主題]。
本次只討論不改碼。若結論推翻既有決策(含繼承自母專案者),
把該條標記為「重議中」並記錄新結論,等我確認後才生效。
```

## E. 新增 / 修改臨床參數

```
打開 Foxfort89/postop-pain-situation-room。讀 CLAUDE.md、docs/PROFILE.zh-TW.md、
docs/verified/(若尚未建立,一律 [LP])。
需求:[描述新參數或修改]。
規則:數字只能引用 verified/ 內的;引用不到的標 [LP] 並列入 DECISIONS 待決清單;
濃度未確認前不計算 mg/mcg;產出先更新文件,經我確認後才實作。
```

## F. 執行一張票(App 建好後)

```
打開 Foxfort89/postop-pain-situation-room。讀 CLAUDE.md、docs/DECISIONS.zh-TW.md、
docs/playbooks/ 內該票,以及涉及的實際原始碼。
只做這一張票,不要順手改其他東西。程式片段是示意,先 grep 實際命名再改。
做完:push + 給我「匯入後要測什麼」清單。遇到 CLAUDE.md「必須停」清單的情況就停下來問我。
```
