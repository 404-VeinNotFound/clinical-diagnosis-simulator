# Batch 01 Part 01 — Independent AI Expert Review

Date: 2026-12-31. Reviewer role: AI expert reviewer (30+ years clinical/medical-education role; **not human**, not human medical review).
Scope: all 43 cases with id prefix `b01p01-` in `data/cases/*/*.json`, reviewed per-case against `clinical_expert_reviewer` skill (consistency, must-not-miss differentials, leakage, investigations, management safety/Taiwan practice, source-region fit, difficulty/specialty, duplication). High-risk/L4 cases reviewed from the named specialty perspective. Revise items were fixed directly in the case JSON and mirrored in `data/expansion/batch-01-part-01.json`, then re-reviewed.

## Counts

- Reviewed: 43
- Initial pass: 16
- Initial revise → fixed → re-review pass: 27
- Reject: 0
- Final `ai-expert-reviewed`: 43

No case was rejected: diagnoses were supported, management was safe after the fixes below, and apparently similar cases (three cervical-lesion, two iron-deficiency, two asthma/wheeze, two frailty/fall, latent/active/HIV TB, severe CAP vs septic shock) each carry a distinct clinical decision point. Main systemic defect was source mismatch (tangential, generic landing/index pages, or outdated), corrected to directly corresponding Taiwan/EU/Japan/Korea/US guidelines or reviews.

## Per-case table

| Case | Setting / Level / Specialty | Review perspective | Decision | Main issue & fix (or none) | Rationale | Source after review |
|---|---|---|---|---|---|---|
| `b01p01-adolescent-heavy-menstrual-bleeding` | family-medicine / L1 / obstetrics-gynecology | 青少年婦科／血液 | revise→pass | 來源為日本婦科指引總論；換 ACOG 青少年出血性疾病意見 | 初經後經血過多+其他出血史篩檢 vWD，保密詢問正確 | Screening and Management of Bleeding Disorders in Adolescents With Heavy Menstrual Bleeding: ACOG Committee Opinion Summary, Number 785 |
| `b01p01-aml-leukostasis-risk` | inpatient / L2 / hematology-oncology | 血液腫瘤／重症 | pass | 高風險複審通過 | 淤滯、DIC、腫瘤溶解並行，輸紅血球黏稠度警示正確 | JSH practical guidelines for hematological malignancies, 2023: I. Leukemia-1. Acute myeloid leukemia (AML) |
| `b01p01-anticholinergic-delirium` | inpatient / L3 / medication-safety | 老年／藥學 | revise→pass | 來源為不當用藥跌倒研究與譫妄處置間接；換藥物誘發譫妄文獻 | 去除誘因優於鎮靜，尿滯留便秘感染並評 | Identification and management of in-hospital drug-induced delirium in older patients |
| `b01p01-atopic-dermatitis-herpeticum` | inpatient / L3 / dermatology | 皮膚／感染／眼科 | revise→pass | 來源為 2009 異位性皮膚炎指引過舊；換濕疹疱疹綜述 | 疼痛群聚水泡+眼紅，PCR 與及早抗病毒正確 | Eczema herpeticum in atopic dermatitis |
| `b01p01-cardiorenal-decongestion` | inpatient / L3 / nephrology | 心臟／腎臟 | pass | 無重大問題 | 充血未解與肌酸酐上升並存，去充血不因肌酸酐單獨停止，台灣心腎共識對應 | 2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II |
| `b01p01-child-asthma-inpatient-plan` | inpatient / L3 / pediatrics | 小兒過敏氣喘 | revise→pass | 來源為學會出版品清單頁；換日本兒童氣喘指引 | 住院惡化與出院行動計畫、技巧回示範完整 | Japanese guidelines for childhood asthma 2020 |
| `b01p01-chronic-rhinosinusitis-polyps` | family-medicine / L2 / ent | 耳鼻喉 | pass | 無重大問題 | >12 週、嗅覺喪失、息肉與氣喘/阿斯匹靈敏感表型完整，EPOS 對應 | Executive Summary of EPOS 2020 Including Integrated Care Pathways |
| `b01p01-diabetic-macular-edema-referral` | family-medicine / L1 / ophthalmology | 眼科 | pass | 無重大問題 | 中央變形視力、OCT 水腫與全身風險控制，台灣共識對應 | Management of diabetic macular edema: experts' consensus in Taiwan |
| `b01p01-drug-induced-liver-injury` | inpatient / L2 / medication-safety | 肝膽／藥學 | revise→pass | 來源僅不良反應通報法規；換 ACG DILI 指引 | 停懷疑藥、排除阻塞病毒、INR 監測與通報紀錄正確 | ACG Clinical Guideline: Diagnosis and Management of Idiosyncratic Drug-Induced Liver Injury |
| `b01p01-early-appendicitis` | emergency / L1 / surgery | 一般外科 | revise→pass | 來源僅抗生素統合分析、sex=any 卻 hCG 陰性定版；換 SAGES 指引，hCG 改育齡女性條件式 | 疼痛轉移、食慾差、局部壓痛一致，must-not-miss 含子宮外孕 | Guideline for the Diagnosis and Treatment of Appendicitis |
| `b01p01-elderly-fall-anticoagulant` | emergency / L3 / family-medicine | 神經外科／老年醫學 | revise→pass | 來源為預防保健服務與頭傷無關；換 2026 頭傷指引 | 高齡+抗凝+頭痛嘔吐，CT 見小量硬腦膜下血腫，逆轉與跌倒原因並評 | The Scandinavian Neurotrauma Committee 2026 guidelines for initial management of minimal, mild and moderate head injuries in adults |
| `b01p01-first-episode-psychosis` | emergency / L2 / psychiatry | 精神科 | revise→pass | 來源為 APA 指引總覽頁過泛；換 VA/DoD FEP 指引，補精神衛生法強制住院評估 | 安全、物質與器質性排除、家屬資訊完整 | Pharmacological and Somatic Treatments for First-Episode Psychosis and Schizophrenia: Synopsis of the US Department of Veterans Affairs and US Department of Defense Clinical Practice Guidelines |
| `b01p01-frail-multimorbidity-deprescribing` | family-medicine / L4 / family-medicine | 老年／家醫／藥學 | revise→pass | L4 來源為三高衛教與去處方無關；換韓國衰弱指引 | 目標導向、放寬控制、篩檢依價值，L4 處置衝突成立 | Clinical Practice Guidelines for Managing Frailty in Community-Dwelling Korean Elderly Adults in Primary Care Settings |
| `b01p01-frailty-fall-discharge` | emergency / L1 / family-medicine | 老年醫學／復健 | pass | 無重大問題 | 衰弱肌少、藥物、居家環境決定出院安全，與抗凝頭傷案決策點不同 | Clinical Practice Guidelines for Managing Frailty in Community-Dwelling Korean Elderly Adults in Primary Care Settings |
| `b01p01-hbv-flare-jaundice` | emergency / L1 / gastroenterology | 肝膽科 | pass | 無重大問題 | 黃疸+INR 延長警訊、病毒量與阻塞排除，台灣共識來源對應 | Taiwan consensus statement on the management of chronic hepatitis B |
| `b01p01-hip-fracture-secondary-prevention` | family-medicine / L3 / orthopedics | 骨科／老年 | pass | 無重大問題 | 脆弱骨折後骨鬆藥、營養、復健與防跌並行，台灣 FLS 來源對應 | The development of Taiwan Fracture Liaison Service network |
| `b01p01-hiv-tb-coinfection` | inpatient / L2 / infectious-disease | 感染 | revise→pass | 來源為 1993-2006 監測研究過舊；換 ATS/CDC/ERS/IDSA 結核指引 | 隔離、交互作用、ART 時機與 IRIS 監測完整 | Updates on the Treatment of Drug-Susceptible and Drug-Resistant Tuberculosis: An Official ATS/CDC/ERS/IDSA Clinical Practice Guideline |
| `b01p01-home-bp-hypertension` | family-medicine / L2 / family-medicine | 家醫／心臟 | pass | 無重大問題 | 診間正常居家高為隱匿性高血壓，標準化量測與靶器官評估正確 | Key Points of the 2019 Japanese Society of Hypertension Guidelines for the Management of Hypertension |
| `b01p01-ici-thyroiditis-phase` | inpatient / L2 / endocrinology | 內分泌／腫瘤 | pass | 無重大問題 | 雙相甲狀腺炎辨識避免誤用抗甲狀腺藥，腎上腺篩檢並行 | Management of immune-related adverse events in endocrine organs induced by immune checkpoint inhibitors: clinical guidelines of the Japan Endocrine Society |
| `b01p01-inpatient-iron-deficiency-transfusion` | inpatient / L2 / family-medicine | 輸血／胃腸 | revise→pass | 來源為 2013 缺鐵文未涵蓋輸血門檻；換 AABB 2023 | 穩定病人限制性輸血、症狀與共病決策，病因追蹤不取消 | Red Blood Cell Transfusion: 2023 AABB International Guidelines |
| `b01p01-inpatient-psvt-stable` | inpatient / L1 / emergency | 心臟／急診 | revise→pass | 來源為舊 http 指引 PDF；換 JAMA PSVT 綜述 | 穩定窄 QRS 先迷走、藥物禁忌、不穩定電擊準備正確 | Diagnosis and Management of Paroxysmal Supraventricular Tachycardia |
| `b01p01-inpatient-steroid-hyperglycemia` | inpatient / L3 / endocrinology | 內分泌／藥學 | revise→pass | 來源為糖尿病指引投影片；換 ADA 住院糖尿病標準 | 進食配對、類固醇減量預調、夜間低血糖預防完整 | 16. Diabetes Care in the Hospital: Standards of Care in Diabetes—2026 |
| `b01p01-intermittent-bowel-obstruction` | family-medicine / L2 / surgery | 一般外科 | revise→pass | 來源為課程簡章；換 Bologna 指引，腹部 X 光降為 useful 並註明 CT 為選 | 沾黏阻塞間歇發作，絞窄缺血警訊與轉診時機明確 | Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group |
| `b01p01-iron-deficiency-gi-red-flags` | family-medicine / L2 / family-medicine | 家醫／胃腸 | revise→pass | 來源為 2013 舊文；換 2025 AAFP 評估處置 | 中老年缺鐵+黑便需雙向內視鏡病因追蹤，不只補鐵 | Iron Deficiency Anemia: Evaluation and Management |
| `b01p01-latent-tb-contact` | family-medicine / L1 / infectious-disease | 感染／公衛 | pass | 無重大問題 | 先排除活動性結核再預防治療，肝毒性監測完整 | Diagnosis and Treatment of Latent Tuberculosis Infection in Adults in South Korea |
| `b01p01-low-risk-thyroid-cancer-surveillance` | family-medicine / L3 / surgery | 內分泌／甲狀腺外科 | pass | 無重大問題 | 低風險選案、超音波追蹤與轉換手術門檻，韓國指引直接對應 | 2025 Korean Thyroid Association Clinical Management Guideline on Active Surveillance for Low-Risk Papillary Thyroid Carcinoma |
| `b01p01-malignant-mca-infarction` | inpatient / L2 / neurology | 神經／神經外科 | pass | 高風險複審通過 | 水腫進展、瞳孔變化及早減壓討論，韓國指引對應 | Updated Korean Clinical Practice Guidelines on Decompressive Surgery for Malignant Middle Cerebral Artery Territory Infarction |
| `b01p01-mds-severe-anemia-infection` | emergency / L3 / hematology-oncology | 血液腫瘤／感染 | revise→pass | 未明 ANC 與抗生素時效；補 ANC 分層、培養後不延誤經驗性抗生素 | 三系低下+發燒先處理感染出血，再骨髓分層 | ESMO Clinical Practice Guideline: Myelodysplastic Syndromes |
| `b01p01-meningococcal-purpura` | emergency / L3 / infectious-disease | 感染／重症 | pass | 高風險複審通過 | 紫斑擴散+灌流差，抗生素不待腰穿、隔離通報接觸者預防正確 | Clinical Guidance for Meningococcal Disease |
| `b01p01-new-af-anticoagulation` | family-medicine / L1 / cardiology | 心臟 | revise→pass | 來源為 2013 舊 AF 指引；換 ESC 2024 | 中風/出血平衡、腎功能與交互作用、誘因篩檢完整 | 2024 ESC Guidelines for the Management of Atrial Fibrillation |
| `b01p01-obstructive-urosepsis` | emergency / L2 / critical-care | 泌尿／重症 | revise→pass | 來源為舊敗血症 bundle 投影片；換 SSC 2021 | 阻塞感染需引流而非僅抗生素，決策點明確 | Surviving Sepsis Campaign Guidelines 2021 |
| `b01p01-pneumonia-septic-shock` | emergency / L4 / critical-care | 重症／感染 | revise→pass | L4 來源僅 ICU 抗生素教材；換 SSC 2021，補周邊升壓藥不延誤 | 乳酸、器官障礙、輸液反應與升壓並行，L4 複雜決策成立 | Surviving Sepsis Campaign Guidelines 2021 |
| `b01p01-postcoital-bleeding-cervical-lesion` | emergency / L2 / obstetrics-gynecology | 婦科／婦癌 | revise→pass | 來源為子宮頸癌生育保存與本案無關；換 ASCCP 2019 | 接觸性出血+可見病灶需組織診斷，STI 與伴侶處理並行 | 2019 ASCCP Risk-Based Management Consensus Guidelines for Abnormal Cervical Cancer Screening Tests and Cancer Precursors |
| `b01p01-postmenopausal-cervical-lesion` | emergency / L3 / obstetrics-gynecology | 婦癌 | revise→pass | 來源為保留生育手術病例系列錯置；換 ACOG 停經後出血意見 | 停經後出血+潰瘍病灶+內膜增厚，雙路徑取樣正確 | ACOG Committee Opinion No. 734: The Role of Transvaginal Ultrasonography in Evaluating the Endometrium of Women With Postmenopausal Bleeding |
| `b01p01-postpartum-placenta-accreta-bleeding` | emergency / L4 / obstetrics-gynecology | 產科／麻醉／輸血 | revise→pass | L4 來源為 2014 日本指引書目紀錄；換 ACOG/SMFM 共識，補早期 tranexamic acid 評估 | 不強拉胎盤、大量輸血與團隊手術，L4 成立 | Obstetric Care Consensus No. 7: Placenta Accreta Spectrum |
| `b01p01-pregnancy-cervical-bleeding` | emergency / L4 / obstetrics-gynecology | 婦癌／母胎醫學 | revise→pass | L4 補無顯影劑 MRI 分期討論與避免錐狀切除盲目止血 | 懷孕不延後組織診斷，母胎雙評估與共同決策 | 癌症與懷孕: Management of CIN lesions and cervical cancer in pregnancy |
| `b01p01-preschool-recurrent-wheeze` | family-medicine / L3 / pediatrics | 小兒過敏氣喘 | pass | 無重大問題 | 學齡前喘鳴表型、間隔器技巧與行動計畫，日本指引對應 | Japanese guidelines for childhood asthma 2020 |
| `b01p01-rapid-cognitive-decline` | family-medicine / L2 / neurology | 神經 | pass | 無重大問題 | 快速退化先篩藥物/B12/結構病灶，路易體抗精神病藥警示正確 | Taiwan Dementia Treatment Guideline |
| `b01p01-severe-cap-oxygen` | emergency / L2 / critical-care | 重症／胸腔 | revise→pass | 來源僅類固醇指引圖卡；換 IDSA CAP 路徑，補重症輔助類固醇禁忌評估 | 低氧+呼吸功+多葉浸潤，升級呼吸支持門檻明確 | Community-Acquired Pneumonia Clinical Pathway |
| `b01p01-severe-dengue-plasma-leakage` | emergency / L4 / infectious-disease | 感染／重症 | revise→pass | L4 來源為疾管署書籍清單頁；換 CDC 登革熱臨床照護，補避免預防性血小板輸注 | 退燒期滲漏、血比容上升與謹慎輸液，L4 成立 | Clinical Care of Dengue |
| `b01p01-stroke-large-vessel-transfer` | emergency / L3 / emergency | 神經／神經介入 | pass | 高風險複審通過 | 最後正常時間、影像排除出血、溶栓取栓轉院同步 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引 |
| `b01p01-tb-infection-control` | inpatient / L2 / infectious-disease | 感染／公衛 | revise→pass | 來源為疾管署手冊索引頁過泛；換 ATS/CDC/ERS/IDSA 結核指引 | 空氣隔離、通報、接觸者與都治完整 | Updates on the Treatment of Drug-Susceptible and Drug-Resistant Tuberculosis: An Official ATS/CDC/ERS/IDSA Clinical Practice Guideline |
| `b01p01-urticaria-angioedema-observation` | inpatient / L2 / dermatology | 過敏免疫／急診氣道 | revise→pass | 舌腫進展+喉嚨緊僅寫腎上腺素評估不足；改立即肌肉注射腎上腺素不待抗組織胺 | 氣道觀察、誘因時間軸與 ACE 抑制劑討論正確 | Taiwanese dermatological association consensus for the definition, classification, diagnosis, and management of urticaria: A 2021 update |

## Notes

- Difficulty/specialty: all retained as assigned; L4 cases (pneumonia septic shock, postpartum accreta bleeding, pregnancy cervical bleeding, severe dengue, frail multimorbidity deprescribing) each involve treatment conflict/high-risk decisions, not rarity alone.
- All passed cases: `review.status=ai-expert-reviewed`, reviewer recorded as AI role (not human), notes dated 2026-12-31 with specialty perspective and rationale.
- JSON validity re-checked after edits (see validation in handoff).
