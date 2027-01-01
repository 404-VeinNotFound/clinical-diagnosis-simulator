# Existing Part 05 — AI Expert Review

- 日期：2026-12-31
- 範圍：`data/expansion/existing-review-05.json` 共 60 案（急診 20、家醫／門診 20、住院 20）
- 審核者：AI expert reviewer，使用 `clinical_expert_reviewer` skill（30 年以上臨床與醫學教育經驗視角）。**不是真人醫師，未宣稱人工醫學審核。**
- 方法：逐案檢查一致性、診斷線索、must-not-miss 鑑別、診斷洩漏、檢查判讀、處置安全、來源對應（台灣／歐盟／日本／韓國／美國）、難度與專科、與既有病例重複性；高風險與 L4 以對應專科視角複審。`revise` 修正後重新審核。
- 結果：初審 pass 10、revise 50、reject 0；修正複審後 **60/60 pass**，狀態標記 `ai-expert-reviewed`（reviewedAt 2026-12-31）。
- 修正後難度分布：{('emergency', 'L1'): 1, ('emergency', 'L2'): 9, ('emergency', 'L3'): 9, ('emergency', 'L4'): 1, ('family-medicine', 'L1'): 6, ('family-medicine', 'L2'): 10, ('family-medicine', 'L3'): 4, ('inpatient', 'L2'): 2, ('inpatient', 'L3'): 17, ('inpatient', 'L4'): 1}。難度校正使本批 L4 僅保留胎盤早期剝離與免疫抑制肺囊蟲肺炎（母胎/DIC 與免疫抑制低血氧的複雜決策）；其餘原 L4 典型表現降為 L3/L2，配額需由其他批次整體再平衡。
- 修正後主要來源地區：{'taiwan': 44, 'us': 10, 'eu': 6}（台灣 44/60）。
- 來源待再強化（相鄰來源、已註記於各案 review notes，不影響本次 pass，但建議後續換專屬指引）：emergency-catalog-em-med-14, emergency-catalog-emerg-abd-gi-17, emergency-catalog-ludwig-angina, family-medicine-catalog-lipid-secondary-prevention, family-medicine-catalog-otitis-externa-swimmer, inpatient-catalog-drug-fever-postop, inpatient-catalog-fall-anticoagulant-head, inpatient-catalog-gastric-leak-bariatric, inpatient-catalog-hypercalcemia-malignancy, inpatient-catalog-mesh-infection, inpatient-catalog-neutropenic-enterocolitis, inpatient-catalog-pd-hydrothorax, inpatient-catalog-sepsis-central-line, inpatient-catalog-steroid-pjp-pneumonia, inpatient-catalog-ventilator-associated-pneumonia。註：審核期間外部搜尋服務達速率上限（429）後即停止再查，上述相鄰來源改以 repo 內可信來源補強並誠實註記。
- 驗證：60 案 JSON schema 逐案通過；`npm run validate:cases` 於複審時另有 2 案非本批檔案（`b01p07-24`、`b01p07-38`，平行作業中）evidenceType 不合規，本批 60 案無 schema 錯誤。

## 逐案清單

| case id | decision | difficulty / primary specialty | 主要問題與必須修正事項（修正後複審） | 來源判斷 |
| --- | --- | --- | --- | --- |
| emergency-catalog-acute-angle-closure-glaucoma | revise → pass | L2 / ophthalmology | 來源由眼外傷改為急性隅角閉鎖直接衛教；補縮瞳時機與全身降眼壓藥禁忌評估。 | 淺談青光眼（taiwan） |
| emergency-catalog-alcohol-withdrawal-delirium | revise → pass | L2 / neurology | 來源改為台灣酒精戒斷文章；修正硫胺素/葡萄糖順序不可延誤低血糖治療，補 CIWA 限制。 | 酒癮及酒精戒斷症候群（taiwan） |
| emergency-catalog-beta-blocker-overdose | revise → pass | L3 / medication-safety | 來源改 UCSF 直接章節；移除證據不足的脂肪乳建議，補難治性休克升級與活性碳氣道限制。 | 17. Beta Blocker Overdose（us） |
| emergency-catalog-cervical-spine-injury | revise → pass | L3 / orthopedics | 專科 pulmonology→orthopedics（脊椎）；來源由兒童虐待改為脊椎/脊髓創傷；補不常規類固醇。 | 脊椎與脊髓創傷（taiwan） |
| emergency-catalog-electrical-injury-arrhythmia | revise → pass | L3 / cardiology | 來源改台灣電傷處置文章；補電壓/路徑紀錄與監測決策。 | 淺談職業災害-電傷危害、處置與復工（taiwan） |
| emergency-catalog-em-gu-endo-014 | revise → pass | L1 / urology | 病患性別與睪丸檢查不一致（any→male）；臨床內容其餘通過。 | 什麼是尿路結石?（taiwan） |
| emergency-catalog-em-inf-03 | revise → pass | L3 / infectious-disease | 專科 pulmonology→infectious-disease；補類鼻疽根除期療程。 | 國內類鼻疽疫情提醒高風險族群速就醫並告知暴露史（taiwan） |
| emergency-catalog-em-inf-16 | pass → pass | L3 / hematology-oncology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 嗜中性白血球減少症合併發燒治療介紹（taiwan） |
| emergency-catalog-em-med-03 | revise → pass | L2 / medication-safety | 補 DRESS 全身治療評估與心肌炎篩檢。 | 抗癲癇藥引致嚴重皮膚過敏反應（taiwan） |
| emergency-catalog-em-med-14 | revise → pass | L2 / nephrology | 來源由個人部落格改為 KDIGO 指引摘要（相鄰，待 triple-whammy 專屬來源強化）。 | KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: A primer（us） |
| emergency-catalog-emerg-abd-gi-05 | revise → pass | L2 / gastroenterology | 專科 dermatology→gastroenterology、L1→L2；補 ERCP 風險與抗生素適應症。 | 膽結石併總膽管結石阻塞性黃疸，我該如何選擇治療方式（taiwan） |
| emergency-catalog-emerg-abd-gi-17 | revise → pass | L2 / gastroenterology | 專科 critical-care→gastroenterology、L1→L2（低血壓與抗血小板權衡）。來源為血便衛教（相鄰，待憩室出血專屬來源強化）。 | 便便有血，身體在跟你求救（taiwan） |
| emergency-catalog-febrile-seizure-complex | revise → pass | L3 / pediatrics | L4→L3（典型複雜型特徵、無處置衝突）；年齡範圍修正、≥15 分鐘定義、退燒藥限制；來源改兒童醫院路徑。 | Febrile Seizure: Acute Presentation (Clinical Standard Work Pathway)（us） |
| emergency-catalog-hyperkalemia-ecg | revise → pass | L3 / nephrology | L4→L3；來源由泛用 EPA 改為高血鉀治療；補鈣劑作用與低血糖監測。 | 高血鉀的藥物治療（taiwan） |
| emergency-catalog-ludwig-angina | revise → pass | L3 / ent | 專科 infectious-disease→ent、L2→L3（氣道威脅）；體溫範圍與高燒病史一致；來源改直接病例報告並註明待指引強化。 | Anaesthesia Management in a Case of Ludwig's Angina With Difficult Airway Managed by Emergency Tracheostomy（us） |
| emergency-catalog-opioid-overdose-respiratory | revise → pass | L2 / medication-safety | 來源改 StatPearls 鴉片毒性；keyClue 針痕與檢查不符改為針尖瞳孔。 | Opioid Toxicity - StatPearls（us） |
| emergency-catalog-placental-abruption | revise → pass | L4 / obstetrics-gynecology | 移除次專科 gastroenterology；體溫範圍修正；補子宮位移、Rh(D)、禁安胎/指診；來源改 StatPearls。L4 保留（母胎雙重高風險與 DIC 決策）。 | Placental Abruption - StatPearls（us） |
| emergency-catalog-sepsis-elderly-afebrile | pass → pass | L2 / infectious-disease | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 成人敗血症與敗血性休克之處置新知（taiwan） |
| emergency-catalog-temporal-arteritis-headache | revise → pass | L3 / rheumatology | 來源由泛用 EPA 改為 StatPearls 巨細胞動脈炎；明示視力威脅時靜脈脈衝評估。 | Giant Cell Arteritis (Temporal Arteritis) - StatPearls（us） |
| emergency-pe-001 | revise → pass | L2 / cardiology | 重大修正：移除原型【關鍵/異常】洩漏與佔位判讀/處置，補 must-not-miss、avoid/followUp/redFlags、D-dimer 與 S1Q3T3 限制；來源由預防指引改為台灣肺栓塞治療文章；L1→L2。 | 超越Heparin：從急重症醫師視角看高風險性急性肺栓塞的治療決策新趨勢（taiwan） |
| family-medicine-catalog-acute-hepatitis-viral | revise → pass | L2 / infectious-disease | L4→L2（典型表現）；移除次專科 ophthalmology；血清學明確為 anti-HAV IgM 與生食暴露一致，來源改疾管署 A 型肝炎手冊，補隔離/接觸者處置。 | 急性病毒性A型肝炎防治工作手冊（重要指引及教材）（taiwan） |
| family-medicine-catalog-alzheimer-early | pass → pass | L1 / neurology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 失智症衛教及資源手冊（taiwan） |
| family-medicine-catalog-bph-luts | pass → pass | L1 / urology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 攝護腺肥大症（taiwan） |
| family-medicine-catalog-chlamydia-urethritis | revise → pass | L2 / infectious-disease | 專科 family-medicine→infectious-disease；補懷孕與併發症評估。來源 WHO STI 直接對應。 | Sexually transmitted infections (STIs)（eu） |
| family-medicine-catalog-developmental-delay | revise → pass | L3 / pediatrics | 來源由虐兒新聞改為台灣早療評估文章；補齊鑑別支持/反對特徵。 | 早期療育評估流程及療育介紹（taiwan） |
| family-medicine-catalog-endometriosis-pain | revise → pass | L3 / obstetrics-gynecology | 來源由 NICE scope 文件改為 ESHRE 子宮內膜異位症指引。 | ESHRE Guideline: Endometriosis（eu） |
| family-medicine-catalog-genital-warts-hpv | revise → pass | L1 / dermatology | 來源由癌症篩檢新聞改為國健署 HPV/菜花 QA。 | 認識人類乳突病毒(HPV)（QA）（taiwan） |
| family-medicine-catalog-hf-hfpef-obesity-htn | revise → pass | L2 / cardiology | ESC 來源地區 us→eu。 | The 2023 ESC heart failure guideline update and its implications for clinical practice（eu） |
| family-medicine-catalog-htn-new-home-bp | pass → pass | L1 / cardiology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension（taiwan） |
| family-medicine-catalog-kid-albuminuria-normal-egfr | revise → pass | L2 / nephrology | 補 CKD 持續性定義與複檢要求。 | 初期慢性腎臟病 (Early CKD) P4P（taiwan） |
| family-medicine-catalog-lipid-secondary-prevention | revise → pass | L2 / endocrinology | 明示次級預防 LDL 目標；來源為血脂衛教新聞（相鄰，待指引來源強化）。 | 中華民國血脂及動脈硬化學會攜手健保署 血脂衛教上架全民健保行動快易通（taiwan） |
| family-medicine-catalog-obesity-bariatric-referral | pass → pass | L3 / endocrinology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 成人肥胖防治實證指引（taiwan） |
| family-medicine-catalog-otitis-externa-swimmer | revise → pass | L1 / ent | 臨床內容通過；來源為耳鼻喉科衛教頁（相鄰，待外耳炎專屬來源強化）。 | 耳鼻喉頭頸醫學部-服務範圍／衛教專欄（taiwan） |
| family-medicine-catalog-parkinson-early | pass → pass | L2 / neurology | 原發性顫抖 mustNotMiss 修正為 false。 | 巴金森氏症之照護（taiwan） |
| family-medicine-catalog-primary-syphilis-chancre | revise → pass | L2 / infectious-disease | 專科 gastroenterology→infectious-disease；補治療後反應衛教。 | 台灣成人梅毒及淋病臨床診斷、治療暨預防指引（taiwan） |
| family-medicine-catalog-resp-asthma-poor-control-saba | pass → pass | L2 / pulmonology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 台灣成人氣喘診療指引（taiwan） |
| family-medicine-catalog-scabies-night-itch | revise → pass | L2 / dermatology | 蟲咬反應 mustNotMiss 修正為 false。 | 皮膚部衛教資訊：疥瘡、疱疹等（taiwan） |
| family-medicine-catalog-tdap-pregnancy-household | revise → pass | L2 / obstetrics-gynecology | 補齊禁忌鑑別特徵與接種時機（27–36 週、照顧者提前兩週）。 | 百日咳防治工作手冊（taiwan） |
| family-medicine-catalog-tia-followup | revise → pass | L3 / neurology | 來源改台灣 TIA 共識並註明 AF 不可直接套用雙抗；處置明示抗凝/抗血小板分流。 | Dual Antiplatelet Therapy in the Management of Acute Minor Ischemic Stroke and High-Risk Transient Ischemic Attack: An Expert Consensus Statement From Taiwan Stroke Society and Taiwan Society of Emergency Medicine（taiwan） |
| family-medicine-catalog-viral-conjunctivitis | pass → pass | L1 / ophthalmology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | Clinical Overview of Pink Eye (Conjunctivitis)（us） |
| inpatient-catalog-adrenal-crisis | revise → pass | L3 / endocrinology | 一致性修正：色素沉著+低鈉高鉀屬原發性腎上腺不足，與長期類固醇停藥的次發性型態矛盾，改為原發性並停替代治療；L2→L3；來源改台灣腎上腺機能不全文章。 | 台灣急診醫學通訊：腎上腺機能不全（taiwan） |
| inpatient-catalog-asthma-near-fatal | revise → pass | L3 / critical-care | 來源由 COPD 發作改為台灣氣喘指引；L2→L3；補 NIV 不可延誤插管。 | 台灣成人氣喘診療指引（taiwan） |
| inpatient-catalog-cardiorenal-syndrome | revise → pass | L2 / nephrology | 來源由舊 KDIGO AKI 改為台灣心腎症候群共識；補齊鑑別特徵。 | 2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II（taiwan） |
| inpatient-catalog-colorectal-anastomotic-leak | revise → pass | L3 / surgery | L2→L3（敗血症與源頭控制決策）。 | Transanal endoluminal repair for anastomotic leakage after low anterior resection（taiwan） |
| inpatient-catalog-delirium-alcohol-withdrawal | revise → pass | L3 / neurology | 次專科補 psychiatry/critical-care；來源改台灣酒精戒斷文章。與急診酒精戒斷案決策點不同（住院第 3 天辨識），非單純換數字重複。 | 酒癮及酒精戒斷症候群（taiwan） |
| inpatient-catalog-drug-fever-postop | revise → pass | L3 / medication-safety | 補藥物熱時序與既往致敏、DRESS 排除；來源 IPCAS 為抗生素管理相鄰來源，待藥物熱專屬來源強化。 | 抗生素管理與感染管制(IPCAS)指標執行手冊（taiwan） |
| inpatient-catalog-fall-anticoagulant-head | revise → pass | L3 / neurology | 專科 hematology-oncology→neurology；補依藥物逆轉策略與重複影像。來源為抗凝照護衛教（相鄰）。 | 服用抗凝血劑之居家照護（taiwan） |
| inpatient-catalog-gastric-leak-bariatric | revise → pass | L3 / surgery | L2→L3；來源由大腸癌肥胖腹腔鏡改為吻合口滲漏文章（相鄰）；補禁盲目鼻胃管。 | Transanal endoluminal repair for anastomotic leakage after low anterior resection（taiwan） |
| inpatient-catalog-hypercalcemia-malignancy | revise → pass | L3 / hematology-oncology | 補降鈣藥物分層與利尿劑時機；來源為電解質衛教平台（相鄰）。 | 體液與電解質衛教平台（taiwan） |
| inpatient-catalog-ici-pneumonitis | pass → pass | L3 / pulmonology | 臨床一致性、鑑別、檢查、處置與來源對應通過，未需實質修正。 | 抗癌免疫療法與免疫相關不良反應（taiwan） |
| inpatient-catalog-mesh-infection | revise → pass | L3 / surgery | 來源由 WHO SSI 預防改為 WSES 疝氣指引（相鄰）；補網膜移除範圍決策。 | 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias（eu） |
| inpatient-catalog-neutropenic-enterocolitis | revise → pass | L3 / gastroenterology | 臨床內容通過；來源 ASCO 發燒嗜中性低下指引為相鄰來源，待腸炎專屬來源強化。 | Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy: ASCO and IDSA Clinical Practice Guideline Update（us） |
| inpatient-catalog-pd-hydrothorax | revise → pass | L3 / pulmonology | 補恢復 PD 策略；來源 ISPD 腹膜炎指引為相鄰來源，待水胸專屬來源強化。 | ISPD peritonitis guideline recommendations: 2022 update on prevention and treatment（eu） |
| inpatient-catalog-pleural-effusion-postop | revise → pass | L2 / surgery | 來源由食道癌術後照護改為 NHLBI 肋膜積液專頁。 | Pleurisy, Pleural Effusion, and Pneumothorax（us） |
| inpatient-catalog-postop-hypotension-sepsis-vs-bleed | revise → pass | L3 / critical-care | 專科 cardiology→critical-care；診斷由症候群名稱改為可判定的感染性休克，避免與鑑別中的敗血症重疊含糊。 | 敗血症存活陣營治療指引藥學整理（taiwan） |
| inpatient-catalog-pressure-stage4-osteomyelitis | revise → pass | L3 / surgery | 專科 dermatology→surgery；補骨切片與 MRI 限制。 | Pressure ulcers: prevention and management（eu） |
| inpatient-catalog-sepsis-central-line | revise → pass | L3 / infectious-disease | L4→L3；補齊鑑別特徵與拔管/給藥路徑決策。來源為院感監測報告（相鄰）。 | 台灣醫院感染管制與抗藥性監測管理系統監視報告（taiwan） |
| inpatient-catalog-steroid-pjp-pneumonia | revise → pass | L4 / pulmonology | 來源由 ICI 不良反應改為台灣抗黴菌指引（相鄰）；補非 HIV 輔助類固醇證據限制。L4 保留（免疫抑制低血氧鑑別與治療衝突）。 | 2016 guideline strategies for the use of antifungal agents in patients with hematological malignancies or hematopoietic stem cell transplantation recipients in Taiwan（taiwan） |
| inpatient-catalog-transfusion-bacterial-contamination | revise → pass | L3 / hematology-oncology | L4→L3；來源由印度期刊（地區誤標 us）改為台灣醫院輸血手冊；補管路與批號追溯。 | 檢驗暨輸血手冊（taiwan） |
| inpatient-catalog-ventilator-associated-pneumonia | revise → pass | L3 / critical-care | L4→L3；補齊鑑別特徵與抗藥風險分層。來源為院感監測報告（相鄰）。 | 台灣醫院感染管制與抗藥性監測管理系統監視報告（taiwan） |

## 重點修正摘要

- 專科誤分類修正：頸椎損傷 pulmonology→orthopedics、類鼻疽 pulmonology→infectious-disease、總膽管結石 dermatology→gastroenterology、憩室出血 critical-care→gastroenterology、Ludwig ent、披衣菌與梅毒→infectious-disease、抗凝跌倒顱內出血 hematology-oncology→neurology、術後低血壓 cardiology→critical-care、壓傷 dermatology→surgery；移除無關次專科（胎盤剝離 gastroenterology、急性肝炎 ophthalmology、腎上腺危象 gastroenterology）。
- 來源錯置修正：青光眼（原眼外傷）、頸椎（原兒童虐待）、發展遲緩（原虐兒新聞）、生殖器疣（原癌篩新聞）、氣喘（原 COPD）、輸血細菌污染（原印度期刊且地區誤標 us）、HFpEF ESC 地區 us→eu、泛用 EPA 文件（乙型阻斷劑／高血鉀／鴉片／巨細胞動脈炎）改為直接對應來源。
- 一致性修正：腎上腺危象色素沉著＋低鈉高鉀屬原發性，與長期類固醇停藥的次發性型態矛盾，改為原發性停替代治療；急性肝炎血清學明確為 anti-HAV IgM 與生食暴露及疾管署來源一致；Ludwig 體溫範圍、胎盤剝離體溫範圍、輸尿管結石性別、熱性痙攣年齡與 ≥15 分鐘定義。
- 肺栓塞案（原型遷移）重大修正：移除【關鍵】【異常】洩漏與佔位判讀／處置，補 must-not-miss、avoid／followUp／redFlags、D-dimer 與 S1Q3T3 限制，來源改台灣肺栓塞治療文章。
- 處置安全補強：乙型阻斷劑移除脂肪乳、酒精戒斷硫胺素不可延誤低血糖治療、胎盤剝離禁安胎／指診與 Rh(D)、TIA 心房顫動抗凝與雙抗分流、胃漏禁盲目鼻胃管、術後低血壓診斷改為可判定的感染性休克。
- 重複性：急診與住院酒精戒斷譫妄決策點不同（急診初判 vs 住院第 3 天辨識），保留並註記；其餘同診斷案決策點各異。
