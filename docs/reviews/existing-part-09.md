# Existing Part 09 — AI Expert Review

審核日期：2026-12-31  
審核者：AI expert reviewer（`clinical_expert_reviewer` skill；AI 專家角色，非真人醫師，未宣稱人工醫學審核）  
範圍：`data/expansion/existing-review-09.json` 共 60 案（急診 20、家醫／門診 20、住院併發症 20）  
方法：逐案檢查一致性、診斷支持、must-not-miss 鑑別、診斷洩漏、檢查判讀、處置安全、來源對應（台灣／歐盟／日本／韓國／美國）、難度與專科、重複性；高風險案以對應專科視角複審。初審 revise 者修正後逐案複審。

## 彙總

- 初審：pass 0、revise 60、reject 0（多為來源錯置／過泛、專科或難度標記錯誤、處置細節不足；2 案原型病例需重做鑑別與處置）
- 複審：pass 60、revise 0、reject 0；60 案皆標記 `ai-expert-reviewed`
- 難度調整：急性蕁麻疹 L3→L1、腎病症候群 L4→L2（配額需於整合時重新平衡）
- 專科調整：急性肢體缺血→surgery、完全房室阻斷→cardiology、勞力型中暑→emergency、重症肌無力危象→neurology、巴拉刈→medication-safety、夜間跌倒→family-medicine、透析空氣栓塞→nephrology、低血鉀→nephrology、輸液過量→nephrology
- 來源限制：少數病例來源為直接對應的醫院／學會衛教頁面而非指引，已於各案 notes 註明處置原則依據；後續來源強化時可再升級為指引

## 逐案清單

| Case ID | 難度/專科 | 初審 | 主要問題與必須修正（已修正） | 來源判斷 | 複審 |
| --- | --- | --- | --- | --- | --- |
| emergency-catalog-acute-limb-ischemia-af | L3/surgery | revise | 專科改 surgery；補缺血分級、勿等待 CTA 延誤再灌流；來源改 ESC AF 指引並註明抗凝原則 | ESC AF 指引對應栓子來源 | pass |
| emergency-catalog-aortic-dissection-type-a | L3/cardiology | revise | 補休克時勿降壓、避免常規心包穿刺；次專科補外科 | 台灣醫院主動脈剝離衛教，直接對應 | pass |
| emergency-catalog-burn-inhalation-injury | L2/emergency | revise | 補氰化物評估、輸液與氣道水腫平衡 | 台灣燒燙傷急救衛教，註明吸入傷害依燒傷中心原則 | pass |
| emergency-catalog-complete-heart-block-syncope | L2/cardiology | revise | 來源為兒童暈厥錯置，改日本心律指引；專科改 cardiology；補 ACLS 起搏橋接 | 日本心律指引對應 | pass |
| emergency-catalog-em-gu-endo-007 | L3/endocrinology | revise | 補 hydrocortisone 先於 levothyroxine、勿等待檢驗、避免口服唯一治療 | 台灣甲狀腺低下衛教，註明昏迷處置順序 | pass |
| emergency-catalog-em-gu-endo-018 | L2/obstetrics-gynecology | revise | 來源改 ACOG 子宮外孕；補大量輸血與勿用 MTX 於破裂休克 | ACOG 指引對應 | pass |
| emergency-catalog-em-inf-09 | L2/pulmonology | revise | 病患背景與病史一致化；補腦膜炎覆蓋評估 | 疾管署侵襲性肺炎鏈球菌，直接對應 | pass |
| emergency-catalog-em-inf-20 | L2/neurology | revise | 補抗生素勿因 CT/LP 延誤、ampicillin 覆蓋；背景一致化 | 台灣衛生局李斯特菌衛教對應 | pass |
| emergency-catalog-em-med-08 | L3/medication-safety | revise | 補 torsades 鎂劑、血鉀目標、電擊與超速起搏、避免 amiodarone | 台灣食藥署 clarithromycin 安全資訊對應 | pass |
| emergency-catalog-em-med-22 | L3/medication-safety | revise | 補 leucovorin 救援、抗生素評估、停加重毒性藥；加日本 MTX 指引 | FDA 標籤變更+日本 MTX 指引對應 | pass |
| emergency-catalog-emerg-abd-gi-10 | L1/gastroenterology | revise | 來源事實查核錯置，改 ACG 上消化道出血指引；補復甦輸血 | ACG 指引對應 UGIB 原則 | pass |
| emergency-catalog-emerg-abd-gi-22 | L2/infectious-disease | revise | 情境一致化為出院後急診；補隔離、肥皂洗手、暴發性評估 | PMC C. difficile 管理綜述對應 | pass |
| emergency-catalog-heat-stroke-exertional | L4/emergency | revise | 專科 dermatology 改 emergency；修正無汗迷思；補冷水浸泡目標溫度與避免退燒藥；來源改 CDC/NIOSH | CDC/NIOSH 中暑急救對應 | pass |
| emergency-catalog-hypothermia-elderly | L2/emergency | revise | 補軀幹復溫、核心體溫監測、敗血症評估 | 疾管署酷寒衛教，註明復溫原則 | pass |
| emergency-catalog-myasthenic-crisis | L4/neurology | revise | 專科改 neurology；來源 EPA 泛用改日本 MG 指引；補 FVC 趨勢與加重藥物 | 日本 MG 指引對應 | pass |
| emergency-catalog-paraquat-ingestion | L3/medication-safety | revise | 專科改 medication-safety；依兩天時程移除活性碳、氧氣最低有效濃度、預後溝通 | 長庚臨床毒物科對應 | pass |
| emergency-catalog-pyloric-stenosis | L2/pediatrics | revise | 性別/年齡一致化；補含氯補液與尿量後補鉀、矯正前勿手術 | 台大兒童外科服務頁，註明處置原則 | pass |
| emergency-catalog-status-epilepticus | L3/neurology | revise | 補第二線藥物、持續腦波、thiamine 與戒斷處理 | 台大神經部癲癇衛教對應 | pass |
| emergency-catalog-vt-stable | L4/cardiology | revise | 標題與處置修正為不穩定 VT 立即同步電擊；來源 EPA 泛用改日本心律指引 | 日本心律指引對應 | pass |
| emergency-stroke-001 | L1/neurology | revise | 原型案重做：鑑別改腦出血/低血糖/Todd/偏頭痛，檢查與處置補 NIHSS、CTA、血栓溶解/取栓、禁食與追蹤；來源改台灣中風指引 | 台灣中風指引對應 | pass |
| family-medicine-catalog-acute-urticaria | L1/dermatology | revise | 難度 L3 改 L1、年齡一致化；來源改台灣蕁麻疹共識；補 epinephrine 警訊 | 台灣皮膚科共識對應 | pass |
| family-medicine-catalog-bacterial-conjunctivitis | L1/ophthalmology | revise | 年齡一致化；補自癒共享決策與淋菌警訊 | 北榮眼科衛教對應 | pass |
| family-medicine-catalog-caregiver-burnout | L2/psychiatry | revise | 補安全計畫、被照顧者安全、避免鎮靜藥主治療；次專科修正 | 國健署失智手冊含照顧者資源 | pass |
| family-medicine-catalog-contact-lens-keratitis | L3/ophthalmology | revise | 鑑別改皰疹/棘阿米巴/黴菌/青光眼；來源結膜炎錯置改 AAO 細菌角膜炎 PPP | AAO 指引對應 | pass |
| family-medicine-catalog-dm-hypoglycemia-sulfonylurea | L2/endocrinology | revise | 補 15/15 原則、24 小時觀察、octreotide 評估、glucagon 警告、駕駛安全 | ADA Standards 對應 | pass |
| family-medicine-catalog-fibroid-heavy-menstrual | L2/obstetrics-gynecology | revise | 45 歲以上內膜取樣改 essential；補腺肌症鑑別與止血選項 | 台大婦產部衛教對應 | pass |
| family-medicine-catalog-gross-hematuria-older | L3/urology | revise | 診斷改高風險血尿疑惡性腫瘤；來源改 EAU 膀胱癌指引；補血尿停止仍完整評估 | EAU 指引對應 | pass |
| family-medicine-catalog-hip-oa-groin | L2/orthopedics | revise | 來源部落格改 AAOS 髖 OA 指引；補 NSAID 風險與輔具 | AAOS 指引對應 | pass |
| family-medicine-catalog-ibs-diarrhea | L2/gastroenterology | revise | 病程改超過半年符合 Rome；補乳糜瀉檢測、低 FODMAP 限期與腸腦治療 | 馬偕胃腸衛教，註明 Rome 原則 | pass |
| family-medicine-catalog-kid-nephrotic-syndrome | L2/nephrology | revise | 難度 L4 改 L2；補病因篩檢、抗蛋白尿/疫苗、抗凝門檻；移除 D-dimer 篩檢暗示 | 台灣腎臟醫學會護腎衛教 | pass |
| family-medicine-catalog-melioidosis-post-typhoon | L3/infectious-disease | revise | 補 ceftazidime/meropenem 與 TMP-SMX 根除療程、深部膿瘍搜尋；次專科清理 | 疾管署類鼻疽警訊直接對應 | pass |
| family-medicine-catalog-obesity-metabolic-syndrome | L1/endocrinology | revise | 補減重藥物/手術共享決策、脂肪肝與睡眠呼吸中止評估；must-not-miss 修正 | 健保代謝症候群計畫對應 | pass |
| family-medicine-catalog-pain-frozen-shoulder-diabetes | L2/orthopedics | revise | 性別一致化；來源下背痛錯置改 NHS 五十肩；補注射血糖影響 | NHS 五十肩衛教對應 | pass |
| family-medicine-catalog-plantar-fasciitis | L1/orthopedics | revise | 影像改 optional 非常規；來源改 NHS 足底筋膜炎；補注射風險 | NHS 衛教對應 | pass |
| family-medicine-catalog-pyelonephritis | L2/infectious-disease | revise | 性別/年齡一致化；來源下泌尿道指引改韓國 UTI 指引；補 nitrofurantoin 警告與阻塞引流 | 韓國 UTI 指引對應 | pass |
| family-medicine-catalog-resp-inhaler-technique-elderly | L1/family-medicine | revise | 疾病明確化 COPD、用藥一致化；來源 WHO 錯置改日本 COPD 指引；補裝置選擇 | 日本 COPD 指引對應 | pass |
| family-medicine-catalog-screening-colorectal-fit | L2/family-medicine | revise | 補拒絕大腸鏡替代檢查限制與追蹤完成率 | 國健署追陽直接對應 | pass |
| family-medicine-catalog-thy-hashimoto-hypothyroid | L1/endocrinology | revise | 次專科清理；補 levothyroxine 交互作用與特殊族群 | 台大甲狀腺藥物衛教對應 | pass |
| family-medicine-catalog-ureteral-stone-colic | L2/urology | revise | 來源改日本尿路結石指引；補 NSAID 首選、排石治療與感染阻塞減壓 | 日本結石指引對應 | pass |
| family-medicine-ida-001 | L2/hematology-oncology | revise | 原型案重做鑑別/檢查/處置/追蹤；補輸血評估與靜脈鐵劑；來源改 ASH 2026 | ASH 缺鐵標準對應 | pass |
| inpatient-catalog-anastomotic-bleed | L2/surgery | revise | 來源改歐洲重大出血指引；補吻合口漏鑑別與不穩定處置 | 歐洲重大出血指引對應 | pass |
| inpatient-catalog-beta-lactam-seizure-renal | L2/medication-safety | revise | 來源改日本抗菌 stewardship；補抗癲癇與透析清除 | 日本 stewardship 指引對應劑量調整 | pass |
| inpatient-catalog-central-line-arterial-puncture | L2/surgery | revise | 區分針穿刺與導管置入勿拔除；來源感染定義錯置改 ASA 中心靜脈指引 | ASA 指引對應 | pass |
| inpatient-catalog-covid-ards | L3/critical-care | revise | 診斷明確化 COVID-19 ARDS；補 dexamethasone、肺保護通氣、俯臥/ECMO；CT 改 useful | 台灣 COVID 呼吸衰竭指引對應 | pass |
| inpatient-catalog-delirium-icu-ventilator | L2/critical-care | revise | 補疼痛/尿滯留處理、dexmedetomidine 評估、避免常規抗精神病藥與 benzodiazepine | NICE 譫妄指引對應 | pass |
| inpatient-catalog-empyema-postop | L3/infectious-disease | revise | 來源改 NHLBI 肋膜疾病+日本敗血症指引；補肋膜液分析與引流選項 | 肋膜/敗血症指引對應 | pass |
| inpatient-catalog-fall-sedative-night | L1/family-medicine | revise | 專科 surgery 改 family-medicine；頭部 CT 改 essential 並核對抗凝；加多重用藥跌倒文獻 | 國健署防跌+台灣多重用藥研究 | pass |
| inpatient-catalog-hd-air-embolism | L3/nephrology | revise | 專科改 nephrology；補 CPR 優先、高壓氧評估、事件調查 | 北榮透析衛教，註明空氣栓塞原則 | pass |
| inpatient-catalog-hypokalemia-diuretic-vomiting | L1/nephrology | revise | 專科 neurology 改 nephrology；鑑別重做；補靜脈補鉀鎂與移位警告 | 台灣電解質衛教平台對應 | pass |
| inpatient-catalog-iv-fluid-overload-hyponatremia | L2/nephrology | revise | 專科改 nephrology；NICE 來源地區修正 eu；補 NIV 與低鈉矯正速度 | NICE 輸液指引對應 | pass |
| inpatient-catalog-mins-myocardial-injury | L3/cardiology | revise | 補第一型 MI 區分與抗血栓/乙型阻斷警告 | 台灣圍手術期心血管評估文獻 | pass |
| inpatient-catalog-obstructive-pe-shock | L3/cardiology | revise | 補不穩定先超音波、UFH 首選、導管/手術取栓與 ECMO、插管警告 | ESC PE 指引摘要對應 | pass |
| inpatient-catalog-pericardial-tamponade-post-cardiac | L2/cardiology | revise | 補局部血塊超音波漏診、再開胸評估、避免利尿擴張 | 心臟學會指引索引，註明填塞原則 | pass |
| inpatient-catalog-post-biopsy-bleed | L2/nephrology | revise | 來源改歐洲重大出血指引；補血塊阻塞與血小板輸注警告 | 歐洲重大出血指引對應 | pass |
| inpatient-catalog-ppi-hypomagnesemia | L3/medication-safety | revise | 來源輸液指引錯置改歐洲用藥錯誤建議；鑑別重做；補靜脈補鎂 | 歐洲用藥安全建議對應停藥評估 | pass |
| inpatient-catalog-respiratory-alkalosis-pe | L2/pulmonology | revise | 次專科清理；補中高風險 PE 監測與救援再灌注 | ESC PE 指引摘要對應 | pass |
| inpatient-catalog-sepsis-pressure-ulcer | L2/infectious-disease | revise | 來源加 NICE 壓傷+日本敗血症指引；補廣效抗生素、清創與照護目標 | NICE/日本指引對應 | pass |
| inpatient-catalog-taco | L2/hematology-oncology | revise | 立即停止輸血而非減慢；補溶血/TRALI 排除與 NIV；次專科修正 | 輸血非感染風險綜述對應 | pass |
| inpatient-catalog-uncontrolled-postop-pain | L1/surgery | revise | 來源改韓國圍手術期止痛指引；補多模式止痛與功能目標 | 韓國止痛指引對應 | pass |
| inpatient-catalog-wound-hematoma-expanding | L2/surgery | revise | 抗凝藥明確化 warfarin/INR；補神經壓迫與逆轉門檻 | 中國醫傷口照護衛教，註明血腫原則 | pass |

## 複審結論

60 案修正後診斷由線索支持、鑑別含 must-not-miss、檢查判讀與處置符合台灣實務與安全原則、來源與診斷對應且限於允許地區，難度與專科標記已校正。通過者標記 `ai-expert-reviewed`（非真人人工審核）。
