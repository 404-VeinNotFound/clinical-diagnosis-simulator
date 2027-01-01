# Batch 01 Part 03 — Independent AI Expert Review

- 審核日期：2026-12-31
- 審核者：AI expert reviewer，使用 `clinical_expert_reviewer` skill（AI 專家角色，**不是真人醫師，未宣稱人工醫學審核**）
- 範圍：`b01p03-*` 共 43 案，逐案審核；高風險與 L4 以對應專科視角複審。
- 結果：初審 pass 2 案、revise 41 案、reject 0 案；revise 修正後逐案複審，43 案全數 pass 並標記 `ai-expert-reviewed`。
- 修正同步寫入 spec `data/expansion/batch-01-part-03.json` 與各 case JSON。注意：`scripts/generate-expansion-cases.mjs` 會把 review 重置為 `needs-review`，重新生成後須重新標記（spec 內已保存 review 物件供追溯）。

## 彙總

- 情境：{'emergency': 18, 'family-medicine': 13, 'inpatient': 12}
- 難度（修正後）：{'L1': 10, 'L2': 13, 'L3': 17, 'L4': 3}
- 來源地區（primary）：{'us': 11, 'eu': 9, 'taiwan': 18, 'japan': 4, 'korea': 1}

## 逐案結果

| Case | 情境/難度/專科 | 初審→複審 | 專科視角 | 主要問題與修正 | 來源判斷 | 理由 |
|---|---|---|---|---|---|---|
| b01p03-01-dka | emergency/L3/endocrinology | revise→pass（修正後複審通過） | 內分泌／重症（高風險） | 心率模板過高；來源換ADA高血糖危機章節 | us：6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2026 | 第1型糖尿病停胰島素、Kussmaul呼吸、脫水腹痛與酮酸中毒一致；鉀決定胰島素順序正確。 |
| b01p03-02-chronic-rhinosinusitis | family-medicine/L1/ent | revise→pass（修正後複審通過） | 耳鼻喉科 | secondary重複ent改家醫；CT essential與判讀矛盾改useful；來源換EPOS 2020口袋指引 | eu：Chronic Rhinosinusitis (CRS) Pocket Guide, based on EPOS 2020 | 症狀逾12週、嗅覺下降與中鼻道膿性分泌物符合慢性鼻竇炎；眼眶警訊完整。 |
| b01p03-03-acute-pancreatitis | emergency/L2/gastroenterology | revise→pass（修正後複審通過） | 腸胃肝膽／外科 | 高燒與濕冷不一致修正；鑑別補膽管炎must-not-miss | us：ACG Guideline Highlights: Acute Pancreatitis | 膽石背景、上腹痛放射背部、脂解酶逾三倍一致；膽道感染路徑補齊。 |
| b01p03-04-copd-exacerbation | inpatient/L2/pulmonology | revise→pass（修正後複審通過） | 胸腔／重症（高風險） | 高碳酸血症性酸中毒L1→L2 | taiwan：Update on guidelines for the treatment of COPD in Taiwan using evidence and GRADE system-based recommendations | COPD膿痰增加、輔助肌使用、嗜睡與呼吸性酸中毒一致；控制性氧氣與NIV評估正確。 |
| b01p03-05-af-rvr | emergency/L3/cardiology | revise→pass（修正後複審通過） | 心臟內科（高風險） | 心率/呼吸模板下修至快速心室反應合理範圍 | eu：2024 ESC Guidelines for the Management of Atrial Fibrillation | 不規則快速脈搏、肺底囉音與ECG心房顫動一致；不穩電擊與抗凝評估完整。 |
| b01p03-06-tia | family-medicine/L2/neurology | revise→pass（修正後複審通過） | 神經內科（高風險） | 補勿急性積極降壓 | japan：Japan Stroke Society Guideline 2021 for the Treatment of Stroke | 右側短暫缺損、左頸動脈狹窄側別一致；同日中風中心評估正確。 |
| b01p03-07-hbv-flare | emergency/L2/gastroenterology | revise→pass（修正後複審通過） | 肝膽腸胃科 | 凝血異常之急性發作L1→L2；HBV DNA列essential | taiwan：Taiwan consensus statement on the management of chronic hepatitis B | 慢性B肝、黃疸茶色尿、轉胺酶與病毒量上升一致；肝衰竭監測完整。 |
| b01p03-08-osteoporosis | family-medicine/L1/orthopedics | revise→pass（修正後複審通過） | 骨科／家醫 | 來源由研討會報導換日本骨鬆指引 | japan：Revised osteoporosis diagnostic criteria and Japanese practice guideline on osteoporosis | 停經後身高下降、駝背、脆弱性骨折與低骨密度一致；髓瘤/轉移鑑別適當。 |
| b01p03-09-acute-angle-closure | inpatient/L2/ophthalmology | revise→pass（修正後複審通過） | 眼科（高風險視力） | 經典表現無處置衝突L4→L2；血壓模板下修；補降壓藥禁忌核對 | japan：The Japan Glaucoma Society Guidelines for Glaucoma, 5th edition (Japanese PDF via Japanese Ophthalmological Society) | 單眼劇痛、光暈、角膜水腫、中度放大瞳孔與高眼壓一致；對側眼預防完整。 |
| b01p03-10-npc-epistaxis | emergency/L2/ent | revise→pass（修正後複審通過） | 耳鼻喉／腫瘤科 | EBV檢查精確化為血漿EBV DNA且不能取代切片 | taiwan：Early Recognition of Nasopharyngeal Cancer in Adults with Only Otitis Media with Effusion | 單側中耳積液、血涕與頸淋巴結腫大必須排除鼻咽癌；內視鏡切片路徑正確。 |
| b01p03-11-metabolic-syndrome | family-medicine/L1/family-medicine | revise→pass（修正後複審通過） | 家醫／預防醫學 | 血壓與理學不一致修正；PCOS鑑別與sex any衝突改藥物性；來源換國健署代謝症候群 | taiwan：代謝症候群 | 腹型肥胖合併血壓血糖三酸甘油酯高、HDL低符合台灣判定；生活型態與三高管理正確。 |
| b01p03-12-thyrotoxicosis-af | family-medicine/L3/endocrinology | revise→pass（修正後複審通過） | 內分泌／心臟（高風險） | 生命徵象模板修正；ECG列essential；快速AF改同日緊急轉診；來源換ATA指引 | us：2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis | 體重下降、手抖、眼突、甲狀腺腫與AF一致；抗甲狀腺藥警訊完整。 |
| b01p03-13-post-biopsy-febrile-uti | emergency/L2/urology | revise→pass（修正後複審通過） | 泌尿／感染（高風險敗血症） | 切片後發燒寒顫L1→L2；補預防性抗生素抗藥核對 | taiwan：Quinolone Prophylaxis in Transrectal Ultrasound Guided Prostate Biopsy: An Eight-Year Single Center Experience | 經直腸切片後高燒、排尿症狀與膿尿一致；培養後經驗治療與勿按摩攝護腺正確。 |
| b01p03-14-inpatient-new-diabetes | inpatient/L1/family-medicine | revise→pass（修正後複審通過） | 家醫／內分泌 | 來源由預防保健頁換ADA糖尿病診斷章節；補足傷口感染評估 | us：2. Diagnosis and Classification of Diabetes: Standards of Care in Diabetes—2026 | 住院反覆高血糖、糖化血色素達門檻與數月多尿口渴支持新診斷T2DM，非單純壓力反應。 |
| b01p03-15-cardiorenal-hyperkalemia | inpatient/L3/nephrology | revise→pass（修正後複審通過） | 腎臟／心臟（高風險） | 正常生命徵象與心腎惡化不一致修正；ECG補節律確認 | taiwan：2026 Expert Consensus on the Clinical Diagnosis and Management of Cardiorenal Syndrome: TSOC and TSN Part II | 心衰竭去充血中腎功能惡化、高鉀與T波高尖一致；去充血與灌流平衡決策成立。 |
| b01p03-16-perforated-appendicitis | inpatient/L2/surgery | revise→pass（修正後複審通過） | 一般外科（高風險） | 情境改住院觀察中穿孔；性別/年齡與卵巢扭轉及懷孕檢測一致；血培列essential | us：Guideline for the Diagnosis and Treatment of Appendicitis | 右下腹痛進展瀰漫腹膜炎、影像膿瘍積液符合穿孔性闌尾炎；抗菌與外科並行正確。 |
| b01p03-17-psvt | emergency/L1/emergency | revise→pass（修正後複審通過） | 急診／心臟 | 心率模板上修至PSVT典型範圍 | taiwan：陣發性上心室性心律不整治療指引 | 突發規則窄QRS心搏過速、頸搏動感與迷走/腺苷路徑一致；寬QRS caution正確。 |
| b01p03-18-ckd-hyperkalemia | emergency/L2/nephrology | revise→pass（修正後複審通過） | 腎臟／急診（高風險） | 主訴移除血鉀洩漏；心跳慢與生命徵象一致；L1→L2；來源換台灣CKD共識；標題精確化末期腎臟病 | taiwan：2025 Taiwan consensus recommendations for primary care of chronic kidney disease | 透析延誤、無力、心跳慢與高尖T波/QRS變寬符合高鉀急症；穩定心肌、降鉀、透析並行。 |
| b01p03-19-preeclampsia-severe | emergency/L2/obstetrics-gynecology | revise→pass（修正後複審通過） | 婦產科（高風險產科） | 來源由產後腦血管研究換ACOG PB222；器官/胎兒監測列essential；硫酸鎂與34週生產原則明示 | us：Gestational Hypertension and Preeclampsia: ACOG Practice Bulletin, Number 222 | 34週重度高血壓、頭痛視力變化、右上腹痛與蛋白尿符合嚴重特徵；母胎監測完整。 |
| b01p03-20-dengue-warning | emergency/L3/infectious-disease | revise→pass（修正後複審通過） | 感染科（高風險） | 休克級血壓與警示徵象標題不一致，修正為警示期未休克；來源換疾管署臨床手冊 | taiwan：登革熱臨床症狀、診斷與治療 | 退燒期腹痛嘔吐、牙齦出血、血小板降與血比容升符合警示徵象；避免NSAID正確。 |
| b01p03-21-erythrodermic-psoriasis | inpatient/L3/dermatology | revise→pass（修正後複審通過） | 皮膚科（高風險） | L4→L3；來源由勘誤頁換台灣乾癬共識原文 | taiwan：Taiwanese Dermatological Association consensus statement on management of psoriasis | 全身紅斑脫屑、既往乾癬、體溫不穩與屏障流失一致；敗血症與高輸出負荷排查完整。 |
| b01p03-22-thyroid-storm | emergency/L3/endocrinology | revise→pass（修正後複審通過） | 內分泌／重症（高風險） | 甲狀腺風暴L2→L3；心率模板上修；來源由流行病學換ATA指引；補心衰竭下心率控制caution | us：2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis | 葛瑞夫茲病停藥、感染誘發、高燒躁動與AF快速反應符合風暴；碘劑時序正確。 |
| b01p03-23-hpylori-dyspepsia | family-medicine/L1/gastroenterology | revise→pass（修正後複審通過） | 腸胃科／家醫 | 經典消化不良L2→L1；血球改useful | taiwan：Screening and eradication of Helicobacter pylori for gastric cancer prevention: Taipei Global Consensus II | 上腹不適、呼氣試驗陽性、胃癌家族史與無警訊一致；根除後複檢與假陰性時機完整。 |
| b01p03-24-hcc-rupture | emergency/L3/gastroenterology | revise→pass（修正後複審通過） | 肝膽／介入放射（高風險休克） | 來源換破裂HCC直接文獻；不穩時影像不延誤止血 | eu：Management of ruptured hepatocellular carcinoma in a European tertiary care center | 肝硬化突發腹痛、低血壓、腹腔積血與肝腫瘤破裂一致；大量輸血與栓塞/手術路徑正確。 |
| b01p03-25-hip-fracture | emergency/L2/orthopedics | revise→pass（修正後複審通過） | 骨科／高齡醫學 | ECG category修正；補抗凝血逆轉時機與神經阻斷評估 | us：Management of Hip Fractures in the Elderly: Evidence-Based Clinical Practice Guideline | 高齡低能量跌倒、患肢縮短外旋與股骨頸骨折一致；早期手術與再骨折預防完整。 |
| b01p03-26-richter-transformation | inpatient/L4/hematology-oncology | revise→pass（修正後複審通過） | 血液腫瘤／病理（L4） | 切片列essential；來源換ERIC Richter共識；PET不能取代切片 | eu：International consensus statement on diagnosis, evaluation, and research of Richter transformation: the ERIC recommendations | CLL快速不對稱淋巴結腫大、B症狀與LDH上升符合轉化警訊；L4因亞型與治療決策成立。 |
| b01p03-27-invasive-aspergillosis | inpatient/L4/infectious-disease | revise→pass（修正後複審通過） | 感染／血液腫瘤（L4高風險） | primary改感染科；半乳甘露聚醣列essential；補抗黴菌交互作用 | taiwan：2016 guideline strategies for the use of antifungal agents in patients with hematological malignancies or hematopoietic stem cell transplantation recipients in Taiwan | 化療嗜中性低下、咳血、結節暈圈與抗原陽性支持侵襲性麴菌症；不等培養治療正確。 |
| b01p03-28-hhs | emergency/L3/endocrinology | revise→pass（修正後複審通過） | 內分泌／重症（高風險） | HHS意識改變L2→L3；生命徵象模板修正；補液/鉀前勿搶胰島素；來源換ADA危機章節 | us：6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2026 | 高齡T2DM極高血糖、高滲透壓、嚴重脫水且酮體不明顯，與DKA區分清楚。 |
| b01p03-29-hypoglycemia | emergency/L1/endocrinology | revise→pass（修正後複審通過） | 內分泌／急診 | 心率/呼吸模板下修 | taiwan：2022第2型糖尿病臨床照護指引 DAROC Clinical Practice Guidelines for Type 2 Diabetes Care | 冷汗手抖、意識混亂、進食與降糖不匹配及補糖改善符合低血糖；長效藥觀察正確。 |
| b01p03-30-acute-gout | family-medicine/L1/rheumatology | revise→pass（修正後複審通過） | 風濕免疫／家醫 | 關節液與尿酸由essential改useful並註明疑感染才緊急抽吸 | us：Gout Clinical Practice Guidelines | 第一蹠趾關節突發紅腫熱痛典型；化膿性關節炎鑑別與急性期尿酸可正常判讀正確。 |
| b01p03-31-mtx-toxicity | family-medicine/L3/rheumatology | revise→pass（修正後複審通過） | 風濕／血液（高風險藥物毒性） | 與b01p02-32每日誤服案區分：改正確每週服藥+NSAID交互作用+腎功能下降+未補葉酸；葉酸救援精確化leucovorin | japan：Japan College of Rheumatology guidance for the use of methotrexate in patients with rheumatoid arthritis | 口腔潰瘍、全血球低下、發燒與MTX暴露一致；停藥、救援與感染處理正確。 |
| b01p03-32-chronic-urticaria | family-medicine/L2/dermatology | pass（僅微調） | 皮膚／過敏免疫 | 僅微調：血球改useful，避免過度檢查 | taiwan：Taiwanese dermatological association consensus for the definition, classification, diagnosis, and management of urticaria: A 2021 update | 風疹塊逾6週、單一病灶24小時消退、偶血管性水腫符合慢性自發性蕁麻疹；呼吸道警訊完整。 |
| b01p03-33-sustained-hypertension | family-medicine/L1/cardiology | revise→pass（修正後複審通過） | 心臟／家醫 | 診間血壓模板過高下修；L2→L1 | taiwan：2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension | 診間與居家血壓持續升高且無急性器官症狀，符合原發性高血壓；正確量測與風險管理正確。 |
| b01p03-34-acute-ischemic-stroke | emergency/L2/emergency | revise→pass（修正後複審通過） | 神經／急診（高風險中風） | 溶栓決策L1→L2；血壓模板下修；血管影像列essential；來源換2025台灣指引；補降壓caution | taiwan：2025台灣腦中風學會急性缺血性腦中風靜脈血栓溶解治療指引更新 | 突發臉歪肢體無力言語障礙、血糖正常、無出血且大血管阻塞，再灌流路徑正確。 |
| b01p03-35-pulmonary-tb | inpatient/L1/infectious-disease | revise→pass（修正後複審通過） | 感染／胸腔 | 主訴移除痰檢陽性洩漏；高燒模板下修 | taiwan：Taiwan Guidelines for TB Diagnosis & Treatment | 慢性咳嗽、盜汗、體重下降、上肺空洞與痰核酸陽性一致；空氣隔離通報都治完整。 |
| b01p03-36-ra-active-dmard | family-medicine/L3/rheumatology | pass（僅微調） | 風濕免疫科 | 僅微調：補JAK抑制劑心血管/惡性腫瘤風險評估 | eu：EULAR Recommendations for the Management of Rheumatoid Arthritis with Synthetic and Biological DMARDs: 2022 Update | 對稱小關節腫痛晨僵、發炎指標高與MTX未達標符合活動性RA；達標治療與感染篩檢正確。 |
| b01p03-37-severe-asthma-exacerbation | inpatient/L3/pulmonology | revise→pass（修正後複審通過） | 胸腔／重症（高風險） | 嚴重低血氧L2→L3；PEF改useful不延誤治療；補嚴重發作處置；來源由生物製劑審查換韓國氣喘指引 | korea：Summary of Korean Asthma Guideline | 氣喘說話斷續、輔助肌使用、低血氧與擴張反應差符合嚴重惡化；鎮靜禁忌正確。 |
| b01p03-38-major-trauma-shock | emergency/L3/emergency | revise→pass（修正後複審通過） | 急診／創傷外科（高風險休克） | 多系統外傷休克L2→L3；來源由EMS概論換歐洲外傷大出血指引 | eu：The European guideline on management of major bleeding and coagulopathy following trauma | 高能量外傷、低血壓、腹盆出血與血胸徵象一致；同步復甦止血、不穩不離復甦區正確。 |
| b01p03-39-hbv-aclf | inpatient/L4/gastroenterology | revise→pass（修正後複審通過） | 肝膽／重症（L4高風險） | 正常生命徵象與腦病變不一致修正；來源換HBV再活化文獻 | us：Management of HBV reactivation: Challenges and opportunities | 化療未預防、病毒量暴升、黃疸腹水凝血異常與撲翼震顫符合再活化ACLF；移植評估完整。 |
| b01p03-40-hfref-decompensation | family-medicine/L3/cardiology | revise→pass（修正後複審通過） | 心臟／家醫（高風險） | 嚴重低血氧與門診處置不一致：生命徵象下修且改同日急診評估；來源由藥物HTA換ESC心衰竭指引 | eu：2021 ESC Guidelines for the Diagnosis and Treatment of Acute and Chronic Heart Failure: Key Points | 活動喘、端坐呼吸、水腫體重增與EF降低符合HFrEF惡化；去充血與藥物滴定正確。 |
| b01p03-41-eczema-herpeticum | family-medicine/L3/dermatology | revise→pass（修正後複審通過） | 皮膚／眼科（高風險） | L4→L3；眼科檢查列essential、細菌培養改useful；來源換疱疹性濕疹文獻 | eu：Eczema herpeticum in atopic dermatitis | 異位性皮膚炎群集疼痛單形水泡、發燒與眼紅符合疱疹性濕疹；及早抗病毒與眼科評估正確。 |
| b01p03-42-pustular-psoriasis | emergency/L3/dermatology | revise→pass（修正後複審通過） | 皮膚科（高風險） | 來源由斑塊型乾癬共識換台灣GPP共識 | taiwan：Taiwanese Dermatological Association consensus recommendations for the diagnosis, treatment, and management of generalized pustular psoriasis | 停全身類固醇後全身紅斑無菌膿疱、高燒符合廣泛性膿疱型乾癬；AGEP/敗血症鑑別適當。 |
| b01p03-43-hiv-tb | inpatient/L3/infectious-disease | revise→pass（修正後複審通過） | 感染／胸腔（高風險） | HIV-TB交互作用與ART時機L2→L3；來源由舊流行病學換EACS共感染指引；補rifampin/IRIS | eu：EACS Guidelines: ART in TB/HIV Co-infection | 慢性咳嗽盜汗體重下降、結核陽性、HIV陽性與口腔念珠菌一致；隔離與保密支持完整。 |

## 全批觀察

- 無 reject：無診斷不成立、不可修正的不安全處置或實質重複。31 原與 b01p02-32 同為 MTX 每日誤服，已改為正確每週服藥下 NSAID 交互作用＋腎功能下降＋未補葉酸的毒性決策點。
- 主要修正類型：生命徵象模板與臨床表現不一致（01、03、05、09、11、12、15、17、18、20、22、28、29、33、34、35、39、40）、難度誤標（04、07、09、13、18、20、21、22、23、28、33、34、37、38、41、43）、來源錯置/過泛（01、02、08、11、12、14、18、19、20、21、22、24、26、28、34、37、38、39、40、41、42、43）、檢查 priority/category 與處置安全精確化（02、06、10、16、19、25、26、27、30、31、32、37、41）。
- 10 來源與 b01p02-15 相同（台灣鼻咽癌早期辨識文獻），內容與診斷直接對應而保留；13 來源為台灣切片預防性抗生素研究，與切片後感染主題對應而保留。
- L4 保留 26、27、39：分別因 Richter 轉化亞型決策、嗜中性低下侵襲性黴菌治療、HBV 再活化合併多器官衰竭與移植評估，符合複雜交互作用/高風險決策，非僅疾病罕見。
