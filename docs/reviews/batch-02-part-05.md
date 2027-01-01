# Batch 02 Part 05 — AI Expert Review

- 日期：2027-01-01
- 審核者：獨立 AI 專家 reviewer（clinical_expert_reviewer skill，模擬 30+ 年臨床/醫學教育經驗）。**AI expert review only — not human medical review（非真人醫師審核）。**
- 範圍：`b02p05-` 共 43 案，逐案全標準審核（一致性、診斷支持與 must-not-miss、洩題、檢查適切性、處置安全、來源對應與地區、難度/專科、重複性），無抽樣。
- 結果：**pass 6 / revise→修正 case+spec→複審→pass 37 / reject 0**。全 43 案最終 `review.status = ai-expert-reviewed`。
- 最終難度分布：L1 9、L2 13、L3 12、L4 9（修正：嚴重氣喘生物製劑 L2→L3、活動性狼瘡 L1→L2、HIV/TB L1→L3、兒童氣喘 L3→L2、重大外傷 L1→L3）。
- 來源地區分布（未更動配額）：台灣 26、韓國 7、日本 5、EU 5、US 0。弱/錯置/過舊/誤標來源一律換**同地區**真實來源或同篇 canonical URL。
- L4 專科複審（9 案，全數保留 L4，均具真實處置衝突）：髖骨折次級預防（骨科/腎臟/老年/用藥安全）、疝氣抗凝（外科/心臟/麻醉/胸腔）、H. pylori 出血根除（腸胃/心臟/用藥安全）、攝護腺切片敗血症（泌尿/感染/重症）、腸手術 SSI/滲漏（外科/感染/重症）、鼻咽癌大出血（耳鼻喉/急診/介入放射/腫瘤/心臟）、嗜鉻細胞瘤危象（內分泌/重症/心臟/麻醉/內分泌外科）、氣喘-COPD 重疊（胸腔）、denosumab 反彈（骨科/內分泌/用藥安全/牙科）。
- 高風險複審另涵蓋：鋰毒性、思覺失調自殺、ARDS、嬰兒川崎、熱關節、重大外傷、PSVT、診所心跳停止。
- 重複性：與全庫比對，`b02p05-` 診斷名無與非 part05 案件完全重複；同主題案件（如子宮頸保留生育手術 vs 配子保存、闌尾炎抗生素優先 vs 複雜性膿瘍引流）決策點不同，不構成實質重複。
- 常見缺陷型態：來源弱/錯置/泛用/誤標地區或非 canonical URL（多數 revise 主因）、難度誤校（5 案）、安全順序需明列（鋰鹽停藥、alpha 先於 beta、氣道優先於坐姿、川崎不等滿 5 天）。

| Case | Decision | Difficulty/Specialty/Setting | Main issue & required fix (applied) | Source judgment |
|---|---|---|---|---|
| b02p05-bipolar-depression-inpatient | revise→複審→pass | L2 / psychiatry / inpatient | 鋰毒性處置太弱（僅暫緩加量）→停鋰、補水、複查濃度/腎/神經、處理NSAID/利尿劑 | 日本雙相指引直接對應，保留（japan） |
| b02p05-severe-asthma-biologic-referral | revise→複審→pass | L3 / pulmonology / family-medicine | 表型/生物製劑轉診難度低估→L2→L3 | 台灣嚴重氣喘生物製劑建議直接，保留（taiwan） |
| b02p05-schizophrenia-suicide-er | revise→複審→pass | L3 / psychiatry / emergency | 來源為住院病人自殺意念心理社會研究，非急診處置→換韓國精神科自殺防治指引 | 同地區（韓國）真實指引替換（korea） |
| b02p05-tb-treatment-hepatotoxicity | revise→複審→pass | L2 / infectious-disease / inpatient | 停藥對象模糊→明列isoniazid/rifampin/pyrazinamide，HBV flare評估抗病毒 | 台灣CDC結核指引直接，保留（taiwan） |
| b02p05-diabetic-eye-screening-inpatient | revise→複審→pass | L1 / ophthalmology / inpatient | 流行病學世代研究不支撐篩檢時機→換台灣全國糖尿病視網膜病變早期篩檢世代研究 | 同地區（台灣）替換（taiwan） |
| b02p05-schizophrenia-lai-er | revise→複審→pass | L2 / psychiatry / emergency | 來源為非canonical blob PDF→換PMC正式版；補口服重疊/橋接 | 同篇台灣共識canonical URL（taiwan） |
| b02p05-osteoporosis-primary-prevention | revise→複審→pass | L1 / orthopedics / family-medicine | 亞太多地區指引誤標台灣→換台灣骨質疏鬆指引2022更新 | 同地區（台灣）替換（taiwan） |
| b02p05-cervical-cancer-trachelectomy | revise→複審→pass | L3 / obstetrics-gynecology / inpatient | ResearchGate來源→換PubMed；腫瘤大小/病理/LVSI/前哨淋巴結條件明列 | 同篇台灣系列canonical URL（taiwan） |
| b02p05-hip-fracture-secondary-prevention-conflict | revise→複審→pass | L4 / orthopedics / family-medicine | L4複審（骨科/腎臟/老年/用藥安全）：體重下降鑑別未檢查→補血球/鈣/骨髓瘤腫瘤評估 | 舊FLS網絡論文→台灣骨質疏鬆指引（taiwan） |
| b02p05-cin-pregnancy-observation | revise→複審→pass | L1 / obstetrics-gynecology / inpatient | HPV疫苗延至產後、避免內搔刮/常規切除、追蹤與產後再評估時機明列 | 台灣懷孕CIN教材直接，保留（taiwan） |
| b02p05-asthma-inpatient-stepdown | pass | L2 / pulmonology / inpatient | 無重大問題：未過早降階、含ICS控制藥/技巧/行動計畫 | 韓國氣喘指引直接（korea） |
| b02p05-appendicitis-antibiotics-first | revise→複審→pass | L2 / surgery / inpatient | 來源為院內hosted統合分析PDF、地區/決策對應不清→換台灣抗生素優先評論 | 同地區（台灣）替換（taiwan） |
| b02p05-hernia-frail-anticoag | revise→複審→pass | L4 / surgery / inpatient | L4複審（外科/心臟/麻醉/胸腔）：來源內容不明→換台灣抗血栓續用疝氣修補研究；AF不常規橋接 | 同地區（台灣）替換（taiwan） |
| b02p05-psvt-clinic-recognition | revise→複審→pass | L1 / emergency / family-medicine | 補改良式Valsalva+監測記錄、adenosine限監測場域、不穩同步電擊轉送 | 台灣PSVT指引直接但年代較舊；核心順序未變，保留並註明（taiwan） |
| b02p05-elderly-polypharmacy-deprescribe | pass | L2 / medication-safety / inpatient | 無重大問題：減藥/抗膽鹼鎮靜負荷/跌倒處理安全 | 日本MHLW/PMDA指引直接（japan） |
| b02p05-hpylori-bleeding-eradication-conflict | revise→複審→pass | L4 / gastroenterology / emergency | L4複審（腸胃/心臟/用藥安全）：metadata頁→PubMed；止血→PPI→根除順序與抗凝恢復時機明列 | 台北全球共識II canonical URL（taiwan） |
| b02p05-copd-eosinophil-ics-decision | revise→複審→pass | L3 / pulmonology / family-medicine | metadata頁→台灣COPD指引PubMed正式紀錄 | 同篇canonical URL（taiwan） |
| b02p05-acute-bronchitis-stewardship | revise→複審→pass | L1 / infectious-disease / family-medicine | ECDC泛用抗生素文件→換ERS/ESCMID成人下呼吸道感染指引（涵蓋急性支氣管炎） | 同地區（EU）替換（eu） |
| b02p05-prostate-biopsy-sepsis-resistance | revise→複審→pass | L4 / urology / emergency | L4複審（泌尿/感染/重症）：預防性quinolone論文間接→換台灣切片後抗藥菌研究；敗血症bundle明列 | 同地區（台灣）替換（taiwan） |
| b02p05-schizophrenia-negative-symptoms | pass | L2 / psychiatry / family-medicine | 無重大問題：憂鬱/鎮靜/EPS/身體疾病鑑別與復健完整 | EPA指引直接（eu） |
| b02p05-ards-ventilator-decision | pass | L3 / critical-care / inpatient | 無重大問題：低潮氣量/平台壓/PEEP/俯臥/保守輸液安全 | 韓國ARDS指引直接（korea） |
| b02p05-hip-fracture-surgery-timing | revise→複審→pass | L3 / orthopedics / inpatient | BMD給付利用論文不支撐手術時機→換台灣髖骨折48小時內手術世代研究；早期手術原則明列 | 同地區（台灣）替換（taiwan） |
| b02p05-polycythemia-vera-thrombosis | revise→複審→pass | L3 / hematology-oncology / inpatient | 舊韓國MPN指引→2020修訂版；風險分層/Hct目標/阿斯匹靈出血評估明列 | 同地區（韓國）更新（korea） |
| b02p05-gi-surgery-ssi-leak | pass | L4 / surgery / inpatient | L4複審（外科/感染/重症）通過：表淺SSI與器官腔隙滲漏鑑別、源頭控制優先 | 日本外科感染學會SSI指引直接（japan） |
| b02p05-kawasaki-incomplete-infant | revise→複審→pass | L3 / pediatrics / emergency | 發燒第4天已有冠狀動脈擴張→不等滿5天，緊急小兒心臟/IVIG/連續超音波 | 韓國BCG處不完全川崎研究直接，保留（korea） |
| b02p05-hot-joint-gout-septic | revise→複審→pass | L3 / rheumatology / emergency | EULAR注射建議不治理化膿性關節炎排除→換歐洲SANJO指引；關節液檢查/引流明列 | 同地區（EU）替換（eu） |
| b02p05-sle-stable-monitoring | revise→複審→pass | L2 / rheumatology / inpatient | 標題稱穩定但實為活動性狼瘡/疑狼瘡腎炎→改題改框、L1→L2、切片與感染排除明列 | 台灣風濕病學會共識直接，保留（taiwan） |
| b02p05-crs-nasal-polyps-inpatient | revise→複審→pass | L1 / ent / inpatient | 補阿斯匹靈加重呼吸道疾病：NSAID避免/專科減敏例外/圍手術警示 | EPOS 2020直接，保留（eu） |
| b02p05-home-bp-technique | revise→複審→pass | L2 / cardiology / family-medicine | 診間正常居家偶高非已確立白袍高血壓→改框白袍/隱匿/量測誤差，白蛋白尿風險保留 | 台灣高血壓指引直接，保留（taiwan） |
| b02p05-npc-epistaxis-airway | revise→複審→pass | L4 / ent / emergency | L4複審（耳鼻喉/急診/介入放射/腫瘤/心臟）：早期辨識來源錯置→換台北榮總放射性頸動脈爆裂來源；氣道/休克姿勢與CTA路徑明列 | 同地區（台灣）替換（taiwan） |
| b02p05-hfref-sacubitril-initiation | revise→複審→pass | L2 / cardiology / family-medicine | HTA文件錯置→換2023台灣心臟學會心衰共識；ACE洗脫36小時明列 | 同地區（台灣）替換（taiwan） |
| b02p05-tb-suspected-er-isolation | pass | L2 / infectious-disease / emergency | 無重大問題：先口罩空氣隔離再診斷、通報完整 | 台灣CDC結核指引直接（taiwan） |
| b02p05-cervical-fertility-preservation-counseling | revise→複審→pass | L1 / obstetrics-gynecology / inpatient | 刺激排卵時程/腫瘤期限、卵巢移位適應症、配子保存與保留生育手術區分明列 | 台灣子宮頸癌生育力保存綜述直接，保留（taiwan） |
| b02p05-hiv-tb-coinfection-inpatient | revise→複審→pass | L3 / infectious-disease / inpatient | L1→L3；舊監測流行病學論文→台灣HIV/TB ART時機世代研究；CD4/腦膜炎時機、交互作用、IRIS明列 | 同地區（台灣）替換（taiwan） |
| b02p05-childhood-asthma-dermatitis | revise→複審→pass | L2 / pediatrics / family-medicine | L3→L2；泛用出版品列表頁→2023台灣兒童氣喘診療指引 | 同地區（台灣）替換（taiwan） |
| b02p05-pheo-crisis-adrenal | revise→複審→pass | L4 / endocrinology / emergency | L4複審（內分泌/重症/心臟/麻醉/內分泌外科）：腎上腺偶發瘤指引不治理危象→換歐洲/德國PPGL術前Delphi；alpha先於beta、補液、誘發藥避免明列 | 同地區（EU）替換（eu） |
| b02p05-clinic-aed-collapse | revise→複審→pass | L1 / emergency / family-medicine | AED配置指引不治理CPR程序→換日本循環器學會猝死預防/BLS-AED聲明 | 同地區（日本）替換（japan） |
| b02p05-wrist-fragility-fracture-er | revise→複審→pass | L1 / orthopedics / emergency | sex=any與停經後病史不一致→改female；補正中神經/腔室症候群追蹤 | FLS網絡論文→台灣骨質疏鬆指引（taiwan） |
| b02p05-trauma-primary-survey | revise→複審→pass | L3 / emergency / emergency | L1→L3（重大外傷休克決策）；弱ERIA報告→日本JATEC來源；止血/氣道/骨盆帶/TXA/血液製品明列 | 同地區（日本）替換（japan） |
| b02p05-nsaid-urticaria | revise→複審→pass | L2 / dermatology / family-medicine | DOAJ→台灣蕁麻疹共識正式紀錄；腎上腺素適應症/雙相觀察/COX-2專科限定明列 | 同篇canonical紀錄（taiwan） |
| b02p05-asthma-copd-overlap-spirometry | revise→複審→pass | L4 / pulmonology / family-medicine | L4複審（胸腔）：肺量計單篇不支撐ACO治療衝突→換韓國氣喘指引ACO章節；L4保留（ICS/肺炎衝突） | 同地區（韓國）替換（korea） |
| b02p05-denosumab-rebound | revise→複審→pass | L4 / orthopedics / family-medicine | L4複審（骨科/內分泌/用藥安全/牙科）：亞太指引誤標台灣→換台灣骨質疏鬆指引；多發骨折後銜接個別化明列 | 同地區（台灣）替換（taiwan） |
| b02p05-complicated-appendicitis-timing | revise→複審→pass | L3 / surgery / emergency | 膿瘍大小/穩定度明列（約4.5公分）；sex=any下卵巢膿瘍鑑別改性別中立must-not-miss | 韓國複雜性闌尾炎研究直接，保留（korea） |

## Reject report

Reject 0 案。無案件診斷不受支持、處置不安全至不可修正、來源不可信至無法同地區替換，或與既有案件實質重複；37 案 revise 均已修正 spec 並重新產生 case、複審後標記 `ai-expert-reviewed`。

## 誠實標示

本報告為 AI 專家審核（clinical_expert_reviewer skill），**不是真人醫師審核，也不是人工醫學審查**。通過狀態一律 `ai-expert-reviewed`，不得對外宣稱為 human-reviewed。
