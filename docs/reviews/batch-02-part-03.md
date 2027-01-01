# Batch 02 Part 03 AI 專家審核報告（b02p03-01–43）

- 審核日期：2027-01-01
- 審核者：AI expert reviewer（clinical_expert_reviewer skill；AI 專家審核，非真人醫師、非真人人工醫學審核）
- 範圍：`data/expansion/batch-02-part-03.json` 與 43 個 `b02p03-*` case JSON；只動 part03，未合併、未部署、未重建 manifest。
- 標準：一致性、must-not-miss、診斷洩漏、檢查適當性與 priority、處置與去向、來源五地區（台灣／歐盟／日本／韓國／美國）直接對應、難度與專科、實質重複；L4 逐案以對應專科視角複審。

## Counts

- 初審：pass 1、revise 41、reject 1（合計 43）
- 修正／改寫後複審：pass 43、revise 0、reject 0；43 案 review.status 均設為 `ai-expert-reviewed`，notes 註明 2027-01-01 與非真人。
- 設定：急診 8、家庭醫學 23、住院 12。
- 難度（修正後）：L1 8、L2 15、L3 15、L4 5。難度修正：17 案 L1→L2（失智跌倒合併譫妄誘因）、24 案 L1→L3（免疫治療相關第一型糖尿病酮酸中毒）。
- 主要來源地區（修正後）：台灣 29、日本 6、韓國 6、美國 1、歐盟 1。

## 全批觀察

- 最常見問題是範本生命徵象與敘述矛盾（05、07、14、18、20、26、31、35、39、43），以及嬰兒／兒童成人化生命徵象（15、29）；均已依年齡與病情下修或改為兒童範圍。
- 43 案檢查 priority 原本全未明示，生成時依順序預設前兩項 essential；本次逐案明示 essential／useful／optional，並同步 spec 與 case JSON。注意：`scripts/generate-expansion-cases.mjs` 重跑會把 review 重置為 needs-review，整合時勿直接重跑覆蓋。
- 弱來源優先換同地區真實來源：19 疝氣 PDF→國泰綜合醫院 EHS 疝氣指引中文版；29 小兒皮膚彙編→台灣小兒異位性皮膚炎指引；39 ICU 講義→台灣肺炎治療指引；另換 07、08、14、16、20、21、25、28、30、35 等間接／過舊／摘要來源。
- 重複區隔：06 抗凝與鼻咽切片 vs 25 過敏錨定紅旗；18 住院啟動 SGLT2 vs 43 門診心腎選藥；22 疫苗時機 vs 36 生物製劑機轉；29 兒童急性感染性濕疹 vs 33 成人全身治療；03 早期侵襲癌保留生育 vs 34 懷孕高度病變時機。30 原案與 39 同為肺炎敗血症轉診，初審 reject，同 slot（家庭醫學／L4／重症／台灣）改寫為糖尿病足感染敗血症後複審通過。
- L4 五案（06、21、27、30、34）均非因罕見而列 L4，而是抗凝與切片、卒中與出血、過敏與抗藥性、轉診拒絕與輸液衝突、懷孕與排除浸潤等高風險決策衝突；逐案專科視角見下表。

## 逐案表

| # | Case | 設定／難度／專科 | 初審→複審 | 專科視角 | 主要問題與修正 | 來源判斷 | 理由 |
|---|---|---|---|---|---|---|---|
| 1 | `b02p03-01-hbv-atypical-liver-lesion` 右上腹悶痛與肝臟影像異常 | emergency／L3／gastroenterology | revise→pass | 肝膽腸胃科 | 檢查priority預設錯誤；改多期相影像essential、全身分期optional | 台灣非典型肝癌論文直接對應，保留 | 慢性B肝治療中非典型肝結節需影像定性，與破裂出血案決策不同 |
| 2 | `b02p03-02-cll-watch-wait` 住院發現白血球明顯升高 | inpatient／L1／hematology-oncology | revise→pass | 血液腫瘤科 | TP53/IGHV時機未明；改為接近治療時才送檢，來源機構補明台大癌醫 | 亞太白血病聯盟共識含台大癌醫，台灣歸類成立 | 無B症狀與骨髓衰竭時觀察等待正確 |
| 3 | `b02p03-03-cervical-fertility-timing` 年輕病人詢問治療前生育保存 | inpatient／L2／obstetrics-gynecology | revise→pass | 婦科腫瘤／生殖醫學 | 多科評估應為essential；補保留生育適用條件 | 台灣早期子宮頸癌保留生育來源直接對應 | 早期侵襲癌保留生育與34案CIN懷孕時機決策不同 |
| 4 | `b02p03-04-prostate-biopsy-prophylaxis` 切片前擔心感染風險 | emergency／L1／urology | revise→pass | 泌尿科 | 急診場景與切片前評估不協調；改轉介評估，補氟喹諾酮皮疹與經會陰路徑討論 | 台灣泌尿科抗菌預防建議直接對應 | 重點在切片前預防，與切片後敗血症案不同 |
| 5 | `b02p03-05-morning-surge-hypertension` 清晨血壓特別高 | family-medicine／L2／cardiology | revise→pass | 心臟科／高血壓 | 生命徵象嚴重高血壓與日間正常敘述矛盾；下修至128-144/78-90 | 台灣高血壓指引直接對應 | 清晨高血壓需居家與24小時血壓確認 |
| 6 | `b02p03-06-ome-anticoag-biopsy` 單側耳悶合併抗凝治療 | family-medicine／L4／ent | revise→pass | 耳鼻喉科＋心臟科抗凝評估 | L4複審：抗凝種類與中風風險未明；補直接口服抗凝藥、腎功能正常、無機械瓣膜，EBV改血漿DNA且不可取代切片 | 高醫鼻咽癌早期辨識論文直接對應，補機構 | 成人單側積液性中耳炎合併出血與頸腫塊，抗凝與切片時機衝突構成L4 |
| 7 | `b02p03-07-appendicitis-antibiotics-choice` 右下腹痛但不想開刀 | inpatient／L1／surgery | revise→pass | 一般外科 | 主訴洩漏診斷、發燒心率與單純性闌尾炎不符；改症狀主訴並下修生命徵象，補復發共同決策 | 改PubMed台灣作者網絡統合分析，取代院內PDF連結 | 無穿孔膿瘍時抗生素優先為合理共同決策 |
| 8 | `b02p03-08-public-aed-witnessed-collapse` 公共場所目擊倒地 | emergency／L2／emergency | revise→pass | 急診醫學 | 恢復循環時間軸模糊、來源只談AED配置；澄清脈搏恢復，補12導程心電圖與導管評估 | 換日本循環學會心因性猝死／AED聲明 | 目擊倒地、AED電擊與復甦後照護鏈完整 |
| 9 | `b02p03-09-frail-hypertension-japan` 高齡衰弱與血壓目標 | family-medicine／L2／family-medicine | revise→pass | 家庭醫學／老年醫學 | priority與多重用藥檢視不足；補安眠與抗膽鹼藥檢視 | 日本高血壓學會指引重點，保留日本歸類 | 衰弱、姿勢性症狀與跌倒風險下個別化血壓目標正確 |
| 10 | `b02p03-10-lai-switch-agitation` 激躁復發與長效針劑討論 | emergency／L2／psychiatry | revise→pass | 精神科 | 來源為aripiprazole長效針轉換但病史未對齊；補既往口服耐受，區分急性激躁與維持轉換 | 台灣長效針劑專家共識直接對應 | 急診復發激躁合併代謝考量，與門診長效針案不同 |
| 11 | `b02p03-11-treatment-resistant-clozapine` 換藥後症狀仍持續 | inpatient／L2／psychiatry | revise→pass | 精神科 | 氯氮平安全監測不足；補ANC、心肌炎、便秘腸阻塞、抽菸改變與感染影響 | 韓國思覺失調症治療演算法直接對應 | 難治型思覺失調症需完整氯氮平監測系統 |
| 12 | `b02p03-12-asymptomatic-hyperuricemia` 健檢尿酸高但關節不痛 | family-medicine／L1／rheumatology | revise→pass | 風濕免疫科 | 關節超音波過度檢查、發作期用藥敘述易誤導；降optional並修正 | 韓國痛風指引直接對應 | 無症狀高尿酸血症不以單一數值啟動長期用藥 |
| 13 | `b02p03-13-transfusion-iron-overload` 長期輸血後鐵質過高 | family-medicine／L1／hematology-oncology | revise→pass | 血液腫瘤科 | 螯合藥副作用監測不足；補腎、血球、聽力視力監測 | 韓國鐵螯合指引直接對應，雖較舊仍為同地區直接來源 | 輸血依賴型地中海貧血以器官MRI量化鐵負荷正確 |
| 14 | `b02p03-14-er-hyperglycemia-linkage` 急診血糖高但無酮症 | emergency／L2／family-medicine | revise→pass | 家庭醫學／糖尿病 | 心率呼吸與穩定敘述矛盾；下修生命徵象，補藥物取得與一週內回診 | 換日本糖尿病指引PMC全文 | 無酮症與感染時急診連結基層照護正確 |
| 15 | `b02p03-15-preterm-vaccine-schedule` 早產寶寶疫苗時間疑問 | family-medicine／L2／pediatrics | revise→pass | 小兒科 | 嬰兒使用成人生命徵象嚴重錯誤；改嬰兒範圍，補低出生體重B肝與HBIG例外 | 台灣疾管署時程保留並新增疾管署HBIG Q&A | 早產兒多數疫苗依實際年齡，例外個別確認 |
| 16 | `b02p03-16-rezum-prostate-volume` 攝護腺肥大治療選擇 | inpatient／L2／urology | revise→pass | 泌尿科 | 來源為會議摘要；補水蒸氣治療導尿與改善時程 | 換台灣Rezūm同儕審查論文PMC全文 | 依體積與中葉型態選微創治療，與尿滯留案不同 |
| 17 | `b02p03-17-dementia-pain-ed` 失智長者急診躁動 | emergency／L2／neurology | revise→pass | 神經科＋急診／老年醫學 | L1低估失智跌倒、髖骨折、尿滯留與譫妄風險；升L2，補止痛、骨折影像與鎮靜藥警示 | 台灣失智症指引保留 | 先處理疼痛與可逆誘因，避免鎮靜與約束 |
| 18 | `b02p03-18-ckd-sglt2-inpatient` 住院發現蛋白尿與腎功能下降 | inpatient／L3／nephrology | revise→pass | 腎臟科 | 血壓與低至正常敘述矛盾；下修，補eGFR初期下降與生病日停藥評估 | 台灣慢性腎臟病共識直接對應 | 住院穩定後啟動SGLT2抑制劑，與43案門診選藥不同 |
| 19 | `b02p03-19-incidental-hernia-watch` 住院意外發現腹股溝腫塊 | inpatient／L1／surgery | revise→pass | 一般外科 | 疝氣PDF弱來源且標題不完整；補觀察後常需修補與警訊教育 | 換國泰綜合醫院EHS疝氣指引中文版，台灣同地區真實來源 | 無症狀腹股溝疝氣可觀察，嵌頓警訊須清楚 |
| 20 | `b02p03-20-arni-switch-hypotension` 心衰換藥後血壓偏低 | inpatient／L3／cardiology | revise→pass | 心臟科 | 生命徵象無低血壓與敘述矛盾；下修至94-112，補ACE洗脫期與血管性水腫禁忌 | 換台灣心臟學會心衰共識PMC，取代藥品HTA PDF | ARNI轉換後低血壓需調整合併用藥與監測 |
| 21 | `b02p03-21-af-bleeding-laao` 心房顫動但曾胃出血 | family-medicine／L4／cardiology | revise→pass | 心臟科＋腸胃科＋老年醫學 | L4複審：來源為舊AF指引、經胸超音波誤述可排除左心耳血栓；補可修正出血因子與封堵後抗血栓 | 換ACC 2023 AF指引重點，美國來源直接支持左心耳封堵決策 | 高卒中風險、消化道出血、跌倒與NSAID衝突構成L4 |
| 22 | `b02p03-22-ra-vaccine-timing` 免疫治療前疫苗安排 | family-medicine／L2／rheumatology | revise→pass | 風濕免疫科 | 結核篩檢應essential；補重組帶狀疱疹為非活疫苗與不可無限延遲治療 | 韓國自體免疫風濕病疫苗指引直接對應 | 免疫抑制前疫苗時機，與36案藥物選擇不同 |
| 23 | `b02p03-23-vertebral-fracture-fls` 背痛後身高變矮 | family-medicine／L3／orthopedics | revise→pass | 骨科／骨質疏鬆 | DXA不應延誤次級預防；補止痛藥風險、背架定位與復健 | 台灣骨折聯合照護來源直接對應 | 脊椎脆弱性骨折後次級預防完整 |
| 24 | `b02p03-24-ici-type1-diabetes` 免疫治療後口渴嘔吐 | emergency／L3／endocrinology | revise→pass | 內分泌科 | L1嚴重低估免疫治療相關第一型糖尿病酮酸中毒；升L3，補血鉀、腎上腺功能不足警覺 | 日本內分泌學會irAE指引直接對應 | HbA1c未極高仍可為猛爆性發作 |
| 25 | `b02p03-25-allergic-rhinitis-redflag` 過敏鼻炎但單側鼻塞出血 | family-medicine／L3／ent | revise→pass | 耳鼻喉科 | 來源為過敏與頭頸癌關聯研究不直接；移除中耳積液與06案區隔，強調過敏錨定 | 換高醫鼻咽癌早期辨識論文，台灣直接來源 | 單側鼻塞出血與頸腫塊不可歸因過敏 |
| 26 | `b02p03-26-dme-inpatient-optimization` 住院發現視力模糊與黃斑水腫 | inpatient／L1／ophthalmology | revise→pass | 眼科 | 血壓過高與穩定敘述不符；下修，補黃斑中心侵犯、注射風險與血糖快速改善追蹤 | 台灣糖尿病黃斑水腫共識直接對應 | 住院期間連結眼科治療與全身控制 |
| 27 | `b02p03-27-hpylori-family-allergy` 胃癌家族史與抗生素過敏 | family-medicine／L4／gastroenterology | revise→pass | 腸胃科＋過敏免疫＋藥學 | L4複審：補鉍劑四聯療法、去標籤評估、確認檢測停藥時機與抗藥性 | Taipei Global Consensus II直接對應，補Gut期刊資訊 | 青黴素過敏、胃癌家族史與抗藥性衝突構成L4 |
| 28 | `b02p03-28-elder-diabetes-deprescribe` 高齡糖尿病常低血糖 | family-medicine／L2／endocrinology | revise→pass | 內分泌科／老年醫學 | 來源過廣；補低血糖、駕駛、認知與簡化療程 | 換日本糖尿病學會／老年醫學會高齡血糖目標報告 | 衰弱高齡者去處方與含下限目標正確 |
| 29 | `b02p03-29-atopic-skin-infection-er` 濕疹突然疼痛結痂 | emergency／L2／pediatrics | revise→pass | 小兒科＋皮膚科 | 小兒皮膚彙編弱來源、兒童血壓成人化；下修血壓，補疑似疱疹性濕疹經驗性抗病毒與眼部評估 | 換台灣小兒異位性皮膚炎指引PDF | 疼痛群聚水泡、發燒與疱疹接觸史不可只當細菌感染 |
| 30 | `b02p03-30-sepsis-primary-transfer` 診所病人足部感染發燒血壓低 | family-medicine／L4／critical-care | reject→pass | 重症醫學＋感染科＋家庭醫學 | 原案與39同為家庭醫學肺炎敗血症轉診，實質重複且來源為重症講義；同slot改寫為糖尿病足感染敗血症，補感染源控制與家屬拒轉溝通 | 換台灣急診醫學會敗血症處置文章，台灣直接來源 | L4複審：低血壓意識變化、心衰腎病輸液衝突與轉診拒絕構成L4；改寫後與39決策點明確區隔 |
| 31 | `b02p03-31-severe-asthma-biologic` 氣喘反覆發作吸入藥不足 | family-medicine／L3／pulmonology | revise→pass | 胸腔科 | 生命徵象如急性發作與門診評估矛盾；下修，補類固醇累積暴露與重複表型測量 | 台灣嚴重氣喘生物製劑建議直接對應 | 生物製劑前表型與共病評估完整 |
| 32 | `b02p03-32-copd-ics-pneumonia` 肺阻塞反覆肺炎 | family-medicine／L3／pulmonology | revise→pass | 胸腔科 | 嗜酸性球與發作史priority錯誤；補重複測量與降階謹慎條件 | 台灣COPD指引，補期刊資訊 | 反覆肺炎時檢視ICS效益風險正確 |
| 33 | `b02p03-33-adult-atopic-systemic` 成人濕疹全身癢睡不好 | family-medicine／L3／dermatology | revise→pass | 皮膚科 | 全身治療藥物別風險不足；補生物製劑眼症與JAK抑制劑風險 | 台灣異位性皮膚炎共識直接對應 | 成人中重度選藥，與29案兒童急性感染不同 |
| 34 | `b02p03-34-pregnancy-cin3-timing` 懷孕發現子宮頸高度病變 | family-medicine／L4／obstetrics-gynecology | revise→pass | 婦科腫瘤＋產科 | L4複審：補避免子宮頸搔刮、錐切僅限無法排除浸潤、生產方式與產後追蹤 | 台灣懷孕子宮頸病變衛教來源主題直接，保留並註明證據層級 | 懷孕合併高度病變需排除浸潤又避免過度治療，構成L4 |
| 35 | `b02p03-35-polycythemia-vera` 健檢紅血球過高臉紅 | family-medicine／L2／hematology-oncology | revise→pass | 血液腫瘤科 | 血壓過高、血栓分層未明；下修血壓，補無既往血栓與von Willebrand警示 | 換韓國骨髓增生性腫瘤指引2020修訂 | 真性紅血球增多症分層與血比容控制正確 |
| 36 | `b02p03-36-ra-biologic-infection-risk` 關節炎治療升級擔心感染 | family-medicine／L3／rheumatology | revise→pass | 風濕免疫科 | 篩檢priority錯誤；補依感染史比較機轉與減類固醇計畫 | 韓國生物製劑專家共識直接對應 | 藥物機轉選擇，與22案疫苗時機不同 |
| 37 | `b02p03-37-knee-injection-anticoag` 膝痛注射與抗凝藥疑問 | family-medicine／L3／rheumatology | revise→pass | 風濕免疫科 | 抗凝暫停敘述過簡；補類固醇短期效益、血糖與化膿性關節炎警訊，英文crepitus改中文 | EULAR關節內治療建議，歐盟來源直接對應 | 膝注射與抗凝、糖尿病風險平衡正確 |
| 38 | `b02p03-38-hbv-immunosuppression-prophylaxis` 化療前發現B肝帶原 | inpatient／L3／gastroenterology | revise→pass | 肝膽腸胃科 | 免疫抑制強度未明；補抗CD20療程、停藥後延續預防與監測 | 台灣慢性B肝共識直接對應 | 高風險免疫抑制前B肝預防完整 |
| 39 | `b02p03-39-pneumonia-sepsis-stratify` 社區肺炎呼吸喘與意識差 | family-medicine／L3／critical-care | revise→pass | 重症醫學＋感染科＋胸腔科 | ICU講義弱來源、體溫血氧與肺炎敗血症矛盾；改發燒低血氧生命徵象，補病毒與抗藥菌評估 | 換台灣肺炎治療指引，台灣直接來源 | 社區肺炎嚴重度分層與早期抗生素、轉診正確；與改寫後30案區隔 |
| 40 | `b02p03-40-ocular-myasthenia` 眼皮下垂晚上更明顯 | family-medicine／L3／neurology | revise→pass | 神經科 | 抗體陰性判讀與加重藥物不足；補眼肌型敏感度、藥物警示與胸腺切除定位 | 日本重症肌無力指引直接對應 | 眼肌型診斷與全身化警訊完整 |
| 41 | `b02p03-41-lupus-infection-mimic` 狼瘡住院發燒關節痛 | inpatient／L2／rheumatology | revise→pass | 風濕免疫科＋感染科 | 發作與感染區分工具判讀不足；補平行評估、尿沉渣與前降鈣素限制 | 台灣SLE共識直接對應 | 免疫抑制下發燒不可只靠單一發炎指標 |
| 42 | `b02p03-42-discharge-preventive-linkage` 出院前健康檢查與疫苗補齊 | inpatient／L1／family-medicine | pass→pass | 家庭醫學／預防醫學 | 無重大問題；僅明示檢查priority | 台灣國民健康署成人預防保健來源直接對應 | 出院後預防保健連結與共享決策正確 |
| 43 | `b02p03-43-diabetes-cardiorenal-choice` 糖尿病合併心腎風險選藥 | family-medicine／L3／endocrinology | revise→pass | 內分泌科＋心臟科＋腎臟科 | 血壓過高與穩定門診不符；下修，補SGLT2與GLP-1副作用比較 | 台灣糖尿病學會指引直接支持器官保護選藥 | 門診心腎保護選藥，與18案住院啟動時機不同 |

## 結論

43 案經修正／改寫與逐案複審後均 pass，標記 `ai-expert-reviewed`。此為 AI 專家審核，不等同真人醫師人工審核；臨床內容仍應由真人醫療專業人員抽查確認。
