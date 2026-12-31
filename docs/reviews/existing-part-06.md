# Existing Part 06 — Independent AI Expert Review

- 清單：`data/expansion/existing-review-06.json`（60 例：emergency 20、family-medicine 20、inpatient 20）
- 審核日期：2026-12-31
- 審核者：AI expert reviewer（`clinical_expert_reviewer` skill）。**此為 AI 專家審核，非真人醫師人工醫學審核。**
- 方法：逐案核對主訴/病史/理學/生命徵象一致性、診斷線索與 must-not-miss 鑑別、檢查選擇與判讀、立即處置/避免/會診/disposition/追蹤/red flags、來源與診斷直接對應（限台灣、歐盟、日本、韓國、美國）、難度 L1–L4 與專科正確性。高風險病例（休克、氣道、腦中風、心肌梗塞鑑別、敗血症、產科急症、兒童重症、藥物毒性）以對應專科視角複審；不確定處查證允許地區指引/專文（例：台灣癲癇駕照需最近 2 年以上未發作證明）。
- 結論彙總：初審 **revise 60 / pass 0 / reject 0**（系統性問題為來源錯置或過泛、專科誤標、難度灌水或低估、mustNotMiss 漏標，及 1 例原型未補齊）；修正後逐案複審 **pass 60 / revise 0 / reject 0**，全數標記 `ai-expert-reviewed`。
- 難度修正後分布：L1 11、L2 26、L3 22、L4 1（腫瘤溶解症候群，多重電解質異常與透析決策，L4 成立；連枷胸、大量血胸、張力性氣胸、感染性流產、造口壞死等典型危急表現由 L4 降 L3）。
- 已知弱點揭露：`inpatient-catalog-infected-hematoma` 與 `inpatient-catalog-stoma-necrosis` 未找到允許地區內直接對應的權威專文，保留台灣醫院傷口/手術照護來源並以臨床原則補強（引流、抗凝重啟、壞死深度評估）；建議後續以專科學會指引再強化。`family-medicine-catalog-lipid-statin-muscle-pain` 來源為 MSD 評論，直接對應肌肉症狀評估但證據等級較低，處置已以 CK 門檻與再挑戰原則補強。

| Case ID | Decision | Difficulty / Specialty（修正後） | 主要問題與必須修正（初審 revise → 已修正） | 來源判斷（修正後） |
|---|---|---|---|---|
| emergency-catalog-acute-compartment-syndrome | revise → pass | L2 / orthopedics | 來源錯置（筋膜解剖）已替換為急性腔室症候群專文；臨床圖像與筋膜切開時機正確，複審通過。 | StatPearls / NCBI Bookshelf（us） |
| emergency-catalog-alkali-eye-burn | revise → pass | L2 / ophthalmology | 酸性灼傷非 must-not-miss 鑑別已更正；沖洗優先與 pH 確認正確，複審通過。 | 長庚醫療財團法人（taiwan） |
| emergency-catalog-boerhaave-esophageal-rupture | revise → pass | L3 / gastroenterology | 專科誤標（胸腔）與過泛 EPA 來源已修正，難度 L2→L3（敗血症＋致命胸痛鑑別），補 IV PPI 與造影安全註記，複審通過。 | Cleveland Clinic（us） |
| emergency-catalog-child-nonaccidental-trauma | revise → pass | L3 / pediatrics | 年齡範圍與「尚未翻身」不一致已修正，難度 L2→L3（顱內傷＋兒童保護決策），複審通過。 | 馬偕紀念醫院（taiwan） |
| emergency-catalog-em-gu-endo-002 | revise → pass | L2 / endocrinology | 來源錯置（糖尿病飲食）已替換，難度 L1→L2，中風列 must-not-miss，補胰島素前鉀離子門檻，複審通過。 | MSD Manual Professional Edition（us） |
| emergency-catalog-em-gu-endo-015 | revise → pass | L2 / urology | 次專科過度標記已清除，難度 L1→L2（時間敏感手術決策），副睪炎非 must-not-miss，複審通過。 | 馬偕紀念醫院（taiwan） |
| emergency-catalog-em-inf-04 | revise → pass | L2 / infectious-disease | 專科誤標（神經）改感染科，難度 L1→L2，補 doxycycline 孕期評估，複審通過。 | 臺北榮民總醫院護理部健康e點通（taiwan） |
| emergency-catalog-em-inf-17 | revise → pass | L2 / infectious-disease | 次專科誤標（精神科）已移除，難度 L1→L2（高齡敗血症），接觸者預防限特定高風險對象已註明，複審通過。 | 衛生福利部疾病管制署（taiwan） |
| emergency-catalog-em-med-05 | revise → pass | L2 / medication-safety | 氣道優先、停藥註記與抗組織胺/類固醇不可靠已正確呈現；補無法排除過敏性休克時腎上腺素原則，複審通過。 | 衛生福利部食品藥物管理署藥品仿單查詢平台（taiwan） |
| emergency-catalog-em-med-15 | revise → pass | L2 / medication-safety | 難度 L1→L2（停藥與再引入決策），補嚴重肝損傷勿再挑戰 pyrazinamide 原則，複審通過。 | 衛生福利部疾病管制署（taiwan） |
| emergency-catalog-emerg-abd-gi-07 | revise → pass | L3 / gastroenterology | 難度 L2→L3（DKA 重疊與降 TG 決策），複審通過。 | 藥學雜誌／台灣藥學會（taiwan） |
| emergency-catalog-emerg-abd-gi-19 | revise → pass | L2 / gastroenterology | 病史糖尿病未登錄於背景已補，難度 L1→L2（敗血症與轉移性感染監測），複審通過。 | 新竹臺大分院（taiwan） |
| emergency-catalog-flail-chest-pulmonary-contusion | revise → pass | L3 / critical-care | L4 過度分級降 L3，專科改重症/胸腔，來源換連枷胸專文，補正壓通氣前排除氣血胸，複審通過。 | MSD Manual Professional Edition（us） |
| emergency-catalog-hypertensive-emergency-encephalopathy | revise → pass | L3 / cardiology | 難度 L2→L3（多標的器官損傷受控降壓），補 PRES 重疊與 MRI 角色，複審通過。 | 長庚醫院（taiwan） |
| emergency-catalog-massive-hemothorax | revise → pass | L3 / surgery | L4 過度分級降 L3，專科改外科/重症，複審通過。 | 內政部消防署（taiwan） |
| emergency-catalog-orbital-cellulitis | revise → pass | L3 / ophthalmology | 專科改眼科為主，過泛耳鼻喉衛教索引來源換眼眶蜂窩性組織炎專文，補 RAPD 與 MRSA 風險評估，複審通過。 | MSD Manual Professional Edition（us） |
| emergency-catalog-postictal-vs-stroke | revise → pass | L3 / neurology | 來源換 Todd 麻痺專文，溶栓決策註明不可僅因抽搐史排除、缺損持續需 MRI，複審通過。 | Journal of Clinical Neurology / PMC（korea） |
| emergency-catalog-septic-abortion | revise → pass | L3 / obstetrics-gynecology | L4 過度分級降 L3，專科改婦產為主（移除腸胃），來源換感染性流產處置專文，補 Rh(D)/破傷風/DIC 評估，複審通過。 | Medscape（us） |
| emergency-catalog-tension-pneumothorax | revise → pass | L3 / emergency | L4 過度分級降 L3，專科改急診為主（移除心臟），複審通過。 | 臺北榮民總醫院胸腔外科（taiwan） |
| emergency-pneumothorax-001 | revise → pass | L1 / pulmonology | 原型未補齊：處置去向/避免/追蹤/紅旗、無關檢查與原型判讀字樣、鑑別 must-not-miss 全面修正，複審通過。 | National Heart, Lung, and Blood Institute（us） |
| family-medicine-catalog-acute-hiv-seroconversion | revise → pass | L3 / infectious-disease | 過泛 WHO STI 來源換 CDC HIV 檢驗，次專科誤標移除，EBV 非 must-not-miss，補確認檢驗演算法與通報，複審通過。 | U.S. Centers for Disease Control and Prevention（us） |
| family-medicine-catalog-asymptomatic-bacteriuria-pregnancy | revise → pass | L1 / obstetrics-gynecology | 難度 L2→L1，補依孕週選藥（避免近足月 nitrofurantoin 等）原則，複審通過。 | 台灣泌尿科醫學會／臺北榮民總醫院（taiwan） |
| family-medicine-catalog-bppv | revise → pass | L1 / neurology | 商業衛教來源換 BPPV 專文，維生素 D 不常規補充已修正，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-chronic-constipation | revise → pass | L1 / gastroenterology | 過泛胃腸疾病索引來源換便秘專文，補糞便嵌塞處置與台灣大腸癌篩檢，複審通過。 | MSD Manual Consumer Version（us） |
| family-medicine-catalog-dm-dkd-early | revise → pass | L2 / endocrinology | 來源連結日期異常已換 KDIGO CKD 指引摘要，補 SGLT2 生病日原則，複審通過。 | KDIGO / American Journal of Health-System Pharmacy (PMC)（us） |
| family-medicine-catalog-epilepsy-followup | revise → pass | L2 / neurology | 來源換台灣公路局癲癇駕照 Q&A，明確半年未發作不足：機車/普通小型車需最近 2 年以上未發作證明、每 2 年換照，難度 L3→L2，複審通過。 | 交通部公路局（taiwan） |
| family-medicine-catalog-gerd-typical | revise → pass | L1 / gastroenterology | 典型逆流與心絞痛紅旗區分正確，來源 NICE 對應，複審通過。 | National Institute for Health and Care Excellence (NICE)（eu） |
| family-medicine-catalog-hf-hfref-new | revise → pass | L2 / cardiology | 專科誤標（胸腔）改心臟，補缺鐵治療與 ICD 轉介時機評估，複審通過。 | 林口長庚紀念醫院（taiwan） |
| family-medicine-catalog-htn-primary-aldosteronism | revise → pass | L3 / endocrinology | 次專科誤標（神經）移除，補確認試驗與腎上腺靜脈採血分型原則，複審通過。 | Taiwan Society of Cardiology / Taiwan Hypertension Society (via Chang Gung University)（taiwan） |
| family-medicine-catalog-kid-ckd-anemia-mineral | revise → pass | L3 / nephrology | 專科誤標（內分泌）改腎臟，補 ESA 不追求血紅素正常化原則，複審通過。 | KDIGO / American Journal of Health-System Pharmacy (PMC)（us） |
| family-medicine-catalog-lipid-statin-muscle-pain | revise → pass | L2 / endocrinology | 來源錯置（血脂衛教上架新聞）換 statin 肌肉症狀專文，次專科誤標移除，補 CK 停藥門檻，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-obesity-drug-induced | revise → pass | L2 / endocrinology | 過舊且地區不符來源（2013 Cook Islands）換抗精神病藥代謝副作用專文，甲低非 must-not-miss，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-overactive-bladder | revise → pass | L1 / urology | 過泛泌尿常見病症索引來源換尿失禁/OAB 專文，難度 L2→L1，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-pelvic-inflammatory-disease | revise → pass | L2 / obstetrics-gynecology | 來源錯置（乳酸菌）換 CDC PID 指引，難度 L3→L2，補 IUD 不常規移除與 3 個月再篩檢，複審通過。 | U.S. Centers for Disease Control and Prevention（us） |
| family-medicine-catalog-psoriasis-plaque | revise → pass | L2 / dermatology | 過泛衛教單張索引來源換乾癬專文，體癬非 must-not-miss，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-resp-chronic-cough-gerd-acei | revise → pass | L2 / family-medicine | 來源錯置（肺阻塞手冊）換台灣慢性咳嗽專文，難度 L3→L2，次專科補胸腔，複審通過。 | 臺中榮民總醫院灣橋分院（taiwan） |
| family-medicine-catalog-schizophrenia-early | revise → pass | L2 / psychiatry | 來源過泛（自殺防治手冊）換思覺失調症專文，難度 L3→L2，補用藥前代謝基準，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-tension-headache | revise → pass | L1 / neurology | 來源錯置（偏頭痛指引）換緊張型頭痛專文，偏頭痛非 must-not-miss，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-tinea-pedis | revise → pass | L1 / dermatology | 過泛皮膚科衛教索引來源換足癬專文，複審通過。 | MSD Manual Professional Edition（us） |
| family-medicine-catalog-vulvovaginal-candidiasis | revise → pass | L1 / obstetrics-gynecology | 來源錯置（乳酸菌）換 CDC VVC 指引，複發定義明確化，複審通過。 | U.S. Centers for Disease Control and Prevention（us） |
| inpatient-catalog-allergic-transfusion-urticaria | revise → pass | L1 / hematology-oncology | 來源地區不符（印度期刊標 us）換輸血併發症專文，專科改血液，修正全身蕁麻疹不可續輸同一袋，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-atelectasis-postop | revise → pass | L1 / surgery | 補術後早期低燒不可單歸因肺擴張不全，複審通過。 | 三軍總醫院（taiwan） |
| inpatient-catalog-cauti | revise → pass | L2 / infectious-disease | 難度 L1→L2（發燒來源歸因），補膿尿/混濁尿不可單獨診斷，複審通過。 | 衛生福利部疾病管制署（taiwan） |
| inpatient-catalog-complete-heart-block-postop | revise → pass | L3 / cardiology | 專科改心臟，過泛學會指引索引來源換 AV block 專文，難度 L2→L3，補橋接治療，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-delirium-anticholinergic | revise → pass | L2 / medication-safety | 專科改用藥安全，難度 L1→L2，補 physostigmine 限制，複審通過。 | 義大醫院（taiwan） |
| inpatient-catalog-duodenal-stump-leak | revise → pass | L3 / surgery | 來源錯置（胰十二指腸手術說明）換胃切除後十二指腸殘端瘻管系統性回顧，複審通過。 | World Journal of Gastroenterology / PubMed（eu） |
| inpatient-catalog-fall-hip-fracture | revise → pass | L2 / orthopedics | 過泛防跌來源換髖部骨折專文，難度 L1→L2，補區域阻斷與手術時機，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-gi-bleed-stress-ulcer | revise → pass | L3 / critical-care | 來源錯置（敗血症指引整理）換糜爛性/壓力性胃炎專文，次專科誤標（耳鼻喉）移除，補限制性輸血原則，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-hyperkalemia-aki | revise → pass | L3 / nephrology | 次專科誤標（神經）改心臟，補鈣劑適應症限心電圖變化，複審通過。 | 臺大醫院（taiwan） |
| inpatient-catalog-infected-hematoma | revise → pass | L2 / surgery | 專科改外科，難度 L1→L2（引流與抗凝重啟平衡），複審通過。 | 中國醫藥大學附設醫院（taiwan） |
| inpatient-catalog-metabolic-acidosis-lactic | revise → pass | L3 / critical-care | 專科誤標（用藥安全）改重症，過泛教科書來源換乳酸性酸中毒專文，補碳酸氫鹽門檻，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-ng-tube-lung-misplacement | revise → pass | L2 / pulmonology | 難度 L3→L2，次專科誤標（耳鼻喉）改重症，補可靠確認方法，複審通過。 | Resuscitation & Intensive Care Medicine（taiwan） |
| inpatient-catalog-pd-peritonitis | revise → pass | L2 / nephrology | 次專科誤標（腸胃）移除，補透析液細胞計數門檻與難治性腹膜炎拔管時機，複審通過。 | 義大醫院（taiwan） |
| inpatient-catalog-pneumonia-hypoxemia | revise → pass | L3 / critical-care | 來源錯置（新冠處置指引）換社區型肺炎嚴重度評估，補重症肺炎與類固醇專科評估，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-postop-ileus | revise → pass | L2 / surgery | 來源錯置（脊椎 ERAS）換腸麻痺專文，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-pulmonary-edema-failure | revise → pass | L3 / cardiology | 來源錯置（肺炎衛教）換肺水腫專文，專科改心臟，難度 L2→L3，補硝酸鹽禁忌，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-sepsis-cholangitis | revise → pass | L3 / gastroenterology | 來源錯置（新冠指引）換膽管炎專文，專科改腸胃（移除眼科），難度 L2→L3，膽囊炎列 must-not-miss，複審通過。 | MSD Manual Professional Edition（us） |
| inpatient-catalog-stoma-necrosis | revise → pass | L3 / surgery | L4 過度分級降 L3，補壞死深度（筋膜下）決定緊急修訂，複審通過。 | 臺北市立萬芳醫院（taiwan） |
| inpatient-catalog-tumor-lysis-syndrome | revise → pass | L4 / nephrology | 次專科誤標（神經）移除，補 rasburicase 前 G6PD 與補鈣限制，L4 複雜代謝交互作用成立，複審通過。 | 衛生福利部食品藥物管理署藥品仿單查詢（taiwan） |
| inpatient-catalog-warfarin-bleed-interaction | revise → pass | L2 / medication-safety | 來源錯置（肝素仿單）換 warfarin FDA 仿單，次專科誤標（腎臟）改血液，複審通過。 | U.S. Food and Drug Administration（us） |
