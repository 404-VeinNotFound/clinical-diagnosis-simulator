# Batch 01 Part 05 — AI Expert Review

- Date: 2026-12-31
- Reviewer: AI expert reviewer per `clinical_expert_reviewer` skill（AI 專家審核角色，非真人醫師，未完成人工醫學審核）
- Scope: all 43 `b01p05-` cases (001–043), reviewed case by case (presentation consistency, must-not-miss differentials, leakage, investigations, management safety/Taiwan practice, source region & directness, difficulty/specialty, duplication).
- Outcome: **pass 12 / revise→re-review→pass 31 / reject 0**. All 43 set to `ai-expert-reviewed` after fixes below were applied and re-checked.
- High-risk cases (008 posterior-circulation stroke, 009 ARDS, 010 VF arrest, 012 cardiorenal syndrome, 017 septic shock, 020 L4 AF-RVR heart failure with hypotension, 021 bleeding ulcer on anticoagulation, 029 pediatric sepsis, 038 cervical cancer in pregnancy, 039 DKA, 040 anterior-circulation stroke) re-reviewed from the relevant specialty perspective; management sequences (stabilize/reperfuse/resuscitate before definitive therapy, avoid harmful rate control in hypotension, potassium before/with insulin) verified safe.
- Duplication check: several diagnoses also appear in other batches (e.g. 018 nasopharyngeal carcinoma, 021 bleeding ulcer, 028 hip fracture, 033 angle-closure, 043 diabetic vitreous hemorrhage) but each here has a distinct setting/decision point (screening vs emergency, anticoagulation conflict, pregnancy, hypercapnia, hypotension) — retained, none rejected for duplication.
- Common defect pattern: source too generic/mismatched/old or region mislabeled (002, 003, 005, 007, 009, 010, 013, 016, 017, 019, 023, 026, 027, 028, 029, 030, 031, 032, 034, 035, 036, 037, 038, 039, 040, 041, 042) and difficulty miscalibration; all corrected and re-reviewed. No case had an unsupported diagnosis or unsafe management requiring rejection.

| Case | Decision | Difficulty/Specialty | Main issue & required fix (applied) | Source judgment |
|---|---|---|---|---|
| b01p05-001 系統性紅斑狼瘡腎炎急性發作 | pass | L3 rheumatology | 無 | 台灣 SLE 共識直接對應 |
| b01p05-002 慢性腎臟病第四期合併貧血與代謝性酸中毒 | revise→pass | L2 nephrology | ERA 指引總覽頁過泛，換 KDIGO 2024 CKD 指引；難度 L1→L2（多重併發症） | 換後直接對應 |
| b01p05-003 新診斷第二型糖尿病 | revise→pass | L1 endocrinology | 來源為一般衛教頁，換引 2024 台灣糖尿病照護指引之衛教文件 | 換後直接對應 |
| b01p05-004 胃腺癌 | pass | L2 surgery | 無 | 韓國胃癌指引直接對應 |
| b01p05-005 陣發性上心室性心律不整 | revise→pass | L2 emergency | 2013 台灣指引過舊，換 ACC/AHA/HRS SVT 指引 | 換後直接對應 |
| b01p05-006 慢性 B 型肝炎急性發作 | pass | L2 gastroenterology | 無 | 台灣 B 肝共識直接對應 |
| b01p05-007 慢性淋巴性白血病 | revise→pass | L2 hematology-oncology | 亞太共識地區誤標 taiwan，換 iwCLL 指引；難度 L1→L2（觀察 vs 治療決策） | 換後直接對應 |
| b01p05-008 後循環急性缺血性腦中風 | pass | L3 emergency | 無（高風險，神經科視角複審） | 台灣腦中風指引直接對應 |
| b01p05-009 肺炎引起的急性呼吸窘迫症候群 | revise→pass | L3 critical-care | 來源為類固醇指引圖表（錯置），換 ATS 2024 ARDS 指引 | 換後直接對應 |
| b01p05-010 心室顫動導致的心跳停止 | revise→pass | L2 emergency | 來源為 CPR 指引 Part 1 總覽，換 AHA CPR/ECC 指引；難度 L1→L2 | 換後直接對應 |
| b01p05-011 穿孔性闌尾炎合併腹腔膿瘍 | pass | L3 surgery | 無 | 韓國複雜性闌尾炎手術時機研究直接對應 |
| b01p05-012 第一型心腎症候群 | pass | L3 nephrology | 無（高風險，心腎視角複審） | 2026 台灣心腎共識直接對應 |
| b01p05-013 困難梭菌感染 | revise→pass | L3 infectious-disease | ESCMID 指引列表頁過泛，換 ESCMID 2021 CDI 治療指引 | 換後直接對應 |
| b01p05-014 血管性失智症 | revise→pass | L2 neurology | 難度 L1→L2（階梯式認知下降鑑別） | 台大醫院血管性失智頁直接對應 |
| b01p05-015 思覺失調症負性症狀 | pass | L3 psychiatry | 無 | EPA 負性症狀評估指引直接對應 |
| b01p05-016 良性攝護腺增生引起的下泌尿道症狀 | revise→pass | L2 urology | 來源為 REZUM 會議摘要（錯置），換 AUA BPH 指引 | 換後直接對應 |
| b01p05-017 肺炎引起的敗血性休克 | revise→pass | L3 critical-care | 2008 SSC 教材過舊，換 Surviving Sepsis 2021（高風險複審） | 換後直接對應 |
| b01p05-018 鼻咽癌 | revise→pass | L2 ent | 難度 L3→L2（警訊辨認） | 台灣單側中耳積液與鼻咽癌早期辨認文獻直接對應 |
| b01p05-019 兒童異位性皮膚炎 | revise→pass | L1 pediatrics | 來源為學會出版品列表頁，換日本異位性皮膚炎指引 | 換後直接對應 |
| b01p05-020 心房顫動快速心室反應誘發急性心臟衰竭合併低血壓 | pass | L4 cardiology | 無（L4：低血壓下心率/節律控制與去鬱血衝突，心臟/重症視角複審） | 日本心衰竭指引直接對應 |
| b01p05-021 出血性消化性潰瘍 | pass | L3 gastroenterology | 無（高風險，腸胃視角複審） | 日本消化性潰瘍指引直接對應 |
| b01p05-022 嚴重未控制氣喘 | revise→pass | L3 pulmonology | 難度 L2→L3（表型/生物製劑評估）；先修正吸入技巧才判定嚴重度 | 台灣嚴重氣喘生物製劑審查建議直接對應 |
| b01p05-023 慢性阻塞性肺病急性惡化合併高碳酸血症 | revise→pass | L2 pulmonology | 來源為學者頁面（過泛），換台灣肺阻塞臨床照護指引；難度 L1→L2（高碳酸/NIV 決策） | 換後直接對應 |
| b01p05-024 代謝症候群合併糖尿病前期 | pass | L1 family-medicine | 無 | 國健署三高防治直接對應 |
| b01p05-025 住院中高血壓急迫狀態 | revise→pass | L2 cardiology | 難度 L1→L2（急迫 vs 急症區分） | 台灣高血壓指引直接對應 |
| b01p05-026 射出分率降低型心臟衰竭住院藥物優化 | revise→pass | L2 cardiology | 來源為 Entresto HTA（錯置），換 ESC 2021 心衰竭指引要點 | 換後直接對應 |
| b01p05-027 雙相情緒障礙躁症發作 | revise→pass | L2 psychiatry | 來源為 EPA 身體活動指引（錯置），換日本雙相情緒障礙指引；難度 L3→L2 | 換後直接對應 |
| b01p05-028 骨質疏鬆脆弱性髖部骨折 | revise→pass | L1 orthopedics | 來源為 FLS 網絡文獻（次級預防），換 AAOS 老年髖部骨折指引；難度 L2→L1 | 換後直接對應 |
| b01p05-029 兒童敗血症 | revise→pass | L3 critical-care | 來源為降鈣素原文獻（錯置），換兒童 Surviving Sepsis 指引；難度 L2→L3（兒童重症複審） | 換後直接對應 |
| b01p05-030 呼吸道融合病毒細支氣管炎合併支氣管肺發育不全 | revise→pass | L2 pediatrics | 來源為 RSV 免疫預防與氣喘結局研究（錯置），換 AAP 細支氣管炎指引；難度 L1→L2 | 換後直接對應 |
| b01p05-031 篩檢發現大腸腺癌 | revise→pass | L2 family-medicine | 來源為台灣健檢綜述（過泛），換國健署大腸癌篩檢追陽；難度 L3→L2 | 換後直接對應 |
| b01p05-032 胃食道逆流疾病 | revise→pass | L1 gastroenterology | 來源為幽門螺旋桿菌與 GERD 風論文且地區誤標 taiwan，換 NICE GERD 指引 | 換後直接對應 |
| b01p05-033 急性隅角閉鎖性青光眼 | pass | L1 ophthalmology | 無 | 日本青光眼指引直接對應 |
| b01p05-034 慢性腎臟病合併急性腎損傷 | revise→pass | L2 nephrology | 來源為 CKD 基層照護共識（錯置），換 NICE AKI 指引摘要 | 換後直接對應 |
| b01p05-035 嵌頓性腹股溝疝氣合併腸阻塞 | revise→pass | L2 surgery | 來源為疝氣學會頁面（內容不明），換 WSES 緊急疝氣指引；難度 L3→L2 | 換後直接對應 |
| b01p05-036 急性腎盂腎炎合併急性腎損傷 | revise→pass | L2 nephrology | NIDDK 病患衛教頁過泛，換韓國社區泌尿道感染指引；難度 L3→L2 | 換後直接對應 |
| b01p05-037 原發性醛固酮增多症 | revise→pass | L3 cardiology | 韓國高血壓指引對醛固酮增多症著墨有限，換台灣高血壓指引（次發性高血壓篩檢） | 換後直接對應 |
| b01p05-038 懷孕合併微侵襲性子宮頸癌 | revise→pass | L3 obstetrics-gynecology | 來源為單一個案報告，換台灣懷孕合併子宮頸癌處置文獻；難度 L2→L3（母胎決策） | 換後直接對應 |
| b01p05-039 第二型糖尿病合併糖尿病酮酸中毒 | revise→pass | L3 endocrinology | 來源為一般糖尿病衛教頁，換 ADA 住院糖尿病照護標準；難度 L2→L3 | 換後直接對應 |
| b01p05-040 急性前循環缺血性腦中風 | revise→pass | L1 neurology | 來源為神經學檢查 Delphi 研究（錯置）且地區誤標，換台灣腦中風指引（高風險複審） | 換後直接對應 |
| b01p05-041 常見變異型免疫缺陷症 | revise→pass | L3 pediatrics | 來源為學會出版品列表頁（錯置），換 ICON CVID 共識 | 換後直接對應 |
| b01p05-042 失智症合併非抽搐性癲癇發作 | revise→pass | L3 neurology | 來源為雲端儲存個案報告 PDF，換 Salzburg 非抽搐性癲癇共識；難度 L2→L3 | 換後直接對應 |
| b01p05-043 增殖性糖尿病視網膜病變合併玻璃體出血 | pass | L1 ophthalmology | 無 | 日本糖尿病視網膜病變指引直接對應 |

## Reject report

None. No case had an unsupported diagnosis, unsafe management, or substantive duplication requiring rejection; all defects were correctable (source replacement/region, difficulty recalibration) and passed re-review. This is AI expert review only — not human medical review.
