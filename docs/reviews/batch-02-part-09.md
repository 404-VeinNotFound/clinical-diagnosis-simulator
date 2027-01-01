# AI 專家審核 — batch-02-part-09（42 案）

- 審核日期：2027-01-01
- 範圍：`b02p09-01` 至 `b02p09-42` 共 42 案（emergency／family-medicine／inpatient），及 `data/expansion/batch-02-part-09.json` 同步；只動 part09，未更動其他批次，未 merge、未部署。
- 方法：依 `clinical_expert_reviewer` skill 逐案（無抽樣）檢查主訴／病史／檢查／生命徵象／檢驗一致性、診斷支持與 must-not-miss 鑑別、診斷洩漏、檢查選擇與 priority、處置安全與台灣實務、來源直接對應與地區（台灣／EU／日本／韓國／美國）、難度／專科、與既有案例重複性。弱／共用／錯置來源換同地區真實來源（URL 抄自搜尋結果）；L4 案以對應專科視角複審；revise 修正後同步 spec 並複審；reject 同 slot 改寫再審並註明。
- 誠實標示：本審核為 AI 專家審核角色，**不是真人醫師、不是真人／人工醫學審核**。通過者標記 `ai-expert-reviewed`，review notes 明載非真人審核。

## 彙總

| 項目 | 數量 |
|---|---:|
| 初審 pass | 5（09、19、27、28、40） |
| 初審 revise | 36 |
| 初審 reject | 1（17，與 b02p04-03 實質重複） |
| 修正／改寫後複審 pass（`ai-expert-reviewed`） | 42 |
| 最終難度分布 | L1 11、L2 13、L3 12、L4 6 |
| 最終來源地區 | taiwan 31、japan 6、eu 4、korea 1 |

難度修正：10 L4→L3、23 L3→L2、30 L1→L2、33 L1→L2。專科修正：25 primary family-medicine→gastroenterology。L4 複審（05、07、18、34、37、38）皆成立：分別為 ESBL 休克＋血塊滯留＋抗凝、甲狀腺毒症＋AF／心衰＋髖骨折、結核性腦膜炎＋水腦＋低血鈉、非典型 HCC＋腎功能異常＋血小板低下、眼壓危機＋CKD／過敏／抗凝、Rezūm 後滯留敗血症＋抗凝之管理衝突。

Reject 註明：原 `b02p09-17-hpylori-bleeding-ulcer-aspirin` 與既有 `b02p04-03-hpylori-ulcer-bleed` 決策點實質相同（黑便、aspirin／NSAID、血紅素下降、內視鏡止血、H. pylori 陽性、PPI、根除、停 NSAID、與心臟科討論 aspirin 重啟），冠心支架背景不足以區分，故 reject；同 slot 17 改寫為 `b02p09-17-acute-mesenteric-ischemia`（emergency、L3、gastroenterology、taiwan 來源），複審 pass。

## 逐案結果

| Case | Decision | Difficulty/Specialty | 主要問題與必須修正事項 | 來源判斷 |
|---|---|---|---|---|
| `b02p09-01-bpd-rsv-pulmonary-hypertension` | revise→pass | L3 / pediatrics | 原RSV免疫預防來源不直接且共用，換台灣BPD合併肺高壓研究 | taiwan 同儕審查，直接對應 |
| `b02p09-02-metastatic-breast-cord-compression` | revise→pass | L1 / hematology-oncology | 換ESTRO複雜骨轉移指引；修正會陰／肛門張力與反射亢進不一致 | eu 指引，直接對應 |
| `b02p09-03-solitary-kidney-ureteral-stone-anuria` | revise→pass | L3 / urology | 心電圖 useful→essential（K 5.9） | japan 結石指引保留，直接對應 |
| `b02p09-04-clinic-acute-cholecystitis-referral` | revise→pass | L2 / surgery | 原ESTES課程教材弱，換WSES膽囊炎指引 | eu 指引，直接對應 |
| `b02p09-05-post-biopsy-esbl-septic-shock` | revise→pass | L4 / urology | L4複審成立；換台灣切片併發症研究；腎功能等升essential；攝護腺炎改must-not-miss | taiwan 同儕審查，直接對應 |
| `b02p09-06-arni-hypotension-hyperkalemia-aki` | revise→pass | L2 / cardiology | 原Entresto HTA弱且共用，換台灣心衰竭藥物共識 | taiwan 共識，直接對應 |
| `b02p09-07-hyperthyroid-osteoporosis-hip-fracture-af` | revise→pass | L4 / endocrinology | L4複審成立；換臺北榮總甲狀腺風暴照護；補風暴評估；移除未查血鈣即補鈣 | taiwan 醫院衛教，直接對應風暴處置 |
| `b02p09-08-clinic-early-sepsis-transfer` | revise→pass | L3 / critical-care | 換台灣肺炎指引；乳酸升essential、血糖降useful | taiwan 指引，直接對應 |
| `b02p09-09-hypertensive-emergency-aki-retinopathy` | pass | L2 / cardiology | 無修正 | taiwan 高血壓指引，直接對應 |
| `b02p09-10-post-anti-vegf-endophthalmitis` | revise→pass | L3 / ophthalmology | L4→L3（無足夠管理衝突）；原DME共識錯置，換台灣眼內炎研究；玻璃體採樣升essential | taiwan 同儕審查，直接對應 |
| `b02p09-11-child-asthma-magnesium-icu` | revise→pass | L2 / pediatrics | 原出版清單頁弱且共用，換2023台灣兒童氣喘指引 | taiwan 指引，直接對應 |
| `b02p09-12-depression-anhedonia-safety-plan` | revise→pass | L1 / psychiatry | 原亞太Delphi地區／型別不當，換台灣憂鬱症防治協會文；甲狀腺功能降useful | taiwan 協會文獻，引國衛院共同照護 |
| `b02p09-13-incidental-af-bleeding-risk` | revise→pass | L1 / cardiology | 中風風險評分升essential、甲狀腺／電解質降useful | japan JCS/JHRS 2024指引保留 |
| `b02p09-14-invasive-aspergillosis-neutropenia` | revise→pass | L2 / hematology-oncology | 換台灣侵襲性黴菌疾病抗黴菌指引 | taiwan 指引，直接涵蓋麴菌治療 |
| `b02p09-15-severe-atopic-dermatitis-systemic-referral` | revise→pass | L3 / dermatology | 換日本皮膚科學會2021異位性皮膚炎指引；細菌培養降useful | japan 指引，直接對應 |
| `b02p09-16-vaccine-anaphylaxis-child` | revise→pass | L1 / pediatrics | 原免疫時程表不支撐處置，換疾管署接種場所嚴重過敏處置建議；鑑別改異物氣道阻塞 | taiwan 政府建議，直接對應 |
| `b02p09-17-acute-mesenteric-ischemia` | reject→改寫→pass | L3 / gastroenterology | **原案reject**：與b02p04-03幽門螺旋桿菌潰瘍出血實質重複。同slot改寫為急性腸繫膜缺血後複審pass | taiwan 同儕審查（腸繫膜缺血血管內治療），直接對應 |
| `b02p09-18-tb-meningitis-hydrocephalus-hyponatremia` | revise→pass | L4 / infectious-disease | L4複審成立；補腰穿前影像／神經外科評估與禁忌延後 | taiwan 結核指引保留，直接對應 |
| `b02p09-19-hip-fracture-fls-delirium-anemia` | pass | L3 / orthopedics | 無修正 | taiwan FLS網絡研究，與FLS核心直接對應 |
| `b02p09-20-proximal-humerus-fragility-fracture` | revise→pass | L1 / orthopedics | 原FLS來源與19共用且不直接，換台灣肱骨近端骨折研究 | taiwan 同儕審查，直接對應 |
| `b02p09-21-refractory-vf-hyperkalemia-dialysis` | revise→pass | L3 / emergency | 換2020韓國CPR指引；碳酸氫鈉改非常規 | korea 指引，直接對應 |
| `b02p09-22-vertebral-compression-fracture-osteoporosis` | revise→pass | L1 / orthopedics | 原亞太論文地區不當，換2023台灣骨鬆共識；補不因等待DXA延誤治療 | taiwan 共識指引，直接對應 |
| `b02p09-23-preschool-wheeze-controller-spacer` | revise→pass | L2 / pediatrics | L3→L2；原出版清單頁弱且共用，換台灣兒童氣喘指引 | taiwan 指引，直接對應 |
| `b02p09-24-pediatric-appendiceal-abscess-drainage` | revise→pass | L3 / surgery | 鑑別卵巢扭轉／腸套疊不合sex=any與病程，改腹膜炎敗血症、腸阻塞 | taiwan 兒童闌尾膿瘍引流研究保留 |
| `b02p09-25-hypertriglyceridemia-pancreatitis-diabetes` | revise→pass | L3 / gastroenterology | primary專科改gastroenterology；原「三高」頁過泛，換台灣血漿置換研究 | taiwan 同儕審查，直接對應 |
| `b02p09-26-calcium-stone-prevention-clinic` | revise→pass | L1 / urology | 原結石指引與03共用，換日本結石指引草酸鈣藥物系統回顧 | japan 同儕審查，直接對應 |
| `b02p09-27-cardiorenal-diuresis-creatinine-rise` | pass | L2 / nephrology | 無修正（2026 TSOC/TSN共識經查證真實） | taiwan 共識，直接對應 |
| `b02p09-28-adult-preventive-screening-metabolic` | pass | L1 / family-medicine | 無修正 | taiwan 國健署成人預防保健，直接對應 |
| `b02p09-29-inpatient-psvt-vagal-adenosine` | revise→pass | L1 / emergency | 補adenosine禁忌核對；2008台灣PSVT指引保留並註明年代 | taiwan 指引，年代舊但直接對應且處置未變 |
| `b02p09-30-ward-sepsis-recognition-pneumonia` | revise→pass | L2 / emergency | L1→L2；原EU急診調查場景錯置，換SSC 2021（ESICM） | eu 指引，直接對應 |
| `b02p09-31-elderly-dengue-defervescence-fluid-conflict` | revise→pass | L2 / infectious-disease | 換疾管署登革熱臨床診斷治療；補NS1退燒期陰性不排除 | taiwan 政府指引，直接對應 |
| `b02p09-32-vascular-dementia-driving-fall` | revise→pass | L2 / neurology | 換衛福部失智症診療手冊；腦部MRI降useful | taiwan 政府手冊，直接對應 |
| `b02p09-33-cervical-cancer-pregnancy-bleeding-transfer` | revise→pass | L2 / obstetrics-gynecology | L1→L2；補窺器檢查前先確認胎盤位置 | taiwan 2025懷孕合併子宮頸癌文獻保留 |
| `b02p09-34-atypical-hcc-hbv-surveillance-lesion` | revise→pass | L4 / gastroenterology | L4複審成立；AFP/PIVKA-II降useful | taiwan 非典型HCC研究保留，直接對應 |
| `b02p09-35-acute-mastoiditis-child` | revise→pass | L2 / ent | 原中耳炎指引不直接，換日本兒童急性乳突炎研究 | japan 同儕審查，直接對應 |
| `b02p09-36-inpatient-deprescribing-preventive-goals` | revise→pass | L3 / family-medicine | 原預防保健來源與28共用且不直接，換台灣多重用藥研究 | taiwan 同儕審查，直接對應 |
| `b02p09-37-anti-vegf-iop-spike-glaucoma-risk` | revise→pass | L4 / ophthalmology | L4複審成立；原會議摘要弱且共用，換歐洲抗VEGF與青光眼管理回顧 | eu 同儕審查，直接對應 |
| `b02p09-38-rezum-retention-sepsis-anticoagulant` | revise→pass | L4 / urology | L4複審成立；原會議摘要弱且共用，換台灣Rezūm研究；攝護腺炎改must-not-miss | taiwan 同儕審查，直接對應 |
| `b02p09-39-severe-asthma-biologic-exacerbation` | revise→pass | L2 / pulmonology | 原生物製劑審查建議不直接，換2018台灣成人氣喘指引；胸部X光降useful | taiwan 指引，直接對應 |
| `b02p09-40-bipolar-mania-inpatient-safety` | pass | L1 / psychiatry | 無修正 | japan 雙相情緒障礙指引，直接對應 |
| `b02p09-41-febrile-infant-procalcitonin-clinic-transfer` | revise→pass | L3 / critical-care | 降鈣素原／CRP降useful，轉診以臨床狀態為準 | taiwan 2026小兒急重症PCT共識，查證真實 |
| `b02p09-42-diabetic-macular-edema-referral-clinic` | revise→pass | L1 / ophthalmology | 原流行病學世代研究不直接，換台灣DME專家共識 | taiwan 共識，直接對應 |

## 驗證

- `npm run validate:cases`：通過（Case validation passed；全域 emergency 483、family-medicine 484、inpatient 483 案）。
- 42 案 review status 皆 `ai-expert-reviewed`；expansion spec 與 case 檔共享欄位（診斷、鑑別、病史、檢查、檢驗、處置、說明、來源、難度、專科）已同步核對無不一致。
- 僅編輯 part09 case 檔、`data/expansion/batch-02-part-09.json` 與本報告；repo 內其他批次之既有未提交變更未觸碰。
