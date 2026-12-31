# Reject 修正與 AI 專家複審 — reject-fix-1（12 案）

- 審核日期：2026-12-31
- 範圍：僅 `data/expansion/reject-fix-1.json` 所列 12 案與本報告；未更動其他檔案。
- 方法：依 `clinical_expert_reviewer` skill 逐案檢查一致性、鑑別與 must-not-miss、洩漏、檢查、處置安全、來源直接對應與地區、難度／專科、重複性。原 reject 主因為來源錯置／過泛；本次上網查證直接可信來源（URL 均抄自搜尋／開啟結果），優先保留原 `sourceRegion`（原 12 案皆 taiwan），台灣無直接對應來源者才改 EU／US 並註明理由。修正後獨立複審。
- 誠實標示：本審核為 AI 專家審核角色，**不是真人醫師人工醫學審核**。通過者標記 `ai-expert-reviewed`（reviewedAt 2026-12-31），review notes 明載非真人審核。
- 譫妄重複案：本清單 12 案中無譫妄案例，無需區分決策點或 reject。

## 彙總

| 項目 | 數量 |
|---|---:|
| 逐案修正＋複審 | 12 |
| 複審 pass（`ai-expert-reviewed`） | 12 |
| reject（維持 `needs-review`） | 0 |
| 保留 taiwan 為第一來源 | 9 |
| 改 EU／US（台灣無直接來源） | 3（術後出血性休克 EU、低位直腸吻合漏 US、PICC 血栓 US） |

難度／primary 專科經複審均維持原標記（L1–L3 分布合理，無 L4 濫標）。

## 逐案結果

| # | case id | 難度／專科 | 主要修正 | 來源判斷（修正後） | 複審 |
|---:|---|---|---|---|---|
| 1 | `emergency-catalog-acute-respiratory-failure-nmd` | L3 / critical-care | 鑑別由 COPD／氣喘／心衰竭改為重症肌無力危象、脊髓壓迫／脊髓炎、吸入性肺炎、電解質無力（must-not-miss 標記修正）；球部功能差／高碳酸時及早插管、NIV 僅限能保護氣道者；補 IVIG／血漿置換會診與自主神經監測；腰穿結果具體化 | taiwan：認識格林-巴利症候群（臺大醫院健康電子報 2024-11）— 直接對應腹瀉後上升無力、反射減弱、呼吸衰竭、蛋白細胞分離與免疫治療 | **pass** |
| 2 | `emergency-catalog-intussusception` | L2 / pediatrics | 糞便檢查改 `not-recommended`（不延誤影像）；補止痛輸液、缺血／穿孔／腹膜炎時抗生素＋手術且不做灌腸復位；鑑別理由具體化 | taiwan：陣發尖叫哭鬧的幼兒～小兒腸套疊（長庚醫訊）— 直接支持間歇哭鬧、腫塊、果醬便、超音波標靶像與灌腸復位／手術決策 | **pass** |
| 3 | `family-medicine-catalog-dry-eye-disease` | L1 / ophthalmology | 無全身症狀時自體免疫抽血改 `not-recommended`；Schirmer 結果改為依眼科評估；鑑別理由具體化 | taiwan：台灣乾眼症診斷及治療指引（台灣白內障及屈光手術醫學會）— 直接對應淚膜不穩、染色、瞼板腺與分型治療 | **pass** |
| 4 | `family-medicine-catalog-infectious-mononucleosis-ebv` | L2 / infectious-disease | 脾臟超音波改 `optional`（非例行）；補 ampicillin／amoxicillin 皮疹不必然為青黴素過敏、活動限制至完全恢復 | taiwan：接吻病不上身（臺大醫院健康電子報）＋ us：About Infectious Mononucleosis (Mono)（CDC）— 後者直接支持非典型淋巴球、肝功能、避免 penicillin 類與接觸運動防脾破裂 | **pass** |
| 5 | `family-medicine-catalog-lipid-familial-hyperchol` | L2 / endocrinology | 補不等待基因結果即啟動高強度 statin、一等親篩檢、育齡懷孕用藥討論；鑑別理由具體化 | taiwan：家族性高膽固醇血症患者指南手冊（中華民國血脂及動脈硬化學會）— 直接支持 LDL-C >190 疑似 FH、黃色瘤、家族篩檢與 statin 治療 | **pass** |
| 6 | `family-medicine-catalog-rls` | L2 / neurology | 診斷準則由四項修正為五項（含排除模仿者）；補多巴胺促效劑 augmentation 警示與未查鐵不用藥；鑑別理由具體化 | taiwan：睡前老是腳麻…當心不寧腿症候群（新北市立聯合醫院）＋ eu：Restless legs syndrome abbreviated guidelines（德國神經／睡眠學會） | **pass** |
| 7 | `inpatient-catalog-antipsychotic-nms` | L2 / medication-safety | 腰穿限定疑腦膜炎且評估許可時；dantrolene／bromocriptine 證據有限僅專科評估；鑑別（血清素症候群陣攣／反射亢進等）具體化 | taiwan：Haloperidol 藥品仿單（衛福部食藥署）— 直接記載 NMS 僵硬、高燒、CK 上升、腎衰竭與立即停藥／降溫／補水 | **pass** |
| 8 | `inpatient-catalog-enterocutaneous-fistula` | L3 / surgery | 補齊鑑別理由（原缺 supporting/opposing）；白蛋白非單一營養指標；補 octreotide 非例行、不可取代感染控制與營養 | taiwan：照顧一位手術後併發腸皮膚瘻管之個案（志為護理）— 直接定義高排出量、皮膚保護、滲液量化與營養照護 | **pass** |
| 9 | `inpatient-catalog-hemorrhagic-postop` | L3 / critical-care | 補血小板／fibrinogen／鈣／體溫監測矯正、抗凝逆轉評估、不穩時不等待 CT、TXA 不由創傷／產後外推 | eu：ESAIC severe perioperative bleeding guidelines（第二版更新）— 原台灣腸胃道出血頁錯置，台灣無直接對應來源，故改歐盟指引 | **pass** |
| 10 | `inpatient-catalog-low-rectal-leak-pelvic-abscess` | L3 / surgery | 骨盆 MRI 改 `optional` 不延誤引流；補腹膜炎／敗血症／引流失敗手術門檻與造口功能確認；鑑別理由具體化 | us：Management of Acute Anastomotic Leaks（Clin Colon Rectal Surg, PMC）— 原台灣達文西手術介紹頁錯置，故改美國文獻；直接支持抗生素＋經皮引流 vs 手術轉流 | **pass** |
| 11 | `inpatient-catalog-picc-thrombosis` | L2 / hematology-oncology | 補齊鑑別理由；抗凝至少 3 個月且導管留置期間持續、不例行溶栓、導管保留／拔除條件（感染／功能異常／不再需要） | us：How I treat CVAD-related upper extremity DVT（Blood / ASH）— 原台灣感染監測定義錯置，故改美國文獻 | **pass** |
| 12 | `inpatient-catalog-urinary-catheter-obstruction-aki` | L1 / nephrology | `sex` 由 any 修正 male（攝護腺背景）；換管優先於強行沖洗、高鉀心電圖、阻塞後利尿與電解質監測、停腎毒性藥；補齊鑑別理由 | taiwan：超音波輔助和導引的基礎緊急處置（台灣急診醫學通訊）＋ us：Acute Kidney Injury: Diagnosis and Management（Am Fam Physician） | **pass** |

## 驗證

- `npm run validate:cases`：通過（全域 1025 案 schema 0 錯誤；本批 12 案皆 `ai-expert-reviewed`）。
- 僅編輯清單所列 12 個 case 檔與本報告；未 commit、未 push、未部署。
