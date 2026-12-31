# Batch 01 Part 04 — Independent AI Expert Review

Date: 2026-12-31. Reviewer role: AI expert reviewer (30+ years clinical/medical-education role; **not human**, not human medical review).
Scope: all 43 cases with id prefix `b01p04-` in `data/cases/*/*.json`, reviewed per-case against `clinical_expert_reviewer` skill (consistency, must-not-miss differentials, leakage, investigations, management safety/Taiwan practice, source-region fit, difficulty/specialty, duplication). High-risk/L4 cases reviewed from the named specialty perspective. Revise items were fixed directly in the case JSON, then re-reviewed. Only `b01p04-` case files and this document were edited.

## Counts

- Reviewed: 43
- Initial pass: 20
- Initial revise → fixed → re-review pass: 23
- Reject: 0
- Final `ai-expert-reviewed`: 43

No case was rejected: diagnoses were supported and management was safe after the fixes below. Apparently similar cases each carry a distinct decision point (COPD 15 hypercapnic ED vs 22 triple-cause L4 vs 33 frequent-exacerbator optimization vs 40 mild inpatient; BPH 24 acute retention vs 26 anticoagulated shared decision; schizophrenia 09 suicidal ideation vs 21 relapse; sepsis 07 CLABSI source removal vs 23 urinary vs 35 obstructive drainage; trauma 04 overt shock vs 34 occult shock index). Main systemic defect was source mismatch (tangential, generic landing/education pages, conference abstract, or outdated), corrected to directly corresponding Taiwan/EU/Japan/Korea/US guidelines or reviews. Two clinical fixes beyond sources: ACE-inhibitor angioedema (bradykinin edema does not reliably respond to antihistamine/steroid; epinephrine if anaphylaxis cannot be excluded; early airway) and occult trauma shock (must-not-miss differentials completed; anticoagulant reversal assessment added).

## Per-case table

| Case | Setting / Level / Specialty | Review perspective | Decision | Main issue & fix (or none) | Rationale | Source after review |
|---|---|---|---|---|---|---|
| `b01p04-01-post-biopsy-febrile-uti` | family-medicine / L3 / urology | 泌尿／感染 | revise→pass | 來源為 2013 切片預防性抗生素研究，未涵蓋發熱性 UTI 處置；換韓國 UTI 抗生素指引 | 切片後發燒畏寒先培養、依預防用藥與抗藥性選藥並轉急診，不按摩攝護腺 | Clinical Practice Guidelines for the Antibiotic Treatment of Community-Acquired Urinary Tract Infections |
| `b01p04-02-chronic-hepatitis-b-flare` | inpatient / L1 / gastroenterology | 肝膽科 | pass | 無重大問題 | 黃疸、INR 輕延長與 HBV DNA 高，阻塞排除與抗病毒評估完整，台灣共識對應 | Taiwan consensus statement on the management of chronic hepatitis B |
| `b01p04-03-ckd-uremic-symptoms` | inpatient / L1 / nephrology | 腎臟科 | revise→pass | 來源為 ERA 指引總覽頁過泛；換 KDIGO 2024 CKD 指引 | 尿毒症狀、貧血、酸中毒與小腎一致，透析共享決策與高鉀監測正確 | KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: A primer |
| `b01p04-04-splenic-injury-damage-control` | emergency / L2 / surgery | 外傷外科／重症 | revise→pass | 來源為舊損傷控制手術文；換歐洲外傷大出血指引 | 休克+FAST 陽性不等待 CT、大量輸血與快速止血正確，高風險複審通過 | The European guideline on management of major bleeding and coagulopathy following trauma |
| `b01p04-05-gerd-hpylori-decision` | family-medicine / L3 / gastroenterology | 胃腸科 | revise→pass | 來源出處與地區標示可疑且非指引；換台北全球共識 II | 無警訊 GERD 合併 H. pylori，根除效益、確認根除與 NSAID 檢視正確 | Screening and eradication of Helicobacter pylori for gastric cancer prevention: Taipei Global Consensus II |
| `b01p04-06-psvt-stable` | emergency / L2 / emergency | 心臟／急診 | revise→pass | 來源為 2013 舊 http 指引 PDF；換 JAMA PSVT 綜述 | 穩定窄 QRS 先迷走、房室結阻斷，不穩定同步電擊正確 | Diagnosis and Management of Paroxysmal Supraventricular Tachycardia |
| `b01p04-07-clabsi-icu` | inpatient / L3 / critical-care | 重症／感染 | revise→pass | 來源為 ICU 抗生素教材 PDF 過泛；換 SSC 2021，並補依 MRSA/革蘭陰性風險經驗性覆蓋 | 配對培養、敗血症復甦與移除可疑導管正確，高風險複審通過 | Surviving Sepsis Campaign Guidelines 2021 |
| `b01p04-08-meningococcal-meningitis` | inpatient / L3 / infectious-disease | 感染／重症 | pass | 無重大問題 | 紫斑、腦膜徵象與低血壓，抗生素不待腰穿、隔離通報與接觸者預防正確 | Clinical Guidance for Meningococcal Disease |
| `b01p04-09-schizophrenia-suicidal-ideation` | family-medicine / L3 / psychiatry | 精神科 | revise→pass | 來源為 2010 韓國住院病人自殺意念相關因素研究；換 VA/DoD 思覺失調症指引摘要 | 不獨處、移除手段、計畫/意圖/保護因子評估與同日精神科處置正確 | Pharmacological and Somatic Treatments for First-Episode Psychosis and Schizophrenia: Synopsis of the US Department of Veterans Affairs and US Department of Defense Clinical Practice Guidelines |
| `b01p04-10-mrsa-recurrent-abscess` | family-medicine / L4 / infectious-disease | 感染／皮膚 | pass | 無重大問題 | 反覆膿瘍以切開引流+培養為主，家人傳播、糖尿病與去殖民討論使 L4 成立 | Practical guidelines for the management and treatment of infections caused by MRSA, 2019 edition |
| `b01p04-11-posterior-stroke-vertigo` | emergency / L3 / emergency | 神經／急診 | pass | 無重大問題 | 眩暈合併複視、共濟失調與 AF，再灌流評估與吞嚥監測正確，高風險複審通過 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引 |
| `b01p04-12-severe-asthma-inpatient` | inpatient / L3 / pulmonology | 胸腔／重症 | pass | 無重大問題 | 哮鳴減弱、短句與 CO2 上升提示重度惡化，類固醇與加護通氣評估正確 | Summary of Korean Asthma Guideline |
| `b01p04-13-af-hf-inpatient` | inpatient / L3 / cardiology | 心臟科 | pass | 無重大問題 | AF 快速反應合併肺水腫與低血壓，謹慎速率控制、抗凝出血平衡正確 | 2024 ESC Guidelines for the Management of Atrial Fibrillation |
| `b01p04-14-ards-rv-failure` | emergency / L3 / critical-care | 重症／胸腔 | revise→pass | 來源為 ESICM 文章評論頁；換日本 ARDS 臨床指引 | 肺保護通氣、俯臥、右心液體策略與 ECMO 評估正確，高風險複審通過 | ARDS Clinical Practice Guideline 2021 |
| `b01p04-15-copd-exacerbation-hypercapnia` | emergency / L2 / pulmonology | 胸腔科 | pass | 無重大問題 | 嗜睡+高碳酸酸血症，控制氧氣、NIV 評估與避免鎮靜正確，台灣 COPD 指引對應 | Update on guidelines for the treatment of COPD in Taiwan using evidence and GRADE system-based recommendations |
| `b01p04-16-tia-clinic-urgent` | family-medicine / L2 / emergency | 神經／家醫 | pass | 無重大問題 | 症狀消失仍同日急診 TIA 路徑，腦/頸動脈/心律評估正確 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引 |
| `b01p04-17-incarcerated-hernia-clinic` | family-medicine / L3 / surgery | 一般外科 | revise→pass | 來源為學會 PDF 出處不明；換 WSES 複雜腹壁疝氣指引 | 不可復位+阻塞徵象禁食轉急診、不在門診用力推擠正確 | 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias |
| `b01p04-18-sle-lupus-nephritis` | inpatient / L1 / rheumatology | 風濕免疫／腎臟 | pass | 無重大問題 | 蝶形紅斑、蛋白尿、低補體與 dsDNA，切片分級與免疫抑制前感染篩檢正確 | The Taiwan College of Rheumatology Consensus for the Management of Systemic Lupus Erythematosus |
| `b01p04-19-urticaria-angioedema-inpatient` | inpatient / L2 / dermatology | 皮膚／過敏免疫 | pass | 無重大問題 | 慢性自發性蕁麻疹合併唇水腫，氣道觀察、避免長期類固醇與廣泛忌口正確 | Taiwanese dermatological association consensus for the definition, classification, diagnosis, and management of urticaria: A 2021 update |
| `b01p04-20-adult-asthma-diagnosis` | family-medicine / L1 / pulmonology | 胸腔科 | pass | 無重大問題 | 變異性夜咳喘鳴+可逆阻塞，含 ICS 控制治療與行動計畫正確 | European Respiratory Society Guidelines for the Diagnosis of Asthma in Adults |
| `b01p04-21-schizophrenia-relapse-inpatient` | inpatient / L1 / psychiatry | 精神科 | revise→pass | 來源為換 aripiprazole 長效針共識、與復發處置間接；換日本思覺失調症藥物指引 | 停藥復發、安全評估、代謝副作用與長效針討論正確 | Guideline for pharmacological treatment of schizophrenia 2022 |
| `b01p04-22-copd-niv-complex` | inpatient / L4 / pulmonology | 胸腔／心臟／重症 | pass | 無重大問題 | COPD+肺炎+心衰三病因並存、NIV 與插管門檻衝突，L4 成立，ERS/ATS 對應 | Management of COPD Exacerbations: a European Respiratory Society/American Thoracic Society Guideline |
| `b01p04-23-septic-shock-pyelonephritis-icu` | inpatient / L2 / critical-care | 重症／感染 | revise→pass | 來源為舊敗血症 bundle 爭議投影片；換 SSC 2021 | 泌尿來源敗血性休克 bundle、排除阻塞引流正確，高風險複審通過 | Surviving Sepsis Campaign Guidelines 2021 |
| `b01p04-24-bph-acute-retention` | emergency / L2 / urology | 泌尿科 | pass | 無重大問題 | 急性尿滯留立即導尿、腎損傷與誘發藥物評估，PSA 急性期判讀警示正確 | Korean clinical practice guideline for benign prostatic hyperplasia |
| `b01p04-25-aki-triple-whammy` | inpatient / L2 / nephrology | 腎臟／藥學 | revise→pass | 來源為 NKF 病人衛教 PDF；換 KDIGO AKI 指引 | triple whammy 辨識、停腎毒藥與依容量補液（心衰警戒）正確 | KDIGO Guidelines on AKI |
| `b01p04-26-bph-complex-rezum-decision` | family-medicine / L4 / urology | 泌尿／心臟 | revise→pass | 來源為 Rezum 會議摘要；換 AUA BPH 手術指引 | 大體積、反覆滯留、抗凝與麻醉風險共享決策使 L4 成立 | Surgical Management of Lower Urinary Tract Symptoms Attributed to Benign Prostatic Hyperplasia: AUA Guideline |
| `b01p04-27-cardiorenal-hyperkalemia` | emergency / L2 / nephrology | 心臟／腎臟 | pass | 無重大問題 | 肺水腫+高鉀雙急症同時處理、停 NSAID，台灣心腎共識對應 | 2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II |
| `b01p04-28-dengue-warning-clinic` | family-medicine / L2 / infectious-disease | 感染科 | pass | 無重大問題 | 退燒期警訊、血比容上升與出血，謹慎補液、避 NSAID 正確 | Clinical Care of Dengue |
| `b01p04-29-inpatient-hyperglycemia-t2d` | inpatient / L1 / endocrinology | 內分泌 | revise→pass | 來源為醫院衛教頁；換 ADA 住院糖尿病標準 2026 | 新診斷 T2D 排除酮酸、基礎胰島素策略與併發症篩檢正確 | 16. Diabetes Care in the Hospital: Standards of Care in Diabetes—2026 |
| `b01p04-30-beers-anticholinergic-delirium` | inpatient / L3 / medication-safety | 老年／藥學 | revise→pass | 來源為 Cleveland Clinic 病人頁；換住院藥物誘發譫妄文獻 | 抗膽鹼負荷辨識、減藥與非藥物譫妄照護正確 | Identification and management of in-hospital drug-induced delirium in older patients |
| `b01p04-31-sedative-orthostatic-fall-inpatient` | inpatient / L2 / medication-safety | 老年／藥學 | pass | 無重大問題 | 姿勢性低血壓、夜尿跌倒與藥物時機調整，台灣住院跌倒研究對應 | Potentially inappropriate medication use, polypharmacy, and falls among hospitalized patients |
| `b01p04-32-ace-angioedema-adr` | emergency / L3 / medication-safety | 急診氣道／藥學 | revise→pass | 來源僅 ADR 通報法規；換 ACE 水腫綜述，並補抗組織胺/類固醇對緩激肽水腫不可靠、不能排除過敏性休克時給腎上腺素、腫脹進展及早建立氣道 | 無蕁麻疹舌唇水腫、停藥不挑戰、氣道優先正確 | ACE Inhibitor-Induced Angioedema: a Review |
| `b01p04-33-copd-inhaler-step-therapy` | inpatient / L4 / pulmonology | 胸腔科 | revise→pass | 來源為 tiotropium 換藥研究、與頻繁惡化優化間接；換台灣 COPD 指引 | 頻繁惡化、嗜酸性球、肺炎風險與裝置技巧並評使 L4 成立 | Update on guidelines for the treatment of COPD in Taiwan using evidence and GRADE system-based recommendations |
| `b01p04-34-occult-trauma-shock-index` | emergency / L3 / emergency | 外傷外科／急診 | revise→pass | 鑑別缺骨盆骨折出血等 must-not-miss 且未處理抗凝逆轉評估；補骨盆/胸腔出血鑑別與抗凝藥種類/逆轉評估 | 血壓正常但休克指數與乳酸上升，不以單次血壓排除休克正確 | Use of Reverse Shock Index Multiplied by Simplified Motor Score in a Five-Level Triage System: Identifying Trauma in Adult Patients at a High Risk of Mortality |
| `b01p04-35-obstructive-pyelonephritis` | emergency / L3 / infectious-disease | 泌尿／感染 | pass | 無重大問題 | 阻塞性腎盂腎炎抗生素外必須緊急引流，韓國 UTI 指引對應 | Clinical Practice Guidelines for the Antibiotic Treatment of Community-Acquired Urinary Tract Infections |
| `b01p04-36-preeclampsia-severe-clinic` | family-medicine / L3 / obstetrics-gynecology | 產科 | pass | 無重大問題 | 嚴重高血壓+頭痛視覺症狀立即產科、母胎監測與生產時機評估正確 | Gestational Hypertension and Preeclampsia |
| `b01p04-37-post-rosc-ohca` | emergency / L4 / emergency | 急診／心臟／重症 | revise→pass | 來源為台灣 EMS 歷史綜述、與復甦後照護無關；換 ERC/ESICM 2025 復甦後照護指引 | STEMI 介入、氧合/通氣/血壓目標與延遲神經預後判定使 L4 成立 | European Resuscitation Council and European Society of Intensive Care Medicine Guidelines 2025: Post-Resuscitation Care |
| `b01p04-38-post-thrombolysis-deterioration` | inpatient / L3 / emergency | 神經科 | pass | 無重大問題 | 溶栓後惡化立即停抗栓、緊急 CT 與神外照會正確，台灣中風指引對應 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引 |
| `b01p04-39-metabolic-syndrome-clinic` | family-medicine / L2 / family-medicine | 家醫／內分泌 | revise→pass | 來源為國健署三高技巧衛教頁過泛；換 ADA 糖尿病預防標準 | 代謝症候群+糖尿病前期以整體風險與生活型態處方為主正確 | 3. Prevention or Delay of Diabetes and Associated Comorbidities: Standards of Care in Diabetes—2023 |
| `b01p04-40-copd-mild-inpatient` | inpatient / L1 / pulmonology | 胸腔科 | revise→pass | 來源為 COPD 核心課程投影片；換台灣 COPD 指引 | 輕中度惡化無酸血症，控制氧氣、技巧與戒菸疫苗正確，與 15/22/33 決策點不同 | Update on guidelines for the treatment of COPD in Taiwan using evidence and GRADE system-based recommendations |
| `b01p04-41-fragility-hip-fracture` | emergency / L3 / orthopedics | 骨科／老年 | revise→pass | 來源為骨密度給付利用研究、與骨折處置間接；換 AAOS 髖骨折指引 | 早期手術、抗凝協調、譫妄與 FLS 二級預防正確 | Management of Hip Fractures in the Elderly: Evidence-Based Clinical Practice Guideline |
| `b01p04-42-atypical-pneumonia-clinic` | family-medicine / L3 / infectious-disease | 感染／家醫 | pass | 無重大問題 | 年輕成人乾咳群聚與浸潤，非典型覆蓋與短期追蹤正確，日本呼吸道感染指引對應 | JAID/JSC Guidelines for the Treatment of Respiratory Infectious Diseases |
| `b01p04-43-hcc-chronic-hbv-inpatient` | inpatient / L1 / gastroenterology | 肝膽／腫瘤 | revise→pass | 來源為抗病毒治療中非典型 HCC 研究、與診斷分期間接；換台灣 HCC 共識指引 2023 更新 | 典型增強型態、肝功能與分期決定治療，不以 AFP 單獨確診正確 | Management Consensus Guidelines for Hepatocellular Carcinoma: 2023 Update on Surveillance, Diagnosis, Systemic Treatment, and Posttreatment Monitoring by the Taiwan Liver Cancer Association and the Gastroenterological Society of Taiwan |

## Notes

- Difficulty/specialty: all retained as assigned; L4 cases (10 recurrent MRSA household/DM, 22 COPD+pneumonia+HF, 26 anticoagulated BPH decision, 33 frequent-exacerbator COPD optimization, 37 post-ROSC) each involve treatment conflict/high-risk decisions, not rarity alone.
- All passed cases: `review.status=ai-expert-reviewed`, reviewer recorded as AI role (not human), notes dated 2026-12-31 with specialty perspective and rationale.
- JSON validity re-checked after edits (see validation in handoff).
