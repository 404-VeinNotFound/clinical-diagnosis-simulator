# Existing Part 07 — Independent AI Expert Review (retry)

- 清單：`data/expansion/existing-review-07.json`（60 例：emergency 20、family-medicine 20、inpatient 20）
- 審核日期：2026-12-31
- 審核者：AI expert reviewer（`clinical_expert_reviewer` skill）。**此為 AI 專家審核，非真人醫師人工醫學審核。**
- 方法：逐案核對主訴/病史/理學/生命徵象一致性、診斷線索與 must-not-miss 鑑別、診斷洩漏、檢查選擇與判讀、立即處置/避免/會診/disposition/追蹤/red flags、來源與診斷直接對應（限台灣、歐盟、日本、韓國、美國）、難度 L1–L4 與專科正確性、重複決策點。高風險病例（休克、氣道、腦中風、心肌梗塞、敗血症、產科急症、兒童/新生兒重症、藥物毒性）以對應專科視角複審。
- 來源原則：來源替換僅使用 repo verified source catalog（`data/source-catalog/*.json`）內條目，未新增目錄外連結；目錄無直接對應條目者保留既有來源並在各案 notes 誠實註記待強化，不捏造來源。
- 結論彙總：初審 **revise 60 / pass 0 / reject 0**（系統性問題為專科誤標、難度灌水或低估、mustNotMiss 誤標、來源錯置/過泛/地區誤標、年齡與生命徵象不一致，及 1 例原型未補齊）；修正後逐案複審 **pass 60 / revise 0 / reject 0**，全數標記 `ai-expert-reviewed`（reviewedAt 2026-12-31），`src/case-manifest.json` 對應條目同步更新。
- 難度修正後分布：{'L1': 11, 'L2': 19, 'L3': 29, 'L4': 1}（L4 僅術後 STEMI：再灌流與手術出血衝突；氣道異物、腦膜炎雙球菌敗血症、COPD 惡化、胺碘酮甲低、住院 AF 中風、Wernicke 等典型表現由 L4 降級）。
- 來源地區分布：{'taiwan': 32, 'eu': 6, 'us': 14, 'korea': 3, 'japan': 5}。
- 重複決策點檢查：潰瘍出血（急診復甦胃鏡 vs 家醫除菌 vs 住院抗血小板平衡）、肺栓塞（中高風險分層 vs 術後出血平衡）、低血糖（跌倒 vs 禁食長效胰島素復發）決策點皆不同，保留。
- 已知弱點揭露（15 案來源為相關/概覽文件而非診斷專文，verified catalog 無直接對應條目，已註記於各案 review/source notes，建議後續來源強化批次優先補專文）：`emergency-catalog-amniotic-fluid-embolism`, `emergency-catalog-bppv-vertigo`, `emergency-catalog-foreign-body-airway-adult`, `family-medicine-catalog-cluster-headache`, `family-medicine-catalog-dm-foot-ulcer`, `family-medicine-catalog-giant-cell-arteritis`, `family-medicine-catalog-obesity-glp1-counseling`, `family-medicine-catalog-ptsd`, `family-medicine-catalog-screening-breast-mammo`, `family-medicine-catalog-trichomoniasis`, `family-medicine-catalog-zoster-vaccine`, `inpatient-catalog-allopurinol-ten`, `inpatient-catalog-hd-access-infection`, `inpatient-catalog-pulmonary-embolism-postop`, `inpatient-catalog-wernicke-thiamine-deficiency`。
- 驗證：60 案以 `data/schema/case.schema.json`（ajv 2020）驗證全數通過；無佔位文字（待依/原型標記/待查核/洩漏標記）、無重複 keyClues、management avoid/followUp/redFlags 皆非空。

| Case ID | Decision | Difficulty / Specialty（修正後） | 主要問題與必須修正（初審 revise → 已修正） | 來源判斷（修正後） |
|---|---|---|---|---|
| emergency-catalog-acute-hf-low-output | revise → pass | L3 / cardiology | 專科誤標（胸腔）改心臟為主、重症為輔；貧血非 must-not-miss；keyClues 去重；冷濕低輸出與避免過量輸液正確，複審通過。 | 林口長庚醫院（taiwan） |
| emergency-catalog-amniotic-fluid-embolism | revise → pass | L3 / obstetrics-gynecology | 專科誤標（胸腔）改婦產為主；生命徵象範圍修正（發燒上限與血氧過高不符崩塌）；復甦與成分輸血不可等待確診，正確。來源為台灣病人安全婦產風險文件、非羊水栓塞專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | 衛生福利部台灣病人安全資訊網（taiwan）；相關來源待強化 |
| emergency-catalog-bppv-vertigo | revise → pass | L1 / neurology | 移除 HINTS 非中樞型之不當判讀（HINTS 適用急性前庭症候群、非姿勢誘發短暫眩暈）；Epley 與紅旗正確。來源為急診 EPA 文件、非 BPPV 專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | 台灣急診醫學會（taiwan）；相關來源待強化 |
| emergency-catalog-child-sepsis-purpura | revise → pass | L3 / pediatrics | 年齡範圍與學齡前敘述及生命徵象不一致已修正；過敏非 must-not-miss；早期抗生素、輸液與 PICU、腰穿暫緩正確，複審通過。 | NICE（eu） |
| emergency-catalog-em-gu-endo-004 | revise → pass | L3 / endocrinology | 難度 L2→L3（正常血糖陷阱與含糖輸液＋胰島素決策）；次專科外科改重症；補胰島素前血鉀門檻，複審通過。 | 衛生福利部食品藥物管理署（臺北榮總轉載）（taiwan） |
| emergency-catalog-em-gu-endo-016 | revise → pass | L2 / urology | 專科改泌尿為主；難度 L1→L2（尿滯留＋敗血症風險與引流決策）；避免前列腺按摩與粗暴導尿正確，複審通過。 | 臺北市立聯合醫院陽明院區（taiwan） |
| emergency-catalog-em-inf-05 | revise → pass | L3 / infectious-disease | 專科誤標（皮膚/眼科）改感染為主、腎臟與重症為輔；早期抗生素、通報與肺出血監測正確，複審通過。 | 衛生福利部疾病管制署（taiwan） |
| emergency-catalog-em-inf-18 | revise → pass | L3 / pediatrics | 專科改兒科為主（移除胸腔）；年齡範圍修正為新生兒；補 HSV 未排除時 acyclovir 評估，複審通過。 | 衛生福利部疾病管制署（taiwan） |
| emergency-catalog-em-med-06 | revise → pass | L3 / medication-safety | 鉛管僵硬、高燒、自律神經失調與停藥降溫正確；與血清素症候群鑑別（陣攣/反射）完整，複審通過。 | 衛生福利部草屯療養院（taiwan） |
| emergency-catalog-em-med-16 | revise → pass | L3 / medication-safety | 專科改用藥安全為主（移除腸胃）；難度 L2→L3（發燒性嗜中性球低下處置）；病毒感染與再生不良性貧血非 must-not-miss；立即停藥不可再挑戰正確，複審通過。 | 衛生福利部食品藥物管理署藥品仿單查詢平台（taiwan） |
| emergency-catalog-emerg-abd-gi-08 | revise → pass | L3 / gastroenterology | 難度 L2→L3（休克指數上升與復甦後胃鏡時機）；來源換目錄內 ACG 潰瘍出血指引，複審通過。 | American College of Gastroenterology（us） |
| emergency-catalog-emerg-abd-gi-20 | revise → pass | L1 / gastroenterology | 年齡範圍與成人生命徵象不一致已修正；細菌性食物中毒非 must-not-miss；補液與肥皂洗手/漂白水消毒正確，複審通過。 | 衛生福利部疾病管制署（taiwan） |
| emergency-catalog-foreign-body-airway-adult | revise → pass | L3 / emergency | L4 過度分級降 L3（典型氣道阻塞、單一決策軸）；來源錯置（會厭炎病例）換目錄內韓國 ACLS 氣道條目，屬相關而非異物專文，註記待強化；背拍/腹部推壓與支氣管鏡正確，複審通過。 | Korean Society of Emergency Medicine（korea）；相關來源待強化 |
| emergency-catalog-hypertensive-pulmonary-edema | revise → pass | L3 / cardiology | 專科改心臟為主；難度 L2→L3（極高血壓肺水腫受控降壓與正壓通氣）；補硝酸鹽禁忌確認，複審通過。 | 林口長庚醫院（taiwan） |
| emergency-catalog-meningococcal-sepsis | revise → pass | L3 / infectious-disease | L4 過度分級降 L3（典型紫斑休克）；來源換目錄內 CDC 腦膜炎雙球菌臨床指引；must-not-miss 標記校正；接觸者預防評估正確，複審通過。 | Centers for Disease Control and Prevention（us） |
| emergency-catalog-organophosphate-poisoning | revise → pass | L3 / emergency | 專科誤標（胸腔/眼科）改急診為主、重症與用藥安全為輔；除汙、atropine 以分泌物為滴定目標、oxime 與毒物中心評估正確，複審通過。 | 林口長庚紀念醫院臨床毒物科（taiwan） |
| emergency-catalog-postpartum-hemorrhage-atony | revise → pass | L3 / obstetrics-gynecology | 次專科神經誤標移除；生命徵象範圍修正；來源地區標示不當（WHO 標 eu）換目錄內 ACOG 產後出血；4T 評估與傳明酸時機正確，複審通過。 | American College of Obstetricians and Gynecologists（us） |
| emergency-catalog-severe-preeclampsia | revise → pass | L3 / obstetrics-gynecology | 次專科眼科/腸胃誤標移除；來源錯置（妊娠初期篩檢）換目錄內 ACOG 妊娠高血壓與子癲前症；降壓、硫酸鎂與生產時機正確，複審通過。 | American College of Obstetricians and Gynecologists（us） |
| emergency-catalog-tia-carotid | revise → pass | L2 / neurology | 難度 L1→L2（症狀恢復後的緊急病因評估與頸動脈處置決策）；補短期雙抗與再通時機評估，複審通過。 | National Clinical Guideline for Stroke（eu） |
| emergency-ppu-001 | revise → pass | L2 / surgery | 原型未補齊：處置去向/避免/追蹤/紅旗全面補齊，移除洩漏標記字樣，病史藥物登錄 NSAID，專科改外科為主，難度 L1→L2（腹膜炎＋休克的手術決策），複審通過。 | National Library of Medicine（us） |
| family-medicine-catalog-acute-otitis-media-child | revise → pass | L1 / pediatrics | 難度 L2→L1；幼兒生命徵象範圍修正；來源錯置（成人抗菌摘要）換目錄內韓國兒童中耳炎指引；抗生素或觀察 48–72 小時並回診正確，複審通過。 | Korean Academy of Medical Sciences（korea） |
| family-medicine-catalog-atopic-dermatitis-flare | revise → pass | L1 / dermatology | 來源為衛教索引頁，換目錄內台灣皮膚科醫學會異位性皮膚炎共識；疥瘡非 must-not-miss；保濕與外用抗發炎正確，複審通過。 | Taiwanese Dermatological Association（taiwan） |
| family-medicine-catalog-bpsd-sundowning | revise → pass | L2 / psychiatry | 難度 L3→L2；非藥物優先、疼痛便秘與抗膽鹼藥檢視、照顧者支持正確，複審通過。 | 衛生福利部國民健康署（taiwan） |
| family-medicine-catalog-cluster-headache | revise → pass | L2 / neurology | 難度 L3→L2；次專科眼科/耳鼻喉誤標移除；補口服 triptan 起效慢。來源為偏頭痛指引、非叢集性頭痛專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | Taiwan Headache Society（taiwan）；相關來源待強化 |
| family-medicine-catalog-dm-foot-ulcer | revise → pass | L3 / endocrinology | 次專科腸胃/神經誤標移除；補骨髓炎與深部感染升級門檻；減壓、血流、感染、血糖四軸正確。來源為糖尿病衛教傳單，目錄無糖尿病足專文，保留並註記待強化，複審通過。 | 國立臺灣大學醫學院附設醫院新竹臺大分院（taiwan）；相關來源待強化 |
| family-medicine-catalog-epistaxis-anterior | revise → pass | L1 / ent | 專科誤標（心臟）改耳鼻喉為主；難度 L2→L1；年齡範圍與中老年敘述一致化；前傾壓迫與不自行停抗血小板正確，複審通過。 | 臺北榮民總醫院（taiwan） |
| family-medicine-catalog-giant-cell-arteritis | revise → pass | L3 / rheumatology | 專科改風濕免疫為主、眼科為輔；來源錯置（慢性疼痛摘要）換目錄內美國風濕病學會條目，屬相關而非 GCA 專文，註記待強化；疑似即給類固醇不等切片正確，複審通過。 | American College of Rheumatology（us）；相關來源待強化 |
| family-medicine-catalog-hf-iron-deficiency | revise → pass | L2 / cardiology | 來源地區誤標（ESC 標 us）修正為 eu；ferritin/TSAT 判讀與靜脈鐵評估、出血原因搜尋正確，複審通過。 | European Society of Cardiology guideline update (PMC)（eu） |
| family-medicine-catalog-htn-resistant | revise → pass | L2 / cardiology | 難度 L3→L2；來源地區誤標（NICE 標 us）修正為 eu；補頑固性定義須含利尿劑；假性頑固因素先排除正確，複審通過。 | National Institute for Health and Care Excellence（eu） |
| family-medicine-catalog-kid-ckd-stage3a-new | revise → pass | L1 / nephrology | 來源為護腎知識索引頁，換目錄內 2025 台灣 CKD 基層照護共識；慢性性確認與 UACR 分期正確，複審通過。 | Taiwan Society of Nephrology / PubMed（taiwan） |
| family-medicine-catalog-major-depression | revise → pass | L2 / psychiatry | 自殺風險結構評估、安全計畫與躁期篩檢正確；來源直接對應，複審通過。 | 衛生福利部金門醫院（taiwan） |
| family-medicine-catalog-obesity-glp1-counseling | revise → pass | L2 / endocrinology | 專科誤標（心臟）改內分泌為主；來源過舊且地區不符（2013 Cook Islands 標 eu）換目錄內日本糖尿病學會藥物治療共識，屬相關而非減重專文，註記待強化；補台灣仿單核對，複審通過。 | Japan Diabetes Society（japan）；相關來源待強化 |
| family-medicine-catalog-pain-chronic-low-back-nonspecific | revise → pass | L1 / family-medicine | 專科改家醫為主；椎間盤突出與發炎性脊椎炎非 must-not-miss（馬尾症候群紅旗已於 redFlags 呈現）；無紅旗不常規 MRI、保持活動正確，複審通過。 | 臺北榮民總醫院（taiwan） |
| family-medicine-catalog-peptic-ulcer-hpylori | revise → pass | L3 / gastroenterology | 難度 L2→L3（黑便貧血的出血風險分層與除菌決策）；來源為醫療科技評估報告，換目錄內日本消化性潰瘍指引；除菌後確認根除正確，複審通過。 | Japanese Society of Gastroenterology（japan） |
| family-medicine-catalog-ptsd | revise → pass | L2 / psychiatry | 難度 L3→L2；憂鬱症非 must-not-miss（自殺篩檢已呈現）；創傷聚焦治療優先正確。來源為 WHO mhGAP 新聞稿、非 PTSD 專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | World Health Organization（eu）；相關來源待強化 |
| family-medicine-catalog-resp-copd-exacerbation | revise → pass | L3 / pulmonology | L4 過度分級降 L3（典型感染誘發惡化）；補氧療目標範圍；類固醇與抗生素依膿痰嚴重度正確，複審通過。 | 衛生福利部國民健康署／台灣胸腔暨重症加護醫學會（taiwan） |
| family-medicine-catalog-screening-breast-mammo | revise → pass | L1 / family-medicine | 專科改家醫為主；難度 L2→L1；召回非癌症、診斷影像與必要切片、焦慮支持正確。來源為篩檢推動新聞、非召回處置專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | 衛生福利部朴子醫院（taiwan）；相關來源待強化 |
| family-medicine-catalog-thy-amiodarone-induced | revise → pass | L2 / endocrinology | L4 過度分級降 L2（低下方向處置明確）；專科改內分泌為主；不停胺碘酮下補充 levothyroxine 與雙專科共照正確，複審通過。 | 國立臺灣大學醫學院附設醫院（taiwan） |
| family-medicine-catalog-trichomoniasis | revise → pass | L2 / obstetrics-gynecology | 次專科皮膚誤標移除；補禁慾期間與 3 個月複檢；伴侶同步治療正確。來源為 WHO STI 概覽（地區標示 eu 不精確），目錄無滴蟲專文，保留並註記待強化，複審通過。 | World Health Organization（eu）；相關來源待強化 |
| family-medicine-catalog-zoster-vaccine | revise → pass | L1 / family-medicine | 難度 L2→L1；曾發作仍可接種、非急性期、完成兩劑正確；補台灣資格與仿單核對。來源為醫師部落格，目錄無帶狀疱疹疫苗專文，保留並註記待強化，複審通過。 | 義大醫院家庭暨社區醫學部陳昱彰醫師（taiwan）；相關來源待強化 |
| inpatient-catalog-allopurinol-ten | revise → pass | L3 / dermatology | 專科改皮膚為主（移除風濕）；難度 L2→L3（表皮剝落 >30% 與多器官支持）；補嚴重度評估與 HLA 判讀限制。來源為抗癲癇藥嚴重皮膚反應專文、非 allopurinol 專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | 藥學雜誌（taiwan）；相關來源待強化 |
| inpatient-catalog-atn-aki-sepsis | revise → pass | L3 / nephrology | 專科改腎臟為主（移除外科）；難度 L2→L3（透析適應症決策）；來源換目錄內日本 AKI 指引；泥棕色圓柱與 FENa 判讀正確，複審通過。 | Japanese Society of Nephrology and collaborating societies（japan） |
| inpatient-catalog-cdiff-colitis-postop | revise → pass | L2 / infectious-disease | 專科改感染為主（移除血液腫瘤）；難度 L1→L2（重症進展監測）；補孢子與手部衛生原則，複審通過。 | 衛生福利部疾病管制署/感染控制雜誌（taiwan） |
| inpatient-catalog-contrast-aki | revise → pass | L2 / nephrology | 專科改腎臟為主（移除神經）；難度 L1→L2；來源錯置（不良反應通報辦法）換目錄內日本 AKI 指引；顯影劑相關 AKI 須同時評估低血壓與腎毒藥等共因，敘述已呈現，複審通過。 | Japanese Society of Nephrology and collaborating societies（japan） |
| inpatient-catalog-delirium-dementia-superimposed | revise → pass | L2 / neurology | 難度 L1→L2（基線比對與誘因搜尋）；次專科補精神與家醫；不歸因失智進展、避免約束與抗膽鹼藥正確，複審通過。 | 高雄醫學大學附設中和紀念醫院（taiwan） |
| inpatient-catalog-dvt-postop-leg | revise → pass | L2 / surgery | 難度 L1→L2（術後抗凝與傷口出血平衡）；D-dimer 判讀修正為術後特異度低；Homans 不可靠已呈現，複審通過。 | 中國醫藥大學附設醫院（taiwan） |
| inpatient-catalog-fall-hypoglycemia | revise → pass | L1 / endocrinology | 次專科神經/腸胃誤標移除；來源為防跌衛教、非低血糖專文，換目錄內 ADA 住院糖尿病照護標準；補糖途徑依意識吞嚥與復發監測正確，複審通過。 | American Diabetes Association（us） |
| inpatient-catalog-hd-access-infection | revise → pass | L3 / infectious-disease | 來源錯置（感染監測定義）換目錄內韓國血液透析指引，屬相關而非通路感染專文，註記待強化；金黃色葡萄球菌菌血症須評估心內膜炎與通路移除，敘述已呈現，複審通過。 | Korean Society of Nephrology（korea）；相關來源待強化 |
| inpatient-catalog-hypernatremia-dehydration | revise → pass | L2 / nephrology | 專科誤標（神經）改腎臟為主；難度 L1→L2（矯正速度決策）；補每日下降上限，複審通過。 | 財團法人陳萬裕教授學術基金會（taiwan） |
| inpatient-catalog-insulin-hypoglycemia-npo | revise → pass | L1 / medication-safety | 次專科腸胃誤標移除；來源錯置（不良反應通報辦法）換目錄內 ADA 住院糖尿病照護標準；長效胰島素復發監測與禁食醫囑修正正確，複審通過。 | American Diabetes Association（us） |
| inpatient-catalog-metabolic-alkalosis-vomiting | revise → pass | L2 / nephrology | 難度 L1→L2（低尿氯判讀與補氯補鉀鎂）；次專科內分泌/神經誤標移除；來源地區誤標（SUNY 教材標 eu）修正為 us，複審通過。 | Lumen Learning（us） |
| inpatient-catalog-nsaid-aki-gi-bleed | revise → pass | L3 / medication-safety | 難度 L2→L3（腎損傷與出血雙器官交互作用）；來源過泛（WHO 用藥安全課程）換目錄內 ACG 潰瘍出血指引；三重打擊與停藥原則正確，複審通過。 | American College of Gastroenterology（us） |
| inpatient-catalog-pe-submassive | revise → pass | L3 / pulmonology | 中高風險分層（右心負荷＋生物標記、血壓穩定）與抗凝、惡化時再灌注評估正確；與術後肺栓塞案決策點不同（本案為風險分層，彼案為術後出血平衡），複審通過。 | American College of Cardiology（us） |
| inpatient-catalog-pneumothorax-central-line | revise → pass | L3 / pulmonology | 次專科心臟誤標移除；來源錯置（感染監測定義）換目錄內 NHLBI 氣胸條目；張力性徵象先減壓不等影像正確，複審通過。 | National Heart, Lung, and Blood Institute（us） |
| inpatient-catalog-postop-stemi | revise → pass | L4 / cardiology | 難度 L3→L4 成立（術後再灌流與抗血栓出血衝突的高風險決策）；來源為 2013 年舊指引，換目錄內 ACC/AHA 急性冠心症指引條目，複審通過。 | American College of Cardiology（us） |
| inpatient-catalog-pulmonary-embolism-postop | revise → pass | L3 / pulmonology | 專科改胸腔為主；來源為 NICE 指引清單頁，換目錄內 ASH 靜脈血栓條目，屬相關而非 PE 治療專文，註記待強化；抗凝與手術出血平衡正確；與中高風險 PE 案決策點不同，複審通過。 | American Society of Hematology（us）；相關來源待強化 |
| inpatient-catalog-sepsis-pneumonia-hypotension | revise → pass | L3 / infectious-disease | 難度 L2→L3（低血壓敗血症復甦）；心衰肺水腫列 must-not-miss；來源錯置（感染監測報告）換目錄內日本敗血症指引，複審通過。 | Japanese Society of Intensive Care Medicine / Japanese Association for Acute Medicine（japan） |
| inpatient-catalog-stroke-af-inpatient | revise → pass | L3 / neurology | L4 過度分級降 L3（典型大血管阻塞與時窗決策）；專科改神經為主；來源過泛（抗凝居家照護）換目錄內台灣急性缺血中風指引；抗凝時機後續規劃正確，複審通過。 | Taiwan Stroke Society and Taiwan Society of Emergency Medicine（taiwan） |
| inpatient-catalog-ugib-ulcer-nsaid | revise → pass | L2 / gastroenterology | 胃癌出血列 must-not-miss、鐵劑黑便非 must-not-miss；抗血小板暫停與恢復與心臟科共同評估正確；與急診潰瘍出血案決策點不同（本案為住院長者抗血小板平衡），複審通過。 | 臺北榮民總醫院臺東分院（taiwan） |
| inpatient-catalog-wernicke-thiamine-deficiency | revise → pass | L3 / neurology | L4 過度分級降 L3（典型三徵象與葡萄糖誘發）；thiamine 不等待 MRI、補鎂正確。來源為重症營養共識、非 Wernicke 專文，目錄無直接對應條目，保留並註記待強化，複審通過。 | 中華民國重症醫學會與台灣靜脈暨腸道營養醫學會（taiwan）；相關來源待強化 |
