# Case catalog

這裡保存 SWARM 搜尋與查證後選出的 600 案配額。它是病例化前的目錄，不是可直接遊玩或已完成人工醫學 review 的正式病例。

- `emergency.json`：現有 15 案 + 新主題 185 案 = 200 案
- `family-medicine.json`：現有 3 案 + 新主題 197 案 = 200 案
- `inpatient.json`：新主題 200 案

查證報告與分批實現計畫見 `docs/case-catalog/`。正式病例化時，每批只處理單一情境 25 案，補齊主題專屬來源、完整問診／檢查／檢驗、鑑別診斷、處置與 review 狀態後，才移入 `data/cases/` 並進入隨機題池。
