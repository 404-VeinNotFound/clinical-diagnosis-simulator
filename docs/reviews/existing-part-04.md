# Existing Part 04 — AI 專家審核報告

- 日期：2026-12-31
- 範圍：`data/expansion/existing-review-04.json` 所列 60 案（急診 20、家醫／門診 20、住院 20）
- 方法：依 `clinical_expert_reviewer` skill 逐案審核（一致性、鑑別與 must-not-miss、洩漏、檢查、處置安全、來源、難度／專科、重複決策點）；revise 後修正並重新審核。高風險案（休克、氣道、腦膜炎、子癲症、產科出血、敗血症、兒童重症、藥物毒性等）以對應專科視角複審。
- 審核者身分：AI 專家審核角色，**不是真人醫師，未完成人工醫學審核**。通過案狀態記錄為 `ai-expert-reviewed`，`review.reviewers` 明示 AI expert reviewer、非真人。
- 結果彙總：初審 **pass 0 / revise 60 / reject 0**；修正後複審 **pass 60 / revise 0 / reject 0**。60 案全數標記 `ai-expert-reviewed`（reviewedAt 2026-12-31）。
- 難度分布（修正後）：L1 10、L2 28、L3 22、L4 0。原標 L4 的 6 案（腸道破裂、川崎病、章魚壺心肌症、自殺風險、前庭神經炎、輸血過敏性休克）經複審均屬典型表現或單一決策軸，不符合 L4「複雜交互作用／處置衝突」定義，故降級；本批 L3 比例偏高反映急診與住院高風險案集中（休克、敗血症、產科急症、藥物毒性），無 L4 是校準結果，不是漏審。
- 來源：共 60 筆，台灣 36、美國 14、日本 5、歐盟／歐洲 3、韓國 2。**來源替換僅使用 repo 內 verified source catalog**（`data/source-catalog/*.json`）條目，未新增未查證連結：共替換 23 案錯置／過泛來源（如老年敗血症由兒童指引改成人敗血症指引、雙相躁期由憂鬱衛教改日本雙相指引、神經肌肉無力由敗血症指引改神經免疫學會、胸腔積液由肺炎衛教改 NHLBI）。catalog 無直接對應者保留原台灣來源並在來源 notes 誠實註明限制（急性膽管炎、右側憩室炎、兒童頭痛紅旗、原發性經痛、fluoroquinolone 不良反應、類固醇不良反應、DIC、過敏性鼻炎、老年感官障礙、重度高 TG、恐慌症、前庭神經炎），建議後續來源強化優先補直接指引。
- 主要修正類型：原型佔位判讀與處置補齊（CAP、急性胰臟炎：CT 非例行、早期進食、避免預防性抗生素）、must-not-miss 校準、專科錯置修正（心衰 pulmonology→cardiology、腸破裂 gastroenterology→surgery、跌倒出血 hematology-oncology→gastroenterology 等）、生命徵象矛盾修正（前置胎盤體溫）、keyClues 去重、藥物安全補強（AF 負性肌力藥、子癲症 phenytoin、digoxin Fab、fluoroquinolone 通報）。
- 驗證：60 案 JSON 以 `data/schema/case.schema.json`（ajv 2020）驗證全數通過；無佔位文字（待依／原型標記／待查核）、無重複 keyClues、management avoid/followUp 皆非空、review 狀態全數 `ai-expert-reviewed`。
- 重複題檢查：肺炎（急診 CAP vs 住院 HAP vs 吸入性）、敗血症（老年非典型 vs 糖尿病足 vs 阻塞性尿路）、眩暈（中樞中風 vs 前庭神經炎）、輸血反應（遲發溶血 vs 過敏性休克 vs 大量輸血檸檬酸）決策點不同，保留。

## 逐案清單

| case id | decision | difficulty / specialty（修正後） | 主要問題與必須修正事項（已修正並複審） | 來源判斷 |
|---|---|---|---|---|

| emergency-cap-001 | revise → pass | L1 / pulmonology | 急診／胸腔視角：典型 CAP 一致；修正佔位判讀、處置與 must-not-miss（PE、氣胸）後通過。 | Community-Acquired Pneumonia Clinical Pathway（us） |
| emergency-catalog-af-rvr-hypotension | revise → pass | L3 / cardiology | 心臟／急診視角：不穩定 AF 同步電擊優先、避免負性肌力速率藥；來源改 catalog ESC AF 指引後通過。 | 2024 ESC Guidelines for the Management of Atrial Fibrillation（eu） |
| emergency-catalog-bacterial-meningitis | revise → pass | L2 / infectious-disease | 感染／神經視角：培養後立即抗生素、不因 CT/LP 延誤、飛沫隔離；來源改 catalog CDC 後通過。 | About Bacterial Meningitis（us） |
| emergency-catalog-central-vertigo-stroke | revise → pass | L3 / neurology | 神經／急診視角：中樞型 HINTS 僅受訓者判讀、後循環中風流程與小腦腫脹監測；來源改 catalog 台灣中風指引後通過。 | 2020台灣腦中風學會與台灣急診醫學會急性缺血中風病人的院前緊急處置與急診診斷治療指引（taiwan） |
| emergency-catalog-eclampsia-seizure | revise → pass | L3 / obstetrics-gynecology | 婦產／重症視角：硫酸鎂、嚴重高血壓治療、氣道與母體穩定後生產評估；來源改 catalog ACOG 後通過。 | Gestational Hypertension and Preeclampsia（us） |
| emergency-catalog-em-gu-endo-013 | revise → pass | L3 / infectious-disease | 感染／泌尿視角：阻塞性尿路敗血症抗生素復甦加緊急減壓、感染未控制不先碎石；來源改 catalog 日本尿路結石指引後通過。 | Summary of the clinical practice guideline for the management of urinary stones, third edition（japan） |
| emergency-catalog-em-gu-endo-025 | revise → pass | L2 / urology | 泌尿視角：缺血性異常勃起時間敏感、抽吸沖洗與 phenylephrine 血壓監測正確；來源地區修正後通過。 | Priapism Guidelines: Guidelines Summary（us） |
| emergency-catalog-em-inf-15 | revise → pass | L2 / infectious-disease | 感染／胸腔視角：空氣隔離、通報、痰檢與咳血氣道評估正確；來源改 catalog 台灣結核指引後通過。 | Taiwan Guidelines for TB Diagnosis & Treatment（taiwan） |
| emergency-catalog-em-med-02 | revise → pass | L3 / medication-safety | 皮膚／藥物安全視角：立即停藥、黏膜眼部保護、燒傷／加護轉介與 HLA-B*15:02 警示補齊後通過。 | 含Carbamazepine成分藥品的臨床效益仍高於風險，高危險族群宜進行HLA-B＊1502基因檢測（taiwan） |
| emergency-catalog-em-med-13 | revise → pass | L3 / medication-safety | 心臟／毒物視角：停藥、電解質矯正、Fab 與節律支持評估補齊後通過。 | Digoxin中毒之案例討論（taiwan） |
| emergency-catalog-emerg-abd-gi-04 | revise → pass | L3 / gastroenterology | 腸胃／重症視角：重症膽管炎復甦、抗生素與緊急膽道引流正確；來源為膽囊炎衛教僅支持膽道疾病脈絡，已誠實註明限制後通過。 | 膽囊炎是什麼？急性、慢性膽囊炎症狀與治療（taiwan） |
| emergency-catalog-emerg-abd-gi-16 | revise → pass | L2 / gastroenterology | 腸胃／外科視角：右側憩室炎與闌尾炎影像鑑別、穿孔膿瘍排除與大腸鏡追蹤正確；專科修正、來源限制註明後通過。 | 肚子左邊痛、右邊痛原因與看什麼科（taiwan） |
| emergency-catalog-febrile-infant-6weeks | revise → pass | L3 / pediatrics | 兒科／急診視角：6 週嗜睡發燒嬰兒完整敗血症評估、導尿培養與住院抗生素正確；來源改 catalog AAP 後通過。 | Evaluation and Management of Well-Appearing Febrile Infants 8 to 60 Days Old（us） |
| emergency-catalog-hollow-viscus-perforation | revise → pass | L3 / surgery | 外科／急診視角：安全帶徵、延遲腹膜炎與游離氣體指向腸破裂；難度專科校準、來源改 catalog 後通過。 | Gastrointestinal perforation: MedlinePlus Medical Encyclopedia（us） |
| emergency-catalog-kawasaki-disease | revise → pass | L2 / pediatrics | 兒科／心臟視角：完整川崎病表現、IVIG／阿斯匹靈專科評估與冠脈追蹤正確；難度校準、來源改 catalog 韓國川崎病文獻後通過。 | Early Detection of Kawasaki Disease in Infants（korea） |
| emergency-catalog-open-globe-injury | revise → pass | L2 / ophthalmology | 眼科視角：硬式眼罩不壓迫、禁測眼壓、CT 與緊急手術評估正確，通過。 | 眼外傷的處置（taiwan） |
| emergency-catalog-placenta-previa-bleeding | revise → pass | L3 / obstetrics-gynecology | 婦產視角：無痛大出血、禁內診、備血與剖腹評估正確；修正體溫範圍並補植入性胎盤／Rh 評估後通過。 | 認識前置胎盤（taiwan） |
| emergency-catalog-sepsis-atypical-elderly | revise → pass | L3 / infectious-disease | 感染／老年視角：無發燒敗血症、早期抗生素與感染源搜尋正確；來源由兒童指引改 catalog 成人敗血症指引後通過。 | Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026（us） |
| emergency-catalog-takotsubo-syndrome | revise → pass | L3 / cardiology | 心臟視角：先走 STEMI 流程排除冠脈阻塞、再監測 QT／心衰／血栓；難度校準、來源改 catalog ACS 指引後通過。 | ACC, AHA Issue New Acute Coronary Syndromes Guideline（us） |
| emergency-pancreatitis-001 | revise → pass | L1 / gastroenterology | 急診／腸胃視角：典型胰臟炎一致；修正佔位判讀、CT 非例行、早期進食與避免預防性抗生素後通過。 | ACG Guideline Highlights: Acute Pancreatitis（us） |
| family-medicine-catalog-acute-bronchitis | revise → pass | L1 / pulmonology | 家醫／胸腔視角：無肺炎徵象、避免常規抗生素與警訊衛教正確；來源改 catalog 歐洲下呼吸道感染指引後通過。 | Guidelines for the Management of Adult Lower Respiratory Tract Infections（eu） |
| family-medicine-catalog-allergic-rhinitis | revise → pass | L1 / ent | 耳鼻喉／家醫視角：鼻用類固醇核心、避免長期收縮劑正確；來源為耳鼻喉衛教頁，限制註明後通過。 | 耳鼻喉頭頸醫學部-服務範圍／衛教專欄（taiwan） |
| family-medicine-catalog-bipolar-mania | revise → pass | L2 / psychiatry | 精神科視角：躁期辨識、當日急轉與避免單用抗憂鬱劑正確；來源由憂鬱衛教改 catalog 日本雙相指引後通過。 | Practice Guidelines for Bipolar Disorder by the Japanese Society of Mood Disorders（japan） |
| family-medicine-catalog-child-headache-redflag | revise → pass | L3 / pediatrics | 兒科／神經視角：清晨頭痛嘔吐、視力與步態紅旗立即影像正確；來源僅支持偏頭痛鑑別，限制註明後通過。 | 2022 Taiwan Guidelines for Acute Treatment of Migraine（taiwan） |
| family-medicine-catalog-depression-elderly-somatic | revise → pass | L2 / psychiatry | 老年精神視角：身體化憂鬱與失智鑑別、自殺風險與認知複測正確，難度校準後通過。 | 憂鬱症認識與處理（taiwan） |
| family-medicine-catalog-elderly-hearing-vision | revise → pass | L1 / family-medicine | 家醫／老年視角：感官矯正後再評認知、跌倒與孤獨介入正確；專科難度校準、來源限制註明後通過。 | 健檢後的下一步：異常項目怎麼追？（taiwan） |
| family-medicine-catalog-genital-herpes | revise → pass | L2 / dermatology | 皮膚／感染視角：PCR 確認、合併 STI 篩檢、抗病毒與傳染衛教正確，通過。 | 皮膚部衛教資訊：疥瘡、疱疹等（taiwan） |
| family-medicine-catalog-hf-decompensation-salt-nsaid | revise → pass | L2 / cardiology | 心臟／家醫視角：高鹽 NSAID 誘發充血、急轉利尿與停誘因正確；專科難度校準後通過。 | 心臟衰竭治療新指引（taiwan） |
| family-medicine-catalog-htn-masked | revise → pass | L2 / cardiology | 心臟／家醫視角：診間外血壓為治療依據、OSA 與標的器官評估正確；來源改 catalog 同指引 PMC 版後通過。 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension（taiwan） |
| family-medicine-catalog-kid-aki-nsaid-dehydration | revise → pass | L2 / medication-safety | 腎臟／藥物安全視角：三重併用加脫水 AKI、停腎毒藥與 sick-day 衛教正確；來源改 catalog 日本 AKI 指引後通過。 | The Japanese Clinical Practice Guideline for acute kidney injury 2016（japan） |
| family-medicine-catalog-lipid-high-tg-pancreatitis-risk | revise → pass | L2 / endocrinology | 內分泌／家醫視角：重度高 TG 先排除胰臟炎、戒酒低脂與血糖控制正確；來源限制註明後通過。 | 中華民國血脂及動脈硬化學會攜手健保署 血脂衛教上架全民健保行動快易通（taiwan） |
| family-medicine-catalog-norovirus-gastroenteritis | revise → pass | L1 / infectious-disease | 感染／家醫視角：群聚嘔吐水瀉、補水與衛生通報正確，通過。 | 國內腹瀉疫情近期呈緩升趨勢 籲請民眾落實手部清潔及飲食衛生 共同防範諾羅病毒（taiwan） |
| family-medicine-catalog-osteoporosis-screen | revise → pass | L2 / family-medicine | 家醫／骨鬆視角：DXA、FRAX、跌倒預防與藥物前牙科腎功能評估正確；專科校準、來源改 catalog 台灣骨鬆指引後通過。 | Clinical practice guidelines for the prevention and treatment of osteoporosis in Taiwan: summary（taiwan） |
| family-medicine-catalog-panic-disorder | revise → pass | L2 / psychiatry | 精神科視角：先排除胸痛紅旗、CBT 與 SSRI 評估、避免長期 BZD 正確；難度校準、來源限制註明後通過。 | WHO issues new and updated recommendations on treatment of mental, neurological and substance use conditions (mhGAP)（eu） |
| family-medicine-catalog-primary-dysmenorrhea | revise → pass | L1 / obstetrics-gynecology | 婦產／青少年視角：原發性經痛型態、NSAID 時機與警訊轉介正確；來源僅支持內膜異位鑑別，限制註明後通過。 | 子宮內膜異位症之照護（taiwan） |
| family-medicine-catalog-resp-asthma-new-adult | revise → pass | L1 / pulmonology | 胸腔／家醫視角：可逆阻塞確認、含 ICS 策略與行動計畫正確，通過。 | 台灣成人氣喘診療指引（taiwan） |
| family-medicine-catalog-sarcopenia | revise → pass | L2 / family-medicine | 家醫／老年視角：肌力步速肌量量化、阻力訓練與營養介入正確；來源改 catalog 韓國肌少症文獻後通過。 | Management of Sarcopenia in Primary Care Settings（korea） |
| family-medicine-catalog-suicide-risk | revise → pass | L3 / psychiatry | 精神科視角：計畫加手段可近屬高風險、不獨處、移除手段與緊急評估正確；難度校準後通過。 | 精神疾病與自殺防治（自殺防治手冊系列5）（taiwan） |
| family-medicine-catalog-thy-thyroiditis-painful | revise → pass | L2 / endocrinology | 內分泌視角：亞急性甲狀腺炎壓痛 ESR 高、避免抗甲狀腺藥與病程追蹤正確，通過。 | 甲狀腺機能異常與藥物治療（taiwan） |
| family-medicine-catalog-vestibular-neuritis | revise → pass | L2 / neurology | 神經／耳鼻喉視角：周邊型 HINTS、短期止暈與前庭復健、中樞紅旗衛教正確；難度校準、來源限制註明後通過。 | 暈眩症原因、看哪科、舒緩方法（taiwan） |
| inpatient-catalog-acute-interstitial-nephritis-drug | revise → pass | L2 / nephrology | 腎臟視角：新藥時序、無菌膿尿嗜酸球、停藥與切片／類固醇評估正確；來源改 catalog 日本 AKI 指引後通過。 | The Japanese Clinical Practice Guideline for acute kidney injury 2016（japan） |
| inpatient-catalog-aspiration-pneumonitis | revise → pass | L2 / pulmonology | 胸腔／重症視角：嗆咳後低血氧、禁食吞嚥評估與抗生素條件式使用正確，難度校準後通過。 | 台灣肺炎診治指引（taiwan） |
| inpatient-catalog-cardiogenic-mi | revise → pass | L3 / cardiology | 心臟／重症視角：MI 心因性休克再灌注評估、避免過量輸液與負性肌力藥正確；難度校準、來源改 catalog ACS 指引後通過。 | ACC, AHA Issue New Acute Coronary Syndromes Guideline（us） |
| inpatient-catalog-coagulopathy-dic-postop | revise → pass | L3 / hematology-oncology | 血液／重症視角：敗血症 DIC 治病因加血品支持、避免活動出血抗凝正確；來源限制註明後通過。 | 敗血症存活陣營治療指引藥學整理（taiwan） |
| inpatient-catalog-delayed-hemolytic-transfusion | revise → pass | L2 / hematology-oncology | 輸血醫學視角：遲發溶血通知血庫、抗體紀錄與抗原陰性血品正確，難度校準後通過。 | 檢驗暨輸血手冊（taiwan） |
| inpatient-catalog-dka-acidosis-inpatient | revise → pass | L3 / endocrinology | 內分泌／重症視角：輸液胰島素鉀管理與誘因治療並行正確；來源改 catalog 高血糖危機共識後通過。 | Hyperglycemic Crises in Adults With Diabetes: A Consensus Report（us） |
| inpatient-catalog-fall-anemia-bleed | revise → pass | L2 / gastroenterology | 腸胃／老年視角：黑便 Hb 驟降姿勢性低血壓、停 NSAID 與胃鏡評估正確；專科難度校準後通過。 | 腸胃道出血（taiwan） |
| inpatient-catalog-fluoroquinolone-tendon-qt | revise → pass | L3 / medication-safety | 藥物安全／心臟視角：停藥、QT 藥交互作用與電解質矯正、肌腱制動正確；來源限制註明後通過。 | 抗生素抗藥性相關指引（taiwan） |
| inpatient-catalog-hospital-acquired-pneumonia | revise → pass | L2 / pulmonology | 胸腔／感染視角：住院 48 小時後新浸潤、培養後抗生素與抗藥風險評估正確，難度校準後通過。 | 台灣肺炎診治指引（taiwan） |
| inpatient-catalog-ici-endocrine-crisis | revise → pass | L3 / endocrinology | 內分泌／腫瘤視角：抽血後立即壓力劑量類固醇、先類固醇後甲狀腺素正確，通過。 | 抗癌免疫療法與免疫相關不良反應（taiwan） |
| inpatient-catalog-massive-transfusion-citrate-hypocalcemia | revise → pass | L3 / hematology-oncology | 輸血／麻醉視角：補鈣加溫平衡輸血與高鉀酸血症監測正確，通過。 | Reducing Non-Infectious Risks of Blood Transfusion（us） |
| inpatient-catalog-neuromuscular-weakness | revise → pass | L3 / critical-care | 重症／神經視角：上升對稱無力通氣衰竭、FVC 與 CO2 監測及早呼吸支持正確；難度校準、來源改 catalog 神經免疫學會後通過。 | Japanese Society for Neuroimmunology — Guidelines（japan） |
| inpatient-catalog-pd-exit-tunnel-infection | revise → pass | L2 / nephrology | 腎臟視角：出口隧道感染培養、透析液排除腹膜炎與拔管評估正確，通過。 | 認識腹膜透析相關炎症的判別與基本處置（taiwan） |
| inpatient-catalog-pleural-effusion-failure | revise → pass | L2 / critical-care | 胸腔／重症視角：大量積液超音波導引引流與引流量監測正確；來源改 catalog NHLBI 後通過。 | Pleurisy, Pleural Effusion, and Pneumothorax（us） |
| inpatient-catalog-postop-hypertensive-emergency | revise → pass | L3 / cardiology | 心臟／重症視角：器官損傷確認、處理疼痛尿滯留與監測下逐步降壓正確，通過。 | 外科病人手術前後心血管風險評估及內科處理（taiwan） |
| inpatient-catalog-pressure-sacral-stage2 | revise → pass | L1 / dermatology | 皮膚／傷口視角：二級壓力損傷減壓敷料營養與失禁照護正確，難度校準後通過。 | 壓力性損傷預防護理指導（taiwan） |
| inpatient-catalog-sepsis-cellulitis-diabetic | revise → pass | L2 / infectious-disease | 感染／外科視角：糖尿病足敗血症抗生素清創與血管骨骼評估正確；難度校準、來源改 catalog 敗血症指引後通過。 | Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026（us） |
| inpatient-catalog-steroid-hyperglycemia-psychosis | revise → pass | L2 / medication-safety | 藥物安全／精神視角：劑量相關高血糖精神症狀、不可驟停類固醇與安全監測正確；來源限制註明後通過。 | 藥品嚴重不良反應通報辦法（taiwan） |
| inpatient-catalog-transfusion-anaphylaxis-iga | revise → pass | L2 / hematology-oncology | 輸血／過敏視角：停輸腎上腺素優先、血庫調查與未來血品計畫正確，難度校準後通過。 | 檢驗暨輸血手冊（taiwan） |
| inpatient-catalog-vanco-red-man | revise → pass | L1 / medication-safety | 藥物安全視角：速率相關潮紅、暫停後慢速重啟與正確記錄反應正確，通過。 | Vancomycin 成分注射劑藥品安全資訊風險溝通表（taiwan） |
