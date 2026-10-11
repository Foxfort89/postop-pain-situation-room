# PCA 配方與參數組套清單

> **用途**:`PcaRecipes`、`PcaPresets` SharePoint 清單的種子。
> **狀態**:配方為紙本**印刷值**(2026-10-11 轉錄),❓ 待使用者確認為現行版本;確認前 N-D12 閘控生效(App 只顯示 mL 與次數)。組套為候選,❓ 待使用者給標準清單與適用情境。

## 一、配方(PcaRecipes)

| 代碼 | 藥物 | 紙本印刷內容 | 濃度 | 總量 | 添加物 | 狀態 |
|---|---|---|---|---|---|---|
| `F` | Fentanyl | Fentanyl 2 mg + DHBP 5 mg + N/S 58 mL(標示 100 mL) | **20 mcg/mL**(1 mL = 20 mcg) | 100 mL | DHBP(droperidol)5 mg | ❓ 待確認 |
| `M` | Morphine | Morphine 100 mg + DHBP 5 mg + N/S 93 mL(標示 100 mL) | **1 mg/mL**(1 mL = 1 mg) | 100 mL | DHBP 5 mg | ❓ 待確認(總量標示請核) |
| `PCEA-?` | 硬膜外配方 | 紙本未印 | | | | 🕐 待提供 |

卡片顯示(全文,不用短碼):`Fentanyl 20 mcg/mL` / `Morphine 1 mg/mL`;趨勢圖方框短碼 `F20` / `M1`。

## 二、幫浦模式(PumpMode)

| 紙本勾選 | App 值 |
|---|---|
| Continuous Only | `CONT` |
| PCA + continuous | `PCA+CONT` |
| PCA Only | `PCA` |

## 三、參數組套候選(PcaPresets)

格式 `C/B/L/U` = continuous mL/h / bolus mL / lockout min / 4 h 上限 mL。

| 名稱 | C | B | L | U | 來源 | 適用情境 | 狀態 |
|---|---|---|---|---|---|---|---|
| `0/0.8/8/10` | 0 | 0.8 | 8 | 10 | 紙本觀察(起始) | ❓ | 候選 |
| `0.3/0.8/8/15` | 0.3 | 0.8 | 8 | 15 | 紙本觀察(調整後) | ❓ | 候選 |
| `0/1/8/12` | 0 | 1 | 8 | 12 | 使用者口述 | ❓ | 候選 |
| `0.5/1.2/8/14` | 0.5 | 1.2 | 8 | 14 | 使用者口述 | ❓ | 候選 |
| | | | | | | 體重 < 50 kg? 高齡? 大手術? | 🕐 待提供 |

規則:組套是**選單**不是計算;四欄可個別改,偏離組套走軟攔截 + 理由(D8);App 不依體重自動換算(N10)。

## 四、紙本「4 Hour Limit」格的填寫習慣

紙本沒有 lockout 欄,觀察到該格以「兩數/斜線」填寫(疑為 lockout / 上限)。❓ 請確認解讀;App 將 `L` 與 `U` 分成兩欄,避免歧義。
