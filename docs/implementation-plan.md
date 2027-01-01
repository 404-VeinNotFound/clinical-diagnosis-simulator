# Implementation Plan and Goal

## Goal

建立一個供所有線上醫護人員日常刷題的臨床推理訓練工具，讓使用者利用零碎時間反覆練習：

1. 從未分化主訴或病情變化中辨認紅旗與不能漏掉的診斷
2. 形成並排序鑑別診斷
3. 決定下一步要問什麼、查什麼，以及哪些檢查不值得做
4. 做出初步處置、會診、追蹤與去向判斷
5. 依新資訊修正判斷，並從錯題中複習弱點

本地擴充 branch 目前急診 483 案、家醫／門診 484 案、住院併發症 483 案，總計 1450 案；擴充目標各 1050 案、總計 3150 案；每次開始與接診下一位病患時，都從所選情境中隨機出題，不能挑病患：

- 急診：483 → 1050 案
- 家醫／門診：484 → 1050 案
- 住院併發症：483 → 1050 案

病例來源限台灣、歐盟、日本、韓國、美國，主要來源比例 60/10/10/10/10。依 Chiazhen 指示不做真人人工審核，改由獨立 AI expert reviewer 使用 `clinical_expert_reviewer` skill 逐案審核。

## 目前狀態

- 已採用 Vite + TypeScript + JSON，輸出純靜態網站。
- 原型 18 案已由單檔 HTML 遷移為一案一 JSON。
- 目前病例分布（本地 branch）：急診 483 案、家醫／門診 484 案、住院併發症 483 案，總計 1450 案可玩。
- 目前 1450 案皆為 `ai-expert-reviewed`（AI 專家審核，非真人）。
- GitHub repo 已完成首次上傳至公開 repo `404-VeinNotFound/clinical-diagnosis-simulator` 的 `main`。
- GitHub Pages 已啟用：<https://404-veinnotfound.github.io/clinical-diagnosis-simulator/>。目前先以 `gh-pages` branch 發布已 build 的靜態版本，不能直接以 Jekyll 發布 `main` 根目錄原始碼；後續可再改為 GitHub Actions 自動 build。

## Milestone 1：框架基礎

- [x] Vite + TypeScript 專案
- [x] 一案一 JSON 的病例目錄
- [x] 病例 JSON schema 與範本
- [x] 病例驗證 script
- [x] 基本遊戲流程與計分模組
- [x] 單元測試、瀏覽器功能測試與 production build
- [x] GitHub repo 首次上傳
- [] CI：病例驗證、型別檢查、測試與 build

完成標準：新病例只需新增 JSON 並通過驗證，不需修改遊戲程式碼；每個 PR 都能產生 Muse sandbox 試玩版本。

## Milestone 2：新版玩法

- [] 移除、等直接提示
- [] 開始病例時先選前三名鑑別診斷與信心程度
- [] 檢驗改為選擇具體項目，顯示成本、等待時間與判讀限制
- [] 加入初步穩定、處置、會診、追蹤與 disposition 決策
- [] 急診與住院病例加入時間推進與病情變化
- [] 計分同時評估正確性、關鍵檢查、過度檢查、處置時機與安全性
- [] 防止中途切換模式取得額外積分
- [] 錯題間隔複習與弱點分析

完成標準：玩家不能只靠關鍵字或不做檢查猜答案取得高分；回饋能說明鑑別診斷為何被支持或排除。

## Milestone 3：擴充至每情境 200 案（總計 600 案）

- [x] 急診由 15 案擴充至 200 案
- [x] 家醫／門診由 3 案擴充至 200 案
- [x] 住院併發症由 0 案擴充至 200 案
- [x] 使用 SWARM 平行搜尋病例主題、查證來源與臨床內容，再分批實現
- [x] 每一案隨機出題，shuffle-bag 抽完一輪前不重複，且不能挑病患
- [x] 完成 600 案 AI expert review 與弱來源補強
- [] 每案補上主要來源、授權、證據類型與存取日期
- [] 主要來源比例達到台灣/歐盟/日本/韓國/美國 60/10/10/10/10
- [] 每案完成 AI expert review（pass/revise/reject）
- [] 加入非典型表現、不同年齡／性別、共病與干擾資訊

完成標準：三種情境各有 200 個可玩、可追溯、已 review 的病例，總計 600 案。

## Milestone 4：試玩與品質控制

- [] 每個 PR 提供 Muse sandbox
- [] Chiazhen 測試與 review 後才 merge
- [] 手機與桌面版面測試
- [] 病例難度與答對率校準
- [] 來源更新、錯誤回報與病例下架流程

## Milestone 5：部署評估

GitHub Pages 已啟用。目前部署使用 `gh-pages` branch 的已 build 靜態版本，後續可再改為 GitHub Actions + Vite `dist/`，每次上線後實際開啟公開網址驗證三情境各 200 案與基本遊戲流程；未經明確同意，不改用其他公開部署方式。

## 開發規則

1. 首次上傳 GitHub 後，後續變更一律開 branch 並建立 PR。
2. 每個 PR 都要提醒 Chiazhen 測試與 review。
3. 每次改版都要在 local repo 修改、上傳 PR branch，並提供對應版本的 Muse sandbox 試玩。
4. 未經 Chiazhen 明確同意，不啟用公開部署。

## 風險與控制

- **醫學正確性**：來源分級、指引優先、AI expert review、版本與更新日期。
- **版權與隱私**：不整段複製、不繞過存取限制、病例去識別化並重新合成。
- **病例同質化**：以主訴與情境規劃，同一疾病建立不同 presentation。
- **過度檢查誘因**：計分納入檢查價值、成本、時間與偽陽性。
- **範圍膨脹**：以 SWARM 分批完成 600 案與核心玩法，再評估帳號、排行榜或後端。

## License

本專案採用 GNU General Public License v3.0 only（GPL-3.0-only），完整條文見 repo 根目錄 `LICENSE`。

## Milestone 6：擴充至每情境 1050 案（總計 3150 案）

- [] 病例 manifest 與依情境／難度／專科 lazy loading
- [x] 既有 600 案依 L1–L4 重新分級並補 primary specialty
- [] 22 個專科軌道配額與窄科病例補齊
- [] 三情境分批擴充至各 400、600、800、1050 案
- [] 難度與專科篩選、自動升降級、篩選後隨機抽題
- [] 3150 案來源與 AI expert review、重複題、診斷洩漏與處置安全 QA

詳細配額、專科清單、時間估計與完成標準見 [`expansion-3000-plan.md`](expansion-3000-plan.md)。
