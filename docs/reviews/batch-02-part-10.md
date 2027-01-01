# Batch 02 Part 10 — AI Expert Review

審核日期：2027-01-01。審核者：AI expert reviewer（`clinical_expert_reviewer` skill，30 年以上臨床與醫學教育經驗之 AI 專家角色）；**非真人醫師、非人工醫學審核（not human-reviewed）**。通過病例狀態記錄為 `ai-expert-reviewed`。

範圍：batch 02 part 10 全部 42 案（`b02p10-`）逐案審核，未抽查。逐案檢查病史／理學／生命徵象一致性、must-not-miss 鑑別、診斷洩漏、檢查優先序與判讀、處置與 disposition 安全、來源是否直接對應且限台灣／歐盟／日本／韓國／美國、難度與專科標記、與既有病例之決策點重複。L4 案（08 精神科、11 小兒／重症、16 外科／重症、19 血液腫瘤、26 心臟／腎臟／重症、40 感染／胸腔／重症）以對應專科視角複審，均有處置衝突、非典型表現或高風險決策，非僅因罕見。

## 彙總

- 初審 pass：7 案（06、07、10、16、24、30、32）
- 初審 revise：33 案（全數已修正 case 與 spec，複審通過）
- 初審 reject：2 案（01 與 `b02p07-21-public-aed-ohca` 實質重複、25 與 `b01p04-34-occult-trauma-shock-index` 實質重複；均同 slot 改寫後再審通過，舊 case file 已移除）
  - 01 改為 AED 不建議電擊時持續 CPR（emergency／L1／emergency／japan 不變）
  - 25 改為甲醇中毒視力模糊與高陰離子間隙酸中毒（emergency／L3／emergency／taiwan 不變）
- 最終：42 案全數 `ai-expert-reviewed`（AI 專家審核，非真人）
- 修正後難度分布：L1 7、L2 16、L3 13、L4 6（12 L2→L3、31 L1→L3、36 L1→L2，已同步 slots）
- 修正後來源地區：taiwan 28、korea 6、japan 5、us 2、eu 1（13、19 亞太共識誤標 taiwan，換iwCLL 並改 us，已同步 slots）
- 來源限制誠實註明：34 台灣重症敗血症來源主題直接但年代較舊、38 台灣疝氣來源較泛、41 FLS 來源直接支持骨折聯絡服務而手術／抗凝決策以多專科評估表述；臨床內容已依現行原則修正，未宣稱為現行指引。
- 驗證：`node scripts/validate-cases.mjs` 全域通過（Case validation passed）。未 commit、未 push；工作樹既存 `.github/workflows/deploy-pages.yml` 刪除與其他 part 變更非本任務，未更動。

## 逐案清單

| Case | Setting / 難度 / 主專科 | 初審 | 主要問題與修正（複審結果） | 來源判斷 |
|---|---|---|---|---|
| b02p10-01-aed-no-shock-advised | emergency / L1 / emergency | reject→改寫後pass | reject→同slot改寫→pass。原公共AED可電擊案與b02p07-21實質重複；改為AED不建議電擊仍持續CPR、再分析與ROSC評估，日本公共AED來源直接對應，L1適當。 | Guidelines for Optimal Placement and Accessibility of Public-Access AEDs（japan） |
| b02p10-02-febrile-seizure-observation | inpatient / L2 / pediatrics | revise→修正後pass | revise→pass。舊來源換日本熱性痙攣指引；單純型不常規抽血，住院改條件式，腦膜徵象與家長衛教完整，L2適當。 | New guidelines for management of febrile seizures in Japan（japan） |
| b02p10-03-asthma-spacer-discharge | inpatient / L1 / pediatrics | revise→修正後pass | revise→pass。學會目錄頁換2023台灣兒童氣喘指引；胸部X光改條件式，spacer技巧與行動計畫正確，L1適當。 | 台灣兒童氣喘診療指引（2023）（taiwan） |
| b02p10-04-cardiorenal-nsaid-review | family-medicine / L3 / nephrology | revise→修正後pass | revise→pass。肺囉音、尿少、高鉀下disposition改同日急診/專科評估；停NSAID與替代止痛、不可自行全停心腎藥正確，L3適當。 | 2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II（taiwan） |
| b02p10-05-preventive-prioritization | family-medicine / L3 / family-medicine | revise→修正後pass | revise→pass。補腰圍96cm與TG/HDL使代謝症候群成立，增國健署來源；整體風險而非單一數值處置正確，L3適當。 | Adult Preventive Healthcare Services（taiwan）; 代謝症候群（taiwan） |
| b02p10-06-interval-appendectomy-decision | inpatient / L3 / surgery | pass | pass。青少年闌尾膿瘍引流後間隔切除共享決策，鑑別含克隆氏症與卵巢病灶，台灣來源直接對應，L2適當。 | Therapeutic effectiveness of percutaneous drainage and factors for performing an interval appendectomy in pediatric appendiceal abscess（taiwan） |
| b02p10-07-atypical-femur-prodrome | inpatient / L2 / orthopedics | pass | pass。長期雙磷酸鹽、大腿前驅痛與外側皮質增厚一致，雙側影像、保護負重與停藥評估正確，韓國AFF共識直接對應，L2適當。 | Position Statement: Atypical Femoral Fracture from the Korean Society for Bone and Mineral Research in 2023（korea） |
| b02p10-08-lai-switch-relapse-risk | inpatient / L4 / psychiatry | revise→修正後pass | revise→pass。L4精神科複審：自傷風險、反覆停藥、靜坐不能與代謝副作用衝突成立；明示既往口服aripiprazole耐受、口服重疊與安全計畫，台灣LAI共識直接對應。 | Taiwan Expert Consensus Recommendations for Switching to Aripiprazole Long-Acting Once-Monthly in Patients with Schizophrenia（taiwan） |
| b02p10-09-gdm-diet-insulin-threshold | family-medicine / L3 / obstetrics-gynecology | revise→修正後pass | revise→pass。補28週、飲食兩週與空腹98–112mg/dL，來源換韓國糖尿病學會2025指引，產後OGTT完整，L3適當。 | 2025 Clinical Practice Guidelines for Diabetes Management in Korea: Recommendation of the Korean Diabetes Association（korea） |
| b02p10-10-af-inpatient-anticoag-bleed | inpatient / L3 / cardiology | pass | pass。住院肺炎誘發AF，速率、誘因與抗凝出血平衡一致，2024 ESC AF指引直接對應，L3適當。 | 2024 ESC Guidelines for the Management of Atrial Fibrillation（eu） |
| b02p10-11-near-fatal-asthma | emergency / L4 / pediatrics | revise→修正後pass | revise→pass。L4小兒/重症複審：沉默胸、嗜睡、低氧成立；目錄頁換2023台灣兒童氣喘指引，X光改條件式並補輔助治療與通氣團隊。 | 台灣兒童氣喘診療指引（2023）（taiwan） |
| b02p10-12-copd-niv-decision | emergency / L3 / pulmonology | revise→修正後pass | revise→pass。難度L2→L3（高碳酸酸血症、NIV與升級通氣）；來源換2019台灣肺阻塞指引，補受控氧與血氣複查。 | 2019 台灣肺阻塞臨床照護指引（簡明版）（taiwan） |
| b02p10-13-cll-btk-bleeding-af | inpatient / L3 / hematology-oncology | revise→修正後pass | revise→pass。亞太共識誤標taiwan，換iwCLL並改us；明示ibrutinib、CYP3A與抗凝/抗血小板共同決策，L3適當。 | iwCLL guidelines for diagnosis, indications for treatment, response assessment, and supportive management of CLL（us） |
| b02p10-14-stable-psvt-vagal | emergency / L1 / emergency | revise→修正後pass | revise→pass。穩定PSVT改良Valsalva順序正確，補adenosine條件、同步電擊備援與誘因評估，台灣來源對應，L1適當。 | 陣發性上心室性心律不整治療指引（taiwan） |
| b02p10-15-vap-deescalation | inpatient / L3 / critical-care | revise→修正後pass | revise→pass。泛用ICU教育來源換台灣肺炎指引；補抗藥風險、培養導向降階與約七天療程評估，L3適當。 | Recommendations and guidelines for the treatment of pneumonia in Taiwan（taiwan） |
| b02p10-16-anastomotic-leak-sepsis | inpatient / L4 / surgery | pass | pass。L4外科/重症複審：術後吻合漏敗血症，復甦、抗生素與來源控制時機正確，影像不延誤手術。 | The Japan Society for Surgical Infection: guidelines for the prevention, detection, and management of gastroenterological surgical site infection, 2018（japan） |
| b02p10-17-home-bp-confirmation | family-medicine / L2 / family-medicine | revise→修正後pass | revise→pass。補722居家平均118/74與130/80門檻，來源換台灣2022高血壓指引，白袍型態成立，L2適當。 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension（taiwan） |
| b02p10-18-npo-insulin-hypoglycemia | inpatient / L2 / endocrinology | revise→修正後pass | revise→pass。明示基礎/餐前胰島素、metformin與SGLT2禁食處理差異，增台灣住院血糖來源，L2適當。 | 2022第2型糖尿病臨床照護指引 DAROC Clinical Practice Guidelines for Type 2 Diabetes Care（taiwan）; 住院患者之血糖控制（taiwan） |
| b02p10-19-cll-rapid-node-richter | family-medicine / L4 / hematology-oncology | revise→修正後pass | revise→pass。L4血液腫瘤複審：快速不對稱淋巴結、B症狀與LDH上升，Richter轉化不可延誤切片；來源換iwCLL/us，PET/CT選切片點。 | iwCLL guidelines for diagnosis, indications for treatment, response assessment, and supportive management of CLL（us） |
| b02p10-20-osteoporosis-post-fracture-start | inpatient / L2 / endocrinology | revise→修正後pass | revise→pass。舊骨鬆來源換2023台灣骨鬆共識指引；補高再骨折風險、序貫治療與啟藥前鈣/維生素D，L2適當。 | 2023 台灣成人骨質疏鬆症防治之共識及指引（taiwan） |
| b02p10-21-npc-unilateral-effusion | inpatient / L2 / ent | revise→修正後pass | revise→pass。鼻咽切片與MRI升essential，EBV DNA陰性不能排除，台灣成人單側積液來源直接對應，L2適當。 | Early Recognition of Nasopharyngeal Cancer in Adults with Only Otitis Media with Effusion（taiwan） |
| b02p10-22-stroke-thrombolysis-window | emergency / L2 / emergency | revise→修正後pass | revise→pass。補溶栓前血壓門檻、最後正常時間與抗凝/出血禁忌，檢查不延誤再灌流，台灣中風指引對應，L2適當。 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引（taiwan） |
| b02p10-23-neutropenic-fever-first-actions | inpatient / L1 / hematology-oncology | revise→修正後pass | revise→pass。增台灣發熱性嗜中性球低下指引，明示ANC<500、一小時內抗綠膿桿菌治療與萬古黴素適應症，L1適當。 | Guidelines for the use of antimicrobial agents in patients with febrile neutropenia in Taiwan（taiwan）; 2016 guideline strategies for the use of antifungal agents in patients with hematological malignancies or hematopoietic stem cell transplantation recipients in Taiwan（taiwan） |
| b02p10-24-asthma-control-inhaler-step | family-medicine / L2 / pulmonology | pass | pass。夜咳與SABA頻繁、技巧依從性與ICS升階一致，韓國氣喘指引直接對應，L2適當。 | Summary of Korean Asthma Guideline（korea） |
| b02p10-25-methanol-visual-acidosis | emergency / L3 / emergency | reject→改寫後pass | reject→同slot改寫→pass。原隱匿外傷休克指數與b01p04-34實質重複；改甲醇中毒延遲視力模糊與高陰離子間隙酸中毒，不等濃度給解毒劑並評估透析，台灣研究來源，L3適當。 | Acute kidney injury and the risk of mortality in patients with methanol intoxication（taiwan） |
| b02p10-26-hypertensive-emergency-organ | inpatient / L4 / cardiology | revise→修正後pass | revise→pass。L4心臟/腎臟/重症複審：多器官急性損傷與降壓速度衝突；補第一小時MAP降幅與可控靜脈降壓，台灣高血壓指引對應。 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension（taiwan） |
| b02p10-27-ckd-albuminuria-confirm | family-medicine / L2 / nephrology | revise→修正後pass | revise→pass。錯誤日本CKD URL換日本腎臟學會2023指引重點，補三個月持續性與ACR≥30確認，L2適當。 | Essential points from evidence-based clinical practice guideline for chronic kidney disease 2023（japan） |
| b02p10-28-acei-start-monitoring | family-medicine / L2 / nephrology | revise→修正後pass | revise→pass。補肌酸酐上升≤約30%判讀、懷孕與脫水停藥警訊，台灣來源對應，L2適當。 | 2025 Taiwan consensus recommendations for primary care of chronic kidney disease（taiwan） |
| b02p10-29-copd-discharge-oxygen | inpatient / L2 / pulmonology | revise→修正後pass | revise→pass。泛用課程來源換2019台灣肺阻塞指引，補長期氧氣標準與複評，活動下降不自動給氧，L2適當。 | 2019 台灣肺阻塞臨床照護指引（簡明版）（taiwan） |
| b02p10-30-knee-oa-exercise-first | family-medicine / L1 / orthopedics | pass | pass。膝OA運動肌力與功能目標優先，鑑別含化膿性關節炎，韓國來源對應，L2適當。 | Recommended and real-world treatment of knee osteoarthritis in Korea: differences and compromises（korea） |
| b02p10-31-sle-fever-flare-infection | emergency / L3 / rheumatology | revise→修正後pass | revise→pass。難度L1→L3：SLE感染與flare/腎炎並存及免疫抑制衝突；補尿沉渣、補體趨勢與腎切片評估，台灣來源對應。 | The Taiwan College of Rheumatology Consensus for the Management of Systemic Lupus Erythematosus（taiwan） |
| b02p10-32-frailty-sarcopenia-plan | family-medicine / L2 / family-medicine | pass | pass。衰弱肌少客觀功能、營養與抗阻平衡訓練一致，韓國衰弱指引直接對應，L2適當。 | Clinical Practice Guidelines for Managing Frailty in Community-Dwelling Korean Elderly Adults in Primary Care Settings（korea） |
| b02p10-33-fast-prehospital-notification | emergency / L1 / emergency | revise→修正後pass | revise→pass。與22區隔為到院前辨識通報而非溶栓評估；來源換台灣中風指引，補不自行駕車/給藥，L1適當。 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引（taiwan） |
| b02p10-34-sepsis-fluid-overload-balance | inpatient / L3 / critical-care | revise→修正後pass | revise→pass。補MAP目標、周邊去甲腎上腺素橋接、泌尿阻塞來源控制與小量輸液反覆評估；台灣重症來源主題直接但年代較舊，已註明限制，L3適當。 | Controversies in Surviving Sepsis Campaign Sepsis Bundles（taiwan） |
| b02p10-35-resistant-hypertension-workup | family-medicine / L3 / cardiology | revise→修正後pass | revise→pass。診斷改疑似頑固型，先排除量測、依從性與NSAID等假性頑固，台灣高血壓指引對應，L3適當。 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension（taiwan） |
| b02p10-36-missed-dialysis-hyperkalemia | emergency / L2 / nephrology | revise→修正後pass | revise→pass。難度L1→L2；明示高尖T/QRS變寬，鈣劑穩定心肌、移鉀橋接與緊急透析，韓國透析指引對應透析照護。 | Executive summary of the Korean Society of Nephrology 2021 clinical practice guideline for optimal hemodialysis treatment（korea） |
| b02p10-37-sulfonylurea-hypoglycemia-obs | emergency / L2 / endocrinology | revise→修正後pass | revise→pass。明示長效磺醯尿素、老年CKD延遲復發，至少24小時觀察與octreotide評估，台灣來源對應，L2適當。 | 2022第2型糖尿病臨床照護指引 DAROC Clinical Practice Guidelines for Type 2 Diabetes Care（taiwan） |
| b02p10-38-incarcerated-hernia-recognition | inpatient / L1 / surgery | revise→修正後pass | revise→pass。補絞窄警訊與疑絞窄不徒手復位，影像不延誤外科；台灣疝氣來源主題對應但較泛，已註明，L1適當。 | 台灣疝氣醫學會 Taiwanese Hernia Society（taiwan） |
| b02p10-39-vascular-dementia-delirium | inpatient / L2 / neurology | revise→修正後pass | revise→pass。補譫妄量表、無症狀菌尿不自動歸因UTI、避免常規鎮靜，台灣失智來源對應，L2適當。 | Taiwan Dementia Treatment Guideline（taiwan） |
| b02p10-40-tb-massive-hemoptysis | emergency / L4 / infectious-disease | revise→修正後pass | revise→pass。L4感染/胸腔/重症複審：大量咳血氣道、隔離與栓塞決策；診斷改疑似肺結核，補出血側朝下、備血與痰檢驗。 | Taiwan Guidelines for TB Diagnosis & Treatment（taiwan） |
| b02p10-41-hip-fracture-fls-delirium | inpatient / L3 / orthopedics | revise→修正後pass | revise→pass。補24–48小時手術目標、抗凝種類/最後劑量、區域止痛與譫妄預防；FLS來源直接支持骨折聯絡服務，手術決策以多專科評估表述，L3適當。 | The development of Taiwan Fracture Liaison Service network（taiwan） |
| b02p10-42-ici-endocrine-irae | inpatient / L2 / endocrinology | revise→修正後pass | revise→pass。補疑腎上腺危象先壓力劑量類固醇、甲狀腺荷爾蒙順序與垂體軸評估，日本irAE指引直接對應，L2適當。 | Management of immune-related adverse events in endocrine organs induced by immune checkpoint inhibitors: clinical guidelines of the Japan Endocrine Society（japan） |
