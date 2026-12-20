# 開發與 Review 規則

本專案由 Chiazhen 於 2026-12-20 訂定以下工作流程：

1. **首次上傳後，後續所有變更都要開 branch 並建立 Pull Request。**
   - 不直接把後續變更推到 `main`。
   - 每個 branch 聚焦於一個功能、修正或病例批次。

2. **每個 Pull Request 都要提醒 Chiazhen 進行測試與 review。**
   - PR 說明需列出變更內容、測試方式、已知限制與需要特別 review 的醫學內容。
   - 在 Chiazhen 完成測試與 review 前，不自行 merge。

3. **每次改版都要提供 Muse sandbox 試玩版本。**
   - 先在 local repo 完成修改並上傳 branch／建立 PR。
   - 同時在 Muse 介面提供對應版本的 sandbox，讓 Chiazhen 可以直接試玩。
   - 試玩版本應與 PR branch 的內容一致，並註明 PR 編號或 branch 名稱。

4. **暫時不部署公開網站。**
   - 未經 Chiazhen 明確同意，不啟用 GitHub Pages 或其他公開部署。
