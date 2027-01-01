# Batch 01 Part 09 — AI Expert Review

- 審核日期：2026-12-31
- 審核者：AI expert reviewer（`clinical_expert_reviewer` skill，30 年以上臨床與醫學教育經驗之 AI 專家角色；**不是真人醫師，非真人人工醫學審核**）
- 範圍：`b01p09-01` 至 `b01p09-42`，共 42 案，逐案審核（主訴/病史/理學/生命徵象一致性、診斷線索、must-not-miss 鑑別、檢查選擇與判讀、處置/disposition/avoid 安全性、來源地區與對應、L1–L4 與專科標記、重複性）。高風險與 L4 案（01、02、08、09、14、16、25、27、33、37 等）以對應專科視角複審。
- 結論彙總：初審 pass 17 案；revise 25 案（主要為來源過泛/錯置/過舊、檢查 priority 標示過高或過低、少數處置補強），修正後逐案重審全數 pass；reject 0 案（無診斷不成立、處置不安全或實質重複者）。
- 最終狀態：42 案全數標記 `ai-expert-reviewed`（`review.reviewedAt=2026-12-31`），可進入 playable pool；不得宣稱真人 reviewed。
- 驗證：`npm run validate:cases` 通過。

| Case | Decision | Difficulty/Specialty | 主要問題與必須修正事項（revise 案已修正並重審） | 來源判斷 |
|---|---|---|---|---|
| b01p09-01-lems-inpatient-weakness | pass | L4／neurology 正確 | 近端無力＋自主神經症狀＋運動後短暫增強＋反射減弱，電生理/抗體/胸部影像完整，腫瘤搜尋與呼吸監測到位；L4合理（腫瘤＋呼吸風險） | japan／guideline，與診斷對應 |
| b01p09-02-post-prostate-biopsy-febrile-uti | revise→修正後重審 pass | L4／urology 正確 | 切片後發熱性UTI、糖尿病與抗藥風險，培養/經驗治療/轉急診住院正確；L4以敗血症高風險決策成立 | taiwan／peer-reviewed，與診斷對應 |
| b01p09-03-ulcerative-colitis-flare | pass | L2／gastroenterology 正確 | 血便>10次/日＋全身徵象符合急性重度UC，排除感染與巨結腸、腸胃外科共管正確 | korea／guideline，與診斷對應 |
| b01p09-04-inpatient-steroid-hyperglycemia | revise→修正後重審 pass | L2／endocrinology 正確 | 時序與餐後高血糖典型，酮體排除DKA；原來源為一般糖尿病衛教且未提胰島素，已修正 | us／guideline，與診斷對應 |
| b01p09-05-copd-exacerbation-inpatient | pass | L2／pulmonology 正確 | 痰量/顏色/喘三聯徵＋血氣，受控氧氣、類固醇、NIV評估正確 | taiwan／guideline，與診斷對應 |
| b01p09-06-mrsa-bacteremia-inpatient | revise→修正後重審 pass | L3／infectious-disease 正確 | 導管紅腫＋MRSA菌血症，移除導管與轉移灶搜尋正確；心超/重複培養原標useful過低，已升essential | japan／guideline，與診斷對應 |
| b01p09-07-ohca-vf-cpr-aed | revise→修正後重審 pass | L1／emergency 正確 | VF無脈搏，CPR/去顫/可逆原因正確；鑑別原列「心搏停止」與診斷重複，已改asystole | korea／guideline，與診斷對應 |
| b01p09-08-acute-ischemic-stroke-anticoagulated | revise→修正後重審 pass | L4／emergency 正確 | AF＋突發失語單側無力、抗凝中，平行影像與溶栓/取栓評估正確；L4合理，已補避免快速降壓 | taiwan／guideline，與診斷對應 |
| b01p09-09-cardiorenal-hyperkalemia | pass | L4／nephrology 正確 | 鬱血未解＋AKI＋高血鉀平衡處理正確，心腎共管；L4合理 | taiwan／guideline，與診斷對應 |
| b01p09-10-fragility-vertebral-fracture | revise→修正後重審 pass | L3／orthopedics 正確 | 低能量背痛＋身高變矮/後凸，次發原因與FLS正確；已補不等待DXA才啟動照護 | taiwan／peer-reviewed，與診斷對應 |
| b01p09-11-chronic-rhinosinusitis-polyps | pass | L3／ent 正確 | 症狀>12週＋息肉＋氣喘共病，鼻內視鏡/CT與鼻用類固醇/沖洗正確 | korea／guideline，與診斷對應 |
| b01p09-12-bph-luts | revise→修正後重審 pass | L2／urology 正確 | 慢性LUTS＋前列腺腫大，殘尿/腎功能/PSA判讀正確；原來源為Rezum會議資料與診斷不對應，已換台灣LUTS文獻 | taiwan／peer-reviewed，與診斷對應 |
| b01p09-13-hfref-decompensated-inpatient | revise→修正後重審 pass | L2／cardiology 正確 | 端坐呼吸/水腫/體重驟增＋EF降低，利尿解鬱血與誘因搜尋正確；原來源為Entresto HTA，已換2022 HF指引 | us／guideline，與診斷對應 |
| b01p09-14-septic-shock-lactate | revise→修正後重審 pass | L3／critical-care 正確 | 感染＋低血壓＋意識改變＋乳酸，培養/抗生素/補液/升壓/源頭控制正確；原來源過舊泛論，已換SSC 2021 | us／guideline，與診斷對應 |
| b01p09-15-acute-angle-closure-glaucoma | pass | L2／ophthalmology 正確 | 單眼劇痛/光暈/中度放大瞳孔/眼壓高，避免散瞳與對側眼評估正確 | japan／guideline，與診斷對應 |
| b01p09-16-metastatic-prostate-cord-compression | pass | L3／urology 正確 | 骨轉移＋背痛＋尿滯留＋下肢無力，緊急MRI/導尿/類固醇/多專科正確 | korea／guideline，與診斷對應 |
| b01p09-17-cll-autoimmune-hemolysis | revise→修正後重審 pass | L2／hematology-oncology 正確 | CLL＋溶血指標＋DAT陽性，區分骨髓侵犯/Richter正確；原來源地區標示與對應弱，已換iwCLL指引 | us／guideline，與診斷對應 |
| b01p09-18-atopic-dermatitis-flare | revise→修正後重審 pass | L2／dermatology 正確 | 屈側乾癢/苔癬化/夜癢與過敏史典型；培養與IgE原標essential過度，已降useful，來源更新2021日本指引 | japan／guideline，與診斷對應 |
| b01p09-19-post-gi-surgery-ssi | pass | L2／surgery 正確 | 術後傷口膿液＋發燒，引流/培養/排除吻合口滲漏正確 | japan／guideline，與診斷對應 |
| b01p09-20-appendiceal-abscess-drainage | revise→修正後重審 pass | L3／surgery 正確 | 數日右下腹痛＋腫塊＋膿瘍影像，抗生素＋經皮引流＋間隔手術討論正確；原來源為抗生素meta-analysis，已換WSES 2020 | eu／guideline，與診斷對應 |
| b01p09-21-cre-bacteremia-inpatient | revise→修正後重審 pass | L3／infectious-disease 正確 | 長期住院/裝置/廣效抗生素後CRE菌血症，隔離/源頭控制/藥敏治療正確；原來源為ECDC風險評估非治療，已換IDSA指引 | us／guideline，與診斷對應 |
| b01p09-22-psvt-palpitations | pass | L2／emergency 正確 | 突發規則窄QRS心搏過速，依血流動力穩定度處置正確 | taiwan／guideline，與診斷對應 |
| b01p09-23-strangulated-inguinal-hernia | revise→修正後重審 pass | L3／surgery 正確 | 不可復位疝氣＋阻塞症狀＋乳酸上升，不強推、禁食補液緊急外科正確；原來源為學會泛頁，已換WSES疝氣指引 | eu／guideline，與診斷對應 |
| b01p09-24-hyperthyroidism-bone-loss | revise→修正後重審 pass | L3／endocrinology 正確 | 甲亢症狀群＋TRAb陽性＋骨密度下降，心臟與骨骼並治正確；原來源為中醫藥論文與處置不對應，已換ATA指引 | us／guideline，與診斷對應 |
| b01p09-25-rsv-bpd-infant-respiratory-failure | revise→修正後重審 pass | L4／pediatrics 正確 | 早產BPD＋RSV喘鳴凹胸低血氧，氧氣/呼吸支持/隔離正確；CXR原標essential過度已降useful，來源換AAP指引 | us／guideline，與診斷對應 |
| b01p09-26-incomplete-kawasaki-infant | pass | L2／pediatrics 正確 | 嬰兒發燒5天＋結膜/黏膜/BCG處發炎＋冠脈擴張，不完全型川崎處置正確 | korea／peer-reviewed，與診斷對應 |
| b01p09-27-pediatric-sepsis-clinic-referral | revise→修正後重審 pass | L3／critical-care 正確 | 門診兒童灌流異常警訊辨識與立即轉急診正確，不以檢驗延誤；原來源為降鈣素原論文，已換兒童SSC指引 | us／guideline，與診斷對應 |
| b01p09-28-new-t2dm-polyuria | pass | L1／endocrinology 正確 | 口渴多尿體重下降＋血糖/A1C達標，腎眼足心血管篩檢完整 | korea／guideline，與診斷對應 |
| b01p09-29-acute-appendicitis-typical | revise→修正後重審 pass | L1／surgery 正確 | 疼痛轉移典型；男性妊娠試驗為填充項已改腹部超音波，來源由學位論文換WSES 2020 | eu／guideline，與診斷對應 |
| b01p09-30-schizophrenia-relapse-psychosis | revise→修正後重審 pass | L1／psychiatry 正確 | 停藥後幻聽被害妄想，安全評估與內科/物質排除正確；安全評估已升essential，來源由EPA泛頁換APA指引 | us／guideline，與診斷對應 |
| b01p09-31-childhood-asthma-mild-persistent | revise→修正後重審 pass | L1／pediatrics 正確 | 反覆夜咳/運動喘鳴＋過敏背景，行動計畫與吸入技巧正確；過敏評估/CXR原標essential過度已降useful | taiwan／medical-society，與診斷對應 |
| b01p09-32-acute-gout-first-mtp | pass | L1／rheumatology 正確 | 第一蹠趾突發紅腫劇痛＋誘因，排除化膿性關節炎與共病管理正確，尿酸判讀註明急性期可正常 | korea／guideline，與診斷對應 |
| b01p09-33-advanced-ckd-dialysis-planning | pass | L4／nephrology 正確 | 晚期CKD透析共享決策，緊急適應症與病人價值並重；L4合理 | taiwan／peer-reviewed，與診斷對應 |
| b01p09-34-inpatient-hypertension-multimorbidity | pass | L2／family-medicine 正確 | 正確測量、多重用藥核對、避免過快降壓正確 | japan／guideline，與診斷對應 |
| b01p09-35-lupus-nephritis-flare | revise→修正後重審 pass | L3／nephrology 正確 | 狼瘡活動＋蛋白尿血尿腎功能下降，切片規劃正確；妊娠試驗已升essential，來源由委員會泛頁換EULAR/ERA建議 | eu／guideline，與診斷對應 |
| b01p09-36-severe-asthma-exacerbation-inpatient | revise→修正後重審 pass | L3／pulmonology 正確 | 說話短句/夜間症狀/喘鳴持續，血氣與ICU評估正確；已補鎂鹽等升級治療評估 | korea／guideline，與診斷對應 |
| b01p09-37-aki-on-ckd-dialysis-decision | pass | L4／nephrology 正確 | 感染低灌流後AKI on CKD，可逆原因與透析適應症評估正確；L4合理 | japan／guideline，與診斷對應 |
| b01p09-38-guillain-barre-ascending-weakness | revise→修正後重審 pass | L2／neurology 正確 | 腹瀉後上升性對稱無力＋反射消失，呼吸/自主神經監測正確；來源由EAN彙編泛頁換EAN/PNS GBS指引 | eu／guideline，與診斷對應 |
| b01p09-39-pulmonary-tuberculosis-chronic-cough | pass | L2／infectious-disease 正確 | 咳嗽>3週/咳血/盜汗/上肺空洞，隔離通報痰檢接觸者正確 | taiwan／guideline，與診斷對應 |
| b01p09-40-herpes-zoster-dermatomal | revise→修正後重審 pass | L1／dermatology 正確 | 單側皮節水泡灼痛典型，早期抗病毒與眼部警訊正確；PCR/眼部評估原標essential過度已降useful | us／government，與診斷對應 |
| b01p09-41-diabetic-vitreous-hemorrhage | pass | L2／ophthalmology 正確 | 糖尿病突發飛蚊視力下降，散瞳眼底＋超音波排除剝離正確 | japan／guideline，與診斷對應 |
| b01p09-42-low-risk-papillary-thyroid-cancer-surveillance | revise→修正後重審 pass | L2／surgery 正確 | 低風險乳突癌積極監測共享決策正確；原未明定大小/侵犯，已補≤1cm且無甲狀腺外侵犯 | korea／guideline，與診斷對應 |
