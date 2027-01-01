# 臨床診斷模擬器 | Clinical Diagnosis Simulator

供所有線上醫護人員日常刷題、回味臨床推理，並練習「下一步要查什麼、往哪個方向想」的互動病例訓練工具。

**線上試玩：[https://404-veinnotfound.github.io/clinical-diagnosis-simulator/](https://404-veinnotfound.github.io/clinical-diagnosis-simulator/)**

## Goal

讓醫護人員利用零碎時間反覆練習：

- 辨認紅旗與不能漏掉的診斷
- 形成並排序鑑別診斷
- 選擇有價值的問診、理學檢查與檢驗
- 決定初步處置、會診、追蹤與去向
- 依新資訊修正判斷，並從錯題複習弱點

目前本地擴充 branch 已建立急診 483 案、家醫／門診 484 案、住院併發症 483 案，總計 1450 案，擴充目標為各 1050 案、總計 3150 案；每次開始與接診下一位病患時，都從所選情境中隨機出題，不能挑病患：

| 情境 | 目前 | 目標 |
| --- | ---: | ---: |
| 急診 | 483 | 1050 |
| 家醫／門診 | 484 | 1050 |
| 住院併發症 | 483 | 1050 |

完整目標、里程碑與完成標準見 [`docs/implementation-plan.md`](docs/implementation-plan.md)。下一階段目標為三情境各 1050 案、共 3150 案，並加入 L1–L4 難度分級與專科分流，見 [`docs/expansion-3000-plan.md`](docs/expansion-3000-plan.md)。

## 技術架構

本專案採用 **Vite + TypeScript + JSON**，最終輸出純靜態網站，不需要後端即可部署。

- 病例：一案一個 JSON，依情境存放在 `data/cases/`
- 病例格式：`data/schema/case.schema.json`
- 遊戲程式：`src/`
- 病例驗證：`scripts/validate-cases.mjs`
- 600 案查證目錄：`data/case-catalog/`，驗證指令為 `npm run validate:catalog`
- 原始單檔原型：`legacy/prototype.html`

架構說明見 [`docs/architecture.md`](docs/architecture.md)。

## 本機開發

需要 Node.js 與 npm。

```bash
npm install
npm run dev
```

其他指令：

```bash
npm run validate:cases
npm run validate:catalog
npm test
npm run test:e2e
npm run build
npm run preview
```

## 病例來源原則

正式病例必須來自可信、可追溯的來源，主要來源比例為：

- 台灣：60%
- 歐盟：10%
- 日本：10%
- 韓國：10%
- 美國：10%

來源優先採用政府、專科學會、國際指引與同儕審查文獻。爬蟲只蒐集 metadata 與臨床事實，不整段複製受版權保護內容；病例需去識別化、重新合成，並在進入最終病例池前完成 Chiazhen 指定的 AI expert review（`clinical_expert_reviewer` skill；非真人人工審核）。

詳細原則見 [`docs/source-and-crawler-policy.md`](docs/source-and-crawler-policy.md)。

## 開發與 Review 流程

1. 首次上傳 GitHub 後，後續變更一律開 branch 並建立 Pull Request。
2. 每個 PR 都要提醒 Chiazhen 進行測試與 review。
3. 每次改版都要提供與 PR branch 一致的 Muse sandbox 試玩版本。
4. 在 Chiazhen 測試與 review 前，不自行 merge。
5. 未經 Chiazhen 明確同意，不公開部署。

完整規則見 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

## 遊戲流程

- 首頁先選模式與場景，按下「開始接診」後才隨機安排病患，不能挑病患；每一案都重新隨機出題，並避免短期內重複最近病例。
- 一般／專家模式可隨時切換，包括診斷視窗內；切換不更換病患，也不重置 AP 或已收集線索。
- 若本案已看過一般模式的 5 個選項，再切換專家模式仍可作答，但不適用 1.5 倍積分，避免刷倍率。
- 場景在病例進行中鎖定，避免用切換場景重抽病患；下一案可在結果頁重新選擇場景。

## 目前狀態

- 已完成 Vite + TypeScript + JSON 框架遷移。
- 原型 18 案已遷移為 JSON；SWARM 另將 582 個查證目錄主題病例化，第一、二批各 425 案已加入，PR #4 branch 目前 1450 案可玩。
- 目前 1450 案皆已逐案通過獨立 AI expert reviewer 審核並標記 `ai-expert-reviewed`；此為 AI 專家審核，不宣稱真人人工審核。
- 查證目錄保存在 `data/case-catalog/`，可玩病例保存在 `data/cases/`。
- 隨機出題採 shuffle-bag：同一情境的病例抽完一輪前不重複。
- GitHub Pages 已啟用，公開網址為 <https://404-veinnotfound.github.io/clinical-diagnosis-simulator/>。目前先以 `gh-pages` branch 發布已 build 的靜態版本；不要直接以 Jekyll 發布 `main` 根目錄的原始 `index.html`。後續可再改為 GitHub Actions 自動 build Vite `dist/`。

## 重要聲明

本專案僅供教育與臨床推理練習，不取代臨床判斷、院內流程、最新指引或專科諮詢。病例內容在公開或教學使用前，應由相關臨床專業人員審核。

## License

本專案採用 [GNU General Public License v3.0 only](LICENSE)（GPL-3.0-only）授權。
