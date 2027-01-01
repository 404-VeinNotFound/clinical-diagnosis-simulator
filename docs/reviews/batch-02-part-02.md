# Batch 02 Part 02 — Independent AI Expert Review

Date: 2027-01-01. Reviewer role: AI expert reviewer (30+ years clinical/medical-education role; **not human**, not human medical review).
Scope: all 43 cases with id prefix `b02p02-` in `data/cases/*/*.json`, reviewed per-case against `clinical_expert_reviewer` skill (consistency, must-not-miss differentials, leakage, investigations, management safety/Taiwan practice, source-region fit within Taiwan/EU/Japan/Korea/US, difficulty/specialty, duplication) and against spec `data/expansion/batch-02-part-02.json`. High-risk/L4 cases re-reviewed from the named specialty perspective. Revise items were fixed directly in the case JSON and mirrored in the spec, then re-reviewed. One reject was rewritten as a new case in the same slot and re-reviewed (noted below).

## Counts

- Reviewed: 43
- Initial pass: 10
- Initial revise → fixed → re-review pass: 32
- Reject → rewritten same-slot → re-review pass: 1
- Final `ai-expert-reviewed`: 43

Main systemic defects were templated vitals contradicting the narrative (improving cellulitis still febrile, afebrile UC febrile, hypertensive RPGN hypotensive, MIS-C shock without hypotension, anaphylaxis febrile) and weak/tangential sources (news, clinic marketing page, pharmacy newsletters, leaflets, case reports unrelated to the decision point, a swapcard-hosted guideline PDF), corrected to directly corresponding same-region guidelines/reviews after verification. Titles did not leak diagnoses; investigation results revealing the diagnosis is consistent with simulator design.

## Per-case table

| Case | Setting / Level / Specialty | Review perspective | Decision | Main issue & fix (or none) | Rationale | Source after review |
|---|---|---|---|---|---|---|
| `b02p02-hip-fracture-bone-health` | inpatient / L2 / orthopedics | 骨科／老年醫學 | pass | 無重大問題 | 脆弱性髖骨折合併既往骨折與DXA極高風險，早期手術、譫妄／血栓預防、促骨形成優先序貫與denosumab停藥警示完整，韓國立場聲明直接對應 | Position Statement: Postmenopausal Osteoporosis Treatment Strategies in Korea |
| `b02p02-red-leg-inpatient` | inpatient / L1 / dermatology | 皮膚／感染 | revise→pass | 住院第三天已退燒但vitals仍高燒心搏過速模板；來源為衛教單張。修正vitals，換臺大醫院蜂窩性組織炎用藥文章並補惡化警訊 | 感染改善但靜脈鬱積殘留紅斑，不盲目升級抗生素，膿瘍／壞死／血栓鑑別完整 | 蜂窩性組織炎–常見用藥介紹 |
| `b02p02-contact-lens-eye-pain` | inpatient / L1 / ophthalmology | 眼科／感染 | pass | 無重大問題 | 隱形眼鏡過夜、角膜浸潤變薄與革蘭氏陰性桿菌，刮取後立即密集局部抗生素涵蓋綠膿桿菌、禁類固醇，愛爾蘭微生物角膜炎指引對應 | Clinical Guideline for the treatment of MICROBIAL KERATITIS |
| `b02p02-ttp-plasma-exchange` | inpatient / L4 / hematology-oncology | 血液／輸血／重症 | reject→rewrite→pass | 原APL案與b02p01-acute-promyelocytic-leukemia決策點實質重複（疑似即ATRA、輸血支持、避侵入、分化症候群）且來源切題弱，reject；同slot（inpatient/L4/血液腫瘤/台灣）改寫TTP再審通過 | MAHA、血小板極低、裂紅血球、神經波動與PLASMIC高分，血漿置換不待ADAMTS13、避免常規血小板輸注，L4治療衝突成立；台灣成大PLASMIC研究對應 | Application of PLASMIC Score in Risk Prediction of Thrombotic Thrombocytopenic Purpura: Real-World Experience From a Tertiary Medical Center in Taiwan |
| `b02p02-fever-rash-cough-travel` | emergency / L1 / infectious-disease | 感染／公衛 | revise→pass | 來源為2019日本麻疹監視報告，非臨床感染管制指引；換日本國立感染症研究所醫療機構麻疹對應指引 | 前驅期加出疹、空氣隔離、通報與高風險接觸者暴露後預防時效正確 | 医療機関での麻疹対応ガイドライン 第七版 |
| `b02p02-weight-loss-older-adult` | family-medicine / L3 / family-medicine | 家醫／老年 | revise→pass | 檢查稱肺癌篩檢逾期但未建立抽菸／資格；改為先確認資格 | 多因素老年體重減輕分階段評估，口腔、情緒認知、營養與紅旗轉診並行，台灣家醫文獻對應 | 門診老年人體重減輕的處置 |
| `b02p02-aki-recovery-meds` | inpatient / L1 / nephrology | 腎臟／藥學 | revise→pass | 來源為腎毒性共識，與藥物再啟動時機切題弱；換台灣林口長庚ACEI/ARB再啟動研究並對齊說明 | AKI恢復後逐步加回RAAS抑制劑／利尿劑並監測鉀與肌酸酐，不永久停用腎保護藥 | Impact of Different Angiotensin-Converting Enzyme Inhibitors or Angiotensin Receptor Blocker Resumption Timing on Post Acute Kidney Injury Outcomes |
| `b02p02-fatigue-tsh-high` | family-medicine / L3 / family-medicine | 家醫／內分泌 | revise→pass | 年齡上限68歲與月經規律不一致；年齡改45–55歲 | TSH 7–8、free T4正常、抗TPO陽性，複查追蹤而非立即甲狀腺素，懷孕計畫警示保留 | Subclinical Hypothyroidism in Non-pregnant Adults Population |
| `b02p02-fish-bone-throat` | emergency / L2 / ent | 耳鼻喉／急診 | pass | 無重大問題 | 內視鏡定位魚刺、X光陰性不排除、禁吞飯喝醋與穿孔監測正確，台灣急診研究對應 | Does plain radiography still have a role in cases of fish bone ingestion in emergency rooms? A retrospective analysis |
| `b02p02-sleeping-pill-falls` | family-medicine / L3 / medication-safety | 家醫／老年／藥學 | revise→pass | 來源為管制藥品簡訊，減藥證據弱；換食藥署苯二氮平受體促效劑國際指引彙編並補減量梯度 | 長者跌倒認知影響，漸進減藥加CBT-I與防跌，不驟停、不以另一鎮靜藥替代 | 苯二氮平受體促效劑處方建議之國際指引彙編 |
| `b02p02-pneumonia-effusion` | inpatient / L2 / pulmonology | 胸腔／感染 | revise→pass | 敘事第三天仍高燒但vitals體溫僅36.8–38.2；修正發燒vitals | 分隔積液、胸水pH 7.05與革蘭氏陽性球菌，引流來源控制加抗生素，升級纖維溶解／手術討論正確 | Pneumonia with Empyema 肺炎合併膿胸之病因、診斷與治療 |
| `b02p02-m-protein-back-pain` | family-medicine / L4 / hematology-oncology | 血液腫瘤（L4複審） | pass | 高風險L4複審通過 | M蛋白合併CRAB器官損傷不可當MGUS追蹤，緊急血液科、高血鈣補水、避NSAID、脊髓壓迫警戒，L4成立，北榮指引對應 | Multiple Myeloma Guideline（多發性骨髓瘤） |
| `b02p02-clinic-chest-pressure` | family-medicine / L3 / emergency | 急診／心臟 | revise→pass | 抗血小板處置含糊且來源弱；明定阿斯匹靈條件、P2Y12／抗凝待接收團隊，換高雄榮總非ST上升ACS綜論 | 診所疑似ACS早期心電圖、EMS轉送、不等酵素、氧氣僅低血氧，剝離鑑別保留 | 冠心治療（非ST上升型急性冠心症） |
| `b02p02-tingling-macrocytic` | family-medicine / L1 / hematology-oncology | 血液／神經 | revise→pass | 來源為糖尿病素食者B12狀態研究，與神經治療切題弱；換臺大醫院神經部B12缺乏神經症狀文獻 | 巨球性貧血加後索徵象，儘速B12、禁只給葉酸、查惡性貧血與metformin原因 | 維他命B12缺乏的神經症狀 |
| `b02p02-tense-bullae-elderly` | emergency / L2 / dermatology | 皮膚 | revise→pass | 來源為藥訊；換高雄醫大DPP-4抑制劑與類天疱瘡研究，補外用類固醇選項與停藥共同決策 | 緊繃水泡、黏膜保留、表皮下水泡與BP180陽性，SJS／天疱瘡鑑別完整 | The effect of dipeptidyl peptidase‐4 inhibitor on incidence and clinical course in bullous pemphigoid patients in a tertiary medical center |
| `b02p02-resistant-hypertension-home` | family-medicine / L3 / family-medicine | 家醫／心臟 | revise→pass | 三種藥未明含利尿劑適當劑量、ARR干擾未述；補定義與ARR判讀警示 | 表觀頑固性先驗證居家量測、服藥與干擾物，再篩次發原因，台灣高血壓指引對應 | 2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension |
| `b02p02-cough-blood-urine-kidney` | inpatient / L3 / nephrology | 腎臟／風濕免疫 | revise→pass | 敘事高血壓但vitals為低血壓模板；來源為結核風險世代與誘導治療切題弱。修正血壓、明定激素加rituximab/cyclophosphamide、換台灣馬偕AAV文獻 | MPO-ANCA、活動性尿沉渣、快速腎惡化加肺出血，緊急切片不延誤免疫治療、感染篩檢與透析支持 | A fatal case of ANCA-associated vasculitis resulting in multiple organ failure: Case report and literature review |
| `b02p02-wrist-pain-fall` | emergency / L2 / orthopedics | 骨科 | pass | 無重大問題 | 鼻煙壺壓痛、X光陰性、MRI舟狀骨腰部骨折，拇指固定與不癒合／缺血壞死警示正確，台灣醫院衛教直接對應 | 淺談舟狀骨骨折 |
| `b02p02-cough-fever-breathless-korea` | emergency / L2 / pulmonology | 胸腔／感染 | revise→pass | 敘事發燒但vitals體溫偏低、CURB-65含糊、抗生素未明類別；修正vitals、定版CURB-65 3分與經驗性涵蓋 | 中重度CAP低血氧住院、培養後抗生素與病毒／結核評估，韓國CAP指引對應 | Guideline for Antibiotic Use in Adults with Community-acquired Pneumonia |
| `b02p02-weakness-breathing-swallowing` | inpatient / L3 / neurology | 神經／重症 | revise→pass | 敘事血氧尚可但vitals SpO2 86–93；NIV未述氣道保護。修正SpO2並補插管門檻 | 已知MG感染誘發危象，FVC/CO2趨勢、IVIG/PLEX、誘發藥檢視與誤吸預防；與急診MG危象辨識案決策點不同（住院呼吸監測） | 肌無力症臨床照護指引 |
| `b02p02-fever-after-flood-diabetes` | emergency / L2 / infectious-disease | 感染／公衛 | pass | 無重大問題 | 淹水暴露、糖尿病、肺炎敗血症疑似類鼻疽，培養通知實驗室、24小時通報、隱匿膿瘍與根除期完整，疾管署通函對應 | 疾管署致醫界通函第578號 |
| `b02p02-allergy-breathing-lips` | family-medicine / L3 / emergency | 急診／過敏免疫 | revise→pass | vitals為發燒模板、次專科與主專科重複；修正體溫與次專科，補移除誘因、輸液與重複腎上腺素間隔 | 過敏性休克肌肉腎上腺素優先、EMS、雙相反應觀察與自動注射器衛教，韓國2025急救指引對應 | 2025 Korean Guidelines for Cardiopulmonary Resuscitation: Part 11. First aid |
| `b02p02-diabetes-eye-screening` | family-medicine / L3 / ophthalmology | 眼科／家醫 | pass | 無重大問題 | 糖尿病八年未散瞳、NPDR發現，篩檢轉診與全身風險控制正確，高雄榮總糖尿病指引對應 | 高雄榮民總醫院糖尿病照護指引第2版 |
| `b02p02-calf-pop-cannot-toe` | family-medicine / L2 / orthopedics | 骨科 | revise→pass | 來源為PRP修補研究與診斷／初始處置切題弱；換台灣慈濟阿基里斯腱斷裂治療綜述 | 啪聲、凹陷、Thompson陽性，蹠屈固定、同日骨科、手術與功能性保守共同決策 | Current treatment concepts for Achilles tendon rupture |
| `b02p02-prostate-surgery-blood-thinner` | inpatient / L4 / urology | 泌尿／心臟（L4複審） | revise→pass | L4來源為韓國診所行銷衛教頁；換韓國天主教大學抗凝病人PVP研究並加證據年代警示 | AF既往中風與攝護腺手術出血衝突，停／續／重啟共同決策與術式選擇，L4成立 | Effectiveness and Safety of Photoselective Vaporization of the Prostate with the 120 W HPS Greenlight Laser in Benign Prostatic Hyperplasia Patients Taking Oral Anticoagulants |
| `b02p02-headache-standing-lying` | inpatient / L1 / neurology | 神經 | revise→pass | 來源為新聞案例；換台灣頭痛學會自發性低腦壓頭痛文獻 | 姿勢性頭痛、硬膜強化與腦下沉，保守治療、血液貼片與避不必要腰穿正確 | 自發性低腦壓頭痛 |
| `b02p02-minor-head-injury-home` | family-medicine / L1 / emergency | 急診／家醫 | revise→pass | 年齡含≥65高風險卻稱低風險、CT結果含糊；年齡改20–60並定版未安排CT之風險評估 | GCS 15、無抗凝、家人陪伴，返家觀察警訊與頸椎評估完整 | 頭部外傷患者急診返家衛教單 |
| `b02p02-rough-scaly-face-spot` | family-medicine / L2 / dermatology | 皮膚 | revise→pass | 來源為私人皮膚科部落格；換台灣花蓮慈濟AK光動力區域治療研究，強調疑似SCC先切片 | 多發AK加一處變厚流血硬結節，疑似癌病灶優先切片、區域治療與防曬 | Topical 5-aminolevulinic acid photodynamic therapy for actinic keratosis increases skin elasticity and hydration |
| `b02p02-heat-illness-worker` | family-medicine / L2 / emergency | 急診 | revise→pass | 冷卻方式未具體、體溫範圍偏低；補冷水浸泡優先之全身冷卻並修正體溫 | 意識遲鈍、乾熱皮膚、低血壓之熱中暑，冷卻加EMS、禁灌水、退燒藥非主治療，日本厚勞省對應 | 職場でおこる熱中症｜職場における熱中症予防情報 |
| `b02p02-child-diarrhea-dehydration` | inpatient / L1 / pediatrics | 兒科 | revise→pass | vitals高燒但敘事未提發燒；修正體溫並於病史補微燒 | 中度脫水ORS優先、持續餵食、避常規抗生素／止瀉藥，ESPGHAN/ESPID歐洲指引對應 | Evidence-based guidelines for the management of acute gastroenteritis in children in Europe: update 2014 |
| `b02p02-facial-droop-forehead` | emergency / L1 / neurology | 神經／眼科 | revise→pass | 來源為基金會轉載衛教；換臺北醫學大學附設醫院顏面神經麻痺衛教，補抗病毒使用條件 | 全臉含額頭無力、閉眼不全、無水泡，早期類固醇與角膜保護，中風／Ramsay Hunt鑑別完整 | 顏面神經麻痺 |
| `b02p02-bloody-diarrhea-urgency` | family-medicine / L3 / gastroenterology | 胃腸 | revise→pass | 檢查稱無發燒但vitals高燒心搏過速；修正vitals | 慢性血便、夜間腹瀉、貧血發炎，感染排除、內視鏡切片、免疫抑制前結核／B肝篩檢，台灣IBD共識對應 | Management of ulcerative colitis in Taiwan: consensus guideline of the Taiwan Society of Inflammatory Bowel Disease updated in 2023 |
| `b02p02-fever-rash-abdominal-child` | family-medicine / L4 / pediatrics | 兒科／心臟／重症（L4複審） | revise→pass | 敘事血壓低但vitals未呈低血壓、來源為2022兒科衛教；修正血壓、補aspirin／抗凝評估，換台灣臨床藥學會MIS-C藥物治療綜述 | 新冠後MIS-C休克與心臟受累，PICU、IVIG／類固醇、謹慎補液、敗血症同步抗生素，L4成立 | 兒童多系統發炎症候群MIS-C 介紹與藥物治療 |
| `b02p02-flank-pain-fever-stone` | emergency / L2 / urology | 泌尿／急診 | revise→pass | AUA指引連結為swapcard託管檔，來源可信度疑慮；換AUA官方指引頁 | 感染性阻塞結石培養、廣效抗生素、緊急支架／腎造瘻引流、延後碎石正確 | Surgical Management of Kidney and Ureteral Stones: AUA Guideline (2025) |
| `b02p02-coughing-large-blood` | emergency / L4 / pulmonology | 胸腔／介入放射／胸外／重症（L4複審） | revise→pass | CT未述穩定條件、氣道裝備未明；補CT不延誤氣道／栓塞、大口徑氣管內管與肺隔離準備 | 支氣管擴張大量咳血窒息優先、患側向下、BAE與手術備援、抗血小板衝突，L4成立；台灣胸腔醫學BAE／非支氣管來源文獻對應 | Massive Hemoptysis: Be Aware of Non-Bronchial Systemic Arterial Supply – A Case Report and Literature Review |
| `b02p02-ipf-worse-breathless` | inpatient / L2 / pulmonology | 胸腔 | pass | 無重大問題 | IPF急性惡化先排除感染／心衰／肺栓塞，類固醇證據不確定告知與目標照護討論正確，台灣IPF指引對應 | 台灣IPF實證診斷及處置指引2023更新版 |
| `b02p02-sudden-hearing-loss` | emergency / L2 / ent | 耳鼻喉 | revise→pass | 來源為藥訊；換北榮耳鼻喉部突發性耳聾衛教並警示舊式血管擴張／抗凝非常規 | Weber偏健側、聽力圖確認、早期類固醇評估與MRI排除後蝸病灶 | 突發性耳聾 |
| `b02p02-child-fever-convulsion` | emergency / L1 / pediatrics | 兒科 | pass | 無重大問題 | 2歲單純型熱性痙攣已恢復，無常規腦波／影像／腰穿，家長急救衛教正確，日本指引對應；與住院觀察案決策點不同（急診評估返家） | 熱性けいれん（熱性発作）診療ガイドライン2023 |
| `b02p02-eye-pain-after-cataract` | inpatient / L2 / ophthalmology | 眼科 | revise→pass | 來源為ESCRS教育文章較弱；換ESCRS即時處置眼內炎專文 | 術後第4天光感、積膿、玻璃體混濁，取樣後立即玻璃體內抗生素與玻璃體切除評估 | Treat endophthalmitis promptly |
| `b02p02-alkali-eye-splash` | emergency / L2 / ophthalmology | 眼科／急診 | revise→pass | 補隱形眼鏡移除與局部麻醉藥僅臨床人員使用警示 | 鹼傷立即大量沖洗至pH中性、翻瞼清穹窿、禁酸鹼中和，長庚衛教對應 | 眼球化學性灼傷及熱灼傷病人須知 |
| `b02p02-hot-knee-ra-immunosuppressed` | inpatient / L3 / rheumatology | 風濕／骨科／感染 | revise→pass | 來源為老年化膿性關節炎死亡世代與RA免疫抑制處置切題弱；換台灣長庚生物製劑下單關節化膿性關節炎病例，補MRSA／革蘭氏陰性涵蓋與類固醇驟停警示 | RA生物製劑單膝熱腫、膿性關節液，緊急抽吸、抗生素與引流評估，禁關節內類固醇 | Monoarticular septic arthritis in a patient with juvenile rheumatoid arthritis under etanercept treatment |
| `b02p02-painful-leg-ulcer-expanding` | inpatient / L3 / dermatology | 皮膚／胃腸 | pass | 無重大問題 | UC合併紫紅潛行邊潰瘍、清創後擴大、培養陰性，避積極清創、排除感染後免疫治療，台灣病例文獻直接對應 | Pustular Pyoderma Gangrenosum in a Patient with Ulcerative Colitis — A Case Report |
| `b02p02-right-upper-abdominal-pain-fever` | emergency / L2 / gastroenterology | 胃腸／一般外科 | revise→pass | 來源為膽囊衛教單張不足以支持手術時機；換台灣奇美急性膽囊炎緊急腹腔鏡切除世代研究 | Murphy陽性、嵌頓結石與壁厚積液，早期腹腔鏡切除、不適合手術者引流、排除膽管阻塞 | Impact of age on outcomes and hospital costs of urgent laparoscopic cholecystectomy for acute cholecystitis: a retrospective cohort study |

## Notes

- Reject/rewrite: `b02p02-bleeding-gums-low-platelets` (APL) duplicated the decision point of existing `b02p01-acute-promyelocytic-leukemia` (start ATRA on suspicion, transfusion support, avoid invasive procedures, differentiation-syndrome vigilance) despite different setting/level, and its source was a tangential ATRA-bradycardia case report. It was rejected and rewritten in the same slot (inpatient / L4 / hematology-oncology / Taiwan source) as `b02p02-ttp-plasma-exchange` (suspected immune TTP), then re-reviewed and passed.
- Near-duplicates retained with distinct decision points: `b02p02-child-fever-convulsion` (emergency L1, recovered simple febrile seizure, discharge/parent education) vs inpatient febrile-seizure observation; `b02p02-weakness-breathing-swallowing` (inpatient L3 known MG worsened by pneumonia, respiratory monitoring/trigger-drug review) vs emergency myasthenic-crisis recognition.
- Difficulty/specialty: all retained as assigned; L4 cases (TTP plasma exchange, M-protein/CRAB, prostate surgery on anticoagulation, MIS-C, life-threatening hemoptysis) each involve treatment conflict/high-risk decisions, not rarity alone, and were re-reviewed from hematology/transfusion/critical-care, hematology-oncology, urology/cardiology, pediatrics/cardiology/critical-care, and pulmonology/interventional-radiology/thoracic-surgery/critical-care perspectives respectively.
- All passed cases: `review.status=ai-expert-reviewed`, reviewer recorded as AI role (not human), notes dated 2027-01-01 with specialty perspective and rationale. Case JSON and spec were synchronized for every fix.
- Validation: see handoff (JSON validity, spec/case sync check, `npm run validate:cases`). No commit/push/merge/deploy performed; only part-02 case/spec files and this report were changed by this review.
