# Batch 1 Part 07 — AI Expert Review

- 日期：2026-12-31
- 審核者：AI expert reviewer（`clinical_expert_reviewer` skill，30 年以上臨床與醫學教育經驗角色）；**不是真人醫師，未做真人人工審核**。
- 範圍：`b01p07-01` 至 `b01p07-42`，共 42 案，逐案審核（病史/理學/生命徵象一致性、鑑別與 must-not-miss、診斷洩漏、檢查取捨、處置/disposition 安全、來源對應與地區、難度/專科、重複性）。高風險案（01 侵襲性黴菌、12 敗血性休克、20 重大出血、28 NSTEMI、39 L4 精神科自殺風險等）以對應專科視角複審。
- 結果：**pass 42（其中 revise→修正→複審 pass 23）、reject 0**。全數標記 `ai-expert-reviewed`。
- 修正後難度分布：L1 8、L2 21、L3 12、L4 1（原 L1 9、L2 16、L3 16、L4 1；典型案過度標 L3 已校正，01/02 上調）。

## Reject 報告

本批無 reject：無診斷不成立、處置不安全到不可修正、或來源不可信到無法替換之病例；發現的問題均屬可修正的難度標記、來源錯置/過泛、內部不一致或處置但書不足，已逐案修正並複審。

重複性觀察（未達 reject，但建議批次整合時留意）：本批與其他 part 有同診斷病例（如 17 糖尿病黃斑水腫、30 心衰竭惡化、33 新生血管性青光眼、16 玻璃體出血、26 兒童氣喘、32 登革熱警示、01 侵襲性肺麴菌症、06 妊娠糖尿病、18 帶狀疱疹、23 CLL）。本批各案情境/決策點與之有別（篩檢 vs 急性、住院併發症 vs 急診、L1 典型 vs L2 等），故不 reject；但全批 425 案整合時應再做跨 part 去重，避免同一決策點只換年齡性別。批內 05（跌倒）與 15（譫妄）同為抗膽鹼/鎮靜藥物主題，決策點不同（跌倒傷害排除 vs 譫妄誘因處理），保留。

## 逐案清單

| Case | Decision | Difficulty / Specialty | 主要問題與必須修正事項（已修正者註明） | 來源判斷 |
|---|---|---|---|---|
| b01p07-01-neutropenic-fever-nodular-lung | revise→pass（修正後複審） | L3 / hematology-oncology | 難度 L2→L3（嗜中性低下＋侵襲性黴菌高風險決策） | 2016 guideline strategies for the use of antifunga（taiwan） |
| b01p07-02-malar-rash-joint-pain-proteinuria | revise→pass（修正後複審） | L2 / rheumatology | 難度 L1→L2（多系統＋腎侵犯）；修正理學檢查「血壓略高」與生命徵象範圍不一致 | The Taiwan College of Rheumatology Consensus for t（taiwan） |
| b01p07-03-fatigue-hypotension-after-immunotherapy | pass | L2 / endocrinology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Management of immune-related adverse events in end（japan） |
| b01p07-04-sudden-palpitations-narrow-complex | revise→pass（修正後複審） | L2 / emergency | 來源換為 ACC/AHA/HRS SVT 指引（原 2013 台灣 PDF 出版者標示不符） | 2015 ACC/AHA/HRS Guideline for the Management of A（us） |
| b01p07-05-inpatient-fall-sedative-anticholinergic | pass | L2 / medication-safety | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Potentially inappropriate medication use, polyphar（taiwan） |
| b01p07-06-pregnancy-glucose-screening-abnormal | revise→pass（修正後複審） | L1 / obstetrics-gynecology | 明示 OGTT 週數 24–28 週 | New Diagnostic Criteria for Gestational Diabetes M（korea） |
| b01p07-07-prolonged-fever-miliary-pattern | pass | L3 / infectious-disease | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Taiwan Guidelines for TB Diagnosis & Treatment（taiwan） |
| b01p07-08-painful-swollen-knee-after-arthroplasty | revise→pass（修正後複審） | L3 / orthopedics | 來源換 AAOS PJI 指引（原 EFORT 共識書過泛）；補敗血症時抗生素不延誤但書 | Diagnosis and Prevention of Periprosthetic Joint I（us） |
| b01p07-09-groin-pain-negative-xray-after-fall | revise→pass（修正後複審） | L3 / orthopedics | 移除髖部冰敷；補 MRI 不可得時 CT 替代 | The development of Taiwan Fracture Liaison Service（taiwan） |
| b01p07-10-chronic-cough-dyspnea-smoker-spirometry | revise→pass（修正後複審） | L2 / pulmonology | 難度 L3→L2（典型表現）；來源換台灣肺阻塞指引（原 2026 JRS 條目無法查證） | 台灣肺阻塞臨床照護指引（簡明版）（taiwan） |
| b01p07-11-symmetric-small-joint-swelling-morning-stiffness | pass | L1 / rheumatology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Consensus recommendations on managing the selected（taiwan） |
| b01p07-12-fever-hypotension-lactate-pneumonia | revise→pass（修正後複審） | L3 / critical-care | 來源更正為 SSC 2021（原標 2026 無法查證）；胸部 X 光改 essential | Surviving Sepsis Campaign: International Guideline（us） |
| b01p07-13-night-wheeze-reliever-overuse | revise→pass（修正後複審） | L2 / pulmonology | 難度 L3→L2（典型控制不佳氣喘） | Asthma Care Quick Reference: Diagnosing and Managi（us） |
| b01p07-14-inpatient-hyperglycemia-cellulitis | revise→pass（修正後複審） | L1 / endocrinology | 來源換 ADA 住院糖尿病照護（原日本 T2D 藥物演算法不對應住院高血糖） | 16. Diabetes Care in the Hospital: Standards of Ca（us） |
| b01p07-15-elderly-delirium-anticholinergic-burden | pass | L3 / medication-safety | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Guidance on Appropriate Medication for Elderly Pat（japan） |
| b01p07-16-sudden-floaters-vitreous-hemorrhage-diabetes | pass | L3 / ophthalmology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Diabetic Eye Disease（us） |
| b01p07-17-central-vision-blur-diabetic-macular-edema | revise→pass（修正後複審） | L2 / ophthalmology | 難度 L3→L2（典型 DME） | Management of diabetic macular edema: experts' con（taiwan） |
| b01p07-18-painful-vesicular-rash-immunocompromised | revise→pass（修正後複審） | L2 / dermatology | 免疫抑制＋發燒：強化住院／靜脈抗病毒評估，原 disposition 過於寬鬆 | About Shingles (Herpes Zoster)（us） |
| b01p07-19-foamy-urine-reduced-egfr-albuminuria | pass | L2 / nephrology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | 2025 Taiwan consensus recommendations for primary （taiwan） |
| b01p07-20-expanding-thigh-hematoma-anticoagulant-fall | revise→pass（修正後複審） | L3 / emergency | 診斷名更正（未證實凝血障礙）；補腔室症候群監測與 red flag | The European guideline on management of major blee（eu） |
| b01p07-21-rising-creatinine-after-contrast-diuretic | pass | L3 / nephrology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | The Japanese Clinical Practice Guideline for acute（japan） |
| b01p07-22-inpatient-high-bp-no-organ-damage | pass | L2 / family-medicine | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Key Points of the 2019 Japanese Society of Hyperte（japan） |
| b01p07-23-incidental-lymphocytosis-lymphadenopathy | pass | L2 / hematology-oncology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | The APLC expert consensus recommendations on the m（taiwan） |
| b01p07-24-fever-day5-after-appendectomy-abscess | revise→pass（修正後複審） | L3 / surgery | 來源換闌尾切除術後感染（含腹腔膿瘍引流）綜述，原抗生素網絡統合分析不對應膿瘍處置 | Postoperative Infections After Appendectomy for Ac（eu） |
| b01p07-25-metabolic-risk-screening-three-highs | pass | L2 / family-medicine | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | 預防「三高」有3個技巧（taiwan） |
| b01p07-26-child-wheeze-atopic-dermatitis | revise→pass（修正後複審） | L2 / pediatrics | 修正 initial 固定「五歲」與 ageRange 4–7 不一致 | Publications: Taiwan Guidelines for Pediatric Atop（taiwan） |
| b01p07-27-jaundice-after-stopping-antiviral-hbv | revise→pass（修正後複審） | L2 / gastroenterology | 背景「肝硬化早期」與腹水（失代償）矛盾，更正為肝硬化 | Taiwan consensus statement on the management of ch（taiwan） |
| b01p07-28-epigastric-pain-dynamic-troponin | pass | L3 / emergency | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | ACC, AHA Issue New Acute Coronary Syndromes Guidel（us） |
| b01p07-29-bloody-diarrhea-urgency-colitis | revise→pass（修正後複審） | L2 / gastroenterology | 補重度發作內視鏡安全但書；disposition 依嚴重度升級住院 | Advancing IBD Diagnosis and Monitoring: The Latest（eu） |
| b01p07-30-exertional-dyspnea-edema-orthopnea | pass | L1 / cardiology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | JCS/JHFS 2021 Guideline Focused Update on Diagnosi（japan） |
| b01p07-31-distal-radius-fragility-fracture | pass | L1 / orthopedics | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Harmonization of Osteoporosis Guidelines in the As（taiwan） |
| b01p07-32-dengue-defervescence-warning-signs | revise→pass（修正後複審） | L2 / infectious-disease | 來源換疾管署登革熱臨床手冊（原為防治工作手冊分類頁，過泛） | 登革熱臨床症狀、診斷與治療（taiwan） |
| b01p07-33-painful-red-eye-high-pressure-diabetes | pass | L2 / ophthalmology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Pars Plana Ahmed Implantation Combined with 23-gau（korea） |
| b01p07-34-first-unprovoked-seizure-driving-safety | revise→pass（修正後複審） | L2 / neurology | 難度 L3→L2；MRI 改 useful 並註明恢復者可門診儘速安排 | Management of an Unprovoked First Seizure in Adult（us） |
| b01p07-35-asymptomatic-diabetic-eye-screening | pass | L2 / ophthalmology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Trends in diabetic eye disorders and associated co（taiwan） |
| b01p07-36-positive-fit-anemia-screening | revise→pass（修正後複審） | L2 / family-medicine | 難度 L3→L2（篩檢路徑明確）；診斷性大腸鏡改 essential | Adult Preventive Healthcare Services（taiwan） |
| b01p07-37-early-satiety-weight-loss-gastric-lesion | pass | L2 / surgery | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Korean Practice Guideline for Gastric Cancer 2018:（korea） |
| b01p07-38-dry-cough-after-ace-inhibitor | revise→pass（修正後複審） | L1 / medication-safety | 來源換 ACEi 咳嗽系統性回顧（原不良反應通報法規不對應診斷） | Angiotensin-converting enzyme inhibitor induced co（us） |
| b01p07-39-psychosis-suicidal-ideation-akathisia | revise→pass（修正後複審） | L4 / psychiatry | 鑑別診斷引用「尿毒物陰性」但檢查清單未列，補入毒物檢查結果 | Korean Medication Algorithm for Schizophrenia 2019（korea） |
| b01p07-40-abdominal-distension-ascites-cirrhosis | pass | L1 / gastroenterology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | EASL Clinical Practice Guidelines（eu） |
| b01p07-41-severe-eosinophilic-asthma-frequent-exacerbations | revise→pass（修正後複審） | L3 / pulmonology | 肺量計註明急性發作穩定後再做 | 台灣胸腔暨重症加護醫學會對嚴重氣喘生物製劑申請審查建議（taiwan） |
| b01p07-42-sudden-pleuritic-pain-absent-breath-sounds | pass | L1 / pulmonology | 逐案審核通過：病史/理學/生命徵象一致，鑑別含 must-not-miss，處置與 disposition 安全，來源與診斷對應。 | Pleurisy, Pleural Effusion, and Pneumothorax（us） |

## 備註

- 來源地區均限台灣、歐盟、日本、韓國、美國。無法查證的條目（10 原 2026 JRS COPD、12 原 SSC 2026）已換為可查證指引；錯置來源（04、08、14、24、32、38）已替換為與診斷直接對應者。
- 未逐案驗證每個 URL 的即時可達性；替換來源均經搜尋查證標題與出版者。
- 本報告僅涵蓋 part 07；未修改其他 part 病例。
