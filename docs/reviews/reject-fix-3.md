# reject-fix-3 修正與 AI 專家複審（2026-12-31）

依 `clinical_expert_reviewer` skill 逐案複審 `data/expansion/reject-fix-3.json` 所列 11 例。審核者為 AI 專家審核角色，**不是真人醫師，未完成人工醫學審核**；通過者狀態記為 `ai-expert-reviewed`，reviewers 明載此事。每例弱／錯置來源已換為允許地區（台灣／歐盟／日本／韓國／美國）直接來源，URL 複製自搜尋結果。

**彙總：pass 11／revise 0／reject 0。** `node scripts/validate-cases.mjs` 通過。

## 逐案

### 1. emergency-catalog-epidural-hematoma-lucid — pass（L2／neurology，正確）
- 原問題：來源為頭部外傷護理指導，未支持手術決策。
- 修正：換 Surgical management of acute epidural hematomas（US，https://pubmed.ncbi.nlm.nih.gov/16710967/）；補瞳孔不等大＝疝脫風險、高滲透壓橋接、避低張輸液／低血壓；說明清醒間隔非必備、缺席不能排除。鑑別含硬腦膜下血腫、腦挫傷、瀰漫性軸索損傷（must-not-miss）。

### 2. family-medicine-catalog-delirium-elderly — pass（L2／family-medicine，正確）
- 原問題：來源為失智精神行為頁錯置；與住院譫妄案決策點重複。
- 修正：換 StatPearls Delirium（US，https://ncbi.nlm.nih.gov/sites/books/NBK470399/?report=reader）；**改寫決策點**為家醫門診第一線辨識＋同日轉急診／住院（標題與 initial 改為家人帶至門診），與住院照護束區隔；補避 benzodiazepine／Z-drug 與常規抗精神病藥、勿歸因失智。

### 3. family-medicine-catalog-hemorrhoid-bleeding — pass（L2／gastroenterology，正確）
- 原問題：來源為胃腸科泛用頁。
- 修正：換 ASCRS 2024 痔瘡指引（US，https://pubmed.ncbi.nlm.nih.gov/38294832/）；年齡收窄 45–65 歲使大腸鏡評估明確，處置改為不以糞便潛血取代大腸評估（原潛血判讀已正確指出特異性有限）。大腸癌為 must-not-miss。

### 4. family-medicine-catalog-lipid-elderly-polypharmacy — pass（L4／family-medicine，正確：衰弱＋多重用藥＋初級預防效益時程衝突）
- 原問題：來源為 2013 WHO Cook Islands 指引，地區不符且過舊。
- 修正：換 USPSTF 2022 statin 初級預防建議（US，https://www.uspreventiveservicestaskforce.org/home/getfilebytoken/6dqHx6xQGq9GUv92rZUf2q；76 歲以上 I statement）；檢查補 CK 排除橫紋肌溶解，補停藥試驗與再評估約定、勿僅憑年齡／LDL 決定。

### 5. family-medicine-catalog-postmenopausal-bleeding — pass（L2／obstetrics-gynecology，正確）
- 原問題：來源為五癌篩檢泛用頁。
- 修正：換 ACOG Committee Opinion No. 734（US，https://pubmed.ncbi.nlm.nih.gov/29683909/）；超音波判讀補 >4 mm 須取樣、≤4 mm 但持續／復發出血仍須評估；避以抹片正常或出血停止取代內膜評估。子宮內膜癌為 must-not-miss。

### 6. family-medicine-catalog-scrub-typhus-eschar — pass（L2／infectious-disease，正確）
- 原問題：來源為類鼻疽／登革熱公告錯置。
- 修正：換疾管署恙蟲病死亡病例報告（台灣，https://www.cdc.gov.tw/Uploads/files/201610/7598a58a-a581-4d4c-95ad-e3d7c2600be1.pdf），直接支持焦痂、經驗性 doxycycline 與及早通報；補給藥前懷孕／過敏確認。登革熱、鉤端螺旋體病為 must-not-miss。

### 7. inpatient-catalog-dialysis-disequilibrium — pass（L3／nephrology，正確）
- 原問題：來源為透析模式共享決策表錯置。
- 修正：換 Half the V by 120 透析不平衡預防綜述（US，https://pubmed.ncbi.nlm.nih.gov/34145961/）；補首次透析限制尿素下降率（短時間、低效率、增頻次）與嚴重腦水腫時高滲透壓諮詢。

### 8. inpatient-catalog-fascial-dehiscence-evisceration — pass（L2／surgery，正確）
- 原問題：來源為居家傷口換藥衛教。
- 修正：換 StatPearls Wound Dehiscence（US，https://www.ncbi.nlm.nih.gov/sites/books/NBK551712/）；覆蓋方式明確化為無菌生理食鹽水濕紗＋不透水敷料、禁止病房推回。salmon-pink discharge 時序與術後第 7 天吻合。

### 9. inpatient-catalog-hypophosphatemia-respiratory-weakness — pass（L3／critical-care，正確）
- 原問題：來源為 NICE 輸液指引且地區誤標。
- 修正：換 ASPEN 再餵食症候群共識（US，https://pubmed.ncbi.nlm.nih.gov/32115791/）；補 thiamine／維生素、暫緩熱量推進、密集電解質與心律監測，並在解說標明再餵食脈絡與重度分級。

### 10. inpatient-catalog-necrotizing-soft-tissue-postop — pass（L3／surgery，正確）
- 原問題：來源為 Surviving Sepsis，未直接支持清創決策。
- 修正：換 IDSA 2014 皮膚軟組織感染指引（US，https://pubmed.ncbi.nlm.nih.gov:443/24947530/）；抗生素明確化為涵蓋 MRSA／革蘭氏陰性／厭氧菌＋毒素抑制藥物，同時緊急清創不待影像。腔室症候群、蜂窩組織炎鑑別適當。

### 11. inpatient-catalog-sodium-correction-ods — pass（L3／neurology，正確）
- 原問題：來源為 NICE 輸液指引，未支持 ODS。
- 修正：換歐洲三學會低鈉指引（EU，https://pubmed.ncbi.nlm.nih.gov/24562549/）；補過快矯正當下再降低鈉之諮詢時機（症狀出現後以支持復健為主）、高風險上限約 ≤8 mmol/L/24h、MRI 可遲於症狀。

## 備註
- 僅編輯清單所列 11 個病例檔與本報告；未 commit、未 push。
- 工作樹原有其他未提交變更（平行作業），非本批所為。
