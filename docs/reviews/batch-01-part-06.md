# Batch 01 Part 06 — AI Expert Review

- Date: 2026-12-31
- Reviewer: AI expert reviewer per `clinical_expert_reviewer` skill（AI 專家審核角色，非真人醫師，未完成人工醫學審核）
- Scope: all 42 `b01p06-` cases, reviewed case by case (presentation consistency, must-not-miss differentials, leakage, investigations, management safety/Taiwan practice, source region & directness, difficulty/specialty, duplication).
- Outcome: **pass 13 / revise→re-review→pass 29 / reject 0**. All 42 set to `ai-expert-reviewed` after fixes below were applied and re-checked.
- High-risk cases (006 stroke, 009 pediatric perforated appendicitis, 015 septic shock, 023 ruptured HCC, 027 hyperkalemia, 030 angle-closure, 035/039 cardiac arrest, L4 cases 009/014/022/026) re-reviewed from the relevant specialty perspective.
- Duplication check: 020 vs 022 (acute inpatient fall/trauma vs chronic outpatient anticholinergic cognition), 035 vs 039 (ED OHCA vs in-clinic team/AED), 012 vs 017 (relapse vs LAI switch), 009 vs 028 (pediatric abscess vs adult peritonitis) have distinct decision points — retained.

| Case | Decision | Difficulty/Specialty | Main issue & required fix (applied) | Source judgment |
|---|---|---|---|---|
| b01p06-001-major-depressive-disorder-anhedonia | revise→pass | L2 psychiatry 正確 | 來源地區誤標 taiwan（Asia-Pacific Delphi／Frontiers）；換 VA/DoD 2022 MDD 指引 | 換後直接對應 |
| b01p06-002-iron-deficiency-anemia-syncope | revise→pass | L1 hematology 正確 | 來源為新聞稿；換 ASH 2026 缺鐵診斷指引相關文獻 | 換後直接對應 |
| b01p06-003-hip-fracture-elderly-fall | revise→pass | L1 orthopedics 正確 | 病史補未用抗凝血藥（手術時機相關） | AAOS 指引直接對應 |
| b01p06-004-early-cervical-cancer-fertility | revise→pass | L1→L2（生育保留決策複雜度）ob-gyn 正確 | 難度上修 | 台灣生育保留綜述直接對應 |
| b01p06-005-hypertension-home-bp | pass | L2 cardiology 正確 | 無 | 台灣高血壓指引直接對應 |
| b01p06-006-acute-ischemic-stroke | pass | L1 neurology 正確（高風險已專科視角複審） | 無 | 日本腦中風指引直接對應 |
| b01p06-007-chronic-kidney-disease-albuminuria | revise→pass | L3→L2 nephrology 正確 | NIDDK 病患衛教頁過泛，換 KDIGO 2024 CKD 指引；難度下修 | 換後直接對應 |
| b01p06-008-rheumatoid-arthritis-flare-inpatient | pass | L3 rheumatology 正確 | 無 | EULAR RA 建議直接對應 |
| b01p06-009-perforated-appendicitis-abscess | revise→pass | L4 surgery 保留（兒童膿瘍引流/手術決策） | 兒童 CT 由 essential 降 useful（必要時，輻射考量） | 台灣經皮引流研究直接對應 |
| b01p06-010-pulmonary-tuberculosis-inpatient | revise→pass | L1 infectious-disease 正確 | 「呼吸道隔離」改「空氣隔離」 | 台灣 CDC 結核指引直接對應 |
| b01p06-011-vertebral-fragility-fracture | pass | L2 orthopedics 正確 | 無 | 台灣 FLS 網絡文獻對應椎體骨折捕捉與次級預防 |
| b01p06-012-schizophrenia-relapse-inpatient | pass | L2 psychiatry 正確 | 無 | APA 思覺失調指引發布摘要對應 |
| b01p06-013-surgical-site-infection-appendectomy | revise→pass | L3→L2 surgery 正確 | 來源為預防性抗生素論文（錯置），換 CDC SSI 指引；難度下修 | 換後直接對應 |
| b01p06-014-crohns-perianal-disease | revise→pass | L4 gastroenterology 保留（複雜廔管+免疫治療衝突） | ECCO 新聞報導換 ECCO 2024 外科指引原文 | 換後直接對應 |
| b01p06-015-septic-shock-inpatient | revise→pass | L3 critical-care 正確（高風險複審） | 舊版爭議投影片換 Surviving Sepsis 2021；輸液加依灌流/肺水腫重評 | 換後直接對應 |
| b01p06-016-diabetic-ketoacidosis-inpatient | pass | L2 endocrinology 正確 | 無 | ADA 2026 住院糖尿病照護直接對應 |
| b01p06-017-schizophrenia-long-acting-injectable | revise→pass | L1 psychiatry 正確 | 來源為雲端儲存 PDF 連結，換 PMC 原文 | 台灣專家共識直接對應 |
| b01p06-018-hyperthyroidism | pass | L1 endocrinology 正確 | 無 | ATA 甲亢頁直接對應 |
| b01p06-019-cardiorenal-syndrome | revise→pass | L1→L3 nephrology 正確（去鬱血/灌流/高血鉀平衡） | 難度上修 | 2026 台灣心腎共識經查證存在且直接對應 |
| b01p06-020-polypharmacy-fall-inpatient | revise→pass | L1→L2 medication-safety 正確 | 難度上修；與 022 決策點不同（急性跌倒外傷 vs 慢性認知） | 韓國多重用藥研究直接對應 |
| b01p06-021-diabetic-macular-edema | revise→pass | L3→L2 ophthalmology 正確 | 難度下修 | 台灣 DME 專家共識直接對應 |
| b01p06-022-elderly-deprescribing-anticholinergic | pass | L4 medication-safety 保留（多藥交互、戒斷/反彈、認知鑑別） | 無 | 日本老年用藥指引直接對應 |
| b01p06-023-ruptured-hepatocellular-carcinoma | revise→pass | L3 gastroenterology 正確（高風險複審） | 來源為非典型 HCC 個案（錯置），換台灣長庚破裂 HCC TAE 研究 | 換後直接對應 |
| b01p06-024-acute-heart-failure | revise→pass | L2 cardiology 正確 | 來源為 Entresto HTA（錯置），換 ESC 2021 心衰竭指引要點 | 換後直接對應 |
| b01p06-025-cervical-intraepithelial-neoplasia-pregnancy | revise→pass | L2 ob-gyn 正確 | 孕期切片 essential→useful（疑侵襲才切）；avoid 加子宮頸內搔刮 | 台灣孕期 CIN 文獻直接對應 |
| b01p06-026-gout-ckd-diuretic | pass | L4 rheumatology 保留（CKD+利尿劑用藥衝突、排化膿性關節炎） | 無 | 韓國痛風指引直接對應 |
| b01p06-027-hyperkalemia-ckd-emergency | revise→pass | L1→L2 nephrology 正確 | ERA 指引總覽頁過泛，換 ESC 高血鉀共識；難度上修 | 換後直接對應 |
| b01p06-028-complicated-appendicitis-inpatient | pass | L2 surgery 正確 | 無 | 韓國複雜性闌尾炎手術時機研究直接對應 |
| b01p06-029-kidney-failure-dialysis-decision | revise→pass | L2 nephrology 正確 | 單一觀察性研究換透析時機爭議綜述（症狀導向原則） | 換後直接對應 |
| b01p06-030-acute-angle-closure-glaucoma | revise→pass | L2 ophthalmology 正確 | 來源為眼科學會宗旨頁（錯置），換 AAO 隅角閉鎖 PPP | 換後直接對應 |
| b01p06-031-vascular-dementia-inpatient | revise→pass | L1→L2 neurology 正確 | 難度上修 | 台大醫院血管性失智頁直接對應 |
| b01p06-032-asthma-exacerbation-inpatient | pass | L2 pulmonology 正確 | 無 | 韓國氣喘指引直接對應 |
| b01p06-033-childhood-asthma | revise→pass | L1 pediatrics 正確 | 來源為學會出版品列表頁，換 NHLBI 氣喘診治指引 | 換後直接對應 |
| b01p06-034-incarcerated-inguinal-hernia | revise→pass | L1 surgery 正確 | 來源為學會 PDF 內容不明，換 WSES 緊急疝氣指引建議表 | 換後直接對應 |
| b01p06-035-out-of-hospital-cardiac-arrest | revise→pass | L1→L2 emergency 正確 | 來源為台灣 EMS 史（錯置），換 AHA CPR/ECC 指引；難度上修；與 039 場景決策不同 | 換後直接對應 |
| b01p06-036-acute-myeloid-leukemia | revise→pass | L1→L2 hematology-oncology 正確 | 難度上修；avoid 補 APL/DIC 警訊 | 日本血液學會 AML 指引直接對應 |
| b01p06-037-inpatient-hyperglycemia-t2dm | pass | L2 endocrinology 正確 | 無 | 台灣 DAROC T2DM 指引直接對應 |
| b01p06-038-chronic-hand-eczema-contact-dermatitis | revise→pass | L3→L2 dermatology 正確 | EADV Q&A 換慢性手部濕疹綜述；難度下修 | 換後直接對應 |
| b01p06-039-in-clinic-cardiac-arrest | revise→pass | L4→L2 emergency 正確（基本 CPR 非 L4 複雜度） | 難度下修 | 韓國 CPR 指引直接對應 |
| b01p06-040-ckd-mineral-bone-disorder | revise→pass | L1 nephrology 正確 | 2015 韓國工作組文獻換 KDIGO 2017 CKD-MBD 指引 | 換後直接對應 |
| b01p06-041-non-muscle-invasive-bladder-cancer | revise→pass | L3→L2 urology 正確 | 難度下修 | EAU NMIBC 指引直接對應 |
| b01p06-042-viral-uri-antimicrobial-stewardship | pass | L1 medication-safety 正確 | 無 | 日本抗微生物藥物管理指引直接對應 |

## Reject report

None. No case had an unsupported diagnosis, unsafe management, or substantive duplication requiring rejection; all defects were correctable (source replacement/region, difficulty recalibration, or wording/priority fixes) and passed re-review.
