# Existing Part 03 — AI 專家審核報告

- 日期：2026-12-31
- 範圍：`data/expansion/existing-review-03.json` 所列 60 案（急診 20、家醫／門診 20、住院 20）
- 方法：依 `clinical_expert_reviewer` skill 逐案審核（一致性、鑑別與 must-not-miss、洩漏、檢查、處置安全、來源、難度／專科、重複決策點）；revise 後修正並重新審核。高風險案（休克、氣道、NSTEMI、敗血症、產科急症、藥物毒性等）以對應專科視角複審。
- 審核者身分：AI 專家審核角色，**不是真人醫師，未完成人工醫學審核**。通過案狀態記錄為 `ai-expert-reviewed`，`review.reviewers` 明示 AI expert reviewer、非真人。
- 結果彙總：初審 **pass 0 / revise 60 / reject 0**；修正後複審 **pass 60 / revise 0 / reject 0**。60 案全數標記 `ai-expert-reviewed`（reviewedAt 2026-12-31）。
- 難度分布（修正後）：L1 11、L2 34、L3 15、L4 0。原標 L4 的 7 案（心衰合併 AF、病毒誘發氣喘、老年 RSV 疫苗、二期梅毒、前庭性偏頭痛、血清素症候群、TRALI）經複審均屬典型表現或單一決策軸，不符合 L4「複雜交互作用／處置衝突」定義，故降級；本批無 L4 是校準結果，不是漏審。
- 來源地區分布（共 62 筆來源）：台灣 37、美國 17、歐盟／歐洲 7、日本 1。錯置或過泛來源已替換為直接對應指引（如溺水改 AHA 2024、糖尿病足改 IWGDF/IDSA 2023、子宮外孕改 ACOG、HIT 改 ASH、ARDS 改日本 2021 指引）；地區標錯者已修正（如 IDSA 皮膚軟組織感染 eu→us）。
- 重複題檢查：膽絞痛（急診急性處置 vs 家醫反覆發作轉介）、氣喘（急診重度 vs 家醫門診分流 vs 靜默胸通氣衰竭）決策點不同，保留並在來源 notes 註明。
- 驗證：60 案 JSON 以 `data/schema/case.schema.json`（ajv）驗證全數通過；無佔位文字（待依／原型標記／待查核）、無重複 keyClues、management avoid/followUp 皆非空。
- 限制：審核期間外部搜尋一度被限流（429），部分來源改用 repo 內 source-catalog 與既有病例已查證連結。惡性高熱案來源仍為台灣醫院麻醉科頁面（僅支持照護脈絡），已在來源 notes 誠實註明，處置依院內惡性高熱流程；建議後續來源強化時優先補直接指引。老年 RSV 疫苗、戒菸、血脂案來源為台灣衛教／學會資料，接種資格、費用與藥物禁忌已在病例中要求依現行公告與仿單核對。

## 逐案清單

| case id | decision | difficulty / specialty（修正後） | 主要問題與必須修正事項（已修正並複審） | 來源判斷 |
|---|---|---|---|---|
| emergency-asthma-001 | revise → pass | L1 / pulmonology | 急診／胸腔視角：重度氣喘表現一致，修正佔位處置與 must-not-miss 鑑別後通過。 | 台灣成人氣喘診療指引（taiwan） |
| emergency-catalog-acute-subdural-anticoagulant | revise → pass | L3 / emergency | 神經外科／急診視角：抗凝逆轉與手術評估同步，專科與來源修正後通過。 | Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition（us） |
| emergency-catalog-asthma-silent-chest | revise → pass | L3 / pulmonology | 重症／胸腔視角：靜默胸與通氣衰竭警訊正確，來源改台灣指引後通過。 | 台灣成人氣喘診療指引（taiwan） |
| emergency-catalog-catatonia | revise → pass | L2 / psychiatry | 精神科視角：僵直徵象、lorazepam 挑戰與停抗精神病藥原則修正後通過。 | The diagnosis and treatment of catatonia（eu） |
| emergency-catalog-drowning-hypoxia | revise → pass | L2 / pulmonology | 急診／重症視角：缺氧與延遲肺水腫監測正確，來源與難度修正後通過。 | 2024 AHA and American Academy of Pediatrics Focused Update on Special Circumstances: Resuscitation Following Drowning（us） |
| emergency-catalog-em-gu-endo-012 | revise → pass | L3 / infectious-disease | 感染／泌尿視角：氣腫性腎盂腎炎引流與血糖控制原則通過。 | 氣腫性腎盂腎炎（emphysematous pyelonephritis）（taiwan） |
| emergency-catalog-em-gu-endo-024 | revise → pass | L3 / medication-safety | 腎臟／藥物安全視角：SIADH 判讀與矯正上限補齊後通過。 | Clinical Approach to Euvolemic Hyponatremia（us） |
| emergency-catalog-em-inf-14 | revise → pass | L2 / infectious-disease | 感染／骨科視角：骨髓炎與 PAD 評估完整，難度與來源修正後通過。 | IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023)（us） |
| emergency-catalog-em-inf-25 | revise → pass | L3 / infectious-disease | 感染／外科視角：Fournier 壞疽立即清創原則通過，來源地區修正。 | Practice Guidelines for Diagnosis and Management of Skin and Soft Tissue Infections 2014 Update（us） |
| emergency-catalog-em-med-12 | revise → pass | L3 / medication-safety | 毒物／精神科視角：NSAID 誘發鋰毒性與透析評估來源修正後通過。 | Extracorporeal Treatment for Lithium Poisoning: Systematic Review and Recommendations from the EXTRIP Workgroup（us） |
| emergency-catalog-emerg-abd-gi-02 | revise → pass | L1 / gastroenterology | 急診／腸胃視角：膽絞痛與膽囊炎區分及出院警訊通過。 | 膽結石（taiwan） |
| emergency-catalog-emerg-abd-gi-15 | revise → pass | L2 / surgery | 一般外科視角：絞窄風險、禁推回與緊急手術原則修正後通過。 | 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias（eu） |
| emergency-catalog-epiglottitis-adult | revise → pass | L2 / ent | 耳鼻喉／麻醉視角：氣道優先、生命徵象與來源修正後通過。 | High risk and low prevalence diseases: Adult epiglottitis（us） |
| emergency-catalog-hip-fracture-fall | revise → pass | L1 / orthopedics | 骨科／老年醫學視角：早期手術與譫妄預防補齊後通過。 | 老人隱形殺手～髖部骨折（taiwan） |
| emergency-catalog-japanese-encephalitis | revise → pass | L2 / infectious-disease | 感染／神經視角：經驗性腦炎處置與通報補齊後通過。 | 日本腦炎防治工作手冊（taiwan） |
| emergency-catalog-nstemi-atypical-diabetic | revise → pass | L2 / cardiology | 心臟視角：非典型 NSTEMI 辨識、專科與來源修正後通過。 | 2023 ESC Guidelines for the management of acute coronary syndromes（eu） |
| emergency-catalog-peritonsillar-abscess | revise → pass | L1 / ent | 耳鼻喉視角：引流加抗生素與氣道監測，來源修正後通過。 | Diagnosis and management of peritonsillar abscess（eu） |
| emergency-catalog-seizure-hyponatremia | revise → pass | L3 / nephrology | 腎臟／神經視角：高張鹽水與矯正上限補齊後通過。 | Thiazide-associated hyponatremia in the elderly: what the clinician needs to know（us） |
| emergency-catalog-svt-adenosine | revise → pass | L1 / cardiology | 心臟／急診視角：迷走手法、腺苷禁忌與電擊門檻修正後通過。 | 陣發性上心室性心律不整治療指引（taiwan） |
| emergency-meningitis-001 | revise → pass | L2 / infectious-disease | 感染／神經視角：隔離、立即抗生素與鑑別修正後通過。 | About Bacterial Meningitis（us） |
| family-medicine-catalog-acute-bacterial-sinusitis | revise → pass | L2 / ent | 耳鼻喉／家醫視角：雙重惡化判準與抗生素適應症，難度與來源修正後通過。 | IDSA Guideline for Acute Bacterial Rhinosinusitis in Children and Adults（us） |
| family-medicine-catalog-alcohol-use | revise → pass | L2 / psychiatry | 成癮精神科視角：戒斷風險分層、thiamine 與抗渴求藥物禁忌補齊後通過。 | Guidelines for Reasonable and Appropriate Care in the Emergency Department (GRACE-4): Alcohol use disorder management（us） |
| family-medicine-catalog-biliary-colic-gallstone | revise → pass | L2 / gastroenterology | 家醫／外科視角：反覆膽絞痛門診轉介決策與急診案區分，通過。 | 膽結石（taiwan） |
| family-medicine-catalog-cerumen-impaction | revise → pass | L1 / ent | 耳鼻喉視角：移除方式與鼓膜風險評估，來源修正後通過。 | Clinical Practice Guideline (Update): Earwax (Cerumen Impaction)（us） |
| family-medicine-catalog-dengue-warning-signs | revise → pass | L2 / infectious-disease | 感染／家醫視角：警訊期生命徵象與台灣指引修正後通過。 | 登革熱/屈公病防治工作指引（2026 年 2 月版）（taiwan） |
| family-medicine-catalog-ectopic-pregnancy-early | revise → pass | L2 / obstetrics-gynecology | 婦產／急診視角：疑似破裂命名、禁用 methotrexate 與 Rh 評估補齊後通過。 | Tubal Ectopic Pregnancy (Practice Bulletin No. 193)（us） |
| family-medicine-catalog-gas-pharyngitis | revise → pass | L1 / ent | 耳鼻喉／感染視角：評分檢測與一線抗生素，難度與來源修正後通過。 | Clinical Practice Guideline Update by the Infectious Diseases Society of America on Group A Streptococcal Pharyngitis（us） |
| family-medicine-catalog-hf-af-rate-control | revise → pass | L3 / cardiology | 心臟視角：HFrEF 心率控制衝突與抗凝評估補齊，難度修正後通過。 | 心臟衰竭治療新指引（taiwan） |
| family-medicine-catalog-htn-elderly-orthostatic | revise → pass | L2 / family-medicine | 家醫／老年視角：姿勢性低血壓、防跌與台灣指引修正後通過。 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension（taiwan） |
| family-medicine-catalog-insomnia-chronic | revise → pass | L2 / psychiatry | 睡眠／精神視角：CBT-I 一線與睡眠衛生定位修正後通過。 | Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline（us） |
| family-medicine-catalog-lipid-high-ldl-primary | revise → pass | L1 / endocrinology | 家醫／內分泌視角：整體風險與家族性高膽固醇評估補齊後通過。 | 中華民國血脂及動脈硬化學會攜手健保署 血脂衛教上架全民健保行動快易通（taiwan） |
| family-medicine-catalog-mycoplasma-pneumonia-young | revise → pass | L2 / pulmonology | 胸腔／感染視角：PCR 限制與抗藥性追蹤補齊，難度與來源修正後通過。 | 台灣肺炎診治指引（taiwan） |
| family-medicine-catalog-osa-snoring | revise → pass | L2 / pulmonology | 胸腔／睡眠視角：PSG 確診與駕駛安全，專科修正後通過。 | 睡眠呼吸中止症臨床指引（taiwan） |
| family-medicine-catalog-pain-sciatica-radicular | revise → pass | L2 / orthopedics | 骨科／神經視角：馬尾症候群鑑別與專科修正後通過。 | Low back pain and sciatica in over 16s: assessment and management (NG59)（eu） |
| family-medicine-catalog-prev-smoking-cessation | revise → pass | L2 / family-medicine | 家醫視角：尼古丁依賴藥物禁忌與鑑別修正後通過。 | 預防「三高」有3個技巧（taiwan） |
| family-medicine-catalog-resp-asthma-exacerbation-viral | revise → pass | L2 / pulmonology | 胸腔／家醫視角：門診分流與急轉門檻，難度修正後通過。 | 台灣成人氣喘診療指引（taiwan） |
| family-medicine-catalog-rsv-older | revise → pass | L2 / family-medicine | 家醫／胸腔視角：全文改寫、共享決策與費用不確定性誠實呈現，難度修正後通過。 | 成人也要打疫苗：50歲後最該打的疫苗（taiwan） |
| family-medicine-catalog-secondary-syphilis-rash | revise → pass | L2 / dermatology | 皮膚／感染視角：掌蹠疹、效價與伴侶處理，難度修正後通過。 | 台灣成人梅毒及淋病臨床診斷、治療暨預防指引（taiwan） |
| family-medicine-catalog-thy-subclinical-hypo | revise → pass | L2 / endocrinology | 內分泌視角：複檢、biotin 干擾與懷孕門檻修正後通過。 | 甲狀腺機能異常與藥物治療（taiwan） |
| family-medicine-catalog-vestibular-migraine | revise → pass | L2 / neurology | 神經／耳鼻喉視角：診斷次數與偏頭痛特徵補齊，難度修正後通過。 | 2022 Taiwan Guidelines for Acute Treatment of Migraine（taiwan） |
| inpatient-catalog-acute-hemolytic-transfusion | revise → pass | L2 / hematology-oncology | 輸血醫學視角：停輸、血庫調查與 DIC/AKI 監測通過。 | 檢驗暨輸血手冊（taiwan） |
| inpatient-catalog-ards-sepsis | revise → pass | L2 / critical-care | 重症視角：肺保護通氣與俯臥評估，來源修正後通過。 | ARDS Clinical Practice Guideline 2021（japan） |
| inpatient-catalog-carbamazepine-sjs | revise → pass | L2 / medication-safety | 皮膚／藥物安全視角：HLA-B*15:02 與 DRESS 鑑別補齊後通過。 | 癲通長效膜衣錠藥品仿單（taiwan）；含 Carbamazepine 成分藥品的臨床效益仍高於風險，高危險族群宜進行 HLA-B*1502 基因檢測（taiwan） |
| inpatient-catalog-clabsi | revise → pass | L1 / infectious-disease | 感染視角：成對培養、拔管評估與鑑別標記修正後通過。 | 醫療照護相關感染監測定義（taiwan）；Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026（us） |
| inpatient-catalog-delayed-gastric-emptying | revise → pass | L2 / surgery | 外科／營養視角：功能性與機械性區分，難度修正後通過。 | 達文西機械手臂胰十二指腸切除手術說明書（taiwan） |
| inpatient-catalog-digoxin-toxicity-aki | revise → pass | L2 / medication-safety | 心臟／藥物安全視角：藥名揭露、Fab 適應症與台灣來源修正後通過。 | Digoxin 中毒之案例討論（taiwan） |
| inpatient-catalog-esophageal-leak-mediastinitis | revise → pass | L2 / surgery | 胸腔外科視角：滲漏源頭控制與心房顫動警訊通過。 | 食道癌術後照護（taiwan） |
| inpatient-catalog-febrile-nonhemolytic-transfusion | revise → pass | L1 / hematology-oncology | 輸血醫學視角：先排除溶血污染、同袋不續輸修正後通過。 | 檢驗暨輸血手冊（taiwan） |
| inpatient-catalog-hit-thrombosis | revise → pass | L3 / hematology-oncology | 血液視角：停肝素與非肝素抗凝，ASH 來源修正後通過。 | American Society of Hematology 2018 guidelines: heparin-induced thrombocytopenia（us） |
| inpatient-catalog-ici-colitis | revise → pass | L3 / gastroenterology | 腫瘤／腸胃視角：分級類固醇與生物製劑門檻補齊後通過。 | 抗癌免疫療法與免疫相關不良反應（taiwan） |
| inpatient-catalog-malignant-hyperthermia-early | revise → pass | L2 / critical-care | 麻醉／重症視角：停觸發藥、dantrolene 與高鉀處理通過；來源限制已註明。 | 麻醉科與術後止痛/病人自控式止痛（taiwan） |
| inpatient-catalog-neurogenic-spinal | revise → pass | L3 / critical-care | 重症／神經外科視角：排除出血與脊髓灌流，專科修正後通過。 | 休克（taiwan） |
| inpatient-catalog-pd-catheter-malposition-leak | revise → pass | L3 / nephrology | 腎臟視角：休息腹膜、通便與疝氣評估，來源修正後通過。 | 認識腹膜透析相關炎症的判別與基本處置（taiwan） |
| inpatient-catalog-platelet-refractoriness | revise → pass | L3 / hematology-oncology | 血液／輸血視角：CCI、HLA 配對與消耗原因評估補齊後通過。 | 血小板成分與輸注標準補充說明：肝素引起的血小板低下（taiwan） |
| inpatient-catalog-postop-hemorrhage-early | revise → pass | L2 / surgery | 外科／重症視角：同步復甦與止血，專科、難度與來源修正後通過。 | The European guideline on management of major bleeding and coagulopathy following trauma（eu） |
| inpatient-catalog-pressure-moisture-masd | revise → pass | L1 / dermatology | 皮膚／傷口視角：MASD 命名與困難梭菌評估補齊後通過。 | Pressure ulcers: prevention and management（eu） |
| inpatient-catalog-sepsis-cauti-elderly | revise → pass | L2 / infectious-disease | 感染／老年視角：膿尿判讀限制與換管培養，難度修正後通過。 | 醫療照護相關感染監測定義（taiwan） |
| inpatient-catalog-ssri-serotonin-syndrome | revise → pass | L3 / medication-safety | 毒物／重症視角：藥物揭露、禁忌處置與台灣來源修正，難度修正後通過。 | 血清素 (Serotonin) 症候群（taiwan） |
| inpatient-catalog-trali | revise → pass | L3 / pulmonology | 胸腔／輸血視角：TRALI 與 TACO 區分，難度修正後通過。 | 輸血相關急性肺損傷（taiwan） |
| inpatient-catalog-vanco-aki | revise → pass | L2 / medication-safety | 藥物安全／腎臟視角：AUC 暴露與併用腎毒藥揭露後通過。 | Vancomycin 成分注射劑藥品安全資訊風險溝通表（taiwan） |
