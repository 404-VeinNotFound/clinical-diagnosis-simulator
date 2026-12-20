# 架構規劃：靜態頁面 + JSON 病例資料

## 結論

病例資料改為 JSON 會比全部寫在單一 HTML 中更容易管理、擴充、review 與自動驗證。JSON 只負責病例內容；遊戲流程、計分與介面仍由程式碼負責。

建議採用可輸出純靜態網站的模組化架構。第一階段可先使用原生 ES modules，避免過早引入大型框架；若介面狀態與互動持續複雜化，再評估 Vite + TypeScript。無論採用哪一種，病例 JSON 與 schema 都可沿用。

## 建議目錄

```text
clinical-diagnosis-simulator/
├─ index.html
├─ src/
│  ├─ app.js
│  ├─ game-engine.js
│  ├─ scoring.js
│  ├─ case-loader.js
│  └─ styles.css
├─ data/
│  ├─ schema/
│  │  └─ case.schema.json
│  ├─ cases/
│  │  ├─ emergency/
│  │  ├─ family-medicine/
│  │  └─ inpatient/
│  ├─ case-index.json
│  └─ sources/
│     └─ source-registry.json
├─ scripts/
│  ├─ validate-cases.*
│  └─ build-case-index.*
├─ tests/
└─ docs/
```

## 病例檔案原則

- 一個病例一個 JSON 檔，方便 PR review、追蹤版本與指定審核者。
- 檔名使用穩定 ID，例如 `emergency/chest-pain-ami-001.json`。
- `case-index.json` 由 script 自動產生，不手動維護，避免漏登錄。
- 每個病例必須通過 `case.schema.json` 驗證。
- 病例內容與來源、授權、審核狀態分開記錄，但保留在同一病例檔中以便追溯。
- 靜態頁面透過 `fetch` 載入 case index，再依情境或難度載入病例；本機試玩需使用 local server 或 Muse sandbox，不能直接以 `file://` 開啟後讀取 JSON。

## 第一階段目標

架構完成後，先擴充至三種情境各 20 案、總計 60 案，作為開案基礎：

- 急診：20 案
- 家醫／門診：20 案
- 住院併發症：20 案

現有 18 案需先遷移至新版 schema，補上情境、難度、檢查項目、處置、去向、來源與審核狀態，不能只把舊資料原封不動搬進 JSON。

## 驗證項目

- JSON 格式與 schema
- 病例 ID 不重複
- 三種情境數量與來源地區比例
- 鑑別診斷、檢查與處置欄位完整
- 每個病例至少有一個可追溯來源
- 未完成臨床 review 的病例不得標記為正式發布

## 框架比較與建議

### 原生 ES modules + JSON

優點：

- 不需要 build step，檔案結構直觀
- Muse sandbox 與靜態部署都很容易
- 依賴少，短期改版速度快

缺點：

- 病例 schema、遊戲狀態與計分邏輯缺少型別檢查，欄位改名或漏填常到執行時才發現
- DOM 操作與狀態管理容易隨功能增加而互相耦合
- 測試、程式碼分割、CSS 建置與自動驗證需要自行拼裝

### Vite + TypeScript + JSON

優點：

- TypeScript 可在開發與 PR 階段檢查病例資料、遊戲狀態、計分與介面介面
- Vite 提供開發 server、build、程式碼分割與靜態輸出，仍可部署到 GitHub Pages、Cloudflare Pages、Netlify 或 Vercel
- 容易加入 Vitest、病例 schema 驗證、lint 與 CI
- 三種情境、60 至 120 案、動態病情、錯題複習與進度保存等功能擴充時，維護成本較低
- Tailwind 等 CSS 工具可正式建置，不必依賴 CDN

缺點：

- 需要 Node.js、套件安裝與 build step
- Muse sandbox 試玩前需先 build 或啟動 preview
- 初期設定與依賴管理比原生方案複雜

### 建議

本專案建議採用 **Vite + TypeScript + JSON**，但不急著導入 React 等大型 UI 框架。先以 TypeScript 模組化遊戲引擎、計分、病例載入與介面元件；病例維持一案一個 JSON，於 build／CI 階段驗證 schema、來源比例與審核狀態。最終輸出仍是純靜態網站。

Chiazhen 已於 2026-12-20 確認採用此架構，專案已完成第一階段遷移。
