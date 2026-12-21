# Clinical Diagnosis Simulator：600 案分批實現計畫（SWARM）

> 依據：`verified-emergency.json` / `verified-family-medicine.json` / `verified-inpatient.json`
> 與三份查證報告（2026-12-20）。三場景主題配額皆 `readyForImplementation = true`，
> 但「主題入選」≠「可直接上線」：來源專屬性、難度校準、人工醫學 review 是每批的必修門檻。

## 1. 起點盤點

| 場景 | 目標 | 既有 | 新案 | 新案來源（台/全球） | 難度分布（新案） | 主要問題 |
|---|---|---|---|---|---|---|
| 急診 emergency | 200 | 15 | 185 | 148 / 37 | easy 5、medium 49、hard 114、expert 17 | 83 案共用 URL（急診醫學會 EPA PDF 被 15 案共用）；2 案 http、1 案 cochat.ai 二次摘要；既有 15 案 sources 為空；難度明顯偏難；精神（10）、眼耳鼻喉（18）為薄弱區不可再刪 |
| 家醫 family-medicine | 200 | 3 | 197 | 158 / 39 | easy 48、medium 85、hard 64 | 197 案僅 79 個不重複 URL，少數明顯錯配（bell-palsy→WHO 精神健康新聞、obesity-glp1→WHO 2013 手冊、knee-oa→防跌部落格）；36 個 URL 在 VM 抽查多回 000（疑 egress/防爬），須瀏覽器逐案複核；孕婦專屬僅 2 案；既有 3 案無來源 |
| 住院 inpatient | 200 | 0 | 200 | 160 / 40 | easy 11、medium 67、hard 107、expert 15 | 約 75 案共用總論型 URL（15 個 URL 各被 ≥4 案共用、部分不對題）；13 案 http（含裸 IP、舊期刊站）；年齡偏中高齡、性別多未定；35 案 keyClues 僅 2 條、1 案僅 1 條；同病名多案（CLABSI/CAUTI/困難梭菌/PE/壓傷/譫妄）須區隔 |
| **合計** | **600** | **18** | **582** | **466 / 116** | — | 補齊既有 18 案來源後須達 **480 / 120 = 80:20**（見 §7） |

補充研究（急診 abdomen-gi / infection / gu-endocrine / medication-safety 各 25 案）已併入
急診配額（各入選 19 案）；其自陳缺口（婦科/泌尿腹痛獨立案靠 gu-endocrine 支撐、
vancomycin 輸注反應、statin 橫紋肌溶解、抗膽鹼譫妄、顯影劑 AKI 未入選）列入
600 案完成後的擴充清單，不在本計畫內硬塞，以免破壞配額與比例。

現行程式面事實（`~/workspace/projects/clinical-diagnosis-simulator/`）：

- 一案一 JSON（`data/cases/<setting>/*.json`），schema 在 `data/schema/case.schema.json`，
  `scripts/validate-cases.mjs` 已驗 schema、id 唯一、場景計數、primary source 比例計數；
  但**尚未**驗：https、URL 共用、來源專屬性、review 狀態與抽題資格、難度分布、bundle 大小。
- schema 難度只有 `foundation / intermediate / advanced` 三級，研究檔是
  `easy / medium / hard / expert` 四級——實作前必須先定映射與校準規則（見 §5）。
- `src/cases.ts` 用 `import.meta.glob(..., { eager: true })` 把全部病例打進主 bundle；
  18 案 JSON 共 123 KB（約 6.8 KB/案），現 JS bundle 120 KB。600 案線性外推約
  **4.1 MB 原始 JSON、gzip 約 1.6 MB**，全量 eager 載入不可接受（見 §8）。
- 隨機出題目前是 `Math.random()` 在所選場景均勻抽一案，無不重複/同病名冷卻機制（見 §6）。

## 2. 分批原則與每批大小

**每批 = 一個 PR = 單一場景 25 案（台灣 20 / 全球 5）。**

理由：

- 25 案是人工醫學 review 與 Chiazhen 試玩可在一輪內看完的上限；再大，來源逐案
  換專屬指引的查證品質會先崩。
- 25 恰好讓每批比例精確 80:20，不必靠跨批找零（尾批例外，見下）。
- 單一場景 PR 讓 reviewer 專注同一臨床脈絡，分支衝突也最小；三場景可平行準備、
  依序合併。
- SWARM 內部分工自然切分：5 位病例作者 × 5 案，另加來源查證、臨床查證、整合各 1。

總批數：新案 582 案 → **24 個病例 PR**，外加 1 個 Batch 0 基礎建設 PR。

| 場景 | 新案 | 批次拆法 |
|---|---|---|
| emergency | 185 | 7 × 25 + 10（尾批） |
| family-medicine | 197 | 7 × 25 + 22（尾批） |
| inpatient | 200 | 8 × 25 |
| 合計 | 582 | 24 PR（其中 21 批滿 25 案、2 批尾批、1 批 inpatient 第 8 批） |

尾批比例以「累計達標」為準：emergency 尾批 10 案須 8 台 / 2 全球；
family-medicine 尾批 22 案須 18 台 / 4 全球（因新案總比例 158/39 本身微偏，
尾批吸收誤差）；inpatient 每批皆 20/5。任何一批若因來源替換改變 region，
必須在**同批內成對交換**另一案的來源 region，不得把誤差留給下一批。

## 3. 順序：輪次制、三場景均衡成長

Chiazhen 已定調三場景均衡擴充、隨機出題、不可選病人/重抽。採「輪次」推進：
每輪 3 個 PR（每場景一批 25 案），共 7 輪滿批 + 1 輪尾批。
三批可由 SWARM 平行準備（各自 branch），但**合併依序進行**，且每個 PR 合併前
都要提示 Chiazhen 測試與 review，並附與該 PR branch 一致的 Muse sandbox 試玩版
（既定工作流規則，不可跳過、不可直接推 main）。

輪內合併順序：**inpatient → family-medicine → emergency**。
理由：inpatient 目前 0 案（場景是空的）、family-medicine 僅 3 案、emergency 已有
15 案；先補最空的場景，玩家最早感受到三場景都「有題可抽」。

### Batch 0（基礎建設，先於所有病例批）

一個 PR，不新增病例，內容：

1. 既有 18 案補來源與 review：emergency 15 案補 **12 台 / 3 全球**、
   family-medicine 3 案補 **2 台 / 1 全球**，使三場景最終各達 160/40（見 §7）。
2. 擴充 `validate-cases.mjs` 驗證門檻（§5 自動化部分），CI 串 `validate:cases`、
   `test`、`build` 與 bundle 預算檢查。
3. 難度四級→三級映射與校準規則寫入 `docs/`，schema 視需要加欄位
   （`domain`、`typicality: typical|atypical`、`diagnosisFamily` 供同病名冷卻、
   `source.verifiedAt` 或沿用 `accessedAt`）。
4. 病例 lazy-load 架構（manifest + 逐案載入，§8）與 shuffle-bag 隨機（§6），
   以現有 18 案驗證行為不變（首頁選模式/場景、隨機病人、模式切換不換病人/AP/線索、
   看過普通模式選項失去專家倍率——既定遊戲規則全部保留並加迴歸測試）。
5. PR 模板：批次統計表（案數、比例、難度、must-not-miss 數、來源替換清單、
   review 簽核欄）。

Batch 0 是後面 24 批的地基；沒有它，每批都會重複手工檢查且 bundle 問題會在
約第 3 輪（>200 案）爆發。

### 每批選案分層（避免「先易後難」或「同領域塞滿一批」）

每批 25 案從該場景待實作池**分層抽樣**，不是照研究檔順序整段搬：

- **領域上限**：單一 domain/category 每批 ≤ 6 案。emergency 依
  cardio-neuro 52 / trauma-special 57 / abdomen-gi 19 / infection 19 /
  gu-endocrine 19 / medication-safety 19 的總量比例分配到各批；
  family-medicine 各 domain 總量 ≤ 8，自然分散；inpatient 依
  postop 61 / deterioration 68 / drug-device 71 三軸均衡。
- **must-not-miss 約 1/3**（inpatient 總量 74/200、family-medicine 已標 30 案、
  emergency 以查證報告清單為準），每批都含，不集中在某一「地獄批」。
- **難度混合**：每批同時含 foundation/intermediate/advanced（目標分布見 §5），
  第一輪各批刻意以典型表現為主、advanced 佔比略低，先驗證模板與 review 流程；
  非典型/mimic 案（emergency 22 案、inpatient 目標 20–30%）從第 2 輪起穩定混入。
- **來源旗標案分散**：帶 `verificationFlags`（URL 共用/http/二次摘要）的案子
  每批都排入一部分，第一輪就包含最嚴重的（EPA PDF 共用案、cochat 案、
  bell-palsy 等錯配案、inpatient http 案），及早驗證「換專屬來源」流程的成本，
  不要把爛來源全留到最後一批才發現換不掉。
- **人口學分散**：每批固定年齡/性別（不再留「男女皆可」未定）；inpatient 主動
  壓低高齡佔比、性別約 1:1、適度加入年輕成人（藥物反應、化療、產後）；
  emergency 保住兒科/新生兒（12）與孕產（10）、精神（10）、眼耳鼻喉（18）配額；
  family-medicine 孕婦僅 2 案，婦科案鑑別中補妊娠警訊。
- **同病名多案分批**：CLABSI、CAUTI、困難梭菌、PE、壓傷、譫妄等同
  `diagnosisFamily` 的變體案不得同批，且主訴/場景/嚴重度角度須明確區隔。

## 4. 每批 SWARM 流水線

1. **選案（curator）**：依 §3 分層規則從 verified 池挑 25 案，輸出批次清單
   （id、region、難度初標、旗標），先驗比例 20/5 再開工。
2. **病例化（5 作者 × 5 案）**：研究骨架（主訴、keyClues、4 鑑別、essentialTests、
   initialManagement）擴寫成完整病例 JSON：固定人口學、生命徵象、病史/理學線索
   分層揭露、檢查結果與判讀、處置（含 avoid/redFlags/disposition）、解說、
   AP 成本。keyClues 不足 3 條者（inpatient 36 案）在此補足。
3. **來源查證（獨立查證員，非作者本人）**：逐案換/核專屬來源（§7），
   以瀏覽器實際開啟確認可達且主題相符（VM curl 回 000 不作失效證據）。
4. **臨床查證（獨立查證員）**：鑑別合理性、檢查方向、處置安全性、
   抗生素/劑量/閾值對專科指引、must-not-miss 鑑別是否在列、
   「危險延誤」型錯誤（該立即處置卻寫觀察）零容忍。
5. **整合與自動驗證**：跑 §5 全部自動門檻、bundle 預算、e2e 隨機抽題 smoke test；
   產出 sandbox 試玩版。
6. **人工醫學 review + Chiazhen 試玩**（§5），修正後才合併；
   合併後更新進度表（各場景已發佈案數、累計比例、剩餘旗標案）。

分支命名：`cases/<setting>-batch-<NN>`（如 `cases/inpatient-batch-01`）；
Batch 0 用 `chore/case-infra-batch-0`。一律 branch + PR，不直接推 main。

## 5. 驗證門檻與人工醫學 review

### 自動化門檻（CI 全綠才可進人工 review）

- Schema 驗證通過；id 全域唯一且符合命名；`setting` 與目錄一致。
- 每案 `sources` ≥ 1，primary source 為**主題專屬**：URL 不得與其他案共用，
  例外僅限同一指引確實涵蓋兩案且 ≤ 2 案共用、PR 內逐案說明理由；
  **禁止** http（全 https）、裸 IP、二次摘要站（如 cochat.ai）、
  總論型頁面充當專屬證據（EPA 公告、科別介紹、ESG 頁、指引列表頁）。
- 來源欄位完整：title / publisher / url / sourceRegion / evidenceType / accessedAt
  （查證日期為本批日期，不得沿用研究階段日期假裝已複核）。
- 批次與累計比例：本批 20/5（尾批依 §2）、累計朝 160/40/場景收斂，validator 輸出對照表。
- 臨床結構：鑑別 ≥ 4 且至少 1 個 `mustNotMiss: true`；essential 檢查 ≥ 1；
  keyClues ≥ 3；management 含 immediate + disposition；解說非空。
- 難度分布檢查：輸出本批與累計分布，偏離目標（下）時 PR 須說明。
- 重複偵測：diagnosis 英文名正規化後不得與已發佈案完全重複（同 family 變體須
  有不同 `diagnosisFamily` 角度標記）；主訴+診斷組合近重複警告。
- 遊戲迴歸：validate + unit + build + e2e（首頁→選場景/模式→隨機出題→
  模式切換不換病人→作答→結果）全過；bundle 預算（§8）未超標。

### 難度校準

研究四級映射到 schema 三級：`easy→foundation`、`medium→intermediate`、
`hard/expert→advanced`，但**不機械照搬**——emergency（hard+expert 131/185）與
inpatient（122/200）的「hard」多為時間關鍵而非知識難度，病例化時依
「線索特異性 + 鑑別接近程度 + AP 預算」重新校準，目標累計分布約：

- emergency / inpatient：foundation ~30、intermediate ~90、advanced ~80（含 expert 角度案）。
- family-medicine：維持現有偏易結構（easy 48 / medium 85 / hard 64）大致映射即可，
  不必硬湊 advanced。

普通模式提供選項本身就是降門檻機制；不要為降難度刪 must-not-miss 主題，
而是把部分 medium 案寫成典型表現、線索揭露分層（AP 成本分層）。

### 人工醫學 review（合併前必備，不可由作者自審代替）

- **100% 逐案 review**：must-not-miss 案、含抗生素/劑量/輸血/透析/化療處置的案、
  孕產與兒科案、程序/裝置相關案。檢查清單：診斷與線索一致性、鑑別完整性、
  檢查選擇與判讀、處置時序與安全性、劑量對指引、轉診/處置去向、解說正確性。
- **其餘案**：獨立臨床查證員全檢 + 人工抽查 ≥ 40%（每批至少 10 案），
  抽查發現系統性問題時該批全檢。
- **簽核記錄**：每案 `review.status` 由 `draft → needs-review → reviewed`，
  合併發佈時才 `published`，並填 `reviewers` 與 `reviewedAt`。
  只有 `published` 案進入隨機抽題池；未過 review 的案留在 branch 修正，
  不先合併再補（避免未審病例被抽到）。
- Chiazhen 每個 PR 試玩 + review 後才合併（既定規則）；PR 描述附批次統計表與
  已知取捨，方便她快速判斷，不必逐行讀 25 份 JSON。

## 6. 隨機出題

現況是場景內均勻 `Math.random()`，200 案/場景下單案重複率雖低，
但同病名變體連續出現、短期內重抽同一案的體感問題會浮現。Batch 0 改為：

- **Shuffle-bag（洗牌袋）**：每場景一袋，抽完才重洗；狀態存 localStorage，
  跨 session 不重複，直到該場景池抽完一輪。池只含 `published` 案。
- **同病名冷卻**：`diagnosisFamily` 相同者（如 PE 五種角度、CLABSI 兩型）
  在最近 20 抽內不重複出現；實作上洗牌時做間隔約束或抽取時跳過冷卻中案並遞補。
- **均勻不加權**：維持「隨機、不可選、不可重抽」的既定規則——不依難度/領域加權，
  分布均衡靠 §3 的池子組成而非抽題權重；模式（普通/專家）不影響抽到哪一案，
  切換模式不換病人（既定規則）。
- **可重現測試**：RNG 可注入 seed（僅供測試與 PR 試玩回報問題時重現，
  如 `?seed=` 限 dev/preview），正式環境不提供選案/重抽入口。
- 專家模式自由輸入的診斷清單隨池子長到 200/場景，靠 manifest 的診斷名搜尋
  （§8），不需載入全部病例內容。

## 7. 來源比例控制（80:20）

- **計數單位**：以每案 primary source（`sources[0]`）的 `sourceRegion` 計，
  與現行 validator 一致；次要來源不計比例，但高風險案（劑量/抗生素）建議加
  第二來源佐證，並在 PR 統計中另行揭露，避免用次要來源灌水或稀釋。
- **最終目標**：每場景 160 台 / 40 全球，總計 480 / 120。
  達成路徑已精確閉合：emergency 新案 148/37 + 既有 15 案補 12/3 = 160/40；
  family-medicine 新案 158/39 + 既有 3 案補 2/1 = 160/40；
  inpatient 160/40 已達標。故 Batch 0 補既有案來源時 region 配額不可隨意。
- **每批控制**：滿批 20/5；來源替換若改變 region，同批成對交換（§2）；
  validator 每批輸出「本批 / 累計 / 距 160-40 剩餘」三行，PR 模板必附。
- **品質分層**（台灣來源）：疾管署/國健署/食藥署、專科學會指引 > 醫學中心
  衛教/病例討論 > 診所衛教/新聞轉載。後兩者僅能支撐主題存在，
  抗生素選擇與劑量必須再以專科指引複核才寫入選項與回饋；
  全球來源優先 WHO / NICE / 國際學會指引 / PMC 同儕審查文獻，
  且注意版本時效（如 Tokyo Guidelines 2018 判準須連原文而非引用頁、
  WHO 2013 手冊類過時來源直接換掉）。
- **已知必換清單**（進第一輪各批處理）：急診 EPA PDF 共用 15 案、
  cochat.ai 腸繫膜缺血案、http 2 案（膽絞痛、感染性心內膜炎）；
  家醫 bell-palsy / obesity-glp1 / knee-oa 等錯配案與共用 URL 案；
  住院約 75 案總論型共用 URL、13 案 http。換不到專屬可信來源的案子
  **不上線**：回報並以排除池（emergency 75 案、family-medicine 43 案、
  inpatient 40 案）中同領域、同 region 的備案遞補，維持配額與比例。

## 8. Bundle 大小控制

現況 eager glob 全量打包；600 案外推約 4.1 MB 原始 JSON（gzip ~1.6 MB），
加上現有 JS/CSS 與 FontAwesome 字型，首屏載入會明顯劣化。Batch 0 改架構，
之後每批只增加資料、不增加首屏成本：

- **Manifest + 逐案 lazy load**：build 時由 `data/cases/**` 產生輕量 manifest
  （id、setting、difficulty、domain、diagnosisFamily、診斷中英文名——供專家模式
  搜尋與抽題），病例本體逐案動態載入（dynamic import 或 fetch 靜態 JSON，
  二選一在 Batch 0 定案；傾向 build 產生 `public/data/cases/<id>.json` + fetch，
  避免 600 個 JS chunk 的建置開銷，且單案可獨立快取）。
- **預算（CI 檢查，超標擋 PR）**：首屏 JS gzip ≤ 250 KB；manifest gzip ≤ 60 KB；
  單案 JSON ≤ 15 KB（現平均 6.8 KB，留擴寫空間）；每批 PR 附 bundle 報告
  （首屏大小變化應約為 0，僅 manifest 微增）。
- 資料來源仍以 repo 內一案一 JSON 為唯一真相，manifest 與 public 複本皆為
  build 產物，不手改、不進版控（或進版控但由 script 產生並驗證一致）。
- 暫不引入 service worker / 離線快取；若日後要做，逐案 JSON 的 URL 結構已相容。

## 9. 里程碑與完成定義

| 里程碑 | 內容 | 累計已發佈 |
|---|---|---|
| M0 | Batch 0：基礎建設 + 既有 18 案補來源/review | 18（emg 15 / fam 3 / inp 0） |
| M1 | 第 1 輪（3 PR × 25） | 93（40 / 28 / 25） |
| M2 | 第 2–4 輪 | 318（115 / 103 / 100） |
| M3 | 第 5–7 輪 | 543（190 / 178 / 175） |
| M4 | 尾批輪：emg 10 + fam 22 + inp 25 | **600（200 / 200 / 200）** |

完成定義（600 案全數）：三場景各 200 案 `published`；來源 480/120 且逐案專屬、
https、可達、查證日期齊全；難度累計分布達 §5 目標區間；隨機抽題 shuffle-bag +
同病名冷卻上線；首屏 bundle 在預算內；全部 PR 經 Chiazhen 試玩/review 合併，
無直接推 main；擴充缺口清單（§1）另行排期，不混入本目標。

## 10. 風險與對策

1. **來源替換成本被低估**（最大風險）：三場景共約 280+ 案需換/核專屬來源，
   家醫更達「197 案僅 79 個 URL」。對策：第一輪就排入最嚴重旗標案實測成本；
   換不到來源以排除池同 region 備案遞補；查證員與作者分離，避免自證。
2. **人工 review 產能**：24 批 × 25 案逐案簽核是主要瓶頸，SWARM 產出速度
   不等於合併速度。對策：批大小上限 25 不放大；PR 附統計表與抽查指引；
   平行準備、依序合併，review 佇列最多積壓 1 輪（3 PR），避免 branch 過期衝突。
3. **難度挫折感**：emergency/inpatient hard 偏重。對策：§5 校準 + 普通模式選項
   分層 + 第一輪典型案為主；試玩回饋若顯示過難，調 AP/線索而非刪題。
4. **同病名/近重複體感**：變體案與跨場景同診斷（如困難梭菌、PE、膽管炎
   在多場景出現）。對策：`diagnosisFamily` 冷卻、變體角度標記、跨場景同診斷
   須有場景特異的決策點（急診分流 vs 門診追蹤 vs 住院併發症處置）。
5. **臨床正確性與劑量風險**：衛教級來源撐不起劑量/抗生素細節。
   對策：§5 100% review 類別 + §7 品質分層；寫不準的劑量寧可寫原則與
   「依指引/會診」方向，不寫具體數字。
6. **Bundle 與載入**：若跳過 Batch 0 直接加案，約 200 案後首屏明顯變慢且
   改造要回頭改所有批次。對策：Batch 0 為硬前置，CI 預算擋 PR。
7. **比例漂移**：來源替換、遞補、尾批找零都可能讓 80:20 漂移。
   對策：同批成對交換、validator 累計對照、尾批吸收既知誤差（§2、§7）。
8. **薄弱區被稀釋**：精神、眼耳鼻喉、兒科、孕產案量少，隨機出現率低。
   對策：分層選案保配額、不得在遞補時被常見病擠掉；孕婦案不足以婦科案
   鑑別補妊娠警訊，擴充批次再補專屬案。
