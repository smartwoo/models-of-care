(function () {
  'use strict';

  const CASES = [
    {
      id: 'case1',
      badge: 'กรณีศึกษาที่ 1 · Urban–Peri-Urban Multimorbidity',
      title: 'วิกฤตความแออัดของโรคไม่ติดต่อเรื้อรังหลายโรคร่วมในเขตเมืองกึ่งชนบท',
      metrics: [
        { value: '4,200 ราย/วัน', label: 'ผู้ป่วยนอก รพ.ศูนย์ (62% อาการคงที่)' },
        { value: '9 ขนาน/วัน', label: 'ค่าเฉลี่ยยาในผู้สูงอายุ ≥ 3 โรคร่วม' },
        { value: '21%', label: 'อัตรานอน รพ.ซ้ำใน 30 วัน' }
      ],
      context:
        'จังหวัดขนาดกลางประชากร 850,000 คน (ผู้สูงอายุ 24%) แผนกผู้ป่วยนอกโรงพยาบาลศูนย์แออัดอย่างหนัก โดยร้อยละ 62 ของคลินิกอายุรกรรมเป็นผู้ป่วยเบาหวานและความดันโลหิตสูงที่อาการคงที่แต่เดินข้ามหน่วยปฐมภูมิใกล้บ้านเพราะไม่มั่นใจคุณภาพยา ขณะเดียวกันผู้สูงอายุที่มี 3 โรคร่วมต้องมาพบแพทย์เฉพาะทาง 3–4 แผนกคนละวัน ได้รับยาซ้ำซ้อนและกลับมานอนโรงพยาบาลซ้ำจากภาวะน้ำตาลต่ำหรือหัวใจล้มเหลวกำเริบถึงร้อยละ 21',
      questions: [
        'เหตุใดการของบสร้างอาคารผู้ป่วยนอกหลังใหม่จึงไม่แก้รากเหง้าของปัญหานี้?',
        'จะออกแบบการดูแลตามกรอบ Chronic Care Model และสร้างความไว้วางใจ (Normative Integration) เพื่อให้เกิดการส่งกลับสู่ปฐมภูมิได้อย่างไร?'
      ],
      recommended: {
        stratification: 'empanel_clinical_social',
        archetype: 'pcn_multimorbidity',
        workforce: 'mdt_pharmacist_nurse',
        payment: 'capitation_ringfenced_p4p',
        governance: 'shared_ehr_quintuple'
      },
      modelSolution: [
        'การจำแนกประชากร: ขึ้นทะเบียนประชากรตามพื้นที่กับเครือข่ายปฐมภูมิ (Empanelment) แยกกลุ่ม NCDs อาการคงที่ (70–80%) ออกจากกลุ่มหลายโรคร่วมซับซ้อนที่รับยา ≥ 5 ขนานหรือเคยนอนโรงพยาบาลซ้ำ',
        'สถาปัตยกรรมบริการ: ใช้บัญชียาและมาตรฐานห้องปฏิบัติการเดียวกันทั้งจังหวัด (Single Formulary & Shared Lab) เพื่อทลายเหตุผลการเดินข้ามปฐมภูมิ และจัดคลินิกสหวิชาชีพรวมนัดวันเดียว (One-Stop Multimorbidity Clinic) สำหรับกลุ่มซับซ้อนสูง',
        'สัดส่วนทักษะกำลังคน: เภสัชกรปฐมภูมิสอบทานและปรับลดยาซ้ำซ้อน (Deprescribing) ร่วมกับพยาบาลเวชปฏิบัติและ อสม. เสริมทักษะการจัดการตนเอง',
        'กลไกการคลัง: เหมาจ่ายรายหัวปรับตามอายุและความเสี่ยงโดยกันวงเงินส่งถึงหน่วยปฐมภูมิจริง (Ring-Fenced Risk-Adjusted Capitation) เสริมด้วย Network P4P จากอัตราดูแลใกล้บ้านสำเร็จและลดการนอน รพ.ซ้ำ',
        'ข้อมูลและการอภิบาล: เชื่อมข้อมูลยาและผลแล็บสองทาง พร้อมให้แพทย์เฉพาะทางร่วมนิเทศทีมปฐมภูมิเพื่อสร้างความไว้วางใจ (Normative Integration)'
      ]
    },
    {
      id: 'case2',
      badge: 'กรณีศึกษาที่ 2 · Remote Highland & Island Disparity',
      title: 'ความเหลื่อมล้ำทางภูมิศาสตร์ในพื้นที่สูงและอำเภอเกาะแก่งห่างไกล',
      metrics: [
        { value: '3.5 ชั่วโมง', label: 'เวลาเดินทางเฉลี่ยเข้า รพ.จังหวัด' },
        { value: '2.3 เท่า', label: 'อัตราตายโรคหลอดเลือดสมอง/มารดาเทียบค่าเฉลี่ย' },
        { value: '45%', label: 'อัตราขาดยาต่อเนื่องในผู้ป่วยจิตเวช/ลมชัก' }
      ],
      context:
        'เขตพื้นที่บริการครอบคลุม 4 อำเภอห่างไกลบนภูเขาสูงและเกาะแก่ง การเดินทางเข้าตัวจังหวัดใช้เวลา 3.5 ชั่วโมงและยากลำบากในฤดูมรสุม โรงพยาบาลชุมชนเผชิญปัญหาแพทย์หมุนเวียนย้ายทุก 1–2 ปี อัตราการเสียชีวิตจากโรคหลอดเลือดสมองเฉียบพลันและภาวะแทรกซ้อนมารดา-ทารกสูงกว่าค่าเฉลี่ยประเทศ 2.3 เท่า และผู้ป่วยจิตเวชเรื้อรังในหมู่บ้านชาติพันธุ์ขาดยาถึงร้อยละ 45 เพราะแบกรับค่าเหมารถเดินทางไม่ไหว',
      questions: [
        'จะจัดวางข่ายงานแม่ข่าย–ลูกข่ายควบคู่การแพทย์ทางไกล (Hub-and-Spoke & Telehealth) ร่วมกับทีมสุขภาพชุมชนอย่างไรให้ตอบโจทย์ทั้งฉุกเฉินและเรื้อรัง?',
        'หากใช้เฉพาะประวัติการเบิกจ่ายโรงพยาบาลย้อนหลังมาจัดสรรงบและจำแนกความเสี่ยงในพื้นที่นี้ จะเกิดอคติอย่างไร?'
      ],
      recommended: {
        stratification: 'empanel_clinical_social',
        archetype: 'hub_spoke_telehealth',
        workforce: 'nurse_chw_supervision',
        payment: 'capitation_remoteness_weight',
        governance: 'offline_sync_equity'
      },
      modelSolution: [
        'การจำแนกประชากร: ผสานการสำรวจครัวเรือนเชิงรุกในหมู่บ้านชาติพันธุ์แทนการพึ่งข้อมูลเบิกจ่ายในอดีต (ป้องกัน Utilization Bias ที่ทำให้คนเข้าไม่ถึงบริการดูเหมือนไม่ป่วย)',
        'สถาปัตยกรรมบริการ: ข่ายงานแม่ข่าย–ลูกข่ายควบคู่การแพทย์ทางไกล (Hub-and-Spoke & Telehealth) รพ.จังหวัดเปิดสายปรึกษาแพทย์เฉพาะทาง 24 ชม. พร้อมช่องทางลำเลียงฉุกเฉิน ส่วนจิตเวช/ลมชักอาการคงที่พบแพทย์ทางไกล ณ รพ.สต. พร้อมกระจายยาใกล้บ้าน',
        'สัดส่วนทักษะกำลังคน: สร้างทีมหลักที่ยั่งยืนในพื้นที่ (พยาบาลเวชปฏิบัติ + เจ้าหน้าที่สาธารณสุข + อสม.ชาติพันธุ์ที่สื่อสารภาษาท้องถิ่นได้) ภายใต้ระบบนิเทศทางไกลเชิงสนับสนุนจากแม่ข่าย',
        'กลไกการคลัง: เหมาจ่ายรายหัวถ่วงน้ำหนักความห่างไกลทางภูมิศาสตร์และความยากจน (Remoteness & Deprivation-Weighted Capitation) พร้อมกองทุนสนับสนุนการส่งต่อฉุกเฉินชุมชน',
        'ข้อมูลและการอภิบาล: ระบบทะเบียนและแผนการดูแลที่ทำงานออฟไลน์แล้วซิงก์เมื่อมีสัญญาณได้ พร้อมกำกับตัวชี้วัดความเป็นธรรมทางสุขภาพ (Health Equity) เทียบระหว่างอำเภอห่างไกลกับตัวเมือง'
      ]
    },
    {
      id: 'case3',
      badge: 'กรณีศึกษาที่ 3 · Post-Acute Transition Bottleneck',
      title: 'คอขวดเตียงผู้ป่วยในและรอยต่อหลังจำหน่ายของผู้สูงอายุภาวะพึ่งพิง',
      metrics: [
        { value: '118%', label: 'อัตราครองเตียงอายุรกรรม/ออร์โธปิดิกส์' },
        { value: '34%', label: 'เกิดแผลกดทับ/ติดเชื้อ/ล้มซ้ำใน 90 วันหลังจำหน่าย' },
        { value: '40%', label: 'ผู้ดูแลในครอบครัวต้องลาออกจากงาน/เครียดสูง' }
      ],
      context:
        'โรงพยาบาลศูนย์มีอัตราครองเตียงผู้ป่วยในร้อยละ 118 จนต้องเสริมเตียงริมทางเดิน เพื่อระบายเตียงภายใต้ระบบจ่ายเงิน DRG โรงพยาบาลจึงเร่งจำหน่ายผู้สูงอายุโรคหลอดเลือดสมองและกระดูกสะโพกหักทันทีที่พ้นวิกฤต ผลคือภายใน 90 วันหลังจำหน่าย ร้อยละ 34 เกิดแผลกดทับรุนแรง ติดเชื้อ หรือล้มซ้ำกลับเข้าห้องฉุกเฉิน และผู้ดูแลในครอบครัวร้อยละ 40 ต้องลาออกจากงานหรือเกิดภาวะหมดไฟเพราะไร้ระบบรองรับ',
      questions: [
        'จะร้อยเรียง Transitional Care, Intermediate Care และ Community LTC อย่างไรให้ปิดช่องว่าง 90 วันทองของการฟื้นฟู?',
        'ต้องเปลี่ยนวิธีจ่ายเงินจาก DRG แยกส่วนไปสู่รูปแบบใดจึงจะจูงใจให้โรงพยาบาลศูนย์ โรงพยาบาลชุมชน และชุมชนดูแลต่อเนื่องเป็นทีมเดียวกัน?'
      ],
      recommended: {
        stratification: 'discharge_functional_screen',
        archetype: 'transitional_imc_ltc',
        workforce: 'rehab_cm_caregiver_respite',
        payment: 'episode_bundled_ltc',
        governance: 'shared_rehab_adl_caregiver'
      },
      modelSolution: [
        'การจำแนกประชากร: ประเมินสมรรถนะ (ADL) ความเสี่ยงภาวะแทรกซ้อน และความพร้อมของผู้ดูแลตั้งแต่วันแรกรับไว้ในหอผู้ป่วยใน เพื่อวางแผนเส้นทางหลังจำหน่ายล่วงหน้า',
        'สถาปัตยกรรมบริการ: เชื่อม 3 รูปแบบไร้รอยต่อ คือ พยาบาลดูแลระยะเปลี่ยนผ่าน (Transitional Care) -> หอฟื้นฟูกึ่งเฉียบพลันใน รพ.ชุมชนใกล้บ้าน (Intermediate Care Step-Down) -> โรงพยาบาลที่บ้านและการดูแลระยะยาวฐานชุมชน (Community LTC)',
        'สัดส่วนทักษะกำลังคนและผู้ดูแล: นักกายภาพบำบัด พยาบาลเยี่ยมบ้าน Care Manager และ Caregiver ชุมชน พร้อมจัดบริการพักภาระผู้ดูแล (Respite Care) อุปกรณ์ช่วยที่บ้าน และสายด่วน 24 ชม.',
        'กลไกการคลัง: เปลี่ยนจาก DRG แยกส่วนเป็น เหมาจ่ายรวมตลอดเส้นทางการดูแล 90 วัน (90-Day Episode Bundled Payment) แบ่งปันงบระหว่าง รพ.ศูนย์ รพ.ชุมชน และทีมฟื้นฟูชุมชน เชื่อมกับกองทุน LTC ท้องถิ่น',
        'ข้อมูลและการอภิบาล: แผนฟื้นฟูร่วมดิจิทัล ติดตามคะแนน Barthel ADL ที่ 30/60/90 วัน อัตราภาวะแทรกซ้อนหลังจำหน่าย และสุขภาวะของผู้ดูแลในครอบครัว'
      ]
    },
    {
      id: 'case4',
      badge: 'กรณีศึกษาที่ 4 · Metropolitan Telehealth & Quaternary Prevention',
      title: 'กับดักการขยายบริการการแพทย์ทางไกลในมหานครที่มีความเหลื่อมล้ำสูง',
      metrics: [
        { value: '3 เท่า', label: 'ยอดใช้บริการพุ่งเกินเป้า (82% อาการเล็กน้อยวัยทำงาน)' },
        { value: '+40%', label: 'การสั่งแล็บซ้ำซ้อนและยาปฏิชีวนะเพิ่มขึ้น' },
        { value: '4%', label: 'สัดส่วนผู้สูงอายุยากจนในชุมชนแออัดที่เข้าถึง' }
      ],
      context:
        'มหานครเปิดตัวโครงการ Telemedicine และส่งยาถึงบ้านผ่านแอปพลิเคชันสมาร์ตโฟนร่วมกับคลินิกและร้านยา โดยจ่ายเงินชดเชยแบบตามรายการบริการรายครั้งของการปรึกษา (Fee-for-Service per tele-visit) หลังผ่านไป 6 เดือน ยอดใช้บริการพุ่ง 3 เท่าแต่ร้อยละ 82 เป็นวัยทำงานที่ป่วยเล็กน้อยหายเองได้ มีการสั่งแล็บคัดกรองซ้ำซ้อนและจ่ายยาปฏิชีวนะเพิ่มขึ้นร้อยละ 40 งบบานปลาย ขณะที่ผู้สูงอายุยากจนในชุมชนแออัดเข้าถึงเพียงร้อยละ 4',
      questions: [
        'โครงการนี้เกิดผลข้างเคียงเชิงระบบอย่างไรเมื่อวิเคราะห์ด้วยกรอบเป้าหมายห้ามิติ (Quintuple Aim) และการป้องกันระดับที่สี่ (Quaternary Prevention)?',
        'จะปรับรูปแบบการจัดบริการและวิธีจ่ายเงินอย่างไรให้ Telemedicine เสริมความเข้มแข็งของปฐมภูมิและลดความเหลื่อมล้ำแทนการกระตุ้นอุปสงค์เทียม?'
      ],
      recommended: {
        stratification: 'empanel_clinical_social',
        archetype: 'empaneled_hybrid_telehealth',
        workforce: 'mdt_pharmacist_nurse',
        payment: 'capitation_ringfenced_p4p',
        governance: 'quaternary_equity_audit'
      },
      modelSolution: [
        'การวินิจฉัยและการจำแนกประชากร: โครงการเดิมล้มเหลวด้านความเป็นธรรมทางสุขภาพ (Digital Divide) และละเมิดหลัก Quaternary Prevention จากแรงจูงใจ FFS รายครั้ง จึงต้องผูกผู้ใช้บริการเข้ากับการขึ้นทะเบียนหน่วยปฐมภูมิประจำตัวและทำทะเบียนกลุ่มเปราะบางในชุมชนแออัดเชิงรุก',
        'สถาปัตยกรรมบริการ: เปลี่ยนจากแอปพลิเคชันแยกส่วนลอยตัว เป็น การแพทย์ทางไกลที่ฝังอยู่ในเครือข่ายปฐมภูมิประจำตัว (Empaneled Primary Care-Integrated Telehealth) พร้อมตั้งจุดเชื่อมต่อการแพทย์ทางไกลในชุมชนแออัดที่มีเจ้าหน้าที่/อสม. ช่วยเหลือ (Assisted Community Telehealth)',
        'สัดส่วนทักษะกำลังคน: พยาบาลเวชปฏิบัติและเภสัชกรชุมชนคัดกรองอาการเจ็บป่วยเล็กน้อยตามแนวทางใช้ยาสมเหตุผล (Rational Drug Use) และดูแลผู้สูงอายุติดบ้านร่วมกับทีมหมอครอบครัว',
        'กลไกการคลัง: ยกเลิกการจ่าย Fee-for-Service รายครั้งแบบปลายเปิดสำหรับการปรึกษาทางไกลทั่วไป แล้วรวมเป็นส่วนหนึ่งของงบเหมาจ่ายรายหัวปฐมภูมิที่ปรับตามความเสี่ยงและเศรษฐานะ',
        'ข้อมูลและการอภิบาล: เชื่อมประวัติการปรึกษาและจ่ายยาเข้าเวชระเบียนปฐมภูมิกลางเพื่อหยุดการตรวจแล็บซ้ำซ้อน กำกับอัตราการใช้ยาปฏิชีวนะ (Quaternary Prevention) และวัดการเข้าถึงแยกตามกลุ่มรายได้ (Health Equity)'
      ]
    }
  ];

  const OPTIONS = {
    stratification: [
      { value: '', label: '— เลือกแนวทางการขึ้นทะเบียนและจำแนกประชากร —' },
      { value: 'passive_walkin', label: 'ไม่ขึ้นทะเบียนตายตัว ให้ประชาชนเลือกเดินเข้าหน่วยบริการใดก็ได้เมื่อมีอาการ (Passive Walk-In)' },
      { value: 'claims_only', label: 'จำแนกความเสี่ยงจากฐานข้อมูลประวัติการเบิกจ่ายค่าบริการในโรงพยาบาลย้อนหลังเพียงอย่างเดียว' },
      { value: 'empanel_clinical_social', label: 'ขึ้นทะเบียนประชากรกับทีมปฐมภูมิ (Empanelment) + จำแนกความเสี่ยงผสานข้อมูลคลินิกและการสำรวจความเปราะบางทางสังคมเชิงรุก' },
      { value: 'discharge_functional_screen', label: 'คัดกรองสมรรถนะ (ADL) ความซับซ้อนของโรค และความพร้อมครอบครัวตั้งแต่วันแรกรับใน รพ. เชื่อมทะเบียนปฐมภูมิพื้นที่' }
    ],
    archetype: [
      { value: '', label: '— เลือกสถาปัตยกรรมรูปแบบบริการหลัก —' },
      { value: 'expand_hospital_opd', label: 'ขยายห้องตรวจผู้ป่วยนอกและเพิ่มเตียงเฉพาะทางในโรงพยาบาลศูนย์ (Hospital Capacity Expansion)' },
      { value: 'pcn_multimorbidity', label: 'เครือข่ายปฐมภูมิสหวิชาชีพ (บัญชียา/แล็บมาตรฐานเดียวกับ รพ.) + คลินิกรวมนัดวันเดียวสำหรับผู้ป่วยหลายโรคร่วมซับซ้อน' },
      { value: 'hub_spoke_telehealth', label: 'ข่ายงานแม่ข่าย–ลูกข่ายควบคู่การแพทย์ทางไกล 24 ชม. + ช่องทางลำเลียงฉุกเฉิน + ระบบส่งกลับรับยาใกล้บ้าน (Counter-Referral)' },
      { value: 'transitional_imc_ltc', label: 'ร้อยเรียงการดูแลระยะเปลี่ยนผ่าน (Transitional Care) -> หอฟื้นฟูกึ่งเฉียบพลัน รพ.ชุมชน (Intermediate Care) -> ดูแลระยะยาวชุมชน (LTC)' },
      { value: 'standalone_telehealth_app', label: 'แอปพลิเคชันการแพทย์ทางไกลแยกส่วนอิสระ เรียกพบแพทย์คนใดก็ได้แบบรายครั้งและส่งยาทางไปรษณีย์' },
      { value: 'empaneled_hybrid_telehealth', label: 'การแพทย์ทางไกลที่ฝังในทีมปฐมภูมิประจำตัว + จุดบริการดิจิทัลมีผู้ช่วยในชุมชนแออัด (Assisted Community Telehealth)' }
    ],
    workforce: [
      { value: '', label: '— เลือกการจัดสัดส่วนทักษะกำลังคนและระบบดูแลผู้ดูแล —' },
      { value: 'physician_only', label: 'กำหนดให้แพทย์เป็นผู้ตรวจและสั่งยาเองทุกขั้นตอนเพื่อควบคุมมาตรฐานทางคลินิก' },
      { value: 'mdt_pharmacist_nurse', label: 'ทีมสหวิชาชีพแบ่งงาน: เภสัชกรสอบทาน/ปรับลดยาซ้ำซ้อน + พยาบาลเวชปฏิบัติและ อสม. เสริมพลังการจัดการตนเอง' },
      { value: 'nurse_chw_supervision', label: 'สร้างทีมหลักประจำพื้นที่ (พยาบาลเวชปฏิบัติ + อสม.ภาษาท้องถิ่น) พร้อมระบบแพทย์แม่ข่ายนิเทศทางไกลเชิงสนับสนุน' },
      { value: 'family_only_home', label: 'ส่งผู้ป่วยกลับไปให้สมาชิกในครอบครัวดูแลกันเองที่บ้านทันทีเพื่อประหยัดงบประมาณบุคลากร' },
      { value: 'rehab_cm_caregiver_respite', label: 'ทีมกายภาพบำบัด + Care Manager + Caregiver ชุมชน พร้อมระบบพักภาระผู้ดูแล (Respite Care) และสายด่วน 24 ชม.' }
    ],
    payment: [
      { value: '', label: '— เลือกกลไกการจ่ายเงินชดเชยแก่ผู้ให้บริการ —' },
      { value: 'ffs_open', label: 'จ่ายตามรายการบริการรายครั้งแบบปลายเปิด (Open-Ended Fee-for-Service) ตามจำนวนครั้งที่มาตรวจหรือปรึกษาทางไกล' },
      { value: 'drg_hospital_only', label: 'จ่ายตามกลุ่มวินิจฉัยโรคร่วม (DRG) เฉพาะช่วงนอนโรงพยาบาลศูนย์ ส่วนหน่วยปฐมภูมิใช้งบประจำเท่าเดิม' },
      { value: 'capitation_unprotected', label: 'จ่ายเหมาจ่ายรายหัวอัตราเดียวเท่ากันทุกพื้นที่ โดยโอนผ่านงบรวมของโรงพยาบาลแม่ข่ายทั้งหมด' },
      { value: 'capitation_ringfenced_p4p', label: 'เหมาจ่ายรายหัวปรับตามอายุ/ความเสี่ยง กันวงเงินถึงหน่วยปฐมภูมิจริง (Ring-Fenced) + จ่ายเสริมผลลัพธ์เครือข่าย (Network P4P)' },
      { value: 'capitation_remoteness_weight', label: 'เหมาจ่ายรายหัวถ่วงน้ำหนักความห่างไกลและความยากจน + งบโครงสร้างสื่อสารและกองทุนส่งต่อฉุกเฉินชุมชน' },
      { value: 'episode_bundled_ltc', label: 'เหมาจ่ายรวมตลอดช่วงการดูแล 90 วัน (Episode Bundled Payment) แบ่งปันงบระหว่าง รพ.ศูนย์ รพ.ชุมชน และฟื้นฟูชุมชน + กองทุน LTC' }
    ],
    governance: [
      { value: '', label: '— เลือกระบบข้อมูลและการกำกับติดตามผลลัพธ์ —' },
      { value: 'visit_volume_kpi', label: 'วัดความสำเร็จจากจำนวนครั้งของผู้มารับบริการ (Visit Volume) และอัตราครองเตียงของโรงพยาบาล' },
      { value: 'shared_ehr_quintuple', label: 'เชื่อมเวชระเบียนยา/แล็บสองทาง + แผนดูแลร่วม + วัดผลครบเป้าหมายห้ามิติ (Quintuple Aim) และความไว้วางใจเครือข่าย' },
      { value: 'offline_sync_equity', label: 'ทะเบียนและแผนดูแลที่รองรับโหมดออฟไลน์-ซิงก์ + กำกับช่องว่างผลลัพธ์สุขภาพระหว่างพื้นที่ห่างไกลกับเมือง (Health Equity)' },
      { value: 'shared_rehab_adl_caregiver', label: 'แผนฟื้นฟูดิจิทัลร่วมข้ามระดับ + ติดตามคะแนนสมรรถนะ ADL ที่ 30/60/90 วัน อัตราแทรกซ้อน และความเครียดผู้ดูแล' },
      { value: 'quaternary_equity_audit', label: 'เชื่อมประวัติปรึกษาทางไกลเข้าเวชระเบียนปฐมภูมิกลาง + กำกับการใช้ยาสมเหตุผล/แล็บซ้ำซ้อน (Quaternary Prevention) + วัดการเข้าถึงกลุ่มยากจน' }
    ]
  };

  let activeCaseIndex = 0;

  const tabsContainer = document.getElementById('case-tabs');
  const badgeEl = document.getElementById('case-badge');
  const titleEl = document.getElementById('case-title');
  const metricsEl = document.getElementById('case-metrics');
  const contextEl = document.getElementById('case-context');
  const questionsEl = document.getElementById('case-questions');
  const solutionListEl = document.getElementById('facilitator-solution-list');
  const solutionBodyEl = document.getElementById('facilitator-solution-body');
  const toggleSolutionBtn = document.getElementById('btn-toggle-solution');

  const groupNameInput = document.getElementById('input-group-name');
  const selectStrat = document.getElementById('select-stratification');
  const selectArch = document.getElementById('select-archetype');
  const selectWork = document.getElementById('select-workforce');
  const selectPay = document.getElementById('select-payment');
  const selectGov = document.getElementById('select-governance');
  const notesArea = document.getElementById('textarea-rationale');

  const diagBox = document.getElementById('diagnostic-box');
  const diagScoreEl = document.getElementById('diagnostic-score');
  const diagMeterEl = document.getElementById('diagnostic-meter-fill');
  const diagStatusEl = document.getElementById('diagnostic-status');
  const diagFeedbackEl = document.getElementById('diagnostic-feedback');

  const exportMdBtn = document.getElementById('btn-export-md');
  const printWorksheetBtn = document.getElementById('btn-print-worksheet');
  const resetCaseBtn = document.getElementById('btn-reset-case');

  function populateSelect(selectEl, items) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    items.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.value;
      opt.textContent = item.label;
      selectEl.appendChild(opt);
    });
  }

  function getStorageKey(caseId) {
    return 'moc_exercise_' + caseId;
  }

  function loadState(caseId) {
    try {
      const raw = localStorage.getItem(getStorageKey(caseId));
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      stratification: '',
      archetype: '',
      workforce: '',
      payment: '',
      governance: '',
      rationale: ''
    };
  }

  function saveState() {
    const c = CASES[activeCaseIndex];
    const data = {
      stratification: selectStrat.value,
      archetype: selectArch.value,
      workforce: selectWork.value,
      payment: selectPay.value,
      governance: selectGov.value,
      rationale: notesArea.value
    };
    try {
      localStorage.setItem(getStorageKey(c.id), JSON.stringify(data));
      if (groupNameInput) {
        localStorage.setItem('moc_group_name', groupNameInput.value);
      }
    } catch (_) {}
  }

  function evaluateCoherence() {
    const c = CASES[activeCaseIndex];
    const s = selectStrat.value;
    const a = selectArch.value;
    const w = selectWork.value;
    const p = selectPay.value;
    const g = selectGov.value;

    const selectedCount = [s, a, w, p, g].filter(Boolean).length;
    if (selectedCount === 0) {
      diagBox.className = 'diagnostic-box';
      diagScoreEl.textContent = 'รอการออกแบบ (0 / 5 องค์ประกอบ)';
      diagMeterEl.style.width = '0%';
      diagStatusEl.textContent = 'เริ่มต้นเลือกองค์ประกอบทั้ง 5 ด้านเพื่อตรวจสอบความสอดคล้องเชิงระบบ';
      diagFeedbackEl.innerHTML = '<li>ระบบจะวิเคราะห์ความสอดคล้องระหว่างรูปแบบบริการ กำลังคน การจ่ายเงิน และความเป็นธรรมทางสุขภาพแบบอัตโนมัติ</li>';
      return;
    }

    let score = 0;
    const notes = [];

    // 1. Stratification evaluation
    if (s === 'passive_walkin') {
      score += 4;
      notes.push('การไม่ขึ้นทะเบียนประชากร (ไร้ Empanelment) ทำให้ไม่มีทีมใดรับผิดชอบติดตามผู้ป่วยกลุ่มเสี่ยงเชิงรุกในชุมชน (Bodenheimer et al., 2014)');
    } else if (s === 'claims_only') {
      score += (c.id === 'case2' || c.id === 'case4') ? 5 : 10;
      notes.push('การใช้เฉพาะประวัติเบิกจ่ายในอดีตเสี่ยงต่ออคติ (Utilization Bias): ประชากรยากจนหรืออยู่ห่างไกลที่เข้าไม่ถึงโรงพยาบาลจะถูกประเมินว่าความเสี่ยงต่ำทั้งที่ป่วยหนัก (Hanson et al., 2022)');
    } else if (s === c.recommended.stratification || s === 'empanel_clinical_social' || s === 'discharge_functional_screen') {
      score += 20;
      notes.push('จุดแข็งด้านประชากร: การขึ้นทะเบียนควบคู่การคัดกรองความเสี่ยงทั้งมิติคลินิก การทำหน้าที่ และปัจจัยทางสังคม ช่วยให้จัดความเข้มข้นบริการได้ตรงจุดและเป็นธรรม');
    }

    // 2. Archetype evaluation
    if (a === 'expand_hospital_opd') {
      score += 4;
      notes.push('กับดักโครงสร้างพื้นฐาน: การขยายห้องตรวจหรือเตียง รพ.ศูนย์ โดยไม่ปรับรูปแบบบริการ จะยิ่งดึงดูดการเดินข้ามระดับปฐมภูมิ (Allocative Inefficiency)');
    } else if (a === 'standalone_telehealth_app') {
      score += 5;
      notes.push('การแพทย์ทางไกลแบบแยกส่วนลอยตัวทำลายความต่อเนื่องของการดูแล (Continuity) และมักทิ้งผู้สูงอายุที่ขาดทักษะดิจิทัลไว้ข้างหลัง');
    } else if (a === c.recommended.archetype) {
      score += 22;
      notes.push('จุดแข็งด้านสถาปัตยกรรมบริการ: รูปแบบบริการที่เลือกตอบโจทย์รากเหง้าของกรณีศึกษานี้โดยตรง และเชื่อมรอยต่อขาขึ้น–ขาลงอย่างชัดเจน');
    } else if (a) {
      score += 14;
      notes.push('ข้อสังเกตด้านสถาปัตยกรรมบริการ: เป็นรูปแบบบริการแบบบูรณาการที่ดี แต่อาจลองพิจารณาความจำเพาะกับโจทย์หลักของกรณีศึกษานี้เพิ่มเติม');
    }

    // 3. Workforce evaluation
    if (w === 'physician_only') {
      score += 5;
      notes.push('คอขวดกำลังคน: การผูกทุกกิจกรรมไว้กับแพทย์เพียงวิชาชีพเดียวทำให้ระบบไม่สามารถขยายการดูแลเชิงรุกหรือติดตามผู้ป่วยโรคเรื้อรังในชุมชนได้ทัน');
    } else if (w === 'family_only_home') {
      score += 4;
      notes.push('ความเสี่ยงต่อครอบครัว: การส่งผู้ป่วยภาวะพึ่งพิงกลับบ้านโดยไร้ทีมหนุนเสริมและบริการพักภาระ (Respite Care) จะผลักให้ผู้ดูแลหมดไฟและผู้ป่วยเกิดภาวะแทรกซ้อนซ้ำ (Shepperd et al., 2022)');
    } else if (w === c.recommended.workforce) {
      score += 20;
      notes.push('จุดแข็งด้านกำลังคน: กระจายสัดส่วนทักษะสหวิชาชีพ (Skill-Mix Innovation) ได้เต็มศักยภาพและคำนึงถึงการหนุนเสริมครอบครัว/ชุมชน');
    } else if (w) {
      score += 15;
    }

    // 4. Payment alignment evaluation (Crucial institutional check!)
    if (p === 'ffs_open') {
      score += 3;
      notes.push('ความไม่สอดคล้องรุนแรงด้านการคลัง: การจ่ายรายครั้งแบบปลายเปิด (FFS) จูงใจให้เพิ่มปริมาณการตรวจระยะสั้น สั่งแล็บซ้ำซ้อน และดึงผู้ป่วยไว้ในสถานพยาบาล ขัดแย้งกับเป้าหมายการบูรณาการ (OECD, 2016)');
    } else if (p === 'drg_hospital_only') {
      score += 6;
      notes.push('ช่องว่างการคลังรอยต่อ: การจ่าย DRG เฉพาะในโรงพยาบาลจูงใจให้จำหน่ายผู้ป่วยเร็ว แต่ไม่มีเม็ดเงินตามไปสนับสนุนทีมฟื้นฟูและปฐมภูมิในช่วง 90 วันอันตรายหลังจำหน่าย');
    } else if (p === 'capitation_unprotected') {
      score += 9;
      notes.push('ความเสี่ยงงบปฐมภูมิรั่วไหล: เหมาจ่ายอัตราเดียวไม่สะท้อนความเหลื่อมล้ำพื้นที่ และหากโอนรวมในงบโรงพยาบาลแม่ข่ายโดยไม่กันวงเงิน งบปฐมภูมิมักถูกดึงไปอุดหนุนผู้ป่วยใน (Hanson et al., 2022)');
    } else if (p === c.recommended.payment) {
      score += 20;
      notes.push('จุดแข็งด้านการคลัง: กลไกจ่ายเงินชดเชยสอดคล้องเป็นเนื้อเดียวกับสถาปัตยกรรมบริการ สร้างแรงจูงใจร่วมกันข้ามระดับบริการ');
    } else if (p) {
      score += 15;
      notes.push('กลไกการคลังอยู่ในทิศทางหนุนเสริมปฐมภูมิและการบูรณาการ แต่อาจปรับให้เจาะจงกับรอยต่อของกรณีศึกษานี้ยิ่งขึ้น');
    }

    // 5. Governance & Information evaluation
    if (g === 'visit_volume_kpi') {
      score += 4;
      notes.push('กับดักตัวชี้วัด: การวัดผลงานจากปริมาณผู้มารับบริการ (Visit Volume) จะลงโทษทีมปฐมภูมิที่ป้องกันโรคได้ดีจนคนไม่ต้องเข้าโรงพยาบาล');
    } else if (g === c.recommended.governance) {
      score += 18;
      notes.push('จุดแข็งด้านข้อมูลและการอภิบาล: เชื่อมข้อมูลแผนการดูแลร่วมตรงจุด และกำกับผลลัพธ์ครบทั้งเป้าหมายห้ามิติ (Quintuple Aim) และการป้องกันระดับที่สี่');
    } else if (g) {
      score += 14;
    }

    if (score > 100) score = 100;

    diagScoreEl.textContent = 'คะแนนความสอดคล้องเชิงระบบ: ' + score + ' / 100 (' + selectedCount + '/5 องค์ประกอบ)';
    diagMeterEl.style.width = score + '%';

    if (selectedCount < 5) {
      diagBox.className = 'diagnostic-box warning';
      diagStatusEl.textContent = 'ออกแบบไปบางส่วนแล้ว — กรุณาเลือกให้ครบทั้ง 5 องค์ประกอบเพื่อดูภาพรวมความสอดคล้องทั้งระบบ';
    } else if (score >= 82) {
      diagBox.className = 'diagnostic-box aligned';
      diagStatusEl.textContent = 'สอดคล้องเชิงสถาบันระดับสูง (High Institutional Alignment): รูปแบบบริการ กำลังคน การคลัง และธรรมาภิบาลหนุนเสริมไปในทิศทางเดียวกัน';
    } else if (score >= 55) {
      diagBox.className = 'diagnostic-box warning';
      diagStatusEl.textContent = 'สอดคล้องปานกลาง (Partial Alignment): มีแนวคิดบริการที่ดีแต่ยังมีบางกลไก (เช่น การเงินหรือข้อมูล) ที่อาจดึงระบบกลับสู่สภาพเดิม';
    } else {
      diagBox.className = 'diagnostic-box misaligned';
      diagStatusEl.textContent = 'เกิดความขัดแย้งเชิงสถาบัน (Institutional Misalignment): กลไกที่เลือกส่งสัญญาณแรงจูงใจสวนทางกันและเสี่ยงล้มเหลวเมื่อนำไปปฏิบัติจริง';
    }

    diagFeedbackEl.innerHTML = notes.map((n) => '<li>' + n + '</li>').join('');
  }

  function renderCase(index) {
    activeCaseIndex = index;
    const c = CASES[index];

    // Update tabs
    Array.from(tabsContainer.children).forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
    });

    badgeEl.textContent = c.badge;
    titleEl.textContent = c.title;
    contextEl.textContent = c.context;

    metricsEl.innerHTML = c.metrics
      .map(
        (m) =>
          '<div class="metric-item">' +
          '<span class="metric-value">' + m.value + '</span>' +
          '<span class="metric-label">' + m.label + '</span>' +
          '</div>'
      )
      .join('');

    questionsEl.innerHTML = c.questions.map((q) => '<li>' + q + '</li>').join('');
    solutionListEl.innerHTML = c.modelSolution.map((s) => '<li>' + s + '</li>').join('');

    // Collapse facilitator solution when switching cases
    solutionBodyEl.classList.remove('open');
    toggleSolutionBtn.textContent = 'แสดงแนวทางการออกแบบเชิงนโยบาย (สำหรับวิทยากร / ตรวจทานหลังทำเสร็จ)';

    // Restore saved form state
    const saved = loadState(c.id);
    selectStrat.value = saved.stratification || '';
    selectArch.value = saved.archetype || '';
    selectWork.value = saved.workforce || '';
    selectPay.value = saved.payment || '';
    selectGov.value = saved.governance || '';
    notesArea.value = saved.rationale || '';

    evaluateCoherence();
  }

  function getSelectedText(selectEl) {
    if (!selectEl || !selectEl.value) return '(ยังไม่ได้ระบุ)';
    const opt = selectEl.options[selectEl.selectedIndex];
    return opt ? opt.textContent : '(ยังไม่ได้ระบุ)';
  }

  function exportMarkdownWorksheet() {
    const c = CASES[activeCaseIndex];
    const groupName = (groupNameInput && groupNameInput.value.trim()) ? groupNameInput.value.trim() : 'ผู้เข้าอบรม / กลุ่มย่อย';
    const dateStr = new Date().toISOString().slice(0, 10);

    const feedbackItems = Array.from(diagFeedbackEl.querySelectorAll('li'))
      .map((li) => '- ' + li.textContent)
      .join('\n');

    const md = [
      '# ใบงานการออกแบบรูปแบบการจัดบริการสุขภาพ (Model of Care Policy Blueprint)',
      '',
      '- **ผู้จัดทำ / กลุ่ม:** ' + groupName,
      '- **วันที่:** ' + dateStr,
      '- **โจทย์กรณีศึกษา:** ' + c.title + ' (' + c.badge + ')',
      '- **ผลการประเมินความสอดคล้องเบื้องต้น:** ' + diagScoreEl.textContent,
      '',
      '## 1. พิมพ์เขียวองค์ประกอบเชิงระบบ 5 ด้าน',
      '',
      '1. **การขึ้นทะเบียนและจำแนกความเสี่ยงประชากร (Empanelment & Risk Stratification):** ' + getSelectedText(selectStrat),
      '2. **สถาปัตยกรรมรูปแบบบริการหลักและรอยต่อ (Model of Care Archetype):** ' + getSelectedText(selectArch),
      '3. **สัดส่วนทักษะกำลังคนและการหนุนเสริมผู้ดูแล (Workforce Skill-Mix):** ' + getSelectedText(selectWork),
      '4. **กลไกการจ่ายเงินชดเชยเชิงยุทธศาสตร์ (Provider Payment Alignment):** ' + getSelectedText(selectPay),
      '5. **ระบบข้อมูลและการกำกับเป้าหมายห้ามิติ (Interoperability & Quintuple Aim):** ' + getSelectedText(selectGov),
      '',
      '## 2. ผลการวินิจฉัยความสอดคล้องเชิงสถาบัน (System Coherence Analysis)',
      '',
      '**สถานะ:** ' + diagStatusEl.textContent,
      '',
      feedbackItems,
      '',
      '## 3. เหตุผลเชิงนโยบายและแผนการขับเคลื่อนในพื้นที่ (Executive Rationale & Action Plan)',
      '',
      notesArea.value.trim() || '(ไม่ได้ระบุบันทึกเพิ่มเติม)',
      ''
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model-of-care-blueprint-' + c.id + '.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Initialize UI
  populateSelect(selectStrat, OPTIONS.stratification);
  populateSelect(selectArch, OPTIONS.archetype);
  populateSelect(selectWork, OPTIONS.workforce);
  populateSelect(selectPay, OPTIONS.payment);
  populateSelect(selectGov, OPTIONS.governance);

  if (groupNameInput) {
    groupNameInput.value = localStorage.getItem('moc_group_name') || '';
    groupNameInput.addEventListener('input', saveState);
  }

  CASES.forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'case-tab-btn' + (idx === 0 ? ' active' : '');
    btn.id = 'tab-' + c.id;
    btn.textContent = 'กรณีที่ ' + (idx + 1);
    btn.addEventListener('click', () => renderCase(idx));
    tabsContainer.appendChild(btn);
  });

  [selectStrat, selectArch, selectWork, selectPay, selectGov].forEach((el) => {
    el.addEventListener('change', () => {
      saveState();
      evaluateCoherence();
    });
  });

  notesArea.addEventListener('input', saveState);

  toggleSolutionBtn.addEventListener('click', () => {
    const isOpen = solutionBodyEl.classList.toggle('open');
    toggleSolutionBtn.textContent = isOpen
      ? 'ซ่อนแนวทางการออกแบบเชิงนโยบาย'
      : 'แสดงแนวทางการออกแบบเชิงนโยบาย (สำหรับวิทยากร / ตรวจทานหลังทำเสร็จ)';
  });

  exportMdBtn.addEventListener('click', exportMarkdownWorksheet);
  printWorksheetBtn.addEventListener('click', () => window.print());
  resetCaseBtn.addEventListener('click', () => {
    selectStrat.value = '';
    selectArch.value = '';
    selectWork.value = '';
    selectPay.value = '';
    selectGov.value = '';
    notesArea.value = '';
    saveState();
    evaluateCoherence();
  });

  renderCase(0);
})();
