# Batch 01 Part 08 — AI Expert Review

- 日期：2026-12-31
- 審核者：AI expert reviewer（`clinical_expert_reviewer` skill，30 年以上臨床與醫學教育經驗視角）；**不是真人醫師，未做真人人工醫學審核**。
- 範圍：全部 42 案 `b01p08-01`–`b01p08-42`，逐案審核（主訴/病史/理學/生命徵象一致性、診斷線索、must-not-miss 鑑別、檢查優先序、處置安全、來源地區與對應、難度/專科）。
- 結果：初審 **pass 0 / revise 42 / reject 0**；revise 全部修正後逐案重審，**最終 pass 42 / reject 0**，狀態改為 `ai-expert-reviewed`。
- 高風險/L4 複審視角：01 內分泌+骨科、02 泌尿+感染+重症、10 婦癌+生殖醫學、14 內分泌+重症、17/18/19/21/30 小兒/重症、24 神經中風、33 婦產、36/40 胸腔/腎臟+心臟、42 外科+重症。
- 全批系統性問題（42 案皆有，已全數修正）：`redFlags` 原為 keyClues 複製、`mustNotMiss` 多標在良性鑑別而漏標真正 must-not-miss、`avoid`/`followUp` 為通用模板、`consultation` 全空。已逐案改為病例專屬內容。
- 難度判斷：L1 的 13/24/30/38 為典型表現辨識題（處置升級已在 management 明示），L4 的 01/02/10/40 具跨系統交互或處置衝突，維持原標記以免破壞配額；專科標記全數正確。
- 來源查證：2026 年來源（JSGE 消化性潰瘍、ASH 缺鐵、JRS COPD、TSOC/TSN 心腎共識）經查證為真實出版；錯置/過泛來源已替換（01、08、14、18、21、24、28、29、31、33、34、35、39、42），替換來源限台灣/歐盟/日本/韓國/美國。
- 驗證：42 案 JSON 皆可解析、`review.status` 皆 `ai-expert-reviewed`、`redFlags != keyClues`。`npm run validate:cases` 僅剩 b01p07 兩案 evidenceType 錯誤（非本批，未修改）。`src/case-manifest.json` 未改（不在本任務編輯範圍，需由主流程重新產生）。

| Case | Decision | Difficulty/Specialty | 主要問題與必須修正（已修正並重審） | 來源判斷 |
|---|---|---|---|---|
| b01p08-01-graves-osteoporosis | revise → pass（重審） | L4 / endocrinology 正確 | 月經量減少與55–65歲不一致，改為停經後描述；來源由中醫骨折研究改為ATA甲狀腺亢進指引 | American Thyroid Association / PubMed（us）：2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis |
| b01p08-02-post-biopsy-prostatitis | revise → pass（重審） | L4 / urology 正確 | 補禁攝護腺按摩、培養後儘速抗菌與尿滯留引流 | National Taiwan University Hospital / Wiley（taiwan）：Quinolone Prophylaxis in Transrectal Ultrasound Guided Prostate Biopsy: An Eight-Year Single Center Experience |
| b01p08-03-unilateral-ome-npc | revise → pass（重審） | L2 / ent 正確 | must-not-miss與轉介時機修正；鼻咽內視鏡改essential | Kaohsiung Medical University Hospital（taiwan）：Early Recognition of Nasopharyngeal Cancer in Adults with Only Otitis Media with Effusion |
| b01p08-04-nsaid-gastric-ulcer | revise → pass（重審） | L2 / gastroenterology 正確 | 補胃潰瘍切片排除惡性、複查癒合與NSAID停用 | Japanese Society of Gastroenterology / Journal of Gastroenterology（japan）：Evidence-based clinical practice guidelines for peptic ulcer disease 2026 |
| b01p08-05-mdd-anhedonia | revise → pass（重審） | L2 / psychiatry 正確 | 自殺風險評估改essential，補安全計畫與1925 | Frontiers in Psychiatry（taiwan）：A Delphi consensus on clinical features, diagnosis and treatment of major depressive disorder patients with anhedonia amongst psychiatrists in the Asia-Pacific |
| b01p08-06-childhood-asthma-attack | revise → pass（重審） | L2 / pediatrics 正確 | 補全身類固醇評估與反覆反應評估 | Taiwan Academy of Pediatric Allergy, Asthma, Immunology & Rheumatology（taiwan）：Publications: Taiwan Guidelines for Pediatric Atopic Dermatitis, Childhood Asthma and related guidelines |
| b01p08-07-post-urology-uti | revise → pass（重審） | L3 / urology 正確 | 補阻塞/敗血症監測與導尿管移除 | Taiwan Urological Association / ScienceDirect（taiwan）：Taiwanese Recommendations for Antimicrobial Prophylaxis in Urological Surgery |
| b01p08-08-bph-retention | revise → pass（重審） | L2 / urology 正確 | 明示立即導尿、阻塞後利尿監測；來源改AUA BPH指引 | American Urological Association（us）：Management of Lower Urinary Tract Symptoms Attributed to Benign Prostatic Hyperplasia: AUA Guideline (2026) |
| b01p08-09-chronic-hepb-flare | revise → pass（重審） | L3 / gastroenterology 正確 | ALT改essential，補抗病毒與肝癌監測條件 | Taiwan Association for the Study of the Liver / PubMed（taiwan）：Taiwan consensus statement on the management of chronic hepatitis B |
| b01p08-10-early-cervical-cancer-fertility | revise → pass（重審） | L4 / obstetrics-gynecology 正確 | 分期先於保留生育承諾；MRI改essential、HPV降useful | Taichung Veterans General Hospital / PMC（taiwan）：The Current Trend of Fertility Preservation in Patients with Cervical Cancer |
| b01p08-11-perforated-appendicitis | revise → pass（重審） | L3 / surgery 正確 | 補引流/手術決策與間隔評估 | Korean Surgical Society（korea）：Early versus late surgical management for complicated appendicitis in adults: a multicenter propensity score matching study |
| b01p08-12-vascular-dementia | revise → pass（重審） | L3 / neurology 正確 | 補駕駛安全與藥物負擔檢視 | National Taiwan University Hospital, Department of Neurology（taiwan）：血管性失智症的診斷及照顧 |
| b01p08-13-pregnancy-cervical-lesion-bleed | revise → pass（重審） | L1 / obstetrics-gynecology 正確 | 鑑別改子宮頸息肉或腫瘤（10週胎盤問題不合適）；補Rh與窺器檢查 | Taipei Medical Association / MacKay Memorial Hospital（taiwan）：癌症與懷孕: Management of CIN lesions and cervical cancer in pregnancy |
| b01p08-14-hhs | revise → pass（重審） | L3 / endocrinology 正確 | 補液與鉀確認先於胰島素、緩慢校正；來源改ADA住院標準 | American Diabetes Association（us）：16. Diabetes Care in the Hospital: Standards of Care in Diabetes—2026 |
| b01p08-15-nonconvulsive-seizure-dementia | revise → pass（重審） | L2 / neurology 正確 | EEG改essential，補連續監測與誘發因素 | National Cheng Kung University Hospital / Journal of International Medical Research（taiwan）：Dementia with non-convulsive seizures: a case report |
| b01p08-16-pediatric-atopic-dermatitis | revise → pass（重審） | L2 / pediatrics 正確 | 補外用抗發炎與感染警訊 | Taiwan Academy of Pediatric Allergy, Asthma, Immunology & Rheumatology（taiwan）：Publications: Taiwan Guidelines for Pediatric Atopic Dermatitis, Childhood Asthma and related guidelines |
| b01p08-17-rsv-bpd | revise → pass（重審） | L2 / pediatrics 正確 | 補支持性治療與避免常規支氣管擴張/類固醇/抗生素 | Mackay Memorial Hospital / JACI Global（taiwan）：Respiratory-syncytial virus immunoprophylaxis on asthma symptoms development in prematurity with bronchopulmonary dysplasia |
| b01p08-18-ards-pneumonia | revise → pass（重審） | L2 / critical-care 正確 | 補低潮氣量、平台壓、俯臥條件；來源改ESICM 2023摘要 | European Society of Intensive Care Medicine（eu）：Caring for Patients With Acute Respiratory Distress Syndrome: Summary of the 2023 ESICM Practice Guidelines |
| b01p08-19-vap-sepsis | revise → pass（重審） | L2 / critical-care 正確 | 補培養、升壓與管路感染源檢視 | Taiwan Society of Critical Care Medicine（taiwan）：Infections and Appropriate Antibiotic Use in ICU |
| b01p08-20-ureteral-stone | revise → pass（重審） | L1 / urology 正確 | 男性懷孕檢測改尿液培養；補阻塞感染引流警訊與NSAID禁忌 | American Urological Association（us）：Surgical Management of Kidney and Ureteral Stones: AUA Guideline |
| b01p08-21-septic-shock-uti | revise → pass（重審） | L2 / critical-care 正確 | 尿培養與阻塞影像改essential；來源改日本2024敗血症指引 | Japanese Society of Intensive Care Medicine / Japanese Association for Acute Medicine（japan）：The Japanese Clinical Practice Guidelines for Management of Sepsis and Septic Shock 2024 |
| b01p08-22-bleeding-peptic-ulcer | revise → pass（重審） | L2 / gastroenterology 正確 | 補限制性輸血、靜脈PPI、復甦後胃鏡與抗栓藥檢視 | Japanese Society of Gastroenterology / Journal of Gastroenterology（japan）：Evidence-based clinical practice guidelines for peptic ulcer disease 2026 |
| b01p08-23-new-hypertension | revise → pass（重審） | L1 / cardiology 正確 | 已有器官損傷，補開始降壓藥共同決策 | Acta Cardiologica Sinica / PMC（taiwan）：2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension |
| b01p08-24-acute-stroke | revise → pass（重審） | L1 / neurology 正確 | NIHSS與腦血管影像改essential；來源改台灣2020中風指引 | Journal of Acute Medicine（taiwan）：2020 Guideline for Prehospital Management, Emergency Evaluation and Treatment of Patients With Acute Ischemic Stroke: Taiwan Society of Emergency Medicine and Taiwan Stroke Society |
| b01p08-25-metabolic-syndrome-screen | revise → pass（重審） | L1 / family-medicine 正確 | 補代謝症候群組成確認與共病篩檢 | Health Promotion Administration, Ministry of Health and Welfare, Taiwan（taiwan）：預防「三高」有3個技巧 |
| b01p08-26-compartment-syndrome | revise → pass（重審） | L3 / orthopedics 正確 | 檢查改名神經血管檢查；補不抬高過心臟、不延誤筋膜切開 | American Academy of Orthopaedic Surgeons（us）：Management of Acute Compartment Syndrome: Evidence-Based Clinical Practice Guideline |
| b01p08-27-fragility-hip-fracture | revise → pass（重審） | L1 / orthopedics 正確 | 補儘早手術、血栓與譫妄預防 | Taiwanese Osteoporosis Association / PMC（taiwan）：The development of Taiwan Fracture Liaison Service network |
| b01p08-28-bph-luts | revise → pass（重審） | L1 / urology 正確 | 來源改AUA BPH指引，補藥物副作用監測 | American Urological Association（us）：Management of Lower Urinary Tract Symptoms Attributed to Benign Prostatic Hyperplasia: AUA Guideline (2026) |
| b01p08-29-dengue-warning | revise → pass（重審） | L3 / infectious-disease 正確 | 明示避免NSAID/阿斯匹靈、通報；來源改疾管署登革熱專區 | Taiwan Centers for Disease Control（taiwan）：登革熱疾病介紹與防治指引 |
| b01p08-30-inpatient-sepsis-recognition | revise → pass（重審） | L1 / critical-care 正確 | 診斷改敗血症合併器官功能障礙，補完整敗血症流程 | Japanese Society of Intensive Care Medicine / Japanese Association for Acute Medicine（japan）：The Japanese Clinical Practice Guidelines for Management of Sepsis and Septic Shock 2024 |
| b01p08-31-iron-deficiency-anemia | revise → pass（重審） | L1 / hematology-oncology 正確 | 來源改ASH 2026指引全文，補上下消化道檢查 | American Society of Hematology（us）：American Society of Hematology 2026 guidelines for diagnosis of iron deficiency |
| b01p08-32-surgical-site-infection | revise → pass（重審） | L2 / surgery 正確 | 補打開引流、筋膜完整性與深部感染判斷 | Japan Society for Surgical Infection（japan）：The Japan Society for Surgical Infection: guidelines for the prevention, detection, and management of gastroenterological surgical site infection, 2018 |
| b01p08-33-adnexal-mass-pregnancy-torsion | revise → pass（重審） | L2 / obstetrics-gynecology 正確 | 鑑別子宮外孕改囊腫破裂；來源由子宮頸癌懷孕改卵巢扭轉，補都卜勒不能排除 | StatPearls（us）：Ovarian Torsion |
| b01p08-34-fit-positive | revise → pass（重審） | L2 / family-medicine 正確 | 大腸鏡改essential；來源改台灣FIT篩檢研究 | Show-Chwan Memorial Hospital / MDPI（taiwan）：Effects of Fecal Occult Blood Immunoassay Screening for Colorectal Cancer—Experience from a Hospital in Central Taiwan |
| b01p08-35-tha-dislocation | revise → pass（重審） | L3 / orthopedics 正確 | 來源由髖骨關節炎指引改THA脫臼研究，補假體/骨折確認與復位後影像 | PubMed（us）：The Fate of Hip Dislocations Within 90 Days From Primary Total Hip Arthroplasty |
| b01p08-36-copd-exacerbation | revise → pass（重審） | L3 / pulmonology 正確 | 補氧氣目標88–92%、類固醇/抗生素與NIV條件 | Japanese Respiratory Society（japan）：The JRS guideline for the management of chronic obstructive pulmonary disease 7th edition 2026 |
| b01p08-37-severe-asthma | revise → pass（重審） | L3 / pulmonology 正確 | 補表型與口服類固醇監測 | Taiwan Society of Pulmonary and Critical Care Medicine（taiwan）：台灣胸腔暨重症加護醫學會對嚴重氣喘生物製劑申請審查建議 |
| b01p08-38-hypertensive-emergency-suspect | revise → pass（重審） | L1 / cardiology 正確 | 已有眼底與腎損傷，診斷由疑似改高血壓急症；鑑別加主動脈剝離 | Acta Cardiologica Sinica / PMC（taiwan）：2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension |
| b01p08-39-post-biopsy-clot-retention | revise → pass（重審） | L3 / urology 正確 | 補三路導尿管先清血塊再持續沖洗；來源改肉眼血尿處置 | StatPearls（us）：Gross and Microscopic Hematuria |
| b01p08-40-cardiorenal-hyperkalemia | revise → pass（重審） | L4 / nephrology 正確 | 補高鉀三原則、停升鉀藥物與透析評估 | Acta Cardiologica Sinica / PMC（taiwan）：2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II |
| b01p08-41-stable-copd-monitoring | revise → pass（重審） | L3 / pulmonology 正確 | 補依症狀/惡化風險優化治療與共病 | Taiwan Society of Pulmonary and Critical Care Medicine（taiwan）：肺阻塞的監測與追蹤及實例探討: COPD核心課程 |
| b01p08-42-perforated-peptic-ulcer | revise → pass（重審） | L3 / gastroenterology 正確 | 修正不用止痛的錯誤訊息為靜脈止痛；來源更新JSGE 2026 | Japanese Society of Gastroenterology / Journal of Gastroenterology（japan）：Evidence-based clinical practice guidelines for peptic ulcer disease 2026 |

## Reject 報告

無 reject。42 案診斷皆由線索充分支持、無不安全處置在修正後殘留、來源皆可查證且地區合規、無與同批病例實質重複（08/28 BPH 急性滯留 vs 慢性 LUTS、02/39 切片後感染 vs 血塊滯留、22/42 潰瘍出血 vs 穿孔、36/41 COPD 惡化 vs 穩定監測，決策點皆不同）。

## 殘留限制

- 病例為模板化合成病例：`differentials.supporting/opposingFeatures` 與檢查 `interpretation` 仍為通用文字，`patient.background/medications` 多為空（病史欄有記載）；不影響診斷與處置安全，但教學深度有限，建議後續批次生成時補齊。
- 本審核為 AI 專家審核，不得宣稱真人 reviewed。
