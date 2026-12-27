# วงจรการดูแลและรูปแบบการจัดบริการสุขภาพ (Care Cycle & Models of Care)

ชุดสื่อการสอนอิสระสำหรับผู้บริหารระบบสุขภาพ ผู้กำหนดนโยบาย และผู้ปฏิบัติงานด้านระบบหลักประกันสุขภาพถ้วนหน้า (Universal Health Coverage) เรียบเรียงโดย **อ.นพ.ณัฐวุฒิ เอี่ยงธนรัตน์** (หน่วยวิจัยนโยบายและระบบสุขภาพ คณะแพทยศาสตร์โรงพยาบาลรามาธิบดี มหาวิทยาลัยมหิดล)

- **เว็บไซต์สื่อการสอน (GitHub Pages):** https://smartwoo.github.io/models-of-care/
- **Slide บรรยายเชิงโต้ตอบ (32 สไลด์ · 4 องก์):** https://smartwoo.github.io/models-of-care/presentation.html
- **ห้องอภิปรายสด Case Discussion (4 กลุ่มย่อย):** https://smartwoo.github.io/models-of-care/exercises.html
- **เอกสารประกอบคำสอนฉบับสมบูรณ์:** https://smartwoo.github.io/models-of-care/handout.html

---

## โครงเรื่องบูรณาการทั้ง 4 องก์ (Integrated 4-Act Logical Flow)

> **แก่นเรื่องเดียวของชุดวิชา:** ความต้องการด้านสุขภาพเปลี่ยนไปตามระยะของชีวิตและโรค ระบบจึงต้องออกแบบรูปแบบการดูแลให้ตรงกับแต่ละระยะ เชื่อมรอยต่อระหว่างกัน แล้ววัดผลและจ่ายเงินให้ตรงกับสิ่งที่ออกแบบ

1. **Act I — Needs to Concept (สไลด์ 01–07 / เอกสารคำสอน บทที่ 1):** ธรรมชาติการดำเนินโรคและความต้องการที่เปลี่ยนตามช่วงชีวิต → วงจรการดูแล (`Care Cycle`) → การป้องกันโรค 4 ระดับในมุมมองความสัมพันธ์ → เส้นทางความเสื่อมถอย 3 รูปแบบ → นิยาม `Model of Care` และ `4 Rights` → เหตุผลที่ต้องปรับทิศทางสู่ปฐมภูมิและการร่วมสร้างสุขภาพ → การแยกขอบเขตจาก `Benefit Package`, `Clinical Pathway`, `Clinical Practice Guideline` และโครงสร้างอาคาร
2. **Act II — System & Architecture (สไลด์ 08–14 / เอกสารคำสอน บทที่ 2):** ขอบเขตของระบบสุขภาพ 3 นิยาม → เป้าหมายร่วม 3 ประการเบื้องหลังทุกกรอบ `Aim` → กรอบวิเคราะห์ระบบ 3 ชุดและห่วงโซ่ `Input–Impact` → คุณลักษณะสัญญาณล่วงหน้า 4 ประการ (`Equity`, `Quality — STEP`, `Efficiency`, `Good Governance`) → ตำแหน่ง `"How"` ของ `Model of Care` → องค์ประกอบหลัก 4 ด้านและหลักธรรมาภิบาล `TAPIC` → เมทริกซ์การออกแบบ 3 แกนและวงจรพัฒนาสู่ความยั่งยืน
3. **Act III — Classifications (สไลด์ 15–24 / เอกสารคำสอน บทที่ 3):** กรอบระดับระบบ (`PHC-Oriented 4Cs`, `Wagner's CCM`, `Expanded CCM — Barr et al., 2003`, `Integrated Care`) → เกณฑ์จำแนกบริการ 4 เลนส์ → รูปแบบการดูแล 7 รูปแบบตามสภาพผู้ป่วยและเป้าหมาย (`Emergency`, `Acute`, `Intermediate/IMC`, `Chronic`, `Long-Term/LTC`, `Palliative`, `End-of-Life/EoLC`) โดยมีบริการปฐมภูมิเป็นแกนกลาง (`Hub`) → การร้อยเรียงกลับเป็นเส้นทางต่อเนื่องหนึ่งเดียว (`Continuum of Care`)
4. **Act IV — Translation & Value (สไลด์ 25–28 / เอกสารคำสอน บทที่ 4):** การประยุกต์ในระบบสุขภาพไทย (`Service Plan SAP`, `พ.ร.บ. ระบบสุขภาพปฐมภูมิ พ.ศ. 2562`, `คลินิก NCD คุณภาพ`, `IMC`, `กองทุน LTC ท้องถิ่น`) → การวัดคุณค่า (`Value`) ด้วยตัวชี้วัดผลลัพธ์ (`Outcomes`) ที่ตรงเป้าหมายแต่ละรูปแบบ → การจัดซื้อบริการเชิงกลยุทธ์ (`Strategic Purchasing`: `Redesign · Measure · Pay` ภายใต้ร่ม `TAPIC`) → บทสะท้อนคิดเชื่อมสู่การอภิปรายกรณีศึกษา

---

## ห้องอภิปรายกรณีศึกษาสด 4 กลุ่ม (PowerPoint-Style Live Classroom Case Discussion)

หน้า `exercises.html` ออกแบบในรูปแบบเวทีห้องเรียนสดสไตล์ PowerPoint Live รองรับการสแกน QR Code เช็คอินเข้า **4 กลุ่มย่อย** และซิงค์คำตอบข้ามอุปกรณ์แบบเรียลไทม์ผ่าน WebSocket MQTT (พร้อมระบบสำรอง `BroadcastChannel` และ `localStorage`):

- **กลุ่มที่ 1 และ กลุ่มที่ 2** → วิเคราะห์ **โจทย์ข้อที่ 1:** การเลือกรูปแบบการดูแลผู้ป่วย 2 ระยะ (`Acute Care` เทียบกับ `Chronic Care` ในผู้ป่วยจิตเวชระยะกำเริบเฉียบพลันที่มีภาวะละเลยตนเองรุนแรง เทียบกับระยะอาการสงบคงที่ในชุมชน ตามกรอบ `WHAT · WHY · HOW`)
- **กลุ่มที่ 3 และ กลุ่มที่ 4** → วิเคราะห์ **โจทย์ข้อที่ 2:** การเปรียบเทียบรูปแบบการดูแลผู้ป่วยที่มีความต้องการดูแลต่อเนื่อง 2 กรณี (`Long-Term Care` ในผู้สูงอายุสมองเสื่อมพึ่งพิงถาวร เทียบกับ `Early Integrated Palliative Care` ในผู้ป่วยมะเร็งปอดระยะแพร่กระจาย ครบ 5 มิติ)
- **ทั้ง 4 กลุ่ม (กลุ่มที่ 1–4) ร่วมกัน Contribute** → **โจทย์ข้อที่ 3:** ต้นแบบการดูแลผู้ป่วยโรคเรื้อรังฉบับขยาย (`The Expanded Chronic Care Model` — Barr et al., 2003) กรณีการขยายผลคลินิกเบาหวานระยะสงบสู่เครือข่ายปฐมภูมิและชุมชน 40 แห่ง
- **ทั้ง 4 กลุ่ม (กลุ่มที่ 1–4) ร่วมกัน Contribute** → **โจทย์ข้อที่ 4:** รูปแบบการดูแลสุขภาพตลอดเส้นทางชีวิตผู้ป่วยและผู้ดูแล (`Models of Care Across the Patient Journey`) วิเคราะห์โอกาสที่ระบบบริการพลาดไป (`Missed Opportunities`) ตลอด 3.5 ปีของผู้ป่วยบาดเจ็บไขสันหลังระดับ `C7–T1` และภรรยาผู้ดูแลหลัก

---

## การสลับโหมดสไตล์ Apple tvOS (Apple tvOS Mode Switcher)

ทุกหน้าในชุดสื่อการสอนติดตั้งแถบแคปซูลกระจกฝ้าพร้อมเม็ดยาสไลด์ (`Apple tvOS Sliding Pill Segmented Bar`) และแถบลัดลอยตัว (`tvOS Floating Dock`) เพื่อสลับระหว่าง `Slide` · `Case Discussion` · `เอกสารคำสอน` ได้ทันที พร้อมจดจำตำแหน่งสไลด์และโจทย์ล่าสุดรวมถึงโหมดสีสว่าง/มืดข้ามหน้าอัตโนมัติ

---

## โครงสร้างไฟล์ในคลังโค้ด

```text
models-of-care/
├── index.html                              # หน้าหลักชุดสื่อการสอนและแผนผัง 4 องก์
├── presentation.html                       # ชุดสไลด์บรรยายเชิงโต้ตอบ 32 หน้า (Act I–IV)
├── exercises.html                          # ห้องอภิปรายสด Case Discussion 4 กลุ่ม (PowerPoint Live UI)
├── handout.html                            # เอกสารประกอบคำสอนฉบับเว็บพร้อมแถบสลับโหมด Apple tvOS
├── assets/
│   ├── q10_diagram.png                     # แผนภาพโจทย์ข้อ 3 (Expanded Chronic Care Model)
│   ├── q11_diagram.png                     # แผนภาพโจทย์ข้อ 4 (กราฟ BI-ADL และ 9Q ตลอด 3.5 ปี)
│   └── diagrams/                           # แผนภาพวิชาการความละเอียดสูงประกอบ Slide และเอกสารคำสอน
├── css/
│   ├── styles.css                          # ระบบออกแบบหลัก โทนสว่าง/มืด และ Apple tvOS Switcher
│   └── case-discussion.css                 # สไตล์เวที PowerPoint Live Classroom Case Discussion
├── js/
│   ├── tvos-nav.js                         # ตัวควบคุมเม็ดยาสไลด์ Apple tvOS, โหมดสี และซูมแผนภาพ
│   ├── presentation.js                     # ตัวควบคุมสไลด์ 32 หน้า บันทึกผู้สอน และคีย์ลัด
│   ├── exercises.js                        # ระบบ QR Code, MQTT Sync 4 กลุ่ม และโจทย์ 4 ข้อพร้อมเฉลย
│   ├── handout.js                          # สารบัญ ScrollSpy และปุ่มเปิด–ปิดแนวคำตอบทบทวนตนเอง
│   └── vendor/mqtt.min.js                  # ไลบรารี MQTT WebSocket สำหรับซิงค์ห้องเรียนสดบน GitHub Pages
├── docs/
│   └── teaching-handout-models-of-care.md  # ต้นฉบับเอกสารประกอบคำสอน Markdown จบในตัวเอง
└── exercises/
    └── policy-workshop-exercises.md        # ต้นฉบับใบงานและแนวคำตอบ Case Discussion ทั้ง 4 ข้อ
```
