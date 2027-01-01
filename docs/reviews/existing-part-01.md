# 既有病例 AI 專家審核 — Part 01（60 案）

- 審核日期：2026-12-31
- 審核方式：獨立 AI 專家審核角色（`clinical_expert_reviewer` skill），逐案檢查一致性、鑑別與 must-not-miss、洩漏、檢查、處置安全、來源對應與地區、難度／專科、重複性；revise 修正後重新審核。
- 誠實標示：本審核為 AI 專家審核，**不是真人醫師人工醫學審核**。通過者標記 `ai-expert-reviewed`（reviewedAt 2026-12-31）；reject 者維持 `needs-review`，不得視為已審核。
- 範圍：僅 `data/expansion/existing-review-01.json` 所列 60 案與本報告。

## 彙總

| 項目 | 數量 |
|---|---:|
| 逐案審核 | 60 |
| 初審 revise（修正後複審） | 60 |
| 複審 pass（`ai-expert-reviewed`） | 49 |
| reject（維持 `needs-review`） | 11 |

Reject 原因集中於來源錯置／過泛且本次無可查證的直接對應來源可替換（搜尋服務於查證中途限流，未憑記憶捏造 URL）；臨床內容多數成立，換上直接來源後需重新審核，不得直接改標已審。難度修訂：L3→L2（#4、#24、#30、#33、#38）、L4→L3（#16、#17、#40）、L1→L2（#12）、L2→L3（#8）；legacy `difficulty` 已與 `difficultyLevel` 同步。專科 primary 修訂見逐案表。專案既有地區分類將 NICE／英國指引標為 `eu`，本批沿用未改，建議後續統一地區分類定義。

## 逐案結果

| # | case id | 初審 | 難度／primary 專科（修訂後） | 主要問題與修正 | 來源判斷（修訂後） | 複審 |
|---:|---|---|---|---|---|---|
| 1 | `emergency-ami-001` | revise | L1 / cardiology | 原型判讀／disposition 佔位、must-not-miss 全 false、標題洩漏診斷；重寫判讀與再灌流處置、標題改症狀 | us：ACC, AHA Issue New Acute Coronary Syndromes Guideline (Press Release) | **pass** |
| 2 | `emergency-catalog-acute-pericarditis` | revise | L1 / cardiology | 臨床成立；去除重複 keyClues，來源為台灣醫院心包膜炎直接頁面 | taiwan：急性心包膜炎 | **pass** |
| 3 | `emergency-catalog-aortic-stenosis-exertional-syncope` | revise | L1 / cardiology | 來源為泛用 EPA 文件（共用 15 案）；換 ESC/EACTS 瓣膜指引 | eu：2025 ESC/EACTS Guidelines for the management of valvular heart disease | **pass** |
| 4 | `emergency-catalog-cardiac-tamponade` | revise | L2 / cardiology | primary 誤標 pulmonology、L3 過高、來源為心包膜炎頁；改 cardiology/L2、換 ESC 心包工具文件、補鎮靜正壓通氣警示 | eu：Acute Myocardial and Pericardial Syndromes — Clinical Decision Making Toolkit (Edition 2025) | **pass** |
| 5 | `emergency-catalog-croup-stridor` | revise | L1 / pediatrics | 年齡範圍含 0 歲與三歲敘述不一致；收窄為 1–6 歲，氣道鑑別與處置成立 | taiwan：兒童常見呼吸道疾病及處理 | **pass** |
| 6 | `emergency-catalog-em-gu-endo-009` | revise | L2 / endocrinology | 停經後女性但 sex=any；改 female，補容量未補足前避免 loop 利尿劑與雙磷酸鹽腎功能評估 | taiwan：副甲狀腺機能亢進之照護 | **pass** |
| 7 | `emergency-catalog-em-gu-endo-021` | revise | L2 / medication-safety | 藥物三聯＋脫水 AKI 成立；來源 NICE AKI 直接對應（專案地區分類 eu） | eu：Summary of NICE Guidelines: Acute kidney injury NG148 | **pass** |
| 8 | `emergency-catalog-em-inf-12` | revise | L3 / infectious-disease | L2 過低、primary 誤標 ophthalmology、診斷名「風險」與已確認眼內炎不一致；改 L3/infectious-disease 並修正診斷名 | taiwan：克雷伯氏肺炎桿菌肝膿瘍的全方位處理 | **pass** |
| 9 | `emergency-catalog-em-inf-22` | revise | L2 / infectious-disease | background 預設疑似感染；移除，補輸液心肺負荷評估 | eu：2022 exceptional surveillance of sepsis NG51 | **pass** |
| 10 | `emergency-catalog-em-med-10` | revise | L1 / endocrinology | 補反覆低血糖時 octreotide 專科評估；來源為磺醯尿素衛教單張直接對應藥物 | taiwan：口服降血糖藥物（磺醯尿素類）衛教單張 | **pass** |
| 11 | `emergency-catalog-em-med-24` | revise | L1 / nephrology | initial 直接給低血鈉檢驗（洩漏）；移除，補 medication-safety 與矯正幅度限制 | us：Thiazide-associated hyponatremia in the elderly: what the clinician needs to know | **pass** |
| 12 | `emergency-catalog-emerg-abd-gi-13` | revise | L2 / surgery | 阻塞性大腸癌決策非 L1、primary 應為外科；改 L2/surgery | taiwan：大腸直腸癌 | **pass** |
| 13 | `emergency-catalog-emerg-abd-gi-25` | revise | L3 / gastroenterology | primary 改 gastroenterology；ACG 來源地區 eu 誤標改 us | us：ACG Guideline Highlights: Acute Pancreatitis | **pass** |
| 14 | `emergency-catalog-herpes-encephalitis` | revise | L2 / infectious-disease | 來源為日本腦炎手冊，與 HSV 腦炎錯置；換 IDSA 腦炎指引，補腰穿前評估 | us：Management of Encephalitis: Clinical Practice Guidelines by the Infectious Diseases Society of America | **pass** |
| 15 | `emergency-catalog-ich-hypertensive` | revise | L2 / neurology | 臨床與台灣 ICH 指引成立；去除重複 keyClues | taiwan：2023台灣腦中風學會自發性腦出血處置指引 | **pass** |
| 16 | `emergency-catalog-necrotizing-fasciitis` | revise | L3 / surgery | primary 誤標 dermatology、L4 過高、來源為筋膜解剖頁、糖尿病未入 background、體溫範圍與高燒矛盾；改 surgery/L3、換 IDSA SSTI 指引並修正 | us：Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update | **pass** |
| 17 | `emergency-catalog-pe-syncope-normal-bp` | revise | L3 / pulmonology | L4 過高（線索明確）、ESC 指引地區誤標 us、高機率下 D-dimer 優先級過高；改 L3/eu/D-dimer not-recommended | eu：2019 ESC Guidelines for the Diagnosis and Management of Acute PE | **pass** |
| 18 | `emergency-catalog-sah-thunderclap` | revise | L2 / neurology | 雷擊頭痛、CT/CTA 與處置成立；來源台灣醫院 SAH 直接頁面 | taiwan：頭痛到像被雷打！？致命的蜘蛛網膜下腔出血 | **pass** |
| 19 | `emergency-catalog-stroke-thrombolysis-window` | revise | L3 / neurology | 補 emergency/critical-care 次專科與溶栓前血壓／禁忌核對；來源中風指引直接對應 | eu：Acute care - National Clinical Guideline for Stroke | **pass** |
| 20 | `emergency-dengue-001` | revise | L2 / infectious-disease | 原型判讀／disposition 佔位、標題洩漏、鑑別含痛風且 must-not-miss 全 false；重寫判讀、住院觀察、通報與警示徵象，鑑別改恙蟲病 | us：Clinical Care of Dengue | **pass** |
| 21 | `family-medicine-catalog-acne-vulgaris-moderate` | revise | L1 / dermatology | primary 誤標 pediatrics、類固醇痤瘡 must-not-miss 誤標、來源泛用皮膚科列表；改 dermatology、換 AAD 痤瘡指引 | us：American Academy of Dermatology issues updated guidelines for the management of acne | **pass** |
| 22 | `family-medicine-catalog-adolescent-depression` | revise | L3 / psychiatry | primary 改 psychiatry；補致命手段限制、保密界限與不得以不自殺契約取代安全計畫 | taiwan：精神疾病與自殺防治（自殺防治手冊系列5） | **pass** |
| 23 | `family-medicine-catalog-bell-palsy` | revise | L1 / neurology | 來源 WHO mhGAP 泛用且地區誤標；換 AAO-HNS Bell palsy 指引 | us：Clinical Practice Guideline: Bell's Palsy | **pass** |
| 24 | `family-medicine-catalog-cauda-equina-redflag` | revise | L2 / orthopedics | REJECT：來源為 NICE NG59 scope 文件非指引建議；臨床紅旗成立，難度改 L2，待換直接來源重審 | eu：Low back pain and sciatica: management (NICE NG59 scope) | **reject** |
| 25 | `family-medicine-catalog-cystitis-woman` | revise | L1 / urology | 單純性膀胱炎鑑別與處置成立；來源台灣泌尿道感染手冊直接對應 | taiwan：泌尿道感染保健手冊 | **pass** |
| 26 | `family-medicine-catalog-dm-prediabetes` | revise | L1 / endocrinology | 來源泛用三高衛教、鑑別含非診斷項；換 ADA 糖尿病前期標準，鑑別改藥物相關高血糖 | us：3. Prevention or Delay of Diabetes and Associated Comorbidities: Standards of Care in Diabetes—2023 | **pass** |
| 27 | `family-medicine-catalog-functional-dyspepsia` | revise | L2 / gastroenterology | 年齡上限 65 與「未達高風險門檻」矛盾；收窄至 55 歲，補促蠕動藥 QT 警示 | eu：Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management - Recommendations | **pass** |
| 28 | `family-medicine-catalog-hemorrhoid-bleeding` | revise | L2 / gastroenterology | REJECT：來源泛用胃腸疾病頁面；另修正大腸鏡未來結果與糞便潛血價值，待換直接來源重審 | taiwan：胃腸肝膽科常見疾病與症狀 | **reject** |
| 29 | `family-medicine-catalog-hpv-adolescent` | revise | L1 / pediatrics | HPV 疫苗諮詢、禁忌篩檢與暈針處置成立；來源台灣 CDC 青少年接種建議直接對應 | taiwan：青少年（11-18歲）預防接種建議 114.09版 | **pass** |
| 30 | `family-medicine-catalog-infectious-mononucleosis-ebv` | revise | L2 / infectious-disease | REJECT：來源泛用耳鼻喉欄位頁；臨床改 L2/infectious-disease，待換 EBV 直接來源重審 | taiwan：耳鼻喉頭頸醫學部-服務範圍／衛教專欄 | **reject** |
| 31 | `family-medicine-catalog-lipid-elderly-polypharmacy` | revise | L4 / family-medicine | REJECT：來源 2013 WHO Cook Islands 指引地區不符且過舊；臨床改 family-medicine primary、L4 成立，待換直接來源重審 | eu：Hypertension, Cardiovascular, Diabetes and Obesity Prevention and Management Guidelines | **reject** |
| 32 | `family-medicine-catalog-migraine-aura` | revise | L1 / neurology | 有預兆偏頭痛型態與台灣指引成立 | taiwan：2022 Taiwan Guidelines for Acute Treatment of Migraine | **pass** |
| 33 | `family-medicine-catalog-onychomycosis` | revise | L2 / dermatology | L3 過高、來源泛用衛教列表、細菌感染 must-not-miss 誤標；改 L2、換 AAD 甲癬教育來源 | us：Five-Step Approach to Diagnosing and Treating Onychomycosis in the Era of Antifungal Resistance | **pass** |
| 34 | `family-medicine-catalog-pain-knee-osteoarthritis` | revise | L1 / orthopedics | 來源骨質疏鬆共識與膝 OA 錯置、痛風 must-not-miss 誤標；換韓國膝 OA 文獻 | korea：Recommended and real-world treatment of knee osteoarthritis in Korea: differences and compromises | **pass** |
| 35 | `family-medicine-catalog-polypharmacy` | revise | L3 / medication-safety | primary 誤標 gastroenterology、來源健檢文章錯置、攝護腺敘述但 sex=any；改 medication-safety/male、換台灣多重用藥文獻 | taiwan：Potentially inappropriate medication use, polypharmacy, and falls among hospitalized patients | **pass** |
| 36 | `family-medicine-catalog-recurrent-uti-woman` | revise | L2 / urology | 反覆 UTI 培養證據與預防共享決策成立；來源 NICE UTI 直接對應 | eu：Urinary tract infection (lower): antimicrobial prescribing - Recommendations | **pass** |
| 37 | `family-medicine-catalog-rls` | revise | L2 / neurology | REJECT：來源 OSA 指引與 RLS 錯置；臨床改 neurology primary，待換直接來源重審 | taiwan：睡眠呼吸中止症臨床指引 | **reject** |
| 38 | `family-medicine-catalog-screening-oral-betel` | revise | L2 / ent | L3 過高、primary 誤標 gastroenterology；改 L2/ent，來源台灣癌篩追陽支持篩檢後續 | taiwan：定期癌篩 如有異常及早確診 醫療院所「主動追陽」助民眾就醫 | **pass** |
| 39 | `family-medicine-catalog-thy-nodule-incidental` | revise | L2 / endocrinology | 結節風險分層成立；來源甲狀腺癌診療指引支持惡性評估 | taiwan：甲狀腺癌診療指引 | **pass** |
| 40 | `family-medicine-catalog-vascular-dementia` | revise | L4 / neurology | L4 過高（階梯式病程典型）；改 L3，來源台灣失智手冊對應 | taiwan：失智症衛教及資源手冊 | **pass** |
| 41 | `inpatient-catalog-ace-angioedema` | revise | L2 / medication-safety | 來源 ADR 通報辦法泛用；換台灣蕁麻疹／血管水腫共識，補氣道惡化腎上腺素評估與 ARB 交叉警示 | taiwan：Taiwanese dermatological association consensus for the definition, classification, diagnosis, and management of urticaria: A 2021 update | **pass** |
| 42 | `inpatient-catalog-anticoagulant-hematuria` | revise | L1 / urology | 次專科含無關 ophthalmology、攝護腺敘述但 sex=any；修正次專科與 male | taiwan：服用抗凝血劑之居家照護 | **pass** |
| 43 | `inpatient-catalog-cancer-associated-vte` | revise | L2 / hematology-oncology | primary 誤標 cardiology、keyClues 中心導管與患肢不對應；改 hematology-oncology 並修正線索 | taiwan：簡介深層靜脈栓塞 DVT 藥物治療 | **pass** |
| 44 | `inpatient-catalog-chest-drain-dislodgement` | revise | L1 / surgery | 補 pulmonology/critical-care；補密閉覆蓋後張力氣胸監測 | taiwan：胸腔超音波指引胸腔引流管放置術後衛教說明 | **pass** |
| 45 | `inpatient-catalog-daptomycin-myopathy` | revise | L1 / medication-safety | 次專科 neurology 不對應；改 infectious-disease/nephrology，來源 Cubicin 仿單直接對應 | taiwan：Cubicin 藥品仿單 | **pass** |
| 46 | `inpatient-catalog-delirium-urinary-retention` | revise | L1 / urology | 攝護腺敘述但 sex=any、次專科 gastroenterology 不對應；修正 male 與次專科 | taiwan：譫妄症之照護 | **pass** |
| 47 | `inpatient-catalog-enterocutaneous-fistula` | revise | L3 / surgery | REJECT：來源結腸切除吻合研究與瘻管處置錯置；待換直接來源重審 | taiwan：Clinical Outcomes after Intracorporeal versus Extracorporeal Anastomosis in Laparoscopic Right Hemicolectomy | **reject** |
| 48 | `inpatient-catalog-fascial-dehiscence-evisceration` | revise | L2 / surgery | REJECT：來源居家換藥衛教無法支持內臟外露緊急處置；待換直接來源重審 | taiwan：居家傷口換藥 | **reject** |
| 49 | `inpatient-catalog-hemorrhagic-postop` | revise | L3 / critical-care | REJECT：來源腸胃道出血頁與術後出血性休克錯置；待換直接來源重審 | taiwan：腸胃道出血 | **reject** |
| 50 | `inpatient-catalog-hypophosphatemia-respiratory-weakness` | revise | L3 / critical-care | REJECT：來源 NICE 輸液指引無法直接支持低磷／再餵食，且 initial 洩漏磷值已移除；待換直接來源重審 | us：Intravenous fluid therapy in adults in hospital: NICE Clinical Guidelines No. 174 | **reject** |
| 51 | `inpatient-catalog-linezolid-thrombocytopenia` | revise | L3 / medication-safety | 補 infectious-disease 次專科；來源 Zyvox 仿單直接對應 | taiwan：采福適注射劑 ZYVOX Injection 藥品仿單 | **pass** |
| 52 | `inpatient-catalog-neck-hematoma-airway` | revise | L2 / surgery | REJECT：來源骨科傷口照護與頸部血腫氣道錯置；待換直接來源重審 | taiwan：骨科傷口照護注意事項 | **reject** |
| 53 | `inpatient-catalog-opioid-induced-respiratory-depression` | revise | L2 / medication-safety | 來源麻醉科部門頁泛用；換 FDA 鴉片類安全溝通 | us：FDA Drug Safety Communication: Opioid Pain Medicines | **pass** |
| 54 | `inpatient-catalog-phenytoin-dress` | revise | L2 / medication-safety | DRESS 潛伏期、嗜伊紅與肝侵犯成立；來源台灣抗癲癇藥嚴重皮膚反應直接對應 | taiwan：抗癲癇藥引致嚴重皮膚過敏反應 | **pass** |
| 55 | `inpatient-catalog-postop-delirium-pain` | revise | L1 / surgery | 補 medication-safety/psychiatry 次專科；來源高齡外科譫妄文獻直接對應 | taiwan：運用多元化策略降低外科高齡病人譫妄發生率 | **pass** |
| 56 | `inpatient-catalog-pressure-device-nasal` | revise | L2 / dermatology | 補 critical-care/pulmonology 次專科；來源台大壓力性損傷指導直接對應 | taiwan：壓力性損傷預防護理指導 | **pass** |
| 57 | `inpatient-catalog-rhabdomyolysis-compartment` | revise | L2 / orthopedics | 腔室症候群＋橫紋肌溶解處置成立；來源長庚腔室症候群直接對應 | taiwan：腔室症候群(Compartment Syndrome) | **pass** |
| 58 | `inpatient-catalog-septic-shock-refractory` | revise | L4 / critical-care | Surviving Sepsis 來源地區 eu 誤標改 us；L4 難治性休克成立 | us：Surviving Sepsis Campaign Guidelines 2021 | **pass** |
| 59 | `inpatient-catalog-toxic-megacolon-cdiff` | revise | L4 / gastroenterology | initial 洩漏影像結腸擴張已移除；來源 Dificid HTA 報告換困難梭菌處置文獻 | us：The management of Clostridioides difficile infection: from empirism to evidence | **pass** |
| 60 | `inpatient-catalog-urinary-catheter-obstruction-aki` | revise | L1 / nephrology | REJECT：來源感染監測定義無法支持尿管阻塞 AKI 處置；待換直接來源重審 | taiwan：醫療照護相關感染監測定義 | **reject** |

## 驗證

- 本批 60 案以 `data/schema/case.schema.json` 逐案驗證：0 schema 錯誤；狀態計數 `ai-expert-reviewed` 49、`needs-review` 11。
- 全域 `npm run validate:cases` 於審核當下另有 2 個 schema 錯誤，位於其他批次新檔（`b01p07-24`、`b01p07-38` 的 evidenceType），不在本批範圍，未更動。
