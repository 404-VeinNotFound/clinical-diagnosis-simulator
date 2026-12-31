# Existing cases AI expert review — part 08

- 審核日期：2026-12-31
- 審核者：AI expert reviewer（`clinical_expert_reviewer` skill，30 年以上臨床與醫學教育經驗視角）；**不是真人醫師，未宣稱人工醫學審核**。
- 範圍：`data/expansion/existing-review-08.json` 所列 60 案（急診 20、家醫／門診 20、住院併發症 20），逐案審核主訴/病史/理學/生命徵象一致性、診斷線索、must-not-miss 鑑別、診斷洩漏、檢查判讀、處置安全、來源對應與地區（台灣/歐盟/日本/韓國/美國）、難度 L1–L4、專科標記與重複決策點。高風險案（中風、過敏性休克、敗血症、產後精神病、腦疝、腸繫膜缺血、PE、曲張出血、L4）以對應專科視角複審。
- 結論彙總：初審 pass 18、revise 42、reject 0。revise 案已逐項修正並複審，複審後 60 案全數 pass，狀態標記 `ai-expert-reviewed`（`review.reviewers` 誠實標示 AI、非真人），`src/case-manifest.json` 對應條目同步更新。
- 難度校準採同情境內互換，part 08 各情境 L1–L4 分布不變（急診 5/10/5/0、家醫 5/6/7/2、住院 9/5/4/2），不破壞既有配額。
- 重複診斷檢查：曲張出血（急診復甦 vs 住院氣道/腦病變）、尿滯留（BPH 急診 vs 阻塞性 AKI vs 麻醉後）、過敏性休克（兒童食物 vs 住院 beta-lactam）、COPD（新診斷 vs 高碳酸衰竭）、SSI（深部敗血症 vs 表淺）、譫妄（低血鈉 vs 感染低活動型）決策點皆不同，保留。
- 來源判斷分級：「直接對應」為診斷專屬指引/衛教；「相關」為同主題但較泛用文件，已確認地區合規且內容支持診斷方向，後續來源強化批次可再升級。錯置/鏡像/含 token 來源已全數替換並查證（見下表）。
- 驗證：60 案逐案通過 `data/schema/case.schema.json`（ajv）驗證；全庫 `npm run validate:cases` 另有 2 案 b01p07 批次 schema 錯誤，非本 part 範圍，未更動。

| Case id | Decision（初審→複審） | Difficulty / Specialty（修正後） | 主要問題與必須修正事項 | 來源判斷 |
| --- | --- | --- | --- | --- |
| emergency-catalog-acute-ischemic-stroke-posterior | revise→pass | L3 / neurology | L2→L3（後循環 mimic、交叉徵象、溶栓決策）；鑑別由套版改為逐項支持/反對證據 | 台灣中風指引，直接對應 |
| emergency-catalog-anaphylaxis-food-child | revise→pass | L2 / pediatrics | 專科 dermatology→pediatrics（次專科 critical-care/emergency）；L3→L2（多系統典型表現）；鑑別逐項具體化 | 台灣急診醫學會兒童過敏性休克，直接對應 |
| emergency-catalog-bronchiolitis-rsv | revise→pass | L1 / pediatrics | SpO2 96–99 與「血氧偏低」矛盾→90–95；移除不相關次專科 ent | 國健署兒童呼吸道疾病，相關 |
| emergency-catalog-chronic-subdural-elderly | revise→pass | L3 / neurology | 來源為泛用頭傷照護→換馬偕慢性硬腦膜下出血衛教 | 替換後直接對應 |
| emergency-catalog-em-gu-endo-006 | revise→pass | L2 / endocrinology | 敘述為年輕男性但 sex=any→male | 中國醫甲狀腺毒性週期性麻痺，直接對應 |
| emergency-catalog-em-gu-endo-017 | pass | L1 / urology | —（藥物為誘因、與 BPH 阻塞並存，解說已交代） | 中國醫攝護腺肥大，直接對應 |
| emergency-catalog-em-inf-07 | revise→pass | L2 / pulmonology | background/medications 空白與病史糖尿病/慢性肺病矛盾→補齊 | 疾管署公費流感抗病毒條件，相關 |
| emergency-catalog-em-inf-19 | revise→pass | L2 / infectious-disease | 專科 neurology（頭痛關鍵字誤判）→infectious-disease | 疾管署 Q 熱指引，直接對應 |
| emergency-catalog-em-med-07 | pass | L3 / medication-safety | —（陣攣/反射亢進與 NMS 鑑別正確） | 台灣家醫學會血清素症候群，直接對應 |
| emergency-catalog-em-med-18 | revise→pass | L2 / medication-safety | 「新增抗生素」未指明→具體化為 TMP-SMX 交互作用 | 藥學雜誌 warfarin/INR，直接對應 |
| emergency-catalog-emerg-abd-gi-09 | pass | L2 / gastroenterology | —（與住院版曲張出血決策點不同：急診復甦/結紮 vs 住院氣道/腦病變） | 中國醫食道靜脈曲張出血，直接對應 |
| emergency-catalog-emerg-abd-gi-21 | revise→pass | L3 / emergency | 來源為 cochat.ai 鏡像→換 WSES 指引 Springer 原文 | 替換後直接對應（EU） |
| emergency-catalog-guillain-barre-autonomic | revise→pass | L2 / neurology | 來源為泛用 EPAs 文件→換藥學雜誌 GBS 治療；移除 gastroenterology 次專科 | 替換後直接對應 |
| emergency-catalog-hypoglycemia-mimic-stroke | pass | L1 / endocrinology | — | 澎湖醫院低血糖，相關 |
| emergency-catalog-migraine-hemiplegic-mimic | pass | L2 / neurology | —（先排除中風前提正確） | 台灣頭痛學會偏頭痛準則，相關 |
| emergency-catalog-panic-attack-mimic | pass | L1 / psychiatry | —（先排除心肺危險病因） | 臺中榮總精神疾病衛教，相關 |
| emergency-catalog-postpartum-psychosis | revise→pass | L2 / psychiatry | 來源 WHO 自殺防治頁錯置→換 NHS England 圍產期精神急症路徑；檢查補尿蛋白排除子癲前症 | 替換後直接對應（EU/UK） |
| emergency-catalog-splenic-rupture-delayed | revise→pass | L2 / surgery | 專科 gastroenterology→surgery（創傷） | 消防署 EMT 創傷評估，相關 |
| emergency-catalog-traumatic-brain-herniation | pass | L3 / emergency | —（Cushing/瞳孔/姿勢一致，降腦壓與神外同步） | 澎湖醫院頭部外傷照護，相關 |
| emergency-pyelonephritis-001 | revise→pass | L1 / urology | 原型殘留全修：標題洩漏診斷、檢查判讀「原型標記」、disposition 佔位、avoid/followUp 空、redFlags 複製 keyClues、鑑別不相關→重寫鑑別（阻塞感染/闌尾炎/骨盆腔發炎/敗血症）、檢查（培養/乳酸/妊娠檢測）、處置與追蹤 | NIDDK 腎盂腎炎，直接對應（US） |
| family-medicine-catalog-acute-prostatitis | revise→pass | L2 / urology | L3→L2（典型發燒會陰痛+攝護腺壓痛） | 台灣泌尿科醫學會 UTI 手冊，相關 |
| family-medicine-catalog-autism-early | revise→pass | L3 / pediatrics | 來源為家內受虐兒新聞錯置→換 Colorado 州政府 ASD 頁 | 替換後直接對應（US） |
| family-medicine-catalog-cap-typical-older | revise→pass | L2 / infectious-disease | L3→L2（典型 CAP）；來源含 auth token 簡報→換台灣肺炎診治指引 | 替換後直接對應 |
| family-medicine-catalog-common-cold-adult | revise→pass | L1 / family-medicine | 專科 ent→family-medicine | 北榮臺東分院上呼吸道感染，相關 |
| family-medicine-catalog-dm-gestational-history | revise→pass | L1 / endocrinology | 診斷名與檢查結果（糖尿病前期）不一致→改名妊娠糖尿病後糖尿病前期追蹤 | 國健署健康檢查/代謝症候群，相關 |
| family-medicine-catalog-essential-tremor | revise→pass | L1 / neurology | 來源為巴金森照護（僅鑑別）→換原發性顫抖專文 | 替換後直接對應 |
| family-medicine-catalog-gonorrhea-urethritis | revise→pass | L3 / infectious-disease | L2→L3（抗藥性/培養/咽喉暴露/伴侶處理）；sex any→male 與檢查一致 | 台灣梅毒及淋病指引，直接對應 |
| family-medicine-catalog-hf-medication-titration-hypotension | revise→pass | L4 / cardiology | L3→L4（GDMT 上調與低血壓/容量/多藥衝突的取捨決策） | 長庚心臟衰竭指引，直接對應 |
| family-medicine-catalog-htn-white-coat | revise→pass | L2 / cardiology | L1→L2（722/ABPM 判讀與標的器官評估） | 台灣高血壓指引，直接對應 |
| family-medicine-catalog-kid-hematuria-glomerular | pass | L3 / nephrology | — | 台灣腎臟醫學會護腎知識，相關 |
| family-medicine-catalog-mci | pass | L2 / family-medicine | —（功能保留與失智區分正確） | 八里療養院失智篩檢，相關 |
| family-medicine-catalog-obesity-masld | revise→pass | L3 / endocrinology | L2→L3（FIB-4 分層、酒精貢獻區分） | 國健署肥胖指引，相關 |
| family-medicine-catalog-pain-fibromyalgia | revise→pass | L3 / rheumatology | 來源 NICE 下背痛錯置→換 2021 台灣纖維肌痛症臨床處置指引 | 替換後直接對應 |
| family-medicine-catalog-pertussis-infant-contact | revise→pass | L4 / pediatrics | L3→L4（2 月嬰兒呼吸暫停風險、通報/接觸預防決策） | 疾管署百日咳手冊，直接對應 |
| family-medicine-catalog-pulmonary-tb-chronic-cough | revise→pass | L3 / infectious-disease | L4→L3（典型慢性咳嗽/夜汗/空洞，非 L4 複雜交互作用） | WHO 結核 fact sheet，直接對應 |
| family-medicine-catalog-resp-copd-new-smoker | revise→pass | L1 / pulmonology | 年齡 55–80 與「中年男性」矛盾→年長男性 | 台灣肺阻塞照護手冊，直接對應 |
| family-medicine-catalog-screening-cervical-hpv | pass | L2 / obstetrics-gynecology | —（敘述較簡略但分層追蹤正確） | 朴子醫院五癌篩檢，相關 |
| family-medicine-catalog-thy-graves-hyperthyroid | pass | L2 / endocrinology | — | 臺大甲狀腺機能異常與藥物治療，直接對應 |
| family-medicine-catalog-trigeminal-neuralgia | revise→pass | L3 / neurology | L4→L3（典型觸發電擊痛；次發原因與藥物安全為 L3 決策） | BNF/NICE chronic pain，相關（EU） |
| family-medicine-gout-001 | revise→pass | L1 / rheumatology | 原型殘留全修：標題洩漏、鑑別含登革熱/貧血等不相關且缺化膿性關節炎、判讀佔位、avoid/followUp 空→重寫鑑別/檢查/處置；修正「急性期切勿開始或調整降尿酸藥」過度絕對說法；L2→L1 | ACR 痛風指引，直接對應（US） |
| inpatient-catalog-aminoglycoside-oto-nephro | revise→pass | L1 / medication-safety | L2→L1（耳腎毒性典型組合、停藥決策明確） | 疾管署抗生素抗藥性指引，相關 |
| inpatient-catalog-beta-lactam-anaphylaxis | revise→pass | L1 / medication-safety | 來源為不良反應通報辦法錯置→換台灣急診醫學會過敏性休克更新 | 替換後直接對應 |
| inpatient-catalog-cdiff-fulminant-ileus | revise→pass | L3 / medication-safety | L2→L3（猛爆型 ileus 掩蓋腹瀉、休克與手術時機） | 疾管署抗生素抗藥性指引，相關 |
| inpatient-catalog-copd-hypercapnia | revise→pass | L2 / pulmonology | L1→L2（高碳酸酸血症、氧目標與 NIV 決策非基礎題） | 台灣肺阻塞急性發作處置，直接對應 |
| inpatient-catalog-delirium-hyponatremia | pass | L2 / nephrology | —（矯正速度警示正確） | 陳萬裕基金會電解質衛教，相關 |
| inpatient-catalog-early-adhesive-obstruction | revise→pass | L2 / gastroenterology | 來源為達文西手術宣傳頁錯置→換 WSES Bologna ASBO 指引 | 替換後直接對應（EU） |
| inpatient-catalog-fall-orthostatic | revise→pass | L1 / family-medicine | 專科 orthopedics→family-medicine（決策為姿勢性低血壓與藥物檢視；骨科列次專科） | 北榮臺東分院預防跌倒，直接對應 |
| inpatient-catalog-hd-access-thrombosis | pass | L1 / nephrology | — | 高雄市立聯合醫院末期腎臟 SDM，相關 |
| inpatient-catalog-hypoactive-delirium-sepsis | revise→pass | L1 / family-medicine | 專科 psychiatry→family-medicine（老年譫妄/感染搜尋；精神科非主軸） | NICE delirium，相關（EU） |
| inpatient-catalog-iv-extravasation-vasopressor | revise→pass | L2 / medication-safety | 專科 dermatology→medication-safety；L3→L2 | WHO medication safety，相關 |
| inpatient-catalog-metformin-lactic-acidosis | revise→pass | L3 / medication-safety | 來源為不良反應通報辦法錯置→換 FDA metformin 仿單乳酸中毒警告；用藥具體化為 metformin | 替換後直接對應（US） |
| inpatient-catalog-obstructive-aki-retention | pass | L1 / urology | —（與術後尿滯留決策點不同：AKI/阻塞後利尿） | 導尿管相關 UTI 組合式照護，相關 |
| inpatient-catalog-pe-syncope | pass | L3 / pulmonology | —（暈厥+右心負荷+再灌注評估） | ESC PE 指引（ACC 摘要），直接對應 |
| inpatient-catalog-portal-vein-thrombosis | revise→pass | L3 / gastroenterology | 來源為 DVT 藥物治療錯置→換肝硬化門靜脈血栓抗凝綜論 | 替換後直接對應（韓國） |
| inpatient-catalog-postop-urinary-retention | pass | L1 / urology | — | 疾管署導尿管相關 UTI 組合式照護，相關 |
| inpatient-catalog-refeeding-syndrome | revise→pass | L4 / nephrology | NICE（UK）來源地區 us→eu、country 補 UK | NICE IV fluid therapy，相關（EU） |
| inpatient-catalog-sepsis-postop-wound | revise→pass | L2 / infectious-disease | L1→L2（深部 SSI 敗血症、引流與影像決策非基礎題） | 疾管署醫院感染監測報告，相關 |
| inpatient-catalog-superficial-ssi | pass | L1 / surgery | —（與深部 SSI 敗血症以深度/全身反應區分） | WHO SSI prevention guideline，相關 |
| inpatient-catalog-ugib-variceal | pass | L4 / gastroenterology | —（L4：氣道+休克+肝性腦病變處置衝突） | 北榮臺東分院腸胃道出血，相關 |
| inpatient-catalog-wound-dehiscence-superficial | revise→pass | L1 / surgery | L2→L1（表淺裂開、筋膜完整典型表現） | 北榮臺東分院傷口照護，相關 |
