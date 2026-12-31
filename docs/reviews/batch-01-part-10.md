# Batch 01 Part 10 — AI Expert Review

審核日期：2026-12-31。審核者：AI expert reviewer（`clinical_expert_reviewer` skill，30年以上臨床與醫學教育經驗之AI專家角色）；**非真人醫師、非人工醫學審核**。通過病例狀態記錄為 `ai-expert-reviewed`。

範圍：全部42案（b01p10-01至b01p10-42）逐案審核，未抽查。逐案檢查病史/理學/生命徵象一致性、診斷線索、must-not-miss鑑別、檢查判讀、立即處置與disposition安全、藥物風險、來源地區（台灣/歐盟/日本/韓國/美國）與對應性、難度與專科標記、與同批病例之決策點區隔。高風險案（中風、敗血性休克、兒童休克、心搏停止、產科急症、藥物毒性、L4）以對應專科視角複審。

## 彙總

- 初審 pass：11案
- 初審 revise：31案（全數已依下列事項修正並重審通過）
- reject：0案（無診斷不成立、處置不安全至不可修正、或與既有病例實質重複者；來源錯置/過泛者以更換直接對應來源修正，未為湊數放行）
- 最終：42案全數 `ai-expert-reviewed`
- 修正後難度分布：L1 7、L2 19、L3 14、L4 2（L4保留b01p10-25、b01p10-26，皆有處置衝突/高風險決策，非僅罕見）
- 主要修正類型：難度標記16案、來源更換18案、臨床精確性/安全性修正（leucovorin用詞、SSRI明示與急診disposition、心衰竭急診disposition、尿毒性心包膜炎時序定義、EEG判讀標準、孕週明示、重複專科/會診欄位）
- 驗證：`node scripts/validate-cases.mjs` 對本批42案無錯誤（全域驗證另有2案b01p07 schema錯誤，屬其他批次，非本批範圍，未更動）

## 逐案清單

| Case | Setting / 難度 / 主專科 | 初審 | 主要問題與必須修正事項（修正後重審結果） | 來源判斷 |
|---|---|---|---|---|
| b01p10-01-neutropenic-fever-hemoptysis | emergency / L3 / hematology-oncology | revise→修正後pass | 難度L2→L3：侵襲性黴菌與毛黴菌鑑別、取樣出血風險屬進階決策；其餘線索、處置與台灣來源對應 | 2016 guideline strategies for the use of antifungal agents in patients with hematological malignancies or hematopoietic stem cell transplantation recipients in Taiwan（taiwan） |
| b01p10-02-central-blur-diabetes | family-medicine / L2 / ophthalmology | pass | 中央模糊變形、OCT積液與糖尿病病程一致；鑑別含視網膜靜脈阻塞，轉介與全身風險管理安全 | Guidelines for the Management of Diabetic Macular Edema by EURETINA（eu） |
| b01p10-03-sudden-weakness-speech | emergency / L2 / emergency | pass | 突發偏癱臉歪語言障礙、最後正常時間、血糖與CT排除出血、再灌流評估完整；台灣指引對應 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引（taiwan） |
| b01p10-04-ra-mtx-breathlessness | inpatient / L3 / rheumatology | revise→修正後pass | 難度L2→L3：MTX肺炎與感染、RA-ILD、心衰竭、PE鑑別及停藥/類固醇時機屬進階決策 | Japan College of Rheumatology guidance for the use of methotrexate in patients with rheumatoid arthritis（japan） |
| b01p10-05-widespread-red-skin | inpatient / L2 / dermatology | revise→修正後pass | 來源為corrigendum目錄頁、與紅皮症處置對應弱→換法國皮膚科專家共識（涵蓋紅皮症型乾癬全身治療）；臨床內容本身一致 | Treatment of moderate-to-severe psoriasis in adults: An expert consensus statement using a Delphi method to produce a decision-making algorithm（eu） |
| b01p10-06-mtx-mouth-ulcer-bleeding | emergency / L3 / rheumatology | revise→修正後pass | 救援治療用詞不精確→明示亞葉酸（leucovorin）救援而非一般葉酸；停藥、感染/出血防護與用藥重整安全 | Japan College of Rheumatology guidance for the use of methotrexate in patients with rheumatoid arthritis（japan） |
| b01p10-07-groin-pain-after-fall | family-medicine / L2 / orthopedics | revise→修正後pass | 難度L3→L2：跌倒後鼠蹊痛無法負重為典型髖骨折決策，無L3複雜交互作用 | The development of Taiwan Fracture Liaison Service network（taiwan） |
| b01p10-08-nocturia-weak-stream | family-medicine / L1 / urology | pass | 典型LUTS、餘尿增加，排除感染/血尿/腎損傷，PSA共享決策正確 | Surgical Management of Lower Urinary Tract Symptoms Attributed to Benign Prostatic Hyperplasia: AUA Guideline（us） |
| b01p10-09-palpitations-tremor-weight-loss | family-medicine / L2 / endocrinology | pass | 甲亢症狀、瀰漫腫大、TRAb陽性一致；治療前血球肝功能與不良反應衛教完整 | The Current Status of Hyperthyroidism in Korea（korea） |
| b01p10-10-copd-drowsy-breathlessness | emergency / L3 / pulmonology | pass | COPD惡化合併高碳酸血症線索完整；受控氧氣、NIV評估與避免鎮靜正確 | Management of COPD Exacerbations: a European Respiratory Society/American Thoracic Society Guideline（eu） |
| b01p10-11-positive-igra-before-biologic | inpatient / L2 / infectious-disease | revise→修正後pass | 難度L3→L2：IGRA陽性、無活動症狀、影像無活動病灶之LTBI判讀為標準流程 | Diagnosis and Treatment of Latent Tuberculosis Infection in Adults in South Korea（korea） |
| b01p10-12-icu-hypoxemia-pneumonia | inpatient / L3 / critical-care | pass | 肺炎後雙側浸潤、嚴重低血氧、非心因性，肺保護通氣/保守體液/俯臥評估符合現行原則；來源為直接對應之ARDS指引 | Clinical Practice Guideline of Acute Respiratory Distress Syndrome（korea） |
| b01p10-13-orthopnea-edema-clinic | family-medicine / L2 / cardiology | revise→修正後pass | SpO2 93-97%合併端坐呼吸，disposition過於彈性→改當日轉急診評估利尿治療，不留門診觀察選項 | JCS/JHFS 2021 Guideline Focused Update on Diagnosis and Treatment of Acute and Chronic Heart Failure（japan） |
| b01p10-14-painful-swollen-replaced-knee | inpatient / L3 / orthopedics | revise→修正後pass | 難度L4→L3（典型PJI、無處置衝突達L4）；來源為人工關節裝置共識書目錄頁→換INFORM實證指引 | Development of evidence-based guidelines for the treatment and management of periprosthetic hip infection（eu） |
| b01p10-15-symmetric-small-joint-swelling | family-medicine / L2 / rheumatology | revise→修正後pass | 難度L3→L2：對稱小關節滑膜炎、長晨僵、anti-CCP陽性為標準早期RA判讀 | 2024 Update of the Japan College of Rheumatology Clinical Practice Guidelines for the Management of Rheumatoid Arthritis（japan） |
| b01p10-16-ra-flare-inpatient | inpatient / L2 / rheumatology | revise→修正後pass | 難度L1→L2：免疫調節治療中需先排除化膿性關節炎再調整治療，非基礎題 | Drug treatment algorithm and recommendations from the 2020 update of the Japan College of Rheumatology clinical practice guidelines for rheumatoid arthritis（japan） |
| b01p10-17-fever-hypotension-confusion | emergency / L3 / critical-care | pass | 感染源、低血壓、器官灌流不足與乳酸上升符合敗血性休克；培養後儘早抗菌、灌流支持與感染源控制正確；2026 SSC來源經查證存在 | The 2026 Surviving Sepsis Campaign Guidelines（eu） |
| b01p10-18-watery-diarrhea-after-antibiotics | emergency / L2 / infectious-disease | revise→修正後pass | secondarySpecialties與primary重複→去除重複；來源為ESCMID指引清單頁→換2021 ESCMID困難梭菌治療指引 | European Society of Clinical Microbiology and Infectious Diseases: 2021 update on the treatment guidance document for Clostridioides difficile infection in adults（eu） |
| b01p10-19-collapsed-no-pulse | emergency / L1 / emergency | revise→修正後pass | 來源僅談AED設置、未支持CPR流程→換ERC 2021成人基本救命術指引；臨床處置本身正確 | European Resuscitation Council Guidelines 2021: Basic Life Support（eu） |
| b01p10-20-post-rosc-hypotension | emergency / L3 / emergency | revise→修正後pass | 來源為2015韓國ACLS指引過舊→換ERC/ESICM 2025復甦後照護指引；灌流、冠脈評估與避免過早神經預後正確 | European Resuscitation Council and European Society of Intensive Care Medicine Guidelines 2025: Post-Resuscitation Care（eu） |
| b01p10-21-fall-sedative-anticholinergic | family-medicine / L3 / medication-safety | revise→修正後pass | consultation重複列家醫科→改家醫科/臨床藥學/復健科；減停藥與跌倒評估安全 | Potentially inappropriate medication use, polypharmacy, and falls among hospitalized patients（taiwan） |
| b01p10-22-duplicate-nsaid-black-stool | family-medicine / L2 / medication-safety | revise→修正後pass | 抗憂鬱藥未明示類別→標明SSRI以成立交互作用線索；黑便頭暈心跳快血紅素下降，disposition改當日轉急診；來源換上消化道出血評估文獻（NSAID+SSRI風險） | Upper Gastrointestinal Bleeding in Adults: Evaluation and Management（us） |
| b01p10-23-fever-muscle-pain-rash | emergency / L1 / infectious-disease | revise→修正後pass | 來源為傳染病手冊目錄頁→換台灣CDC登革熱病例定義（臨床條件與警示徵象直接對應） | 登革熱（Dengue Fever）病例定義（taiwan） |
| b01p10-24-child-fever-mottled-skin | emergency / L3 / critical-care | revise→修正後pass | 難度L4→L3（典型兒童敗血性休克、高風險但無L4處置衝突）；來源僅談procalcitonin→換SSC 2026兒童敗血症指引 | Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026（us） |
| b01p10-25-missed-dialysis-chest-pain | inpatient / L4 / nephrology | revise→修正後pass | 長期透析者應稱透析相關心包膜炎，尿毒性定義為透析前/開始後8週內→病史改近期開始透析並漏診，使診斷成立；來源換尿毒性心包膜炎直接文獻；L4保留（ACS/填塞/抗凝血與透析決策衝突） | When should pharmacologic therapies be used for uremic pericarditis?（us） |
| b01p10-26-hf-ckd-high-potassium | family-medicine / L4 / nephrology | pass | 心腎交互惡化、高血鉀限制GDMT、利尿與灌流平衡屬L4處置衝突；2026 TSOC/TSN共識經查證存在且直接對應 | 2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II（taiwan） |
| b01p10-27-decreased-need-for-sleep | family-medicine / L2 / psychiatry | pass | 睡眠需求減少、誇大、衝動消費與既往憂鬱符合躁症；安全評估與排除甲亢/物質完整 | Practice Guidelines for Bipolar Disorder by the Japanese Society of Mood Disorders（japan） |
| b01p10-28-icu-aki-high-potassium | inpatient / L3 / critical-care | revise→修正後pass | 難度L1→L3：嚴重AKI合併高血鉀心電圖變化、CRRT評估非基礎題 | Korean Society of Nephrology 2025 Evidence-Based Clinical Practice Guideline for Continuous Kidney Replacement Therapy（korea） |
| b01p10-29-wheeze-chest-tightness | emergency / L2 / pulmonology | revise→修正後pass | 難度L1→L2：說話斷續、SpO2 89-94%屬中重度急性發作需進階評估 | Summary of Korean Asthma Guideline（korea） |
| b01p10-30-child-night-cough-wheeze | family-medicine / L2 / pediatrics | revise→修正後pass | 來源為學會出版品清單頁→換2023台灣兒童氣喘診療指引全文 | 2023台灣兒童氣喘診療指引（taiwan） |
| b01p10-31-missed-vaccines-visit | family-medicine / L1 / pediatrics | pass | 補種前紀錄核對、禁忌評估、留觀與後續預約正確；台灣CDC時程對應 | Childhood Immunization Schedule in Taiwan（taiwan） |
| b01p10-32-fluctuating-unresponsiveness-dementia | inpatient / L3 / neurology | revise→修正後pass | 難度L2→L3；EEG僅寫癲癇樣放電不足以診斷非抽搐性發作→改符合判讀標準之節律性放電伴臨床相關性並註明單一放電不足；來源換Salzburg共識標準（原為單一病例報告） | Salzburg Consensus Criteria for Non-Convulsive Status Epilepticus--approach to clinical application（eu） |
| b01p10-33-painful-red-eye-diabetes | inpatient / L3 / ophthalmology | revise→修正後pass | 來源為2012手術論文、不支持整體處置→換AAO新生血管性青光眼診斷與處置；降眼壓加處理視網膜缺血正確 | Diagnosis and Management of Neovascular Glaucoma（us） |
| b01p10-34-sneezing-itchy-nose | family-medicine / L1 / ent | revise→修正後pass | 難度L2→L1（典型過敏性鼻炎）；來源為頭頸癌與過敏性鼻炎關聯研究、與處置無關→換日本過敏性鼻炎指引2020 | Japanese guidelines for allergic rhinitis 2020（japan） |
| b01p10-35-thirst-polyuria-fatigue | family-medicine / L1 / endocrinology | revise→修正後pass | 難度L2→L1（典型三多症狀加血糖/HbA1c上升）；來源為醫院衛教頁→換ADA Standards of Care 2026診斷章節 | 2. Diagnosis and Classification of Diabetes: Standards of Care in Diabetes—2026（us） |
| b01p10-36-pain-migration-right-lower-abdomen | emergency / L2 / surgery | revise→修正後pass | 來源僅談抗生素 regimen 之統合分析→換WSES Jerusalem闌尾炎指引2020；禁食、抗菌、外科評估與排除婦科急症正確 | Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines（eu） |
| b01p10-37-unilateral-ear-fullness-adult | family-medicine / L2 / ent | pass | 成人單側中耳積液、血涕、頸淋巴結腫大為鼻咽癌must-not-miss；內視鏡加切片關鍵；台灣直接對應文獻 | Early Recognition of Nasopharyngeal Cancer in Adults with Only Otitis Media with Effusion（taiwan） |
| b01p10-38-itchy-flexural-rash | family-medicine / L1 / dermatology | revise→修正後pass | 難度L2→L1（典型屈側濕疹）；來源為2009指引過舊→換日本異位性皮膚炎指引2024 | Executive summary: Japanese guidelines for atopic dermatitis (ADGL) 2024（japan） |
| b01p10-39-paranoia-hearing-voices | emergency / L2 / psychiatry | revise→修正後pass | 來源為EPA指引清單頁→換日本思覺失調症藥物治療指引2022；安全評估與排除譫妄/物質正確 | Guideline for pharmacological treatment of schizophrenia 2022（japan） |
| b01p10-40-uremic-nausea-itching | inpatient / L3 / nephrology | revise→修正後pass | 難度L4→L3（尿毒症狀與透析共享決策為進階但無L4衝突）；來源標題過泛→明示慢性腎臟病與腎臟替代療法內容 | 護腎知識：慢性腎臟病與腎臟替代療法（taiwan） |
| b01p10-41-patchy-hair-loss | family-medicine / L2 / dermatology | revise→修正後pass | 難度L3→L2：圓形光滑掉髮斑加驚嘆號髮為標準判讀，鑑別頭癬/疤痕性掉髮 | Taiwanese Dermatological Association consensus on the diagnosis and management of alopecia areata（taiwan） |
| b01p10-42-pregnancy-acute-pelvic-pain | emergency / L2 / obstetrics-gynecology | revise→修正後pass | 來源為子宮頸癌與懷孕、與卵巢扭轉無關→換懷孕卵巢扭轉手術文獻；孕週未明示使胎兒監測含糊→明示第二孕期與胎心音評估 | Surgical intervention for maternal ovarian torsion in pregnancy（taiwan） |

## Reject 報告

本批無 reject。初審發現之問題皆屬可修正之難度標記、來源對應或臨床用詞/disposition精確性，未發現診斷不成立、不可修正之不安全處置、不可信且無替代之來源，或僅換年齡/性別/數字之實質重複病例（同主題案如RA四案、氣喘兩案、心衰竭兩案、敗血症成人/兒童、心搏停止與復甦後照護，決策點皆不同）。
