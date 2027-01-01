# 既有病例 AI 專家審核 — Part 10

- 審核日期：2026-12-31
- 審核者：獨立 AI 專家審核角色（`clinical_expert_reviewer` skill，30 年以上臨床與醫學教育經驗視角）；**不是真人醫師，未宣稱人工醫學審核**。
- 範圍：`data/expansion/existing-review-10.json` 共 60 案（急診 20、家醫／門診 20、住院併發症 20），逐案檢查一致性、鑑別與 must-not-miss、診斷洩漏、檢查判讀、處置安全、來源對應與地區（台灣／歐盟／日本／韓國／美國）、難度／專科與重複性。高風險案（休克、氣道／張力性氣胸、心肌梗塞、敗血症、L4）以對應專科視角複審。
- 流程：初審 pass／revise／reject → revise 逐項修正 → 複審 → 通過者標記 `ai-expert-reviewed`（reviewers 註明 AI expert, not a human physician，reviewedAt 2026-12-31）。

## 彙總

- 初審 pass：11 案
- 初審 revise：49 案，修正後複審全數 pass
- reject：0 案
- 最終：60/60 `ai-expert-reviewed`

主要修正類型：3 案原型病例（膽囊炎、甲狀腺風暴、帶狀皰疹）標題洩漏診斷與欄位佔位／空缺全數補齊；腎上腺危象病理一致性（原發性 vs 次發性）；混合酸鹼 pH 數值校正（7.36→7.32）；難度校正 2 案（老年疫苗 L3→L2、視網膜剝離警訊 L4→L2，配額需由統籌端於全批彙總時再平衡）；專科校正 2 案（手足口病改 pediatrics、後腹腔血腫改 medication-safety）；來源不對應／泛用換置 14 案、來源地區誤標修正 2 案；其餘為處置安全補強（複雜性 B 型剝離 TEVAR、術後肺栓塞溶栓風險、SIAD 矯正速度、naloxone 滴定等）與鑑別特徵補齊。

## 逐案清單

| case id | 難度／專科 | 初審 → 複審 | 主要問題與修正 | 來源判斷 |
| --- | --- | --- | --- | --- |
| emergency-catalog-acute-mania-psychosis | L2/psychiatry | revise → pass（複審） | ECG 檢查類別誤標 imaging，已修正；躁症線索、物質／甲亢／譫妄排除與安全處置成立 | 台灣醫院來源對應 |
| emergency-catalog-aortic-dissection-type-b | L2/cardiology | revise → pass（複審） | 補複雜性 B 型（腎／下肢 malperfusion）TEVAR 評估與先控心率再降壓、避免單用血管擴張劑 | 台灣醫院來源對應 |
| emergency-catalog-carbon-monoxide-poisoning | L2/medication-safety | revise → pass（複審） | 補高壓氧須專科評估且不延誤高流量氧；共同暴露與假正常血氧陷阱正確 | 台灣急診 EPA 來源，屬允許地區 |
| emergency-catalog-copd-exacerbation-hypercapnia | L3/pulmonology | pass → pass（複審） | 受控氧療 88–92%、支氣管擴張／類固醇與 NIV 評估正確 | 台灣肺阻塞指引直接對應 |
| emergency-catalog-em-gu-endo-008 | L3/endocrinology | revise → pass（複審） | 原案類固醇停用（次發性）卻有色素沉著與高血鉀，改為原發性腎上腺功能不全漏藥使病理一致 | 台灣急診通訊直接對應 |
| emergency-catalog-em-gu-endo-019 | L2/obstetrics-gynecology | revise → pass（複審） | 補 60 天內性伴侶治療與禁慾衛教；TOA 住院靜脈抗生素與引流評估正確 | 台灣醫院來源對應 |
| emergency-catalog-em-inf-11 | L3/critical-care | revise → pass（複審） | patient 背景原為空但內文肝硬化，已補齊；補鑑別診斷支持／反對特徵 | 台大醫院來源直接對應 |
| emergency-catalog-em-inf-21 | L3/infectious-disease | revise → pass（複審） | 補鑑別特徵；敗血性休克 bundle、升壓與找來源正確 | SSC 2021（歐盟／美國）直接對應 |
| emergency-catalog-em-med-09 | L1/medication-safety | pass → pass（複審） | 重複成分、時間軸不清、毒物諮詢與留院監測正確，未捏造劑量 | 台灣藥學雜誌直接對應 |
| emergency-catalog-em-med-23 | L3/hematology-oncology | revise → pass（複審） | 來源地區 eu 誤標改 us；補血小板輸注例外情境 | ASH 2018 指引直接對應 |
| emergency-catalog-emerg-abd-gi-12 | L1/gastroenterology | pass → pass（複審） | 四聯徵、CT 轉換點、減壓輸液與外科監測正確 | 台灣醫院來源對應 |
| emergency-catalog-emerg-abd-gi-23 | L3/critical-care | revise → pass（複審） | 補鑑別特徵；來源地區改 us；補類固醇不因等待培養無限延遲、第三天救援評估 | ACG 指引直接對應 |
| emergency-catalog-hemorrhagic-snakebite | L2/emergency | revise → pass（複審） | 補鑑別特徵；固定、血清評估、凝血監測與五不原則正確 | 疾管署來源直接對應 |
| emergency-catalog-ich-anticoagulant | L4/neurology | pass → pass（複審） | L4 高風險：停抗凝、逆轉評估、受控降壓、神外加護正確 | 台灣腦中風學會指引對應 |
| emergency-catalog-myocarditis-shock | L4/cardiology | revise → pass（複審） | 來源原為泛用 EPA，換台灣猛爆性心肌炎機械循環支持研究；補避免 beta 阻斷／大量輸液 | 台灣同儕審查來源直接對應 |
| emergency-catalog-pe-massive-shock | L3/pulmonology | revise → pass（複審） | 補術後一週溶栓出血風險、優先導管／外科取栓與肝素選擇 | 台灣急診通訊直接對應 |
| emergency-catalog-retinal-detachment-flashes | L1/ophthalmology | pass → pass（複審） | 閃光飛蚊後窗簾視野缺損、緊急視網膜專科正確 | 台灣視網膜醫學會共識對應 |
| emergency-catalog-stemi-inferior-rv | L3/cardiology | pass → pass（複審） | V4R、頸靜脈怒張肺清、避免降前負荷與緊急再灌流正確 | 台灣醫院來源對應 |
| emergency-cholecystitis-001 | L1/gastroenterology | revise → pass（複審） | 原型案：標題洩漏診斷、disposition 佔位、avoid／followUp 空、redFlags 誤植 keyClues、判讀佔位文字、會診缺外科；全數重寫補齊 | MedlinePlus（美國）直接對應 |
| emergency-thyroid-storm-001 | L2/endocrinology | revise → pass（複審） | 原型案同上全數補齊；補碘劑時序、避免 aspirin、加護與誘因處理 | ATA（美國）甲亢來源對應 |
| family-medicine-catalog-adhd-school | L2/pediatrics | revise → pass（複審） | 來源原為家暴新聞與診斷無關，換台灣兒童青少年精神醫學會 ADHD 文章；補鑑別特徵 | 台灣學會來源直接對應 |
| family-medicine-catalog-bacterial-vaginosis | L1/obstetrics-gynecology | pass → pass（複審） | Amsel 型態、NAAT 排除子宮頸炎、避免沖洗正確 | 台灣醫院來源對應 |
| family-medicine-catalog-carpal-tunnel | L1/orthopedics | revise → pass（複審） | 來源原為 BNF 慢性疼痛泛用頁，換馬偕腕隧道衛教 | 台灣醫院來源直接對應 |
| family-medicine-catalog-covid19-mild | L1/infectious-disease | revise → pass（複審） | 「居家隔離」改依現行防疫建議；補鑑別特徵 | 疾管署指引直接對應 |
| family-medicine-catalog-dm-new-t2d | L1/endocrinology | pass → pass（複審） | HbA1c／空腹血糖確診與腎眼足心血管基線評估正確 | 台灣糖尿病照護來源對應 |
| family-medicine-catalog-frailty-falls | L3/family-medicine | revise → pass（複審） | 來源原為弱部落格，換三軍總醫院長者跌倒防治文獻 | 台灣同儕審查來源對應 |
| family-medicine-catalog-hand-foot-mouth-herpangina | L1/pediatrics | revise → pass（複審） | primarySpecialty dermatology 改 pediatrics；來源換疾管署重症前兆表 | 疾管署來源直接對應 |
| family-medicine-catalog-hordeolum-stye | L1/ophthalmology | pass → pass（複審） | 溫敷、眼瞼衛生、不擠壓與蜂窩組織炎紅旗正確 | 台灣醫院眼科來源對應 |
| family-medicine-catalog-infant-2mo-vaccine | L1/pediatrics | revise → pass（複審） | 補輪狀病毒資格與腸套疊警訊；補鑑別特徵 | 疾管署時程表直接對應 |
| family-medicine-catalog-lewy-body | L3/neurology | revise → pass（複審） | 「急轉」改儘速轉介；補多巴胺阻斷止吐藥警示 | 國健署失智手冊對應 |
| family-medicine-catalog-meniere | L2/ent | revise → pass（複審） | 來源原為商業衛教站，換 AAO-HNS 2020 指引 | 美國指引直接對應 |
| family-medicine-catalog-obesity-pcos | L2/obstetrics-gynecology | revise → pass（複審） | 來源原為肥胖指引僅部分對應，換台大 PCOS 專題 | 台灣醫院來源直接對應 |
| family-medicine-catalog-pain-gout-recurrent | L2/rheumatology | revise → pass（複審） | 來源原為代謝症候群頁，換台灣痛風診療指引；補降尿酸初期預防與鑑別特徵 | 台灣指引直接對應（年代較舊，處置已依現行原則校正） |
| family-medicine-catalog-pneumococcal-elderly | L2/family-medicine | revise → pass（複審） | 難度 L3 不符（紀錄核對與同時接種決策）改 L2；補鑑別特徵 | 疾管署來源對應 |
| family-medicine-catalog-ra-early | L3/rheumatology | revise → pass（複審） | 來源原為成人預防保健泛用頁，換中華民國風濕病醫學會 RA 文章 | 台灣學會來源直接對應 |
| family-medicine-catalog-retinal-detachment-warning | L2/ophthalmology | revise → pass（複審） | 難度 L4 不符（典型警訊、無複雜交互作用）改 L2；與急診視網膜剝離案決策點不同（門診同日轉診 vs 急診手術評估），非單純換數字重複 | 台大／榮總眼科來源對應 |
| family-medicine-catalog-screening-lung-ldct | L3/family-medicine | revise → pass（複審） | 來源換國健署肺癌篩檢；立即切片改 not-recommended 並補追蹤原則與鑑別特徵 | 國健署來源直接對應 |
| family-medicine-catalog-thy-levothyroxine-absorption | L1/endocrinology | pass → pass（複審） | 鈣鐵咖啡間隔、先修正服藥方式再調劑量、6–8 週複檢正確 | 台大醫院來源對應 |
| family-medicine-catalog-varicella-adult | L3/dermatology | revise → pass（複審） | 來源原為皮膚科衛教列表頁，換水痘衛教單張（疾管署資料） | 台灣衛教來源直接對應 |
| family-medicine-zoster-001 | L3/dermatology | revise → pass（複審） | 原型案：標題洩漏、欄位佔位／空缺、鑑別含無關痛風；重寫鑑別（含眼部帶狀疱疹 must-not-miss）、處置與追蹤 | CDC（美國）直接對應 |
| inpatient-catalog-antibiotic-candida-overgrowth | L2/infectious-disease | revise → pass（複審） | 補導管儘早拔除、重複培養至清除與療程原則；補鑑別特徵 | 疾管署感染監測定義對應 |
| inpatient-catalog-bile-leak-post-hepatectomy | L1/surgery | revise → pass（複審） | 補引流膽紅素 ≥血清 3 倍定義；補鑑別特徵 | 同儕審查文獻對應 |
| inpatient-catalog-chest-drain-blockage-tension | L2/pulmonology | revise → pass（複審） | 補避免 milking 胸管；補鑑別特徵 | 台灣醫院來源對應 |
| inpatient-catalog-daptomycin-eosinophilic-pneumonia | L3/pulmonology | revise → pass（複審） | 補 CK 追蹤與避免再用藥；補鑑別特徵 | 台灣藥品仿單直接對應 |
| inpatient-catalog-delirium-postop-hip | L1/orthopedics | pass → pass（複審） | CAM、誘因治療、非藥物照護與避免約束正確 | 北榮譫妄照護來源對應 |
| inpatient-catalog-enteral-aspiration | L1/pulmonology | revise → pass（複審） | 補胃殘餘量不可單獨決策；補鑑別特徵 | 台灣重症營養共識對應 |
| inpatient-catalog-fall-syncope-arrhythmia | L2/cardiology | revise → pass（複審） | 來源原為防跌衛教與心律暈厥不對應，換內科學誌昏厥評估文獻 | 台灣同儕審查來源直接對應 |
| inpatient-catalog-hd-hypotension | L1/nephrology | revise → pass（複審） | 頭低腳高改為輔助不延誤病因評估；補鑑別特徵 | 台灣醫院來源對應 |
| inpatient-catalog-hyponatremia-siadh | L3/nephrology | revise → pass（複審） | 補矯正速度上限 8–10 mmol/L/24h；等容積與尿液檢查判讀正確 | 台灣腎臟衛教平台對應 |
| inpatient-catalog-lgib-diverticular | L3/critical-care | revise → pass（複審） | 補停抗凝與依藥物種類逆轉評估 | 台灣醫院來源對應 |
| inpatient-catalog-mixed-acid-base-sepsis-copd | L3/critical-care | revise → pass（複審） | 血氣數值不一致：PaCO2 68／HCO3 34 對應 pH 7.32 非 7.36，已修正 | 台灣肺阻塞照護來源對應 |
| inpatient-catalog-opioid-hypoventilation | L2/medication-safety | revise → pass（複審） | 來源原為休克泛用頁，換 FDA naloxone 仿單；補滴定目標與再鎮靜監測；補鑑別特徵 | FDA（美國）直接對應 |
| inpatient-catalog-peripheral-iv-phlebitis-bacteremia | L2/infectious-disease | revise → pass（複審） | 補金黃色葡萄球菌菌血症感染科、清除培養與心內膜炎評估；補鑑別特徵 | 疾管署感染監測定義對應 |
| inpatient-catalog-postop-atrial-fibrillation | L2/cardiology | revise → pass（複審） | 補不穩定時同步電擊；補鑑別特徵 | 台灣內科學誌來源對應 |
| inpatient-catalog-prerenal-aki-hypovolemia | L2/nephrology | revise → pass（複審） | 補利尿劑下 FENa 限制與 FEUrea；補鑑別特徵 | KDIGO 指引對應 |
| inpatient-catalog-retroperitoneal-hematoma-anticoag | L4/medication-safety | revise → pass（複審） | primarySpecialty gastroenterology 不符改 medication-safety；來源原為周術期心血管泛用文，換 ACC 抗凝出血路徑 | 美國指引直接對應 |
| inpatient-catalog-septic-shock-leak-source | L4/infectious-disease | revise → pass（複審） | 補不因等待 CT 延誤抗生素／升壓／源頭控制 | SSC 2021 直接對應 |
| inpatient-catalog-tension-pneumothorax | L2/critical-care | revise → pass（複審） | 來源原為休克泛用頁，換台灣張力性氣胸處置原則（法規資料庫） | 台灣政府來源直接對應 |
| inpatient-catalog-upper-extremity-catheter-dvt | L2/surgery | revise → pass（複審） | 補抗凝期間與導管保留條件 | 台灣醫院來源對應 |
| inpatient-catalog-wound-seroma | L1/surgery | revise → pass（複審） | 補反覆抽吸感染風險、無症狀優先觀察 | 台灣醫院傷口照護來源對應 |

## 驗證

- 本批 60 案 JSON schema 驗證：0 errors（以 `data/schema/case.schema.json` 逐案驗證）。
- 全 repo `npm run validate:cases` 於審核當下另有 2 個 schema error，位於其他平行批次檔案（`b01p07-24`、`b01p07-38` 的 evidenceType），非本批檔案，未代為修改。
- 未 commit、未 push、未開 PR、未部署。
