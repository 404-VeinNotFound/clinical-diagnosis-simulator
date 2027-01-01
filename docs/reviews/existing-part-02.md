# 既有病例 AI 專家審核 — Part 02（60 案，retry）

- 審核日期：2026-12-31
- 審核方式：獨立 AI 專家審核角色（`clinical_expert_reviewer` skill），逐案檢查一致性、鑑別與 must-not-miss、洩漏、檢查、處置安全、來源對應與地區、難度／專科、重複性；revise 修正後重新審核。
- 誠實標示：本審核為 AI 專家審核，**不是真人醫師人工醫學審核**。通過者標記 `ai-expert-reviewed`（reviewedAt 2026-12-31）；reject 者維持 `needs-review`，不得視為已審核。
- 範圍：僅 `data/expansion/existing-review-02.json` 所列 60 案與本報告。來源替換僅使用 `data/source-catalog` 已驗證且與診斷／主題直接對應之條目（共 11 案：#3、#4、#9、#10、#14、#17、#18、#21、#23、#41、#45）；未憑記憶新增 URL。

## 彙總

| 項目 | 數量 |
|---|---:|
| 逐案審核 | 60 |
| 初審 revise（修正後複審） | 60 |
| 複審 pass（`ai-expert-reviewed`） | 36 |
| reject（維持 `needs-review`） | 24 |

Reject 原因集中於來源錯置／過泛，且 source-catalog 無直接對應條目可替換（#25 另與 #5 譫妄決策點實質重複）；臨床內容多數成立，換上直接來源後需重新審核，不得直接改標已審。難度修訂：L1→L2（#6、#20、#41、#45、#50）、L3→L2（#18、#21、#24、#31、#33、#35、#38、#48、#49、#53）、L4→L2（#25、#40）、L4→L3（#36、#39、#58、#59、#60）；legacy `difficulty` 已全批與 `difficultyLevel` 同步（L1=foundation、L2=intermediate、L3/L4=advanced）。專科 primary 修訂見逐案表。專案既有地區分類將 WHO／NICE 標為 `eu`，本批沿用（#58 原誤標 us 已更正 eu），建議後續統一地區分類定義。

## 逐案結果

| # | case id | 初審 | 難度／primary 專科（修訂後） | 主要問題與修正 | 來源判斷（修訂後） | 複審 |
|---:|---|---|---|---|---|---|
| 1 | `emergency-appendicitis-001` | revise | L1 / surgery | 原型佔位判讀／disposition、標題洩漏、must-not-miss 全 false；重寫判讀、處置、red flags，標題改症狀，PPU 標 must-not-miss | us：Guideline for the Diagnosis and Treatment of Appendicitis | **pass** |
| 2 | `emergency-catalog-acute-respiratory-failure-nmd` | revise | L3 / critical-care | REJECT：臨床成立（移除 initial 高碳酸洩漏）；來源 EPA 泛用，目錄無直接條目 | taiwan：2019 台灣急診醫學會可信賴專業活動(EPAs)第一版 | **reject** |
| 3 | `emergency-catalog-ards-sepsis-nonpneumonia` | revise | L2 / pulmonology | initial 影像洩漏移除、填充式 keyClue 更換；來源換目錄日本 ARDS 指引 | japan：ARDS Clinical Practice Guideline 2021 | **pass** |
| 4 | `emergency-catalog-cardiogenic-shock-mi` | revise | L3 / cardiology | 來源部門頁泛用，換目錄 ACC/AHA ACS 指引；去除重複 keyClue | us：ACC, AHA Issue New Acute Coronary Syndromes Guideline | **pass** |
| 5 | `emergency-catalog-delirium-uti-polypharmacy` | revise | L3 / family-medicine | primary 改 family-medicine、補 medication-safety；修正來源 URL 重複參數，譫妄頁直接對應 | taiwan：譫妄症 | **pass** |
| 6 | `emergency-catalog-em-gu-endo-010` | revise | L2 / nephrology | L1→L2（心電圖毒性）；次專科 neurology 改 critical-care；高血鉀來源直接對應 | taiwan：高血鉀症 | **pass** |
| 7 | `emergency-catalog-em-gu-endo-022` | revise | L2 / obstetrics-gynecology | 臨床與都卜勒不能排除之教學點成立；來源直接對應 | us：Adnexal torsion: a review of diagnosis and management strategies | **pass** |
| 8 | `emergency-catalog-em-inf-13` | revise | L2 / infectious-disease | 補 cardiology 次專科；來源感染性心內膜炎病例討論直接對應 | taiwan：以腰痛合併發燒表現之感染性心內膜炎病例討論 | **pass** |
| 9 | `emergency-catalog-em-inf-23` | revise | L3 / obstetrics-gynecology | primary 改 obstetrics-gynecology、移除 gastroenterology；來源換目錄日本敗血症指引 | japan：The Japanese Clinical Practice Guidelines for Management of Sepsis and Septic Shock 2024 | **pass** |
| 10 | `emergency-catalog-em-med-11` | revise | L2 / medication-safety | 來源新聞弱，換目錄韓國 metformin／CKD 共識 | korea：Metformin Treatment for Patients with Diabetes and Chronic Kidney Disease: A Korean Diabetes Association and Korean Society of Nephrology Consensus Statement | **pass** |
| 11 | `emergency-catalog-em-med-25` | revise | L2 / dermatology | 補 medication-safety 次專科；來源 AGEP 病例報告直接對應 | us：The Man of a Thousand Pustules: A Case About Acute Generalized Exanthematous Pustulosis | **pass** |
| 12 | `emergency-catalog-emerg-abd-gi-14` | revise | L2 / surgery | REJECT：primary 改 surgery；來源為地方新聞，目錄無扭轉條目 | taiwan：內視鏡治療乙狀結腸扭轉造成大腸阻塞 | **reject** |
| 13 | `emergency-catalog-epidural-hematoma-lucid` | revise | L2 / neurology | REJECT：臨床成立；來源頭部外傷護理指導不支持手術決策，目錄無條目 | taiwan：頭部外傷之護理指導 | **reject** |
| 14 | `emergency-catalog-herpes-zoster-ophthalmicus` | revise | L2 / ophthalmology | primary 改 ophthalmology、移除 critical-care；來源錯置，換目錄 CDC 帶狀皰疹 | us：Clinical Features of Shingles (Herpes Zoster) | **pass** |
| 15 | `emergency-catalog-intussusception` | revise | L2 / pediatrics | REJECT：臨床成立；來源部門服務頁泛用，目錄無腸套疊條目 | taiwan：臺大兒童醫院小兒外科醫療服務 | **reject** |
| 16 | `emergency-catalog-neurotoxic-snakebite` | revise | L3 / emergency | primary 改 emergency、次專科去 ophthalmology／surgery；CDC 毒蛇咬傷公告直接對應 | taiwan：清明連假民眾如至野外山區，請慎防毒蛇咬傷 | **pass** |
| 17 | `emergency-catalog-pelvic-fracture-hemorrhage` | revise | L4 / surgery | primary 改 surgery；來源部門頁泛用，換目錄歐洲創傷大出血指引；L4 成立 | eu：The European guideline on management of major bleeding and coagulopathy following trauma | **pass** |
| 18 | `emergency-catalog-schizophrenia-relapse-agitation` | revise | L2 / psychiatry | L3→L2；來源泛用，換目錄韓國思覺失調症藥物演算法 | korea：Korean Medication Algorithm for Schizophrenia 2019, Second Revision: Treatment of Psychotic Symptoms | **pass** |
| 19 | `emergency-catalog-suicide-attempt-overdose` | revise | L3 / psychiatry | 醫療穩定＋自殺風險評估成立；mhGAP 自傷模組直接對應（專案地區分類 eu） | eu：Module: Self-harm/suicide (mhGAP Training Manual) | **pass** |
| 20 | `emergency-dka-001` | revise | L2 / endocrinology | 原型佔位、標題洩漏、背景／用藥缺失；重寫判讀與處置（先查鉀、避免常規碳酸氫鈉），鑑別補敗血症 must-not-miss，L1→L2 | us：16. Diabetes Care in the Hospital: Standards of Care in Diabetes—2026 | **pass** |
| 21 | `family-medicine-catalog-acute-angle-closure-glaucoma` | revise | L2 / ophthalmology | L3→L2；來源眼科泛用頁，換目錄日本青光眼指引（急性隅角閉鎖） | japan：The Japan Glaucoma Society Guidelines for Glaucoma, 5th edition (Japanese PDF via Japanese Ophthalmological Society) | **pass** |
| 22 | `family-medicine-catalog-adult-health-check-metabolic` | revise | L1 / family-medicine | 主訴／initial 電報式文字補全，primary 改 family-medicine，白袍高血壓 must-not-miss 取消；成人預防保健直接對應 | taiwan：成人預防保健 | **pass** |
| 23 | `family-medicine-catalog-benzo-dependence-elderly` | revise | L3 / family-medicine | 來源跌倒部落格弱，換目錄日本高齡用藥／減藥指引 | japan：Guidance on Appropriate Medication for Elderly Patients (general) | **pass** |
| 24 | `family-medicine-catalog-cellulitis-leg` | revise | L2 / infectious-disease | L3→L2；蜂窩性組織炎來源直接對應 | taiwan：什麼是蜂窩性組織炎？ | **pass** |
| 25 | `family-medicine-catalog-delirium-elderly` | revise | L2 / family-medicine | REJECT：L4→L2、primary 改 family-medicine；來源失智 BPSD 錯置，且與 #5 決策點實質重複 | taiwan：失智症者的精神行為症狀與問題，只需吃藥就好了? | **reject** |
| 26 | `family-medicine-catalog-dry-eye-disease` | revise | L1 / ophthalmology | REJECT：移除 neurology 次專科；來源眼科泛用頁，目錄無乾眼條目 | taiwan：眼科門診-疾病與視力保健 | **reject** |
| 27 | `family-medicine-catalog-gad` | revise | L2 / psychiatry | REJECT：臨床成立；來源 WHO 新聞稿泛用，目錄無焦慮條目 | eu：WHO issues new and updated recommendations on treatment of mental, neurological and substance use conditions (mhGAP) | **reject** |
| 28 | `family-medicine-catalog-hepatitis-screening` | revise | L2 / family-medicine | 主訴／initial 電報式文字補全；成人預防保健支持 B/C 肝篩檢連結照護 | taiwan：成人預防保健 | **pass** |
| 29 | `family-medicine-catalog-htn-ckd-albuminuria` | revise | L2 / nephrology | 糖尿病腎病 must-not-miss 取消（共病非 must-not-miss）；台灣高血壓指引直接對應 | taiwan：2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension | **pass** |
| 30 | `family-medicine-catalog-influenza-seasonal` | revise | L1 / infectious-disease | REJECT：年齡收窄為成人；來源新型 A 型流感與季節性流感錯置，目錄無條目 | taiwan：新型 A 型流感臨床診療指引 | **reject** |
| 31 | `family-medicine-catalog-lipid-familial-hyperchol` | revise | L2 / endocrinology | REJECT：L3→L2、移除 gastroenterology；來源血脂衛教新聞，目錄僅泛用三高頁 | taiwan：中華民國血脂及動脈硬化學會攜手健保署 血脂衛教上架全民健保行動快易通 | **reject** |
| 32 | `family-medicine-catalog-migraine-no-aura-moh` | revise | L2 / neurology | 去除重複 keyClue；台灣偏頭痛指引對應 | taiwan：2022 Taiwan Guidelines for Acute Treatment of Migraine | **pass** |
| 33 | `family-medicine-catalog-orthostatic-hypotension` | revise | L2 / family-medicine | REJECT：L3→L2、sex 改 male（攝護腺敘述）、去除重複 keyClue；來源跌倒部落格不支持核心處置 | taiwan：避免老年跌倒與骨折：長者關節健康守則 | **reject** |
| 34 | `family-medicine-catalog-pain-neuropathic-diabetic` | revise | L2 / endocrinology | 糖尿病照護衛教（引 2024 指引）對應神經痛與足部照護 | taiwan：糖尿病衛教傳單（參考2024中華民國糖尿病照護指引） | **pass** |
| 35 | `family-medicine-catalog-postmenopausal-bleeding` | revise | L2 / obstetrics-gynecology | REJECT：L3→L2；來源五癌篩檢泛用，目錄無停經後出血條目 | taiwan：擴大推動五癌篩檢 攜手共創你我健康 | **reject** |
| 36 | `family-medicine-catalog-resp-aco-overlap` | revise | L3 / pulmonology | L4→L3、填充式 keyClue 更換；台灣氣喘指引支持氣喘成分與含 ICS 決策 | taiwan：台灣成人氣喘診療指引 | **pass** |
| 37 | `family-medicine-catalog-rotator-cuff` | revise | L2 / orthopedics | REJECT：五十肩 must-not-miss 取消；來源慢性疼痛泛用，目錄無肩部條目 | eu：Pain, chronic — Treatment summaries | **reject** |
| 38 | `family-medicine-catalog-scrub-typhus-eschar` | revise | L2 / infectious-disease | REJECT：L3→L2；來源登革熱／類鼻疽公告錯置，目錄無恙蟲病條目 | taiwan：山陀兒颱風後類鼻疽及登革熱等傳染病疫情風險上升，疾管署籲請臨床醫師提高警覺，加強通報 | **reject** |
| 39 | `family-medicine-catalog-thy-subclinical-hyper` | revise | L3 / endocrinology | L4→L3；甲狀腺機能異常來源直接對應 | taiwan：甲狀腺機能異常與藥物治療 | **pass** |
| 40 | `family-medicine-catalog-vertebral-fracture` | revise | L2 / orthopedics | L4→L2；骨質疏鬆來源直接對應 | taiwan：骨質疏鬆的診斷與治療 | **pass** |
| 41 | `inpatient-catalog-acute-heart-failure-fluid-overload` | revise | L2 / cardiology | L1→L2；來源學會指引索引泛用，換目錄日本急性／慢性心衰竭指引 | japan：JCS/JHFS 2021 Guideline Focused Update on Diagnosis and Treatment of Acute and Chronic Heart Failure | **pass** |
| 42 | `inpatient-catalog-antipsychotic-nms` | revise | L2 / medication-safety | REJECT：臨床成立；來源通報辦法泛用，目錄抗精神病藥條目不符 NMS | taiwan：藥品嚴重不良反應通報辦法 | **reject** |
| 43 | `inpatient-catalog-candidemia-postop` | revise | L2 / infectious-disease | REJECT：臨床成立；來源感染管制手冊泛用，目錄抗黴菌指引族群不符 | taiwan：抗生素管理與感染管制(IPCAS)指標執行手冊 | **reject** |
| 44 | `inpatient-catalog-cisplatin-nephro-oto` | revise | L2 / nephrology | cisplatin 仿單直接對應腎／耳毒性 | taiwan：益彼欣注射液 EPICIN INJECTION 藥品仿單 | **pass** |
| 45 | `inpatient-catalog-deep-ssi-fascial` | revise | L2 / surgery | L1→L2、填充式 keyClue 更換；來源 WHO 預防指引換目錄日本 SSI 預防／偵測／處置指引 | japan：The Japan Society for Surgical Infection: guidelines for the prevention, detection, and management of gastroenterological surgical site infection, 2018 | **pass** |
| 46 | `inpatient-catalog-dialysis-disequilibrium` | revise | L3 / nephrology | REJECT：臨床成立；來源共享決策表錯置，目錄透析指引不支持此症候群 | taiwan：末期腎臟疾病之治療模式選擇醫病共享決策輔助評估表 | **reject** |
| 47 | `inpatient-catalog-epidural-hematoma-anticoag` | revise | L3 / neurology | REJECT：臨床成立；來源肝素仿單不支持減壓決策，目錄無條目 | taiwan：扶桑肝素鈉注射劑藥品仿單 | **reject** |
| 48 | `inpatient-catalog-febrile-neutropenia` | revise | L2 / infectious-disease | L3→L2；ASCO/IDSA 發熱性嗜中性球低下指引直接對應 | us：Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy: ASCO and IDSA Clinical Practice Guideline Update | **pass** |
| 49 | `inpatient-catalog-hemothorax-post-thoracic` | revise | L2 / surgery | REJECT：L3→L2；來源食道癌術後照護錯置，目錄無血胸條目 | taiwan：食道癌術後照護 | **reject** |
| 50 | `inpatient-catalog-hypovolemic-diarrhea` | revise | L2 / critical-care | L1→L2、移除 ophthalmology 次專科；休克來源對應 | taiwan：其他重症：休克 | **pass** |
| 51 | `inpatient-catalog-low-rectal-leak-pelvic-abscess` | revise | L3 / surgery | REJECT：鑑別前列腺炎改骨盆血腫感染（sex=any 一致性）；來源手術介紹頁弱，目錄無吻合漏條目 | taiwan：達文西大腸直腸手術：骨盆腔深處微創治療與神經功能保護 | **reject** |
| 52 | `inpatient-catalog-necrotizing-soft-tissue-postop` | revise | L3 / surgery | REJECT：primary dermatology 改 surgery；來源 SSC 敗血症不直接支持清創決策 | eu：Surviving Sepsis Campaign Guidelines 2021 | **reject** |
| 53 | `inpatient-catalog-pancreatic-fistula` | revise | L2 / surgery | L3→L2；胰臟手術併發症來源對應胰瘻 | taiwan：胰臟癌手術病患需注意事項與常見併發症 | **pass** |
| 54 | `inpatient-catalog-picc-thrombosis` | revise | L2 / hematology-oncology | REJECT：primary 改 hematology-oncology；來源感染定義錯置，目錄 ASH 為 VTE 預防不支持治療 | taiwan：醫療照護相關感染監測定義 | **reject** |
| 55 | `inpatient-catalog-postop-fever-early-inflammatory` | revise | L1 / infectious-disease | REJECT：臨床成立；來源感染定義不支持非感染性發燒觀察決策 | taiwan：醫療照護相關感染監測定義 | **reject** |
| 56 | `inpatient-catalog-pressure-heel-deep` | revise | L2 / dermatology | primary 改 dermatology、補 surgery 次專科；壓力性損傷來源直接對應 | taiwan：壓力性損傷之護理指導 | **pass** |
| 57 | `inpatient-catalog-rituximab-hbv-reactivation` | revise | L2 / hematology-oncology | 移除 ophthalmology 次專科；rituximab 仿單對應 HBV 再活化 | taiwan：亞舍拉注射劑藥品仿單 | **pass** |
| 58 | `inpatient-catalog-sodium-correction-ods` | revise | L3 / neurology | REJECT：L4→L3、來源地區 us 更正 eu；NICE 輸液指引不直接支持 ODS，目錄無條目 | eu：Intravenous fluid therapy in adults in hospital: NICE Clinical Guidelines No. 174 | **reject** |
| 59 | `inpatient-catalog-tpn-line-sepsis-hyperglycemia` | revise | L3 / infectious-disease | L4→L3；台灣重症營養共識對應 TPN 併發症 | taiwan：2017 台灣成人重症營養臨床照護共識 | **pass** |
| 60 | `inpatient-catalog-urinary-leak-pelvic-surgery` | revise | L3 / surgery | REJECT：L4→L3；來源導尿管感染預防錯置，目錄無尿液滲漏條目 | taiwan：預防導尿管相關泌尿道感染組合式照護 | **reject** |

## 驗證

- 本批 60 案以 `data/schema/case.schema.json` 逐案驗證：0 schema 錯誤；狀態計數 `ai-expert-reviewed` 36、`needs-review` 24。
- 僅編輯清單所列 60 案與本報告；未更動其他批次檔案（工作區既有其他未提交變更不在本批範圍）。
