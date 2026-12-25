# 術後疼痛戰情室 (Postop Pain Situation Room)

術後急性疼痛服務(APS)監測系統 — 術後 PCA 為主、神經阻斷(NB)為輔 — Microsoft Power Platform 解決方案的規劃、決策與示範版工作庫。

由「減痛分娩戰情室」(`Foxfort89/painless-situation-room`)的可重用框架衍生;族群差異全部收斂在 `docs/PROFILE.zh-TW.md`。

## 文件導覽

| 我想… | 看這份 |
|---|---|
| 開工前的規則與該讀什麼 | `CLAUDE.md` |
| 現在進行到哪 | `STATUS.md` |
| 已定案與繼承的架構決策 | `docs/DECISIONS.zh-TW.md` |
| 本案的設定檔(單位、分類、簡寫、KPI、分頁、推播…) | `docs/PROFILE.zh-TW.md` |
| 每一輪討論的結論與待答問題 | `docs/DISCUSSION-LOG.zh-TW.md` |
| 框架原文(十模組 + Profile 規格 + 示範版改造指南) | `docs/framework/pain-war-room-framework.md` |
| 縮寫與術語 | `docs/GLOSSARY.zh-TW.md` |
| 看示範版 | `demo/index.html`,線上 https://claude.ai/artifact/VN4JvskRS53wETKMLy2G1c |
| 開新 AI 對話接手 | `docs/prompts/session-prompts.zh-TW.md` |

## 目錄結構(規劃期)

| 資料夾 | 內容 |
|---|---|
| `docs/` | 規劃、決策、討論紀錄、框架、術語 |
| `docs/verified/` | 臨床數字查核紀錄(7 份;科部簽核前所有閾值仍 `[LP]`) |
| `demo/` | HTML 互動示範版 v2(`index.html`,假資料);線上版 https://claude.ai/artifact/VN4JvskRS53wETKMLy2G1c |
| `app/`、`flows/`、`data/`、`patient-form/` | App 建好後才出現(同母專案慣例) |

## 安全框架

本 repo 所有臨床參數與決策輔助內容僅供參考,正式導入前需經麻醉科部、APS、各當科與院方資安 / 個資單位審核;劑量、濃度與閾值以科部簽核版本為準。鴉片類 mg / mcg 級計算在配方濃度確認前一律停用。
