# Reject Fix 2 — AI 專家複審報告

- 日期：2026-12-31
- 範圍：`data/expansion/reject-fix-2.json` 所列 12 案（僅編輯所列病例與本報告）
- 審核方式：`clinical_expert_reviewer` skill，逐案檢查病史／檢查一致性、診斷線索、must-not-miss 鑑別、檢查選擇、立即處置與避免事項、難度／專科、來源直接性與地區（限台灣、歐盟、日本、韓國、美國）。高風險案（硬膜外血腫、血胸、頸部血腫氣道）以麻醉／神經外科、胸腔外科、外科氣道視角複審。
- 誠實標示：本報告為 AI 專家審核角色，非真人醫師，未完成人工醫學審核。通過者狀態記錄為 `ai-expert-reviewed`。
- 原 reject 共同原因：來源錯置、過泛、新聞／部落格或非指引本文，無法直接支持診斷與處置。本批已逐案換上允許地區的直接來源（URL 於 2026-12-31 查證可開啟且內容對應），並完成下述臨床修正後重新審核。

## 逐案結果

### 1. emergency-catalog-emerg-abd-gi-14 — pass
- 難度／專科：L2 / surgery，正確。
- 主要問題：原來源為 2016 年地方新聞，非可信指引。
- 必須修正（已完成）：換 ASCRS 指引；內視鏡復位後改為留置減壓管並評估腸壁存活；追蹤改為同次住院評估預防性乙狀結腸切除。
- 來源判斷：Management of Colonic Volvulus and Acute Colonic Pseudo-Obstruction (2021) — American Society of Colon and Rectal Surgeons (us)，直接支持高齡／慢性便秘、咖啡豆與漩渦徵象、無腹膜炎時內視鏡復位、壞死／腹膜炎時緊急切除。https://www.ascrsu.com/ascrs/view/ASCRS-Evidence-Based-Guidelines-and-Expert-Consensus/3982019/7/Management_of_Colonic_Volvulus_and_Acute_Colonic_Pseudo_Obstruction__2021_

### 2. family-medicine-catalog-cauda-equina-redflag — pass
- 難度／專科：L2 / orthopedics，正確。
- 主要問題：原來源為 NICE NG59 scope 文件，非指引建議本文。
- 必須修正（已完成）：換直接來源；肛門張力評估由 essential 降為 useful，並註明正常不能排除、不得延誤 MRI 與轉診。
- 來源判斷：Cauda Equina and Conus Medullaris Syndromes — StatPearls / NCBI Bookshelf (us)，直接支持背痛、雙腿無力、膀胱功能障礙、鞍部麻木、緊急 MRI、殘尿測量與立即外科會診減壓。https://preview.ncbi.nlm.nih.gov/books/NBK537200/

### 3. family-medicine-catalog-gad — pass
- 難度／專科：L2 / psychiatry，正確。
- 主要問題：原來源為 WHO mhGAP 新聞稿，未直接對應廣泛性焦慮症。
- 必須修正（已完成）：換直接來源；臨床內容（≥6 個月多領域擔心、肌肉緊繃失眠、GAD-7、自殺篩檢、CBT 與 SSRI/SNRI、避免長期鎮靜安眠藥）與來源一致，無需改動。
- 來源判斷：Generalized Anxiety Disorder and Panic Disorder in Adults — American Academy of Family Physicians (us)，直接支持診斷標準、排除甲亢／咖啡因與一線治療。https://www.aafp.org/afp/2022/0800/generalized-anxiety-disorder-panic-disorder.pdf

### 4. family-medicine-catalog-influenza-seasonal — pass
- 難度／專科：L1 / infectious-disease，正確。
- 主要問題：原來源為新型 A 型流感指引，與季節性流感錯置。
- 必須修正（已完成）：換季節性流感直接來源；病例有氣喘（高風險）且發病 1 日，及早抗病毒評估正確。
- 來源判斷：Influenza Antiviral Medications: Summary for Clinicians — CDC (us)，直接支持高風險／重症者儘早抗病毒且不等待檢驗確認。https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html

### 5. family-medicine-catalog-orthostatic-hypotension — pass
- 難度／專科：L2 / family-medicine，正確。
- 主要問題：原來源為老年跌倒部落格，未直接支持定義與處置。
- 必須修正（已完成）：換歐盟直接來源；病例定義（站立 3 分鐘收縮壓降 ≥20 mmHg）、用藥調整、補水與跌倒預防與來源一致。
- 來源判斷：Raising awareness for cardiovascular autonomic dysfunction: the 2023 European Society of Hypertension guidelines revisited — Clinical Autonomic Research / ESH (eu)，直接支持定義、1 與 3 分鐘測量、非藥物優先與調整加重藥物。https://link.springer.com/article/10.1007/s10286-023-00980-8

### 6. family-medicine-catalog-rotator-cuff — pass
- 難度／專科：L2 / orthopedics，正確。
- 主要問題：原來源為 BNF 慢性疼痛泛用摘要，錯置；且初期影像優先序過高。
- 必須修正（已完成）：換旋轉肌袖肌腱病變 CPG；肩部超音波與 X 光由 useful 降為 optional，並註明初期不以影像確認、持續或疑撕裂再安排。
- 來源判斷：Rotator Cuff Tendinopathy Diagnosis, Nonsurgical Medical Care, and Rehabilitation: A Clinical Practice Guideline — Journal of Orthopaedic & Sports Physical Therapy (us)，直接支持疼痛弧、主被動活動度、負荷管理／主動復健與短期 NSAID。https://www.jospt.org/doi/10.2519/jospt.2025.13182

### 7. inpatient-catalog-candidemia-postop — pass
- 難度／專科：L2 / infectious-disease，正確。
- 主要問題：原來源為感染管制指標手冊，未直接支持念珠菌血症；眼部侵犯時藥物選擇未提醒。
- 必須修正（已完成）：換 IDSA 指引；明訂初始通常 echinocandin、眼部侵犯須依專科調整為眼內穿透較佳藥物；拔除疑似來源導管；心臟超音波由 essential 降為 useful（持續血症／雜音／栓塞時）。
- 來源判斷：Clinical Practice Guideline for the Management of Candidiasis: 2016 Update — Infectious Diseases Society of America (us)，直接支持 echinocandin、儘早拔管、第一週散瞳眼底檢查與重複血培養。https://www.idsociety.org/globalassets/idsa/practice-guidelines/clinical-practice-guideline-for-the-management-of-candidiasis-2016-update-by-the-infectious-diseases-society-of-america.pdf

### 8. inpatient-catalog-epidural-hematoma-anticoag — pass（高風險，麻醉／神經外科視角）
- 難度／專科：L3 / neurology，正確。
- 主要問題：原來源為肝素仿單，未支持影像與減壓決策。
- 必須修正（已完成）：換 ASRA 與 ASA 兩項直接來源，分別支持抗凝／硬膜外相關性與緊急 MRI、以及減壓時效；停抗凝、緊急 MRI 與神經外科評估維持。
- 來源判斷：Spinal Epidural Hematoma — ASRA Pain Medicine (us) https://www.asra.com/docs/default-source/asra-family-documents/hot-topics/hot-topics-asra-appd/spinal-epidural-hematoma-lumbar-disc-herniation.pdf?sfvrsn=e498a8e8_2 ；Anesthesia Toolbox Question: Epidural Hematoma — American Society of Anesthesiologists (us)，支持神經缺損時儘速減壓（理想 6–8 小時內）。https://www.asahq.org/education-and-career/asa-resident-component/anesthesia-toolbox-sign-up/toolbox-question-1

### 9. inpatient-catalog-hemothorax-post-thoracic — pass（高風險，胸腔外科視角）
- 難度／專科：L2 / surgery，正確。
- 主要問題：原來源為食道癌術後照護，錯置。
- 必須修正（已完成）：換 AATS 術後出血與 StatPearls 血胸兩項來源；胸部 X 光註明床邊進行且不得延誤復甦與再探查。
- 來源判斷：Post-operative Bleeding (TSRA Primer) — The American Association for Thoracic Surgery (us)，支持胸管 >200 mL/小時通常需再探查、確認通暢、保暖與矯正凝血 https://www.aats.org/tsra-primer-post-operative-bleeding ；Hemothorax — StatPearls / NCBI Bookshelf (us)，支持血胸與持續出血手術門檻。https://www.ncbi.nlm.nih.gov/books/NBK538219/

### 10. inpatient-catalog-neck-hematoma-airway — pass（高風險，外科／麻醉氣道視角）
- 難度／專科：L2 / surgery，正確。
- 主要問題：原來源為骨科傷口照護，錯置。
- 必須修正（已完成）：換甲狀腺術後血腫直接來源；床邊打開傷口減壓優先於影像、再回手術室止血，維持原安全處置。
- 來源判斷：Thyroid and Parathyroid — Surgical Clinics of North America (USA) / PubMed Central (us)，直接支持多於 6 小時內發生、頸腫／聲音改變／喘鳴警訊與床邊 SCOOP 減壓。https://pmc.ncbi.nlm.nih.gov/articles/PMC13770521/

### 11. inpatient-catalog-postop-fever-early-inflammatory — pass
- 難度／專科：L1 / infectious-disease，正確。
- 主要問題：原來源為感染監測定義，未支持早期非感染性發燒的觀察決策；初期檢查優先序過高。
- 必須修正（已完成）：換術後發燒直接來源；血液培養、尿液檢查與胸部 X 光由 useful 降為 optional，並註明無感染徵象時非初期常規、持續或惡化再安排。
- 來源判斷：Postoperative Fever — StatPearls / NCBI Bookshelf (us)，直接支持術後 48–72 小時輕度發燒常為發炎／癒合反應、依時序區分感染與抗生素 stewardship。https://preview.ncbi.nlm.nih.gov/books/NBK482299/

### 12. inpatient-catalog-urinary-leak-pelvic-surgery — pass
- 難度／專科：L3 / surgery，正確。
- 主要問題：原來源為導尿管感染預防，錯置。
- 必須修正（已完成）：換 EAU 泌尿道創傷指引；引流／血清肌酸酐比較、CT 延遲相、支架／腎造瘻分流與來源一致。
- 來源判斷：EAU Guidelines on Urological Trauma — European Association of Urology (eu)，直接支持醫源性輸尿管損傷延遲診斷以腎造瘻／JJ 支架分流、持續尿漏需引流、CT 顯影劑外滲。https://uroweb.org/guidelines/urological-trauma/chapter/urogenital-trauma-guidelines

## 彙總

- pass：12
- revise：0
- reject：0
- 12 案 `review.status` 均已更新為 `ai-expert-reviewed`，`reviewedAt` 2026-12-31，notes 明示 AI 專家審核、非真人醫師人工審核。
- 驗證：`npm run validate:cases` 通過（Case validation passed）。
