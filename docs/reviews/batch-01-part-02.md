# Batch 01 Part 02 — Independent AI Expert Review

- 審核日期：2026-12-31
- 審核者：AI expert reviewer，使用 `clinical_expert_reviewer` skill（AI 專家角色，**不是真人醫師，未宣稱人工醫學審核**）
- 範圍：`b01p02-*` 共 43 案，逐案審核；高風險與 L4 以對應專科視角複審。
- 結果：初審 pass 15 案、revise 28 案、reject 0 案；revise 修正後逐案複審，43 案全數 pass 並標記 `ai-expert-reviewed`。
- 修正同步寫入 spec `data/expansion/batch-01-part-02.json` 與各 case JSON。注意：`scripts/generate-expansion-cases.mjs` 會把 review 重置為 `needs-review`，重新生成後須重新標記（spec 內已保存 review 物件供追溯）。

## 彙總

- 情境：{'family-medicine': 14, 'emergency': 14, 'inpatient': 15}
- 難度（修正後）：{'L1': 9, 'L2': 20, 'L3': 11, 'L4': 3}
- 來源地區（primary）：{'us': 6, 'taiwan': 17, 'eu': 11, 'japan': 2, 'korea': 7}

## 逐案結果

| Case | 情境/難度/專科 | 初審→複審 | 專科視角 | 主要問題與修正 | 來源判斷 | 理由 |
|---|---|---|---|---|---|---|
| b01p02-01-foamy-urine | family-medicine/L2/nephrology | revise→pass（修正後複審通過） | 腎臟科 | 難度 L3→L2；鑑別改腎病症候群；補心腎藥物監測。 | us：Chronic Kidney Disease (CKD) | 持續白蛋白尿與 eGFR 下降趨勢、無活動性沉渣，符合白蛋白尿型 CKD；鑑別與分期決策完整。 |
| b01p02-02-neck-lumps | emergency/L1/hematology-oncology | pass（僅微調） | 血液腫瘤科 | 僅補活性疫苗 caution。 | taiwan：The APLC expert consensus recommendations on the management of chronic lymphocytic leukaemia in Asia | 高齡無痛廣泛淋巴結腫大、成熟淋巴球增多、塗抹細胞與脾腫大一致；流式細胞術確認路徑正確。 |
| b01p02-03-prolonged-cough | inpatient/L2/infectious-disease | pass（僅微調） | 感染科／胸腔內科 | 飛沫+空氣改為空氣傳播防護。 | taiwan：Taiwan Guidelines for TB Diagnosis & Treatment | 慢性咳嗽、盜汗、體重下降、上肺空洞與痰核酸陽性一致；隔離、通報與接觸者追蹤完整。 |
| b01p02-04-wheezy-child | emergency/L1/pediatrics | revise→pass（修正後複審通過） | 小兒科／兒童氣喘 | 來源換台灣兒童氣喘指引；明示全身性抗發炎治療與反覆評估。 | taiwan：台灣兒童氣喘診療指引（2023） | 反覆喘鳴、夜咳、過敏背景、瀰漫呼氣喘鳴與低血氧符合兒童氣喘惡化；異物與過敏性休克鑑別適當。 |
| b01p02-05-sudden-breathlessness-ward | inpatient/L3/pulmonology | revise→pass（修正後複審通過） | 胸腔內科／重症（高風險） | primary 血液腫瘤→胸腔；來源換 ESC 肺栓塞指引綜述；補不穩時再灌流評估。 | eu：Management of acute pulmonary embolism 2019: what is new in the updated European guidelines? | 住院活動減少、單側腿腫、突發胸膜痛、低血氧與 CTPA 充盈缺損一致；抗凝前出血評估正確。 |
| b01p02-06-fever-after-biopsy | inpatient/L2/urology | revise→pass（修正後複審通過） | 泌尿科／感染科（高風險） | 診斷命名精確化；難度 L1→L2；鑑別改攝護腺膿瘍；補勿按摩攝護腺。 | taiwan：Quinolone Prophylaxis in Transrectal Ultrasound Guided Prostate Biopsy: An Eight-Year Single Center Experience | 經直腸切片後發燒寒顫、排尿症狀、會陰不適與尿滯留，符合切片後泌尿感染／急性細菌性攝護腺炎。 |
| b01p02-07-height-loss-back-pain | family-medicine/L2/orthopedics | pass（僅微調） | 骨科／家醫 | 補止痛藥風險評估。 | japan：Revised osteoporosis diagnostic criteria and Japanese practice guideline on osteoporosis | 停經後身高下降、駝背、低能量脊椎壓迫骨折與低骨密度一致；骨髓瘤與轉移鑑別適當。 |
| b01p02-08-weak-after-illness | inpatient/L1/family-medicine | revise→pass（修正後複審通過） | 家醫／老年醫學 | 移除低價值常規頭部影像，改姿勢性血壓與譫妄篩檢。 | korea：Clinical Practice Guidelines for Managing Frailty in Community-Dwelling Korean Elderly Adults in Primary Care Settings | 住院後全面功能、步速與握力下降合併體重下降，符合衰弱與失能；無局部缺損。 |
| b01p02-09-sudden-abdominal-pain | emergency/L3/gastroenterology | revise→pass（修正後複審通過） | 腸胃肝膽／外科／介入放射（高風險休克） | 來源換破裂 HCC 直接文獻；不穩路徑明示大量輸血與栓塞/外科；移除等待 AFP。 | eu：Management of ruptured hepatocellular carcinoma in a European tertiary care center | 慢性 B 肝、突發腹痛、低血壓、貧血與腹腔積血指向肝細胞癌破裂；復甦與止血優先正確。 |
| b01p02-10-fever-after-appendectomy | inpatient/L3/surgery | revise→pass（修正後複審通過） | 一般外科／感染科 | 鑑別吻合滲漏改闌尾殘端滲漏；引流培養時序精確化；補腹膜炎手術評估。 | taiwan：預防性抗生素臨床指引與治療結果之關係: 以闌尾切除術為例 | 複雜性闌尾炎術後先改善再發燒、局部痛、發炎指標回升與邊緣強化積液，符合腹腔膿瘍。 |
| b01p02-11-breathless-lying-flat | inpatient/L1/cardiology | revise→pass（修正後複審通過） | 心臟內科 | 來源換 ESC 心衰竭指引；與 29 區分漸進容量型；補氧氣目標 caution。 | eu：2021 ESC Guidelines for the Diagnosis and Treatment of Acute and Chronic Heart Failure: Key Points | 逐漸容量累積、端坐呼吸、頸靜脈怒張、水腫、BNP 與肺水腫影像一致。 |
| b01p02-12-cannot-urinate | emergency/L3/urology | revise→pass（修正後複審通過） | 泌尿科／腎臟科 | 來源換 EAU male LUTS 指引；明示感冒藥誘因；補導尿遇阻力處置。 | eu：EAU guidelines on the treatment and follow-up of non-neurogenic male lower urinary tract symptoms including benign prostatic obstruction | 多年下泌尿道症狀、膀胱膨脹、雙側腎盂擴張與腎損傷，符合攝護腺阻塞合併尿滯留。 |
| b01p02-13-chronic-diarrhea-child | emergency/L2/pediatrics | revise→pass（修正後複審通過） | 小兒腸胃科 | 血清學判讀精確化（效價/EMA/切片路徑）；補急診就醫理由。 | eu：ESPGHAN Guidelines for Diagnosing Coeliac Disease 2020 | 慢性腹瀉、腹脹、生長遲緩、缺鐵與 tTG-IgA 高值陽性支持乳糜瀉；總 IgA 排除假陰性。 |
| b01p02-14-fluctuating-confusion | emergency/L4/neurology | revise→pass（修正後複審通過） | 神經內科（L4 高風險） | 來源由單一病例報告換狀態癲癇綜述；補治療與 EEG 同步監測。 | korea：Diagnosis and Treatment of Status Epilepticus | 失智背景急性意識波動、凝視、細微嘴角抽動與 EEG 持續放電，符合非抽搐性癲癇重積；L4 因譫妄模仿與高風險決策成立。 |
| b01p02-15-one-sided-ear-fullness | family-medicine/L3/ent | revise→pass（修正後複審通過） | 耳鼻喉科 | secondary 正規化；EBV 抗體改血漿 EBV DNA 並註明不能取代切片。 | taiwan：Early Recognition of Nasopharyngeal Cancer in Adults with Only Otitis Media with Effusion | 成人單側中耳積液數月、鼻涕帶血、同側頸淋巴結與鼻咽腫塊，必須排除鼻咽癌；切片確認。 |
| b01p02-16-palpitations-breathless | emergency/L2/cardiology | revise→pass（修正後複審通過） | 心臟內科（高風險） | 補急性失代償速率控制與不穩時同步電擊 caution。 | korea：Korean Society of Heart Failure Guidelines for the Management of Heart Failure: Management of the Underlying Etiologies and Comorbidities of Heart Failure | 不規則快速脈搏、肺水腫與 ECG 心房顫動快速反應一致；電解質與誘因評估完整。 |
| b01p02-17-bp-still-high | inpatient/L3/cardiology | revise→pass（修正後複審通過） | 心臟內科／腎臟科 | 明示三類藥含利尿劑、順從性與袖帶；醛固酮比判讀 caution。 | taiwan：2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension | 居家血壓確認、多類藥仍高、低血鉀與打鼾線索，符合頑固型高血壓並需排查次發原因。 |
| b01p02-18-lost-interest | family-medicine/L2/psychiatry | pass（僅微調） | 精神科／家醫 | 補短期回診與危機聯絡。 | taiwan：A Delphi consensus on clinical features, diagnosis and treatment of major depressive disorder patients with anhedonia amongst psychiatrists in the Asia-Pacific | 快感缺失、情緒低落、睡眠食慾與功能改變逾兩月，符合重度憂鬱症；自殺風險與雙極篩檢完整。 |
| b01p02-19-pregnancy-glucose | family-medicine/L2/obstetrics-gynecology | pass（僅微調） | 婦產科／內分泌 | 產後篩檢時機精確化；補藥物 caution。 | korea：New Diagnostic Criteria for Gestational Diabetes Mellitus and Pregnancy Outcomes in Korea | 妊娠中期 OGTT 異常、胎兒腹圍偏大與羊水略多，符合妊娠糖尿病；子癇前症鑑別適當。 |
| b01p02-20-hip-pain-fall | inpatient/L2/orthopedics | pass（僅微調） | 骨科／老年醫學 | 補血栓/譫妄預防；骨密度列 optional。 | taiwan：The development of Taiwan Fracture Liaison Service network | 低能量跌倒、患肢縮短外旋與股骨頸骨折影像一致；再骨折與跌倒預防完整。 |
| b01p02-21-abdominal-fullness-nodes | family-medicine/L3/hematology-oncology | revise→pass（修正後複審通過） | 血液腫瘤科 | 難度 L1→L3（亞型鑑別非基礎）；來源換 ESMO 指引。 | eu：Newly diagnosed and relapsed mantle cell lymphoma: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up | 廣泛淋巴結、脾腫大、B 症狀與切片 cyclin D1 表現支持被套細胞淋巴瘤。 |
| b01p02-22-pale-tired-ward | inpatient/L2/family-medicine | pass（僅微調） | 家醫／腸胃科 | 補大腸檢查評估。 | us：Iron Deficiency Anemia: Evaluation and Management | 小球性貧血、低鐵蛋白與轉鐵蛋白飽和度、糞便潛血與胃潰瘍滲血一致；不只補鐵、找來源正確。 |
| b01p02-23-recurrent-infections-cytopenia | inpatient/L2/hematology-oncology | revise→pass（修正後複審通過） | 血液腫瘤科／感染科（高風險） | 補嗜中性球低下發燒流程；註明化療史與治療相關 MDS。 | eu：ESMO Clinical Practice Guideline: Myelodysplastic Syndromes | 高齡持續多系低下、形態異常與骨髓發育不良，符合 MDS；營養原因已排除。 |
| b01p02-24-hearing-voices-ward | inpatient/L1/psychiatry | pass（僅微調） | 精神科 | 補長效針劑討論。 | korea：Korean Medication Algorithm for Schizophrenia 2019, Second Revision: Treatment of Psychotic Symptoms | 幻聽、被害妄想、停藥後復發且意識注意力清楚，符合思覺失調症復發；譫妄與物質鑑別適當。 |
| b01p02-25-cyclic-pelvic-pain | inpatient/L2/obstetrics-gynecology | revise→pass（修正後複審通過） | 婦產科 | 修正治療衝突：積極備孕時避免抑制排卵荷爾蒙延誤受孕。 | eu：ESHRE Guideline: Endometriosis | 週期性骨盆痛、性交痛、排便痛、不孕與毛玻璃樣卵巢囊腫，符合子宮內膜異位症。 |
| b01p02-26-face-arm-weakness | emergency/L2/neurology | revise→pass（修正後複審通過） | 神經內科（高風險中風） | 來源換 2025 台灣腦中風學會指引；補溶栓禁忌核對。 | taiwan：2025台灣腦中風學會急性缺血性腦中風靜脈血栓溶解治療指引更新 | 突發單側臉手無力與語言障礙、血糖正常、影像無出血且大血管阻塞，再灌流評估路徑正確。 |
| b01p02-27-droopy-eyelid-evening | family-medicine/L2/neurology | pass（僅微調） | 神經內科 | 補加重藥物核對。 | japan：Myasthenia Gravis / Lambert-Eaton Myasthenic Syndrome Clinical Practice Guideline 2022 | 波動性眼瞼下垂、複視、活動後加重休息改善、瞳孔正常與抗體陽性，符合重症肌無力。 |
| b01p02-28-ventilator-worsening-oxygen | inpatient/L3/critical-care | revise→pass（修正後複審通過） | 重症／胸腔（高風險敗血症） | 難度 L2→L3；來源由未查證 2026 版改 SSC 2021；補俯臥/PEEP 與管路氣胸排查。 | us：Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021 | 感染、休克、少尿、雙側浸潤與嚴重低血氧，符合敗血症合併 ARDS；肺保護通氣與來源控制正確。 |
| b01p02-29-orthopnea-edema-er | emergency/L1/cardiology | revise→pass（修正後複審通過） | 心臟內科／急診（高風險） | 與 11 區分快速高血壓型；來源換 ESC 心衰竭指引；補 NIV/血管擴張評估。 | eu：2021 ESC Guidelines for the Diagnosis and Treatment of Acute and Chronic Heart Failure: Key Points | 血壓偏高下快速肺水腫、端坐呼吸與頸靜脈怒張，符合急性心衰竭肺水腫型態。 |
| b01p02-30-sleepy-teen-screen | family-medicine/L2/pediatrics | revise→pass（修正後複審通過） | 小兒科／精神科 | 難度 L3→L2；診斷標籤避免過度因果宣稱。 | eu：Screen Time and Children's Health: EAP and ECPCP Position Paper | 深夜螢幕、入睡延遲、平日睡眠不足與假日補眠，符合睡眠不足/作息延後；憂鬱篩檢未省略。 |
| b01p02-31-headache-very-high-bp | emergency/L2/cardiology | pass（僅微調） | 心臟內科／腎臟科（高風險） | 補避免舌下速效降壓。 | taiwan：2022 Guidelines of the Taiwan Society of Cardiology and the Taiwan Hypertension Society for the Management of Hypertension | 嚴重血壓升高合併眼底出血與腎損傷，符合高血壓急症而非單純數字高；受控降壓正確。 |
| b01p02-32-mouth-sores-low-counts | emergency/L4/medication-safety | revise→pass（修正後複審通過） | 藥物安全／血液腫瘤（L4 高風險） | 葉酸救援精確化為亞葉酸 leucovorin；補交互作用與 DailyMed 來源。 | eu：Medication Errors | 每週甲氨蝶呤誤服每日、黏膜潰瘍、腹瀉、骨髓抑制與腎功能下降，典型毒性；L4 因救援與系統錯誤決策成立。 |
| b01p02-33-weak-high-potassium | inpatient/L1/nephrology | pass（僅微調） | 腎臟科／心臟內科（高風險） | 補心肌穩定、移鉀排鉀與假性升高複查順序。 | taiwan：2025 Taiwan consensus recommendations for primary care of chronic kidney disease | CKD、升鉀藥物、少尿、血鉀高與高尖 T 波/QRS 變寬，符合高血鉀急症。 |
| b01p02-34-febrile-infant | family-medicine/L3/pediatrics | revise→pass（修正後複審通過） | 小兒科（高風險小嬰兒） | 年齡精確化至六週；來源換 AAP 8–60 天發燒嬰兒指引；補培養時序。 | us：Evaluation and Management of Well-Appearing Febrile Infants 8 to 60 Days Old | 六週嬰兒發燒無來源、尿液發炎與導尿培養陽性，符合泌尿道感染；腦膜炎風險依年齡評估。 |
| b01p02-35-upper-abdominal-burning | family-medicine/L1/gastroenterology | pass（僅微調） | 腸胃科／家醫 | 補 PPI/抗生素/鉍劑偽陰性核對。 | taiwan：Screening and eradication of Helicobacter pylori for gastric cancer prevention: Taipei Global Consensus II | 慢性上腹痛、尿素呼氣陽性且無警訊，支持幽門螺旋桿菌感染；根除確認完整。 |
| b01p02-36-collapsed-no-pulse | emergency/L2/emergency | pass（僅微調） | 急診／心臟內科（高風險心跳停止） | 補 ROSC 後氧合/二氧化碳與體溫管理。 | korea：2020 Korean Guidelines for Cardiopulmonary Resuscitation. Part 1. Update process and highlights | 突發倒下無脈搏、VF 波形、早期電擊與 ROSC 後 ST 上升，處置主軸正確。 |
| b01p02-37-facial-pressure-pus | family-medicine/L2/ent | revise→pass（修正後複審通過） | 耳鼻喉科／家醫 | 難度 L3→L2；補鼻用類固醇與回診約定。 | us：Adult Sinusitis Update: Summary of Guideline Key Action Statements | 病程逾十天、改善後再惡化、膿涕與臉痛，符合急性細菌性鼻竇炎；眼眶併發症排查完整。 |
| b01p02-38-falls-many-meds | family-medicine/L4/medication-safety | pass（僅微調） | 藥物安全／老年醫學（L4） | 補抗膽鹼/鎮靜負荷與逐藥適應症檢視。 | taiwan：Potentially inappropriate medication use, polypharmacy, and falls among hospitalized patients | 新增鎮靜與抗膽鹼藥後跌倒、口乾便祕、嗜睡與姿勢性低血壓，符合多重用藥傷害；L4 因交互作用與減藥衝突成立。 |
| b01p02-39-fever-rash-abdominal-pain | inpatient/L2/infectious-disease | revise→pass（修正後複審通過） | 感染科（高風險） | 來源換疾管署登革熱臨床手冊；補避免肌肉注射。 | taiwan：登革熱臨床症狀、診斷與治療 | 流行暴露、退燒期腹痛嘔吐、血小板下降、血比容上升與抗原陽性，符合登革熱警示徵象。 |
| b01p02-40-bleeding-pregnancy-lesion | emergency/L3/obstetrics-gynecology | revise→pass（修正後複審通過） | 婦產科／婦癌（高風險妊娠） | 難度 L1→L3；修正內診時序（先超音波確認胎盤）；會診改婦癌/母胎。 | taiwan：癌症與懷孕: Management of CIN lesions and cervical cancer in pregnancy | 妊娠中期接觸性出血、子宮頸腫塊與切片惡性，符合妊娠合併子宮頸癌；母胎多專科決策完整。 |
| b01p02-41-acute-agitation-dementia | emergency/L3/neurology | revise→pass（修正後複審通過） | 神經內科／精神科 | 膿尿判讀 caution（無症狀菌尿）；補勿停止尋找其他誘因。 | taiwan：Taiwan Dementia Treatment Guideline | 失智者急性注意力波動、感染脫水與新鎮靜藥，符合譫妄疊加失智。 |
| b01p02-42-slow-walking-muscle-loss | family-medicine/L2/family-medicine | pass（僅微調） | 家醫／復健 | 帕金森 must-not-miss 旗標修正。 | korea：Management of Sarcopenia in Primary Care Settings | 握力、步速與肌肉量同時下降且功能受影響，符合肌少症；無顫抖僵硬。 |
| b01p02-43-flashes-floaters-curtain | family-medicine/L1/ophthalmology | revise→pass（修正後複審通過） | 眼科／急診（高風險視力） | 移除理學檢查眼底洩漏；補勿貼眼等待。 | us：Retinal Detachment | 突發閃光、飛蚊驟增與布幕樣視野缺損，符合視網膜剝離；立即轉介正確。 |

## 全批觀察

- 無 reject：無診斷不成立、不可修正的不安全處置或實質重複；11 與 29 原近重複，已區分為漸進容量累積型與快速高血壓肺水腫型。
- 主要修正類型：來源錯置/過泛（04、05、09、11、12、14、21、26、28、29、34、39）、難度誤標（01、06、21、28、30、37、40）、安全精確化（16、25、32、40、41）、診斷/鑑別精確化（06、10、13、15、17、30）。
- 02 與 18 來源為亞太共識文件、標記 taiwan：內容與診斷直接對應而保留，但地區歸類較寬鬆，建議後續批次以台灣本土文件替換。
- 檢查 category/priority 已全批衛生修正（ECG/EEG/監視、評估類、關鍵確認檢查列 essential）。

