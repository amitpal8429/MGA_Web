import { useState } from "react";
import { Plus, Minus } from "lucide-react";

/* ==================================================================
   COMMON FAQS — fallback when a course has no specific FAQs
================================================================== */
const COMMON_FAQS = [
  { q: "What is the eligibility criteria for these programs?", a: "Most certificate and PG diploma programs require an MBBS degree with valid registration. Fellowships generally expect MBBS, MD, MS or DNB — the exact requirement is listed on each program's detail page." },
  { q: "How are the programs delivered?", a: "Programs combine self-paced online modules with live faculty-led sessions. Fellowships and diplomas add a hospital-based clinical training component in the later months." },
  { q: "How do I enroll in a program?", a: "Open any program page and use the Enquire Now button — our admissions team will reach out with the fee structure, intake dates, and next steps." },
  { q: "Is the certification recognised?", a: "Yes. Certificates are ACTD, CPD-aligned and issued on successful completion of the assessments and, where applicable, the clinical training component." },
  { q: "Can I enroll in more than one program at a time?", a: "Yes, you can enrol in multiple programs and access each of them at your own pace, provided the schedules don't clinically overlap." },
];

/* ==================================================================
   PG DIPLOMA FAQs — Slug Direct Map (No normalization needed)
================================================================== */
const PG_FAQS = {
  "pg-diploma-in-reproductive-child-health": [
    { q: "Is this a self-paced RCH programme for doctors?", a: "Yes. The diploma runs for 12 months on flexible online modules, with live sessions 2–3 times a month in the evenings and on weekends. Every session is recorded, so you can catch up if you miss a class and keep up with your clinical work." },
    { q: "Can MBBS doctors enroll in the PG Diploma in Reproductive Child Health?", a: "Yes. You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally, and is also intended for professionals with MD, MS, DNB or DGO qualifications." },
    { q: "Is the PG Diploma in Reproductive Child Health a government postgraduate degree?", a: "No. It is a professional skill-development course. It is not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat. It is a 1-year upskilling and certification program for eligible medical professionals." },
    { q: "Which pregnancy and childbirth topics does the diploma cover?", a: "It covers normal and high-risk pregnancy, antenatal and postnatal care, breastfeeding, and maternal and newborn emergencies. Modules include advanced antenatal care and pregnancy surveillance, high-risk pregnancy and maternal-fetal care, and advanced intrapartum care, obstetric emergencies and referral." },
    { q: "Does the diploma include newborn and child health?", a: "Yes. It covers essential newborn care, childhood illnesses, developmental assessment, growth, development and nutrition, and immunization. Modules include advanced newborn care and neonatal stabilization, neonatal intensive care and high-risk newborns, and cold-chain systems." },
    { q: "Will I learn contraception, fertility and adolescent reproductive health?", a: "Yes. The curriculum includes advanced family planning and contraceptive care, preconception care and fertility, and infertility and reproductive endocrinology. It also covers adolescent sexual, reproductive and mental health, reproductive health counselling, and prevention of sexually transmitted infections." },
    { q: "Does it cover quality, public health and digital tools?", a: "Yes. The program emphasizes evidence-based practice, quality improvement, respectful maternity and newborn care and contemporary public-health approaches. Modules include RCH epidemiology and health information systems, community-based RCH, and digital health, telemedicine and AI. The page also lists training in electronic health records and teleconsultation platforms." },
    { q: "What credential do I get after the PG Diploma in Reproductive Child Health?", a: "After the final assessment, you take an MCQ-based certification exam. On completion you receive an MGA course certificate, and the program adds a UK CPD or ACTD accredited credential to your professional profile." },
  ],
  "pg-diploma-in-obstetrics-and-gynaecology": [
    { q: "Who is the diploma in gynaecology and obstetrics designed for?", a: "It is designed for doctors who want to strengthen their knowledge and clinical skills in contemporary women’s healthcare. The program runs for 1 year as a professional skill-development course." },
    { q: "Can I study the diploma in gynaecology and obstetrics online?", a: "Yes. The program follows a structured online format. Learning includes expert-led academic sessions, case-based learning, digital resources and assessments." },
    { q: "Is this a government PG degree or a NEET PG seat?", a: "No. It is a professional skill-development course. It is not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which pregnancy and delivery topics are covered?", a: "The program covers antenatal and postnatal care, normal and high-risk pregnancy, obstetric emergencies, fetal assessment and maternal medicine. It also covers advanced obstetric ultrasound, fetal surveillance, preterm birth, hypertensive disorders of pregnancy, gestational diabetes and postpartum hemorrhage." },
    { q: "Does it include gynaecology topics such as menopause and infertility?", a: "Yes. Gynecological disorders, reproductive health, infertility, contraception, menopause and gynecological endocrinology are part of the curriculum. So are gynecological oncology, urogynecology, pelvic-floor disorders and fertility preservation." },
    { q: "Will I learn gynaecological surgery and ultrasound?", a: "The program covers minimally invasive gynecologic surgery, hysteroscopy and laparoscopy. It also covers ultrasound and imaging, including advanced obstetric ultrasound, and the interpretation of diagnostic findings." },
    { q: "Is digital health, AI or simulation part of the diploma?", a: "Yes. The curriculum introduces digital health, telemedicine, artificial intelligence-assisted clinical decision support, precision medicine and modern simulation-based learning, reflecting current developments in obstetric and gynecologic practice." },
    { q: "How does the diploma help me handle complex cases?", a: "The program teaches multidisciplinary management of complex cases and evidence-based clinical decision-making. You work through clinical scenarios and case-based learning to build advanced knowledge and clinical skills." },
  ],
  "pg-diploma-in-endocrinology": [
    { q: "Who is the post graduate diploma in endocrinology designed for?", a: "It is designed for doctors and medical professionals who want to strengthen their knowledge and clinical understanding of modern endocrinology and metabolic medicine." },
    { q: "Is this diploma equivalent to an MD, DNB or DM in Endocrinology?", a: "No. It is a professional skill-development course. It is not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat, and it should not be considered equivalent to an MD, DNB, DM or other government-recognized postgraduate qualification." },
    { q: "Does the PG Diploma in Endocrinology cover diabetes, thyroid and obesity?", a: "Yes. It covers the evaluation and management of diabetes and glucose disorders, thyroid diseases, obesity and metabolic syndrome, and dyslipidemia." },
    { q: "Will I study adrenal, pituitary and bone disorders?", a: "Yes. The curriculum includes adrenal disorders, pituitary and hypothalamic diseases, reproductive endocrinology, calcium and bone-mineral disorders, osteoporosis and endocrine hypertension. It also covers pediatric and geriatric endocrine conditions and the endocrine manifestations of systemic diseases." },
    { q: "Does the diploma include newer therapies and technologies?", a: "Yes. It introduces continuous glucose monitoring, modern glucose-lowering therapies, incretin-based treatments, insulin technologies and obesity pharmacotherapy. It also introduces endocrine imaging, molecular and genetic evaluation, endocrine oncology and personalized treatment strategies." },
    { q: "How is the post graduate diploma in endocrinology taught?", a: "Learning combines expert-led academic sessions, case-based learning, clinical scenarios and diagnostic interpretation. It also includes treatment-planning exercises, digital learning resources, assessments and clinical discussions." },
    { q: "What is the purpose of this diploma?", a: "It is intended for continuing professional development, knowledge enhancement and focused clinical skill development in endocrinology. It helps you build structured knowledge and evidence-based clinical decision-making in contemporary endocrinology." },
  ],
  "pg-diploma-in-clinical-neurology": [
    { q: "Who can enroll in the diploma in neurology?", a: "You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "How long is the PG Diploma in Clinical Neurology, and can I study it online?", a: "The program runs for 12 months in a self-paced online format. You attend 2–3 live classes a month, scheduled in the evenings and on weekends, and every session is recorded so you can revise or catch up. You also get 12 months of mentorship, e-books, notes and clinical guidelines." },
    { q: "What accreditation does the diploma in neurology carry?", a: "The program adds a UK CPD or ACTD accredited credential to your professional profile." },
    { q: "What certificate will I receive, and how do I earn it?", a: "You complete a final assessment and then an MCQ-based certification exam. On completion you receive an MGA course certificate in Clinical Neurology." },
    { q: "Is the PG Diploma in Clinical Neurology a government PG degree?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which neurology topics does the diploma cover?", a: "The curriculum includes stroke, epilepsy, headache and migraine, movement disorders, multiple sclerosis, neuromuscular disorders, neurocritical care and neuroimaging. It also incorporates the revised McDonald criteria for multiple sclerosis and advanced MRI biomarkers." },
  ],
  "pg-diploma-in-ultrasonography": [
    { q: "Who can enroll in the PG Diploma in Ultrasonography?", a: "You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "How long is the PG Diploma in Ultrasonography, and can I study it online?", a: "The program runs for 12 months in a self-paced online format. You attend 2–3 live classes a month, scheduled in the evenings and on weekends, and every session is recorded so you can revise or catch up. You also get 12 months of mentorship, e-books, notes and clinical guidelines." },
    { q: "What accreditation and certificate does the diploma include?", a: "You complete a final assessment and then an MCQ-based certification exam. On completion you receive an MGA course certificate in Ultrasonography, and the program adds a UK CPD or ACTD accredited credential to your professional profile." },
    { q: "Is the PG Diploma in Ultrasonography a government PG degree?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which ultrasound areas does the diploma cover?", a: "The curriculum covers ultrasound physics, abdominal and pelvic ultrasonography, hepatobiliary, renal, thyroid, breast and scrotal imaging, and obstetric and gynecological ultrasonography. It also covers vascular and Doppler studies, musculoskeletal ultrasound, chest and lung ultrasound, and pediatric and neonatal ultrasound." },
    { q: "Does the diploma include POCUS, ultrasound-guided procedures and AI?", a: "Yes. The program covers emergency and POCUS applications, ultrasound-guided procedures, elastography and contrast-enhanced ultrasound concepts. It also covers image interpretation, documentation, quality assurance and emerging applications of AI and advanced ultrasound technology." },
  ],
  "pg-diploma-in-intensive-care": [
    { q: "Who can enroll in the PG Diploma in Intensive Care?", a: "You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "How long is the PG Diploma in Intensive Care, and how is it taught?", a: "The program runs for 12 months in a self-paced online format. Learning combines recorded lectures, live interactive sessions (2–3 a month, in the evenings and on weekends), digital resources, e-books, clinical case discussions, assignments and MCQ assessments. You also get 12 months of mentorship." },
    { q: "What accreditation and certificate does the diploma include?", a: "You complete a final assessment and then an MCQ-based certification exam. On completion you receive an MGA course certificate in Intensive Care, and the program adds a UK CPD or ACTD accredited credential to your professional profile." },
    { q: "Is the PG Diploma in Intensive Care a government PG degree?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which critical-care topics does the diploma cover?", a: "The curriculum covers assessment and stabilization of critically ill patients, airway management, mechanical ventilation, hemodynamic monitoring, and shock and sepsis management. It also covers acute respiratory failure, cardiac and neurological emergencies, acute kidney injury and trauma." },
    { q: "Does the diploma include organ support, point-of-care ultrasound and ICU teamwork?", a: "Yes. The program covers organ-support strategies, critical-care pharmacology, sedation and analgesia, nutrition, and point-of-care ultrasound. It also covers multidisciplinary ICU care and coordination with critical-care teams." },
  ],
  "pg-diploma-in-respiratory-medicine": [
    { q: "Who can enroll in the PG Diploma in Respiratory Medicine?", a: "You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "How long is the post graduate diploma in respiratory medicine, and can I study it online?", a: "The program runs for 12 months in a structured, self-paced online format. You attend 2–3 live classes a month, scheduled in the evenings and on weekends, and every session is recorded so you can revise or catch up. You also get 12 months of mentorship, e-books, notes and clinical guidelines." },
    { q: "What accreditation and certificate does the diploma include?", a: "You complete a final assessment and then an MCQ-based certification exam. On completion you receive an MGA course certificate in Respiratory Medicine, and the program adds a UK CPD or ACTD accredited credential to your professional profile." },
    { q: "Is the PG Diploma in Respiratory Medicine a government PG degree?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which lung diseases does the diploma cover?", a: "The curriculum covers asthma, COPD, interstitial lung diseases, pulmonary infections and tuberculosis, bronchiectasis, pulmonary hypertension and pleural diseases. It also covers sleep-disordered breathing, thoracic oncology, and occupational and environmental lung diseases." },
    { q: "Does the diploma include pulmonary function testing, bronchoscopy and ventilation?", a: "Yes. The program covers advanced respiratory assessment, pulmonary function testing, chest imaging and bronchoscopy. It also covers non-invasive and invasive respiratory support, mechanical ventilation principles, respiratory emergencies and pulmonary rehabilitation." },
  ],
  "pg-diploma-in-clinical-psychiatry": [
    { q: "Who can enroll in the PG Diploma in Clinical Psychiatry?", a: "You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "How long is the PG dip in clinical psychiatry, and can I study it online?", a: "The program runs for 12 months in a structured, self-paced online format. You attend 2–3 live classes a month, scheduled in the evenings and on weekends, and every session is recorded so you can revise or catch up. You also get 12 months of mentorship, e-books, notes and clinical guidelines." },
    { q: "What accreditation and certificate does the diploma include?", a: "You complete a final assessment and then an MCQ-based certification exam. On completion you receive an MGA course certificate in Clinical Psychiatry, and the program adds a UK CPD or ACTD accredited credential to your professional profile." },
    { q: "Is the PG Diploma in Clinical Psychiatry a government PG degree?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which mental health conditions does the diploma cover?", a: "The curriculum covers mood and anxiety disorders, psychotic disorders, bipolar disorder, obsessive-compulsive and related disorders, trauma-related disorders, personality disorders, and substance-use and addictive disorders. It also covers neurodevelopmental disorders and child, adolescent and geriatric psychiatry." },
    { q: "Does the diploma teach assessment, psychopharmacology and psychotherapy?", a: "Yes. The program covers psychiatric history-taking, mental status examination, ICD-11-based diagnostic approaches, and suicide and self-harm assessment. It also covers psychopharmacology, psychotherapy principles and psychosocial interventions." },
  ],
  "pg-diploma-in-oncology": [
    { q: "Who can enroll in the PG Diploma in Oncology?", a: "You need an MBBS degree with valid NMC or State Medical Council registration and at least 1 year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "How long is the PG diploma in oncology, and can I study it online?", a: "The program runs for 12 months in a structured, self-paced online format. You attend 2–3 live classes a month, scheduled in the evenings and on weekends, and every session is recorded so you can revise or catch up. You also get 12 months of mentorship, e-books, notes and clinical guidelines." },
    { q: "What accreditation and certificate does the diploma include?", a: "You complete a final assessment and then an MCQ-based certification exam. On completion you receive an MGA course certificate in Oncology, and the program adds a UK CPD or ACTD accredited credential to your professional profile." },
    { q: "Is the PG Diploma in Oncology a government PG degree?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "Which oncology topics does the diploma cover?", a: "The program covers cancer biology and diagnosis, medical, surgical and radiation oncology, chemotherapy protocols, tumor pathology and radiological imaging. It also covers advancements in targeted therapy and immunotherapy." },
    { q: "What will I learn about patient care and multidisciplinary teams?", a: "The program builds skills in patient management, cancer prevention and palliative care through case-based learning and evidence-based practice. It also prepares you to work in multidisciplinary cancer care teams." },
  ],
  "pg-diploma-in-renal-medicine": [
    { q: "Who can enroll in the PG Diploma in Renal Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How long is the PG Diploma in Renal Medicine, and how is it taught?", a: "The program runs for 12 months and is self-paced online. It includes 2–3 live classes per month, scheduled on evenings and weekends, recorded sessions for anything you miss, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Will this diploma help me manage CKD patients and decide when to refer for dialysis?", a: "Yes. The program covers CKD staging and progression prevention, diabetic and hypertensive kidney disease, CKD-related anemia and mineral-bone disorders, and dialysis and kidney replacement therapies. Case-based learning applies these topics to everyday decision-making in CKD care." },
    { q: "Does the course cover AKI, electrolyte disorders and renal emergencies?", a: "Yes. It includes acute kidney injury (AKI), acute kidney disease (AKD), electrolyte and acid–base disorders, fluid and electrolyte management, and renal emergencies. These topics are most relevant to physicians who see kidney problems in acute and inpatient settings." },
    { q: "Is the PG Diploma in Renal Medicine a government degree, and which certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "Does the program include glomerular diseases, renal pharmacology and kidney transplantation?", a: "Yes. The curriculum includes glomerular diseases, nephrotic and nephritic syndromes, renal hypertension, renal pharmacology, kidney transplantation, and multidisciplinary renal care." },
  ],
  "pg-diploma-in-cosmetology-and-aesthetic-medicine": [
    { q: "Who can join the PG Diploma in Cosmetology and Aesthetic Medicine?", a: "The course is designed exclusively for doctors. You need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors in India and internationally can apply." },
    { q: "How long is the course, and how are the classes held?", a: "The program runs for 1 year and is fully online and self-paced. It includes 2–3 live classes per month on evenings and weekends, recorded sessions if you miss one, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover botulinum toxin, dermal fillers and lasers?", a: "Yes. The curriculum includes botulinum toxin, dermal fillers, non-surgical facial aesthetics, laser and light-based therapies, radiofrequency, HIFU, chemical peels, microneedling, PRP and body contouring." },
    { q: "How does the course deal with patient selection and complications?", a: "Patient selection, contraindications, infection control, treatment safety, and the prevention and management of complications are taught as part of the course. Case-based learning and clinical scenarios apply them to aesthetic treatment planning." },
    { q: "Is this a government degree, and what certificate do I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "Can I do this course alongside my clinic or hospital job?", a: "Yes. Classes are in the evenings and weekends, and recordings are available. The course is built for practicing doctors who want to add cosmetology and aesthetic medicine skills alongside their professional practice." },
  ],
  "pg-diploma-in-maternal-and-child-health": [
    { q: "Who is eligible for the PG Diploma in Maternal and Child Health?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How long is the course, and are the classes live or recorded?", a: "The program runs for 12 months and is self-paced online. It includes 2–3 live classes per month on evenings and weekends, recorded sessions for any class you miss, and 12 months of mentorship. E-books, notes and clinical guidelines come with it." },
    { q: "Does the course cover high-risk pregnancy and obstetric emergencies?", a: "Yes. The curriculum includes antenatal and postnatal care, high-risk pregnancy, obstetric emergencies, maternal nutrition, fetal assessment and safe childbirth. It also covers reproductive and preconception health." },
    { q: "Will I learn newborn and child care as well, or only maternal health?", a: "Both. Alongside maternal care, the course covers neonatal stabilization, prematurity, neonatal care, breastfeeding, child growth and development, pediatric nutrition, immunization, common childhood conditions and pediatric emergencies. It also includes adolescent health and maternal and child mental health." },
    { q: "Is this a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What does the course teach about safeguarding and quality improvement in MCH care?", a: "Safeguarding, preventive healthcare, digital health, evidence-based practice, quality improvement and multidisciplinary MCH care are part of the curriculum. These topics support equitable, quality maternal and child healthcare." },
  ],
  "pg-diploma-in-orthopedics": [
    { q: "Who can apply for the PG Diploma in Orthopedics?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Orthopedics, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover fractures, trauma and sports injuries?", a: "Yes. The curriculum includes fracture and trauma management, sports injuries, arthroscopy principles, and orthopedic assessment and clinical examination. It also covers musculoskeletal imaging." },
    { q: "Which joints and regions are covered, such as spine, hip, knee and shoulder?", a: "The course covers hip and knee disorders, shoulder and elbow conditions, spine and back disorders, hand and wrist conditions, and foot and ankle disorders. Pediatric orthopedics is also included." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Orthopedics?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-pediatrics": [
    { q: "Who can enroll in the PG Diploma in Pediatrics Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Pediatrics Medicine, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover newborn care, immunization and common childhood illnesses?", a: "Yes. The curriculum includes newborn and infant care, nutrition and breastfeeding, immunization, common childhood illnesses, and pediatric infectious diseases. It also covers pediatric growth and development." },
    { q: "Are pediatric emergencies, sepsis and sub-specialty topics included?", a: "Yes. The program covers emergency and critical care, pediatric infections and sepsis, and pediatric cardiology, neurology, nephrology, endocrinology and hematology. Respiratory and gastrointestinal disorders are also included." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Pediatrics Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-gastroenterology": [
    { q: "Who can enroll in the PG Diploma in Gastroenterology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Gastroenterology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover GI bleeding, pancreatitis and liver diseases?", a: "Yes. The curriculum includes gastrointestinal bleeding, pancreatitis, pancreatic disorders, liver and biliary diseases, esophageal and gastric disorders, inflammatory bowel disease, gastrointestinal infections, GI oncology and gastrointestinal emergencies." },
    { q: "Will I learn about MASLD, therapeutic endoscopy and endoscopic ultrasound?", a: "Yes. The program introduces metabolic dysfunction-associated steatotic liver disease (MASLD), advanced non-invasive liver assessment, therapeutic endoscopy and endoscopic ultrasound. It also covers precision gastroenterology, digital health and artificial intelligence." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Gastroenterology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-critical-care": [
    { q: "Who is eligible for the PG Diploma in Critical Care?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience are eligible. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Critical Care, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover mechanical ventilation, airway management and sepsis?", a: "Yes. The curriculum includes airway management, mechanical ventilation, sepsis and septic shock, and hemodynamic monitoring. It also covers acute respiratory and renal failure." },
    { q: "Are ECMO, renal replacement therapy and point-of-care ultrasound included?", a: "Yes. The program covers point-of-care ultrasound, renal replacement therapy and ECMO principles. It also includes critical-care pharmacology, ICU infection control, nutrition and organ-support strategies." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Critical Care?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-clinical-cardiology": [
    { q: "Who can enroll in the PG Diploma in Clinical Cardiology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Clinical Cardiology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover coronary artery disease, heart failure and arrhythmias?", a: "Yes. The curriculum covers coronary artery disease, heart failure, arrhythmias and cardiovascular risk management. The focus is on evidence-based practice and clinical decision-making." },
    { q: "Will it help me manage cardiac patients in both inpatient and outpatient settings?", a: "Yes. The program is designed so that graduates can make informed clinical decisions and provide high-quality care in both inpatient and outpatient settings. It blends theoretical learning with practical insights, delivered by experienced cardiologists and medical experts." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Clinical Cardiology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-dermatology": [
    { q: "Who can enroll in the PG Diploma in Dermatology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Dermatology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover acne, eczema, psoriasis and pigmentation disorders?", a: "Yes. The curriculum includes common and complex skin disorders, acne, eczema, psoriasis, fungal and bacterial infections, pigmentation disorders, and hair and nail diseases." },
    { q: "Are dermoscopy, lasers and cosmetic dermatology part of the course?", a: "Yes. The program covers dermoscopy, dermatopathology, procedural dermatology, cosmetic dermatology and laser-based treatments. Diagnostic image interpretation and case-based learning support these topics." },
    { q: "Is this equivalent to an MD, DNB or DDVL in Dermatology?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. It is not equivalent to an MD, DNB, DDVL, or other government-recognized postgraduate medical qualification in Dermatology. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Dermatology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-embryology": [
    { q: "Who can enroll in the PG Diploma in Clinical Embryology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Clinical Embryology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "What topics does the clinical embryology course cover?", a: "The curriculum covers gamete biology, embryo culture and assisted reproductive technologies. It is designed to build essential skills and knowledge in the field of reproductive medicine." },
    { q: "Does the course cover ethics in assisted reproduction?", a: "Yes. The program includes the ethical considerations and clinical practices relevant to embryological procedures. These topics support careers in fertility treatment and reproductive health." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Clinical Embryology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-general-medicine": [
    { q: "Who can enroll in the PG Diploma in General Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in General Medicine, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Which specialties does the general medicine course cover?", a: "The curriculum covers a broad range of medical specialties, from cardiology to endocrinology. It focuses on the diagnosis, treatment and management of common medical conditions." },
    { q: "Will this course prepare me for advanced roles in general medicine?", a: "The program is designed to prepare professionals for advanced roles in general medicine. It combines theoretical learning with interactive lectures, case studies and practical assessments, and teaches the latest evidence-based practices." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in General Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-ophthalmology": [
    { q: "Who can enroll in the PG Diploma in Ophthalmology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Ophthalmology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover cataract, glaucoma and retinal disorders?", a: "Yes. The curriculum includes cataract and lens diseases, glaucoma, retinal and vitreous disorders, uveitis, corneal and external eye disorders, and diabetic eye disease. It also covers neuro-ophthalmology, pediatric ophthalmology and strabismus, and oculoplastic and orbital disorders." },
    { q: "Will I learn OCT, ocular imaging and AI-assisted diagnostics?", a: "Yes. The program includes optical coherence tomography (OCT), fundus photography, visual-field assessment, corneal topography, retinal imaging, tele-ophthalmology, and artificial intelligence-assisted image analysis." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Ophthalmology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-pathology": [
    { q: "Who can enroll in the PG Diploma in Pathology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Pathology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Which pathology subjects does the course cover?", a: "The curriculum covers general and systemic pathology, hematopathology, cytopathology, histopathology, clinical pathology, laboratory medicine, microbiology, immunohistochemistry, molecular diagnostics, hematological investigations, tumor pathology and laboratory quality assurance." },
    { q: "Does it include digital pathology and molecular testing?", a: "Yes. The course introduces recent advances in digital pathology, precision diagnostics and molecular testing. Diagnostic image interpretation and case-based discussions support these topics." },
    { q: "Does this diploma replace an MD in Pathology or give specialist registration?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. It does not replace an officially recognized postgraduate qualification in Pathology or confer specialist registration. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Pathology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-emergency-medicine": [
    { q: "Who can enroll in the PG Diploma in Emergency Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Emergency Medicine, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover airway management, shock and sepsis?", a: "Yes. The curriculum includes advanced airway management, resuscitation principles, mechanical ventilation, shock and hemodynamic instability, and sepsis and septic shock. It also covers acute cardiac emergencies, stroke and neurological emergencies, and trauma and polytrauma." },
    { q: "Will I learn POCUS, eFAST and emergency procedures?", a: "Yes. The program includes point-of-care ultrasound (POCUS), eFAST, focused cardiac and lung ultrasound, vascular access, procedural sedation and emergency procedures. Bedside ultrasound is part of the contemporary emergency-care approaches taught in the course." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Emergency Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],
  "pg-diploma-in-pediatrics-medicine": [
    { q: "Who can enroll in the PG Diploma in Pediatrics Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Pediatrics Medicine, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "Does the course cover newborn care, immunization and common childhood illnesses?", a: "Yes. The curriculum includes newborn and infant care, nutrition and breastfeeding, immunization, common childhood illnesses, and pediatric infectious diseases. It also covers pediatric growth and development." },
    { q: "Are pediatric emergencies, sepsis and sub-specialty topics included?", a: "Yes. The program covers emergency and critical care, pediatric infections and sepsis, and pediatric cardiology, neurology, nephrology, endocrinology and hematology. Respiratory and gastrointestinal disorders are also included." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Pediatrics Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-child-health": [
    { q: "Who can enroll in the PG Diploma in Child Health?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Child Health, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "What topics does the child health diploma cover?", a: "The curriculum covers child development, growth and nutrition, pediatric emergencies, immunization, pediatric diseases and the management of common childhood illnesses." },
    { q: "Will it help me manage common childhood illnesses and pediatric emergencies?", a: "Yes. The program is designed to build an advanced understanding of pediatric diseases and the latest treatment protocols in child health. It emphasizes evidence-based practices and current trends in pediatric healthcare." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Child Health?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-diabetology": [
    { q: "Who can enroll in the PG Diploma in Diabetology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "What formats are available for the PG Diploma in Diabetology, and how long is it?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. The online part is self-paced and includes 2–3 live classes per month on evenings and weekends, recorded sessions, and 12 months of mentorship. E-books, notes and clinical guidelines are provided alongside." },
    { q: "How many modules are there in the PG Diploma in Diabetology, and what do they cover?", a: "There are 12 modules: Introduction to Diabetes Mellitus; Clinical Assessment and Diagnosis; Pharmacological Management of Diabetes; Non-Pharmacological Management; Diabetes Complications; Special Populations; Advanced Topics in Diabetology; Ethical, Legal, and Societal Aspects of Diabetes Care; Endocrinology and Diabetes; Cardiovascular Risk and Diabetes; Diabetes and Renal Care; and Diabetes and Gastrointestinal Disorders. Pharmacological Management of Diabetes is the largest of the first four modules, with 11 lessons." },
    { q: "Which modules cover diabetes complications and cardiovascular and kidney risk?", a: "Diabetes complications are covered in Module 5. Cardiovascular risk is covered in Module 10, Diabetes and Renal Care in Module 11, and Diabetes and Gastrointestinal Disorders in Module 12. Module 6 covers special populations, and Module 9 covers the link between endocrinology and diabetes." },
    { q: "Is the PG Diploma in Diabetology a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Diabetology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-family-medicine": [
    { q: "Who can enroll in the PG Diploma in Family Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How is the PG Diploma in Family Medicine taught, and how long does it take?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. Online learning includes live sessions with expert faculty and Q&A time, with 2–3 classes per month on evenings and weekends. All live sessions are recorded, and you get one year of mentorship, e-books, notes and study materials. Faculty are doctors with over 10 years of clinical practice." },
    { q: "How many modules are there in the PG Diploma in Family Medicine?", a: "There are 24 modules. They start with Advanced Foundations of Family Medicine, Advanced Clinical Assessment and Diagnostic Reasoning, Acute and Same-Day Family Medicine, and Advanced Chronic Disease and Multimorbidity Management. They end with Evidence-Based Family Medicine, Research and Quality Improvement, and Integrated Family Medicine Practice and Final Competency. The first four modules have 7–8 lessons each." },
    { q: "Which modules cover women’s health, child health, geriatric care and mental health?", a: "Pediatric and Adolescent Family Medicine is Module 8, and Women’s Health, Reproductive and Maternal Care is Module 9. Geriatric Medicine, Frailty and Healthy Aging is Module 11, and Mental Health and Integrated Behavioral Healthcare is Module 12. Emergency Medicine and Resuscitation in Family Practice is Module 13." },
    { q: "Is the PG Diploma in Family Medicine a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or a regular 2-year medical college postgraduate seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Family Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-anesthesiology": [
    { q: "Who can enroll in the PG Diploma in Anesthesiology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How is the PG Diploma in Anesthesiology taught, and how long does it take?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. Online learning includes live sessions with expert faculty and Q&A time, with 2–3 classes per month on evenings and weekends. All live sessions are recorded, and you get one year of mentorship, e-books, notes and study materials. Faculty are doctors with over 10 years of clinical practice." },
    { q: "How many modules are there in the PG Diploma in Anesthesiology?", a: "There are 24 modules. They begin with Advanced Foundations of Anesthesiology, Advanced Anesthetic Pharmacology and Physiology, Airway Assessment and Advanced Airway Management, and General Anesthesia and Contemporary Anesthetic Techniques. They end with Research Methods, Evidence-Based Anesthesia and Professional Governance, and Integrated Perioperative Practice and Final Competency Assessment. The first four modules have 6 lessons each." },
    { q: "Which modules cover regional anesthesia, obstetric and pediatric anesthesia, and ultrasound?", a: "Regional Anesthesia and Neuraxial Techniques is Module 5. Obstetric Anesthesia and Maternal Critical Events is Module 12, and Pediatric Anesthesia and Neonatal Perioperative Care is Module 13. Point-of-Care Ultrasound, Echocardiography and Emerging Technologies is Module 22, and Acute, Chronic and Interventional Pain Medicine is Module 19." },
    { q: "Is the PG Diploma in Anesthesiology a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. It is not a substitute for a formally recognized postgraduate medical qualification. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate with a UK CPD or ACTD accredited credential." },
    { q: "What is the fee for the PG Diploma in Anesthesiology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-internal-medicine": [
    { q: "Who can enroll in the PG Diploma in Internal Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How is the PG Diploma in Internal Medicine taught, and how long does it take?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. Online learning includes live sessions led by senior internal medicine specialists, with dedicated Q&A time and 2–3 classes per month on evenings and weekends. All sessions are recorded, and you get six months of mentorship, e-books, notes, clinical guidelines and reference materials." },
    { q: "How many modules are there in the PG Diploma in Internal Medicine, and what do they cover?", a: "There are 24 modules. They begin with Advanced Clinical Assessment, Diagnostic Reasoning and Precision Medicine, followed by Advanced Cardiovascular Medicine, Advanced Respiratory Medicine, and Advanced Gastroenterology and Hepatology. Later modules cover nephrology, endocrinology, hematology, infectious diseases, rheumatology, neurology, geriatric medicine, and medical emergencies and critical care principles. The course ends with Integrated Case-Based Internal Medicine and Final Assessment." },
    { q: "Is the PG Diploma in Internal Medicine accredited, and which body accredits it?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Internal Medicine a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. It is not a substitute for a formally recognized postgraduate medical qualification or specialist residency. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Internal Medicine." },
    { q: "What is the fee for the PG Diploma in Internal Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-pulmonary-medicine": [
    { q: "Who can enroll in the PG Diploma in Pulmonary Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How is the PG Diploma in Pulmonary Medicine taught, and how long does it take?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. Online learning includes live sessions led by senior pulmonary medicine specialists, with dedicated Q&A time and 2–3 classes per month on evenings and weekends. All sessions are recorded, and you get 12 months of mentorship, e-books, notes, clinical guidelines and reference materials." },
    { q: "How many modules are there in the PG Diploma in Pulmonary Medicine, and what do they cover?", a: "There are 21 modules. They begin with Fundamentals of Pulmonary Medicine, Respiratory Infections, Obstructive Airway Diseases, and Pulmonary Function Testing and Imaging, with 5 lessons each. Later modules cover interstitial lung diseases, respiratory oncology, sleep-related respiratory disorders, advanced respiratory critical care, pulmonary vascular disease, pulmonary drug therapy and pulmonary rehabilitation. The course also includes pediatric and geriatric pulmonary medicine, respiratory immunology and transplantation in pulmonary medicine." },
    { q: "Is the PG Diploma in Pulmonary Medicine accredited, and which body accredits it?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Pulmonary Medicine a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Pulmonary Medicine." },
    { q: "What is the fee for the PG Diploma in Pulmonary Medicine?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-rheumatology": [
    { q: "Who can enroll in the PG Diploma in Rheumatology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can enroll. The course is open to doctors in India and internationally." },
    { q: "How is the PG Diploma in Rheumatology taught, and how long does it take?", a: "The program runs for 12 months in two formats, online and hybrid. Hybrid is available in India only, and doctors outside India study fully online. Online learning includes live sessions with expert faculty and Q&A time, with 2–3 classes per month on evenings and weekends. All live sessions are recorded, and you get one year of mentorship, e-books, notes and study materials. Faculty are doctors with over 10 years of clinical practice." },
    { q: "How many modules are there in the PG Diploma in Rheumatology, and what do they cover?", a: "There are 16 modules. They begin with Introduction to Rheumatology and Basic Concepts, Autoimmune Diseases and Systemic Connective Tissue Disorders, Inflammatory Arthritis, and Osteoarthritis and Degenerative Diseases. Later modules cover pediatric rheumatology, advanced diagnostic techniques, pharmacological management, musculoskeletal ultrasound, and nutritional and lifestyle management. The course also includes rheumatology in special populations, recent advances, clinical case studies, and research and evidence-based practice." },
    { q: "Is the PG Diploma in Rheumatology accredited, and which body accredits it?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Rheumatology a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Rheumatology." },
    { q: "What is the fee for the PG Diploma in Rheumatology?", a: "The total program cost is ₹1,30,000 for the online format and ₹1,50,000 for the hybrid format. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
  ],

  "pg-diploma-in-reproductive-medicine": [
    { q: "Who is eligible for the PG Diploma in Reproductive Medicine?", a: "You are eligible if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. Doctors practicing in India and abroad can apply." },
    { q: "What will I study in the PG Diploma in Reproductive Medicine?", a: "The course has 15 modules. You begin with an introduction to reproductive medicine and diagnostic techniques, then study male and female infertility management. Later modules cover assisted reproductive technologies (ART), advanced ART techniques, high-risk obstetrics and pregnancy in ART, and reproductive endocrinology. The course also includes oocyte biology and assisted oocyte techniques, cryobiology, reproductive immunology, management of recurrent pregnancy loss, ethical, legal and social aspects, and research methodology." },
    { q: "How long is the PG Diploma in Reproductive Medicine, and how are classes held?", a: "It runs for 12 months in online and hybrid formats. Hybrid is available in India only, so doctors outside India study fully online. The online format has live sessions led by expert faculty with Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends. The hybrid format adds clinical training." },
    { q: "What does the PG Diploma in Reproductive Medicine cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. The ₹50,000 registration fee is already included in both totals. The course page has a brochure with full details." },
    { q: "Is the PG Diploma in Reproductive Medicine accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). Both listings can be checked on the MGA accreditation page." },
    { q: "Is this a government degree, and what do I get at the end?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and the MCQ-based certification exam, you receive an MGA course certificate in Reproductive Medicine." },
  ],

  "pg-diploma-in-urology": [
    { q: "Who can apply for the PG Diploma in Urology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of clinical experience after qualifying can apply. The course is open to doctors in India and internationally." },
    { q: "How many modules does the PG Diploma in Urology have, and what are they?", a: "There are 6 modules: Fundamentals of Urology; Advanced Urological Conditions and Management; Surgical Urology and Clinical Skills; Urological Endoscopy and Imaging Techniques; Female Urology and Pelvic Floor Disorders; and Andrology and Male Infertility. The first four modules have 4, 5, 7 and 5 lessons." },
    { q: "What are the formats and duration of the PG Diploma in Urology?", a: "The program is 12 months long and is offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship. Classes are held 2–3 times a month in the evenings and on weekends." },
    { q: "How much does the PG Diploma in Urology cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. The ₹50,000 registration fee is included in both totals. You can download the brochure from the course page for details." },
    { q: "Is the PG Diploma in Urology accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Does the PG Diploma in Urology count as a government degree or a urology specialization?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Urology." },
  ],

  "pg-diploma-in-echocardiography": [
    { q: "What is the eligibility for the PG Diploma in Echocardiography?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "How is the PG Diploma in Echocardiography structured in terms of duration and format?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "How many modules are in the PG Diploma in Echocardiography, and what do they teach?", a: "There are 18 modules. The first four are Introduction to Cardiac Anatomy and Physiology, Fundamentals of Echocardiography, Doppler Echocardiography, and Cardiac Pathology and Disease Diagnosis, with 6 lessons each. Later modules cover advanced imaging techniques, echocardiography in clinical practice, pediatric and geriatric echocardiography, and transesophageal echocardiography (TEE). The course also includes echocardiography in critical care, heart valve disease, aortic disease, pregnancy and sports medicine." },
    { q: "What is the fee for the PG Diploma in Echocardiography?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
    { q: "Is the PG Diploma in Echocardiography accredited, and by whom?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Echocardiography a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Echocardiography." },
  ],

  "pg-diploma-in-geriatric-medicine": [
    { q: "Who can join the PG Diploma in Geriatric Medicine?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of clinical experience after qualifying can join. The course is open to doctors in India and internationally." },
    { q: "What are the 18 modules in the PG Diploma in Geriatric Medicine?", a: "The course begins with Introduction to Geriatric Medicine, Geriatric Assessment and Clinical Examination, Age-related Pathophysiology and Common Geriatric Syndromes, and Pharmacology in Geriatrics. Later modules cover geriatric rehabilitation, cognitive disorders and mental health, nutrition and lifestyle medicine, pain management, and infectious, cardiovascular and endocrine disorders in older adults. The course also includes technology in geriatric care, research and quality improvement, geriatric surgery and perioperative care, and multidisciplinary teamwork." },
    { q: "How long does the PG Diploma in Geriatric Medicine take, and is it online?", a: "It runs for 12 months in online and hybrid formats. Hybrid is available in India only, so doctors outside India study fully online. The online format has live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the cost of the PG Diploma in Geriatric Medicine?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
    { q: "Is the PG Diploma in Geriatric Medicine accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Geriatric Medicine." },
  ],

  "pg-diploma-in-nephrology": [
    { q: "What are the entry requirements for the PG Diploma in Nephrology?", a: "You need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of clinical experience after qualifying. Doctors practicing in India and abroad can apply." },
    { q: "How many modules does the PG Diploma in Nephrology include?", a: "The course has 19 modules. The first four are Introduction to Nephrology, Renal Diseases and Disorders, Dialysis Therapy, and Renal Transplantation, with 5 lessons each. Later modules cover advanced renal pathophysiology, pediatric nephrology, renal imaging, renal hypertension, nephrotoxic drugs and drug-induced kidney injury, and renal biopsy and histopathology. The course also includes kidney disease and cardiovascular complications, nephrology in critical care, and research methodology." },
    { q: "Is the PG Diploma in Nephrology fully online, and how long does it last?", a: "It lasts 12 months and is offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format has live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "How much does the PG Diploma in Nephrology cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
    { q: "Does the PG Diploma in Nephrology carry any accreditation?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Nephrology a government degree or a nephrology specialist qualification?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Nephrology." },
  ],

  "pg-diploma-in-orthodontics": [
    { q: "Who can enroll in the PG Diploma in Orthodontics?", a: "The course is designed for dental professionals. Dentists enroll in the online format of the program." },
    { q: "How many modules does the PG Diploma in Orthodontics have?", a: "There are 9 modules. They begin with Introduction to Orthodontics and Fundamentals, Advanced Diagnostics and Cephalometric Analysis, Biomechanics and Orthodontic Techniques, and Clinical Orthodontics – Treatment of Malocclusions, with 5 lessons each. Later modules cover aesthetic orthodontics and advanced techniques, advanced orthodontic management and retention, pediatric orthodontics and early intervention, and adult orthodontics and non-extraction treatment. The course also includes research, ethics and professional development." },
    { q: "How is the PG Diploma in Orthodontics taught, and how long is it?", a: "It runs for 12 months in the online format. The online format has live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends. It ends with a final assessment and an MCQ-based certification exam." },
    { q: "What is the fee for the PG Diploma in Orthodontics?", a: "The online format costs ₹1,30,000, and this total includes the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
    { q: "Is the PG Diploma in Orthodontics accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate will I get?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Orthodontics." },
  ],

  "pg-diploma-in-tuberculosis": [
    { q: "Am I eligible for the PG Diploma in Tuberculosis?", a: "You are eligible if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. Doctors practicing in India and abroad can apply." },
    { q: "What are the modules of the PG Diploma in Tuberculosis?", a: "The course has 13 modules. The first four are Introduction to Tuberculosis, Pathophysiology of Tuberculosis, Diagnosis of Tuberculosis, and Treatment of Tuberculosis, with 4, 4, 5 and 5 lessons. Later modules cover TB prevention and control, recent advances, TB and public health policy, TB in special populations, and drug resistance and antimicrobial stewardship in TB. The course also includes TB and co-morbidities, TB and healthcare workers, advanced diagnostics and technology, and global TB control and policy." },
    { q: "How long is the PG Diploma in Tuberculosis, and how are classes conducted?", a: "It runs for 12 months in online and hybrid formats. Hybrid is available in India only, so doctors outside India study fully online. The online format has live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "How much does the PG Diploma in Tuberculosis cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. The ₹50,000 registration fee is included in both totals. You can download the brochure from the course page for full details." },
    { q: "Is the PG Diploma in Tuberculosis accredited, and which bodies accredit it?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Tuberculosis a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Tuberculosis." },
  ],

  "pg-diploma-in-otorhinolaryngology": [
    { q: "Who can enroll in the PG Diploma in Otorhinolaryngology?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of clinical experience after qualifying can enroll. The course is open to doctors in India and internationally." },
    { q: "How many modules are in the PG Diploma in Otorhinolaryngology, and what do they cover?", a: "There are 25 modules. The first four are Basic Anatomy and Physiology, Pathology and Microbiology, Diagnostic Techniques, and Otology and Neurotology, with 3 lessons each. Later modules cover rhinology and allergy, laryngology and voice disorders, pediatric ENT, head and neck surgery, and emergencies and trauma in ENT. The course also includes sleep apnea, speech and swallowing disorders, ENT oncology, advanced audiology and vestibular sciences, and telemedicine and digital ENT practice." },
    { q: "Is the PG Diploma in Otorhinolaryngology online, and how long does it take?", a: "It runs for 12 months in online and hybrid formats. Hybrid is available in India only, so doctors outside India study fully online. The online format has live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What does the PG Diploma in Otorhinolaryngology cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee. You can download the brochure from the course page for full details." },
    { q: "Is the PG Diploma in Otorhinolaryngology accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Does the PG Diploma in Otorhinolaryngology count as a government degree, and what will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Otorhinolaryngology." },
  ],

  "pg-diploma-in-infertility-management": [
    { q: "How much does the course cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee. Hybrid is available only in India." },
    { q: "Who can enroll?", a: "The course is open to doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least 1 year of clinical experience after qualification. Doctors in India and abroad can apply." },
    { q: "Is the certification accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "What modules are covered in the course?", a: "The curriculum has 15 modules. The first four are open and have 8 lessons each: Introduction to Infertility and Reproductive Health Clinical Evaluation and Diagnosis of Infertility Basic and Advanced Assisted Reproductive Technologies (ART) Hormonal Therapy and Ovulation Induction The other 11 modules are locked. They include Male and Female Infertility, Fertility Preservation Techniques, Reproductive Immunology, and Lifestyle Medicine in Infertility Management." },
    { q: "How long is the course, and how are classes held?", a: "The course runs for 12 months, online or hybrid. Online learners get live sessions with expert faculty, Q&A, recorded classes, e-books and study notes, and one year of mentorship. Classes are held 2–3 times a month on evenings and weekends. Doctors outside India study fully online." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. This is a professional skill-development course, not a government postgraduate degree or a NEET-based PG residency. After the final assessment and the MCQ-based certification exam, you receive an MGA course certificate in Infertility Management." },
  ],

  "pg-diploma-in-psychiatry-medicine": [
    { q: "Who can apply for this diploma?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "What is the fee for the PG Diploma in Psychiatry Medicine?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "What topics does the psychiatry curriculum cover?", a: "There are 19 modules. The first four are Introduction to Psychiatry and Mental Health (4 lessons), Neurobiology of Psychiatric Disorders (3 lessons), Diagnosis and Classification of Mental Disorders (3 lessons), and Mood Disorders and Affective Psychopathology (3 lessons). The remaining 15 modules are locked. They include Anxiety and Stress-Related Disorders, Child and Adolescent Psychiatry, Addiction Medicine, and Psychotherapy and Counseling Techniques." },
    { q: "Is the certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "How long is the diploma, and how are classes held?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "Is this a government postgraduate degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Psychiatry Medicine." },
  ],

  "pg-diploma-in-addiction-medicine": [
    { q: "Who is eligible to enroll?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "What does the addiction medicine curriculum include?", a: "There are 15 modules. The first four are Introduction to Addiction Medicine, Understanding Substance Use Disorders (SUDs), Pharmacology of Addictive Substances, and Assessment and Diagnosis of Addiction, with 5 lessons each. The remaining 11 modules are locked. They include Behavioral Interventions in Addiction Treatment, Medical Management of Substance Use Disorders, and Addiction Prevention and Public Health Approaches." },
    { q: "How long does the diploma take, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in Addiction Medicine?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Who accredits MGA's certification?", a: "MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Addiction Medicine." },
  ],

  "pg-diploma-in-aesthetic-dentistry": [
    { q: "Who is this course designed for?", a: "The course is designed for dental professionals who want advanced skills and knowledge in cosmetic dentistry. It is built for dentists and is delivered online." },
    { q: "What topics does the aesthetic dentistry curriculum cover?", a: "There are 20 modules. The first four are Introduction to Aesthetic Dentistry (6 lessons), Tooth Whitening and Bleaching Techniques (5 lessons), Direct Restorative Aesthetic Dentistry (4 lessons), and Indirect Restorative Aesthetic Dentistry (5 lessons). The remaining 16 modules are locked. They include Smile Design and Digital Aesthetics, Implant Dentistry in Aesthetic Zone, Facial Aesthetics in Dentistry, and Management of Aesthetic Complications." },
    { q: "How long is the diploma, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "Is MGA's certification accredited?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "How much does the PG Diploma in Aesthetic Dentistry cost?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is this a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Aesthetic Dentistry." },
  ],

  "pg-diploma-in-alternative-medicine": [
    { q: "Who can enroll in this diploma?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "What does the alternative medicine curriculum cover?", a: "There are 16 modules. The first four are Introduction to Alternative Medicine (5 lessons), Herbal Medicine and Phytotherapy (6 lessons), Naturopathy and Detoxification (6 lessons), and Acupuncture and Traditional Chinese Medicine (TCM) (6 lessons). The remaining 12 modules are locked. They include Homeopathy, Ayurvedic Medicine, Integrative and Functional Medicine, and Research in Alternative Medicine." },
    { q: "How long is the diploma, and how are classes held?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in Alternative Medicine?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Alternative Medicine." },
  ],

  "pg-diploma-in-anti-aging-medicine": [
    { q: "Who is eligible for this diploma?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "What does the anti-aging medicine curriculum include?", a: "There are 21 modules. The first four are Introduction to Anti-Aging Medicine, Advanced Physiology and Pathophysiology of Aging, Diagnostic Approaches in Anti-Aging Medicine, and Hormone Replacement Therapy (HRT), with 5 lessons each. The remaining 17 modules are locked. They include Nutritional Interventions and Supplementation for Longevity, Mental Health and Cognitive Aging, Cardiovascular Health and Anti-Aging, and Bone Health and Osteoporosis in Aging." },
    { q: "How much does the PG Diploma in Anti-Aging Medicine cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "How long is the diploma, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Anti-Aging Medicine." },
  ],

  "pg-diploma-in-child-psychiatry": [
    { q: "Who can apply for this diploma?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "What topics does the child psychiatry curriculum cover?", a: "There are 16 modules. The first four are Introduction to Child Psychiatry, Assessment and Diagnosis in Child Psychiatry, Developmental and Neuropsychiatric Disorders, and Mood and Anxiety Disorders in Children and Adolescents, with 4 lessons each. The remaining 12 modules are locked. They include Trauma and Stress-Related Disorders, Psychopharmacology in Child Psychiatry, Sleep Disorders in Children and Adolescents, and Eating Disorders in Children and Adolescents." },
    { q: "How long is the diploma, and how are classes held?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in Child Psychiatry?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Child Psychiatry." },
  ],

  "pg-diploma-in-cosmetology": [
    { q: "Who is eligible for this diploma?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The course is open to doctors in India and internationally." },
    { q: "What does the cosmetology curriculum cover?", a: "There are 22 modules. The first four are Foundations of Cosmetology (3 lessons), Anatomy & Physiology of Skin and Hair (3 lessons), Cosmetic Dermatology Techniques (4 lessons), and Anti-Aging & Injectable Aesthetics (4 lessons). The remaining 18 modules are locked. They include Laser and Light-Based Therapies, Hair Science and Trichology, Pigmentation and Skin Tone Correction, and Clinical Photography and Documentation." },
    { q: "How long is the diploma, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "How much does the PG Diploma in Cosmetology cost?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Cosmetology." },
  ],

  "pg-diploma-in-dental-crown-and-bridges": [
    { q: "Who is this course designed for?", a: "The course is designed for dental professionals and dentists who want to advance their skills in fixed prosthodontics and restorative dentistry. It is delivered online." },
    { q: "What does the crown and bridge curriculum cover?", a: "There are 21 modules. The first four are Applied Basic Sciences, Dental Materials in Prosthodontics, Preclinical Tooth Preparation, and Impression and Model Techniques, with 4 lessons each. The remaining 17 modules are locked. They include Implant-Supported Fixed Prosthodontics, Occlusion and Full-Mouth Rehabilitation, Aesthetic Restorative Dentistry, and Maintenance, Follow-Up, and Failure Management." },
    { q: "How long is the diploma, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "How much does the PG Diploma in Dental Crown and Bridges cost?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Dental Crown and Bridges." },
  ],

  "pg-diploma-in-dentistry": [
    { q: "Who is this course designed for?", a: "The course is designed for dental professionals who want to advance their clinical skills and expertise across general and specialty dentistry. It is delivered online." },
    { q: "What does the dentistry curriculum cover?", a: "There are 19 modules. The first four are Advanced Clinical Dentistry, Oral Surgery, Periodontology, and Prosthodontics, with 3 lessons each. The remaining 15 modules are locked. They include Endodontics (Root Canal Therapy), Orthodontics, Dental Implants, and Dental Radiology and Imaging." },
    { q: "How long is the diploma, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "How much does the PG Diploma in Dentistry cost?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Dentistry." },
  ],

  "pg-diploma-in-endodontics": [
    { q: "Who is this course designed for?", a: "The course is designed for dental professionals who want to advance their expertise in root canal treatment and endodontic care. It is delivered online." },
    { q: "What does the endodontics curriculum cover?", a: "There are 15 modules. The first four are Introduction to Endodontics, Endodontic Diagnosis and Case Selection, Endodontic Instruments and Techniques, and Endodontic Access and Obturation, with 7 lessons each. The remaining 11 modules are locked. They include Advanced Endodontic Procedures, Pediatric Endodontics, Laser Dentistry in Endodontics, and Digital Endodontics and 3D Imaging." },
    { q: "How long is the diploma, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "Is MGA's certification accredited, and by whom?", a: "Yes. MGA's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "How much does the PG Diploma in Endodontics cost?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is this a government degree, and what certificate do I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Endodontics." },
  ],

  "pg-diploma-in-ent": [
    { q: "Who is eligible for the PG Diploma in ENT?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The ENT diploma is open to doctors in India and internationally." },
    { q: "What topics does the ENT diploma curriculum cover?", a: "The ENT curriculum has 17 modules. The first four are Fundamentals of ENT, Diseases of the Ear, Diseases of the Nose and Paranasal Sinuses, and Diseases of the Throat and Larynx, with 4 lessons each. The remaining 13 modules are locked. They include Pediatric ENT, ENT Emergencies, Advanced Audiology, and Head and Neck Trauma." },
    { q: "How long does the PG Diploma in ENT take, and how are classes held?", a: "The ENT diploma is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study the ENT diploma fully online. The online format includes live sessions with expert faculty and Q&A time, recorded ENT classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in ENT?", a: "The online ENT diploma format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the PG Diploma in ENT certification accredited, and by whom?", a: "Yes. The ENT diploma's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in ENT a government degree, and what certificate do I receive?", a: "No. The ENT diploma is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in ENT." },
  ],

  "pg-diploma-in-hematology": [
    { q: "Who is eligible for the PG Diploma in Hematology?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The hematology diploma is open to doctors in India and internationally." },
    { q: "What topics does the hematology diploma curriculum cover?", a: "The hematology curriculum has 18 modules. The first four are Introduction to Hematology (5 lessons), Hematological Disorders – Anemia (6 lessons), Hematological Disorders – Leukemias and Lymphomas (5 lessons), and Coagulation Disorders (6 lessons). The remaining 14 modules are locked. They include Blood Transfusion Medicine, Hematology in Pediatric Patients, Hematology in Oncology, and Stem Cell Transplantation and Gene Therapy." },
    { q: "How long does the PG Diploma in Hematology take, and how are classes held?", a: "The hematology diploma is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study the hematology diploma fully online. The online format includes live sessions with expert faculty and Q&A time, recorded hematology classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in Hematology?", a: "The online hematology diploma format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the PG Diploma in Hematology certification accredited, and by whom?", a: "Yes. The hematology diploma's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Hematology a government degree, and what certificate do I receive?", a: "No. The hematology diploma is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Hematology." },
  ],

  "pg-diploma-in-hospital-management": [
    { q: "Who is eligible for the PG Diploma in Hospital Management?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The hospital management diploma is open to doctors in India and internationally." },
    { q: "What topics does the hospital management curriculum cover?", a: "The hospital management curriculum has 17 modules. The first four are Introduction to Healthcare Systems & Hospital Management, Healthcare Operations & Administration, Financial Management in Healthcare, and Human Resource Management in Hospitals, with 6 lessons each. The remaining 13 modules are locked. They include Healthcare Leadership and Strategic Management, Healthcare Project Management, Patient Safety and Risk Management, and Healthcare Policy, Advocacy, and Global Health." },
    { q: "How long does the PG Diploma in Hospital Management take, and how are classes held?", a: "The hospital management diploma is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study the hospital management diploma fully online. The online format includes live sessions with expert faculty and Q&A time, recorded hospital management classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in Hospital Management?", a: "The online hospital management diploma format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the PG Diploma in Hospital Management certification accredited, and by whom?", a: "Yes. The hospital management diploma's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Hospital Management a government degree, and what certificate do I receive?", a: "No. The hospital management diploma is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Hospital Management." },
  ],

  "pg-diploma-in-infectious-diseases": [
    { q: "Who is eligible for the PG Diploma in Infectious Diseases?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. The infectious diseases diploma is open to doctors in India and internationally." },
    { q: "What topics does the infectious diseases curriculum cover?", a: "The infectious diseases curriculum has 21 modules. The first four are Foundations of Infectious Diseases, Clinical Bacteriology, Viral Infections, and Fungal and Parasitic Infections, with 4 lessons each. The remaining 17 modules are locked. They include Epidemiology and Public Health in Infectious Diseases, Zoonotic and Emerging Infectious Diseases, Antimicrobial Resistance (AMR), and Vector-Borne Diseases." },
    { q: "How long does the PG Diploma in Infectious Diseases take, and how are classes held?", a: "The infectious diseases diploma is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study the infectious diseases diploma fully online. The online format includes live sessions with expert faculty and Q&A time, recorded infectious diseases classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the PG Diploma in Infectious Diseases?", a: "The online infectious diseases diploma format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the PG Diploma in Infectious Diseases certification accredited, and by whom?", a: "Yes. The infectious diseases diploma's certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is the PG Diploma in Infectious Diseases a government degree, and what certificate do I receive?", a: "No. The infectious diseases diploma is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Infectious Diseases." },
  ],

  "pg-diploma-in-musculoskeletal-ultrasound": [
    { q: "Who can apply for this program?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. It is open to doctors in India and internationally." },
    { q: "What topics are covered in the musculoskeletal imaging syllabus?", a: "The curriculum has 13 modules. The first four are Introduction to Musculoskeletal Ultrasound (3 lessons), Anatomy and Physiology for Musculoskeletal Ultrasound (2 lessons), Ultrasound Techniques in Musculoskeletal Imaging (3 lessons), and Pathology and Clinical Applications (3 lessons). The remaining modules are locked. They include Advanced Techniques and Imaging Modalities, Ultrasound in Sports Medicine, Shoulder and Elbow Ultrasound, and Hip, Knee, and Ankle Ultrasound." },
    { q: "How long does this sonography-focused course take, and how are classes held?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for this specialization?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the certification recognized, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this a government qualification, and what will I receive on completion?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Musculoskeletal Ultrasound." },
  ],

  "pg-diploma-in-nutrition-and-dietetics": [
    { q: "Who can enroll in this nutrition and dietetics program?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. It is open to doctors in India and internationally." },
    { q: "What subjects does the dietetics syllabus include?", a: "The curriculum has 18 modules. The first four are Introduction to Nutrition and Dietetics (5 lessons), Biochemistry and Physiology in Nutrition (5 lessons), Clinical Nutrition (6 lessons), and Food Science and Technology (6 lessons). The remaining 14 modules are locked. They include Public Health Nutrition, Sports Nutrition, Pediatric Nutrition, and Nutrition in Pregnancy and Lactation." },
    { q: "How long does this diet and nutrition course run, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the nutrition and dietetics diploma?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the nutrition and dietetics certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this nutrition diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Nutrition and Dietetics." },
  ],

  "pg-diploma-in-oral-implantology": [
    { q: "Who can enroll in this implant dentistry program?", a: "The course is designed for dental professionals who want to advance their skills in implant dentistry. It is delivered online." },
    { q: "What topics does the implantology syllabus include?", a: "The curriculum has 15 modules. The first four are Introduction to Oral Implantology, Implant Materials and Design, Surgical Fundamentals in Implantology, and Advanced Surgical Techniques, with 4 lessons each. The remaining 11 modules are locked. They include Prosthetic Aspects of Implantology, Implant Maintenance and Complications, Digital Implantology and 3D Imaging, and Bone Regeneration and Grafting Techniques." },
    { q: "How long does this dental implant course run, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the oral implantology diploma?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is the implantology certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this dental implant diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Oral Implantology." },
  ],

  "pg-diploma-in-oral-medicine": [
    { q: "Who can enroll in this oral diagnosis program?", a: "The course is designed for dental professionals who want to advance their skills in oral medicine and diagnosis. It is delivered online." },
    { q: "What topics does the oral medicine syllabus include?", a: "The curriculum has 24 modules. The first four are Basic Medical Sciences (5 lessons), Oral Pathology and Microbiology (4 lessons), Clinical Oral Medicine (4 lessons), and Radiology in Oral Medicine (4 lessons). The remaining 20 modules are locked. They include Oral Medicine in Systemic Diseases, Pain Management in Oral Medicine, Oral Medicine in Infectious Diseases, and Public Health and Oral Medicine." },
    { q: "How long does this dental specialty course run, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the oral medicine diploma?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is the oral medicine certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this oral diagnosis diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Oral Medicine." },
  ],

  "pg-diploma-in-oral-surgery": [
    { q: "Who can enroll in this dental surgery program?", a: "The course is designed for dental professionals who want to advance their skills in oral and maxillofacial surgery. It is delivered online." },
    { q: "What topics does the oral surgery syllabus include?", a: "The curriculum has 14 modules. The first four are Introduction to Oral Surgery and Fundamentals (5 lessons), Surgical Anatomy and Physiology for Oral Surgeons, Diagnostic Imaging in Oral Surgery, and Local Anesthesia and Sedation Techniques (4 lessons each). The remaining 10 modules are locked. They include Exodontia and Minor Oral Surgical Procedures, Oral Pathologies and Tumor Management, Dental Implants and Advanced Implant Surgery, and Orthognathic Surgery and Corrective Jaw Surgery." },
    { q: "How long does this maxillofacial surgery course run, and how are classes conducted?", a: "It is a 12-month online program. It includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the oral surgery diploma?", a: "The online format costs ₹1,30,000, and the total includes the ₹50,000 registration fee." },
    { q: "Is the oral surgery certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this dental surgery diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Oral Surgery." },
  ],

  "pg-diploma-in-prosthodontics": [
    { q: "Who can enroll in this dental restoration program?", a: "The course is designed for dental professionals who want to advance their skills in prosthodontics. It is open to doctors in India and internationally." },
    { q: "What topics does the prosthodontics syllabus include?", a: "The curriculum has 19 modules. The first four are Foundations of Prosthodontics (5 lessons), Fixed Prosthodontics (4 lessons), Removable Prosthodontics (5 lessons), and Implant Prosthodontics (4 lessons). The remaining 15 modules are locked. They include Digital Prosthodontics & Technology Integration, Research Methodology & Evidence-Based Practice, Specialized Implant Prosthodontics, and Pediatric Prosthodontics & Special Needs Dentistry." },
    { q: "How long does this implantology and restorative course run, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the prosthodontics diploma?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the prosthodontics certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this dental restoration diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Prosthodontics." },
  ],

  "pg-diploma-in-regenerative-medicine": [
    { q: "Who is eligible for this regenerative therapies program?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. It is open to doctors in India and internationally." },
    { q: "What topics does the regenerative medicine syllabus include?", a: "The curriculum has 16 modules. The first four are Introduction to Regenerative Medicine, Stem Cell Biology and Therapeutics, Tissue Engineering and Biomaterials, and Gene Therapy and Gene Editing, with 4 lessons each. The remaining 12 modules are locked. They include Clinical Applications in Regenerative Medicine, Regulatory, Legal, and Commercial Aspects of Regenerative Medicine, Stem Cell Banking and Cryopreservation, and Advances in Neuroregeneration and Brain Repair." },
    { q: "How long does this stem cell therapy course run, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the regenerative medicine diploma?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the regenerative medicine certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this tissue engineering diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Regenerative Medicine." },
  ],

  "pg-diploma-in-research-methodology": [
    { q: "Who is eligible for this scientific research program?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. It is open to doctors in India and internationally." },
    { q: "What topics does the research methodology syllabus include?", a: "The curriculum has 17 modules. The first four are Introduction to Research Methodology, Research Design and Planning, Quantitative Research Methods, and Qualitative Research Methods, with 5 lessons each. The remaining 13 modules are locked. They include Research Ethics, IPR & Scholarly Writing, Systematic Reviews and Meta-analysis, Research Funding, Proposal Writing & Grantsmanship, and Big Data, AI & Computational Research." },
    { q: "How long does this biostatistics and research course run, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for the research methodology diploma?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the research methodology certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this clinical research diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Research Methodology." },
  ],

  "pg-diploma-in-pediatric-infectious-disease": [
    { q: "Who is eligible for this childhood infections program?", a: "You can apply if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. It is open to doctors in India and internationally." },
    { q: "What topics does the pediatric infectious disease syllabus include?", a: "The curriculum has 18 modules. The first four are Infectious Syndromes (2 lessons), Diagnostics, Therapeutics, Infection Control & Prevention (3 lessons), Important Viral Infections (2 lessons), and Immunology (1 lesson). The remaining 14 modules are locked. They include Neonatal Infections, Pediatric HIV & Other Chronic Viral Infections, Immunoprophylaxis and Newer Vaccines, and Infection Control in Hospitals and NICUs." },
    { q: "How long does this pediatric infection control course run, and how are classes conducted?", a: "It is a 12-month program offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format includes live sessions with expert faculty and Q&A time, recorded classes, e-books, notes and one year of mentorship, with 2–3 classes a month in the evenings and on weekends." },
    { q: "What is the fee for this diploma?", a: "The online format costs ₹1,30,000 and the hybrid format costs ₹1,50,000. Both totals include the ₹50,000 registration fee." },
    { q: "Is the certification accredited, and by whom?", a: "Yes. The certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). You can verify both listings on the MGA accreditation page." },
    { q: "Is this vaccine-preventable disease diploma a government degree, and what certificate will I receive?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and MCQ-based certification exam, you receive an MGA course certificate in Pediatric Infectious Disease." },
  ],

  /* ---- Slug-based Fellowship FAQs ---- */
  "fellowship-in-arthroscopy": [
    {
      q: "What are the eligibility requirements for the Fellowship in Arthroscopy?",
      a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration and complete at least one year of clinical experience after qualification. Doctors practising in India and internationally can apply if they meet these requirements.",
    },
    {
      q: "Is the online fellowship in arthroscopy suitable for practising doctors?",
      a: "Yes. Medical Global Academy offers flexible, self-paced online learning for practising doctors. Applicants can also choose the hybrid programme, which combines online learning with additional practical training opportunities.",
    },
    {
      q: "Can MBBS doctors apply for an arthroscopy fellowship?",
      a: "Yes. MBBS doctors can apply if they hold valid NMC or State Medical Council registration and have at least one year of post-qualification clinical experience.",
    },
    {
      q: "What is the fee for the Fellowship in Arthroscopy?",
      a: "The online programme costs ₹1,50,000, while the hybrid programme costs ₹1,80,000. Both fees include the ₹50,000 registration fee. Applicants can contact the MGA admissions team for enrolment details.",
    },
    {
      q: "Does the arthroscopy fellowship course include practical training and certification?",
      a: "Yes. The programme includes surgical workshops with real-case simulations for knee, shoulder and hip arthroscopy, clinical training through partner hospitals and arthroscopy centres, and mentorship from practising faculty. Doctors receive CPD-aligned and ACTD-aligned certification after successful programme completion.",
    },
  ],
  "fellowship-in-bariatric-surgery": [
    {
      q: "What are the eligibility requirements for the Fellowship in Bariatric Surgery?",
      a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration and complete at least one year of clinical experience after qualification. The programme is open to doctors practising in India and internationally.",
    },
    {
      q: "Is the online fellowship in bariatric surgery suitable for practising doctors?",
      a: "Yes. Medical Global Academy offers flexible, self-paced online learning for practising doctors. Applicants can also choose the hybrid programme, which combines online learning with additional clinical training opportunities.",
    },
    {
      q: "What topics does the metabolic and bariatric surgery fellowship cover?",
      a: "The 24-module curriculum covers obesity assessment, patient selection, sleeve gastrectomy, gastric bypass, revisional surgery, perioperative care, bariatric nutrition and metabolic surgery. It also includes topics such as robotic-assisted surgery, bariatric endoscopy and long-term patient management.",
    },
    {
      q: "What is the fee for the online bariatric surgery course for doctors?",
      a: "The total online programme fee is ₹1,50,000, while the hybrid programme costs ₹1,80,000. Both fees include the ₹50,000 registration fee. Doctors can contact the MGA admissions team for enrolment details.",
    },
    {
      q: "Can MBBS doctors apply for this bariatric surgery fellowship, and does it include practical training?",
      a: "Yes. MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme includes clinical workshops with bariatric case simulations, training through partner hospitals and bariatric surgery centres, and mentorship from practising faculty.",
    },
  ],
  "fellowship-in-burn-reconstructive-surgery": [
    {
      q: "What is the duration of the Fellowship in Burn & Reconstructive Surgery?",
      a: "The Fellowship in Burn & Reconstructive Surgery is a 12-month programme. It covers acute burn management, wound care, scar management and reconstructive surgery through structured academic learning and practical learning activities.",
    },
    {
      q: "Who is eligible for the Fellowship in Burn & Reconstructive Surgery?",
      a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Eligible doctors from India and abroad can apply.",
    },
    {
      q: "Does MGA offer an online fellowship in reconstructive surgery?",
      a: "Yes. MGA offers online and hybrid learning options. Both formats include flexible, self-paced academic modules, allowing doctors to manage their learning alongside clinical responsibilities.",
    },
    {
      q: "What practical learning opportunities does this burn and reconstructive surgery fellowship offer?",
      a: "The programme includes workshops based on real burn and reconstructive case simulations, along with clinical training through partner burn units and reconstructive surgery centres. The curriculum also covers skin grafting, flap reconstruction, wound healing and post-burn scar management.",
    },
    {
      q: "What are the fees and certification details of the reconstructive surgery fellowship programme?",
      a: "The online programme fee is ₹1,50,000, and the hybrid programme fee is ₹1,80,000. The ₹50,000 registration fee is included in the total course fee. The programme is CPD-aligned and ACTD-aligned, and participants receive a certificate on completion.",
    },
  ],
  "fellowship-in-hepatology": [
    {
      q: "Who is eligible for the Fellowship in Hepatology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply for the Fellowship in Hepatology at MGA. International doctors may also apply, subject to the registration requirements accepted by MGA.",
    },
    {
      q: "What topics does the Fellowship in Hepatology curriculum cover?",
      a: "The 16-module curriculum covers hepatitis, fatty liver disease, cirrhosis, liver failure, liver transplantation, liver cancer, autoimmune and metabolic liver diseases, and paediatric hepatology. It also includes diagnostic techniques, non-invasive liver tests, hepatic encephalopathy, portal hypertension, variceal bleeding, advanced therapeutics, hepatology research, liver biopsy, emerging biomarkers, palliative care and clinical nutrition. Clinical workshops use real liver disease case studies.",
    },
    {
      q: "What is the duration and learning format of the Fellowship in Hepatology?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, e-books, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the Online Fellowship in Hepatology include clinical training?",
      a: "No. Clinical training is available only in Hybrid Mode and is not included in Online Mode. Hybrid learners may receive training at partner liver centres and hospitals, subject to centre availability and confirmed arrangements. Contact MGA before admission to confirm the training centre, schedule, supervision and practical activities.",
    },
    {
      q: "What are the fees for the Fellowship in Hepatology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both amounts, so no separate registration payment is required. Contact MGA for admission and payment details.",
    },
  ],
  "fellowship-in-urogynaecology": [
    {
      q: "What does the Fellowship in Urogynecology curriculum cover?",
      a: "The programme includes 24 modules covering advanced pelvic floor anatomy, urodynamics, pelvic floor imaging, urinary incontinence, pelvic organ prolapse, reconstructive surgery, laparoscopic and robotic procedures, pelvic pain and female sexual medicine. It also explores conservative therapies and evidence-based clinical practice.",
    },
    {
      q: "What are the eligibility requirements for the Urogynecology Fellowship programme?",
      a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally can apply.",
    },
    {
      q: "Is the Urogynecology course online or available in a hybrid format?",
      a: "Yes. Medical Global Academy offers both online and hybrid programme formats with flexible, self-paced learning. The programme also includes clinical workshops featuring pelvic floor disorder case simulations and clinical training partnerships with urogynecology centres and hospitals.",
    },
    {
      q: "What is the total fee for the Urogynecology course online and hybrid formats?",
      a: "The total fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. Both programme fees include the ₹50,000 registration fee, so no additional registration charge is added to these totals.",
    },
    {
      q: "What certification will doctors receive after completing the Fellowship in Urogynecology?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, upon successful completion of the fellowship requirements.",
    },
  ],
  "fellowship-in-surgical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Surgical Oncology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to qualified doctors practising in India and internationally, subject to the stated eligibility requirements.",
    },
    {
      q: "What topics are covered in the Surgical Oncology Fellowship Program?",
      a: "The 24-module curriculum covers cancer diagnosis, tumour staging, molecular oncology and surgical management across breast, gastrointestinal, hepatobiliary, pancreatic, colorectal, thoracic, head and neck, endocrine, genitourinary, gynaecological and paediatric oncology. It also includes sarcomas, melanoma, metastatic disease, robotic cancer surgery, precision oncology, immunotherapy and emerging surgical technologies.",
    },
    {
      q: "What is the duration and learning mode of the Surgical Oncology Course?",
      a: "The Fellowship in Surgical Oncology is a 12-month programme divided into 24 modules. It is available in online and hybrid learning formats. The academic structure includes case-based discussions, operative case discussions, surgical planning, clinical scenarios and mentorship from practising faculty.",
    },
    {
      q: "What certifications are provided after completing the fellowship?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements.",
    },
    {
      q: "Can international doctors apply for the International Surgical Oncology Fellowship?",
      a: "Yes. Eligible doctors practising in India and internationally can apply. Applicants must meet the MBBS qualification, valid medical registration and minimum one-year post-qualification clinical experience requirements. International applicants should contact Medical Global Academy to confirm their eligibility, admission process, fees and applicable programme arrangements.",
    },
  ],
  "fellowship-in-respiratory-medicine": [
    {
      q: "Who is eligible for the Fellowship in Respiratory Medicine?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to qualified doctors practising in India and internationally, subject to the stated eligibility requirements.",
    },
    {
      q: "What topics are covered in the Respiratory Medicine Fellowship?",
      a: "The programme covers respiratory physiology, pulmonary function testing, asthma, COPD, respiratory infections, tuberculosis, interstitial lung diseases, pulmonary fibrosis, pulmonary hypertension, sleep-related breathing disorders and pleural diseases. It also explores respiratory emergencies, oxygen therapy, mechanical ventilation, thoracic imaging, pulmonary rehabilitation and evidence-based respiratory care.",
    },
    {
      q: "What is the duration of the Respiratory Medicine Course?",
      a: "The Fellowship in Respiratory Medicine is a 12-month programme. Its curriculum covers adult respiratory conditions, diagnostic approaches, respiratory emergencies, critical care and contemporary management strategies.",
    },
    {
      q: "What certifications are provided after completing the fellowship?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements.",
    },
    {
      q: "How can doctors enquire about admission and programme fees?",
      a: "Interested doctors can contact Medical Global Academy to enquire about admission, programme fees, available learning formats and the application process. Applicants should review the eligibility criteria and curriculum before applying.",
    },
  ],
  "fellowship-in-hemato-oncology": [
    {
      q: "Who is eligible for the Fellowship in Hemato-Oncology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to qualified doctors practising in India and internationally, subject to the stated eligibility requirements.",
    },
    {
      q: "What topics are covered in the Clinical Hemato-Oncology Fellowship?",
      a: "The 18-module curriculum covers hematological malignancies, cancer diagnosis, chemotherapy, targeted therapy, myeloma, myelodysplastic syndromes (MDS), genomic profiling, precision medicine and immunotherapy. It also explores CAR-T cell therapy, stem cell transplantation, coagulation disorders, translational research and long-term patient care.",
    },
    {
      q: "What is the duration and learning format of the Course in Clinical Hemato Oncology?",
      a: "The Fellowship in Hemato-Oncology is a 12-month programme available in online and hybrid formats. Both formats cover the programme curriculum and include mentorship from practising faculty.",
    },
    {
      q: "What are the fees for the Fellowship in Hemato-Oncology?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in the respective total programme fee and is not an additional charge.",
    },
    {
      q: "What certifications are provided after completing the fellowship?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements. Interested doctors can contact Medical Global Academy to discuss eligibility and admission.",
    },
  ],
  "fellowship-in-pulmonary-medicine": [
    {
      q: "Who is eligible for the Fellowship in Pulmonary Medicine?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The pulmonary medicine fellowship program is open to qualified doctors practising in India and internationally.",
    },
    {
      q: "What topics are covered in the Comprehensive Pulmonary Medicine E-Course?",
      a: "The 24-module curriculum covers pulmonary physiology, lung function testing, asthma, COPD, bronchiectasis, interstitial lung diseases, respiratory infections, tuberculosis and thoracic imaging. It also includes bronchoscopy, interventional pulmonology, pulmonary vascular diseases, sleep medicine, mechanical ventilation, thoracic oncology, pulmonary rehabilitation and precision respiratory medicine.",
    },
    {
      q: "What is the duration and format of the Pulmonary Medicine Fellowship Program?",
      a: "The Fellowship in Pulmonary Medicine is a 12-month programme available in online and hybrid formats. Both formats include the programme curriculum and mentorship from practising faculty. Doctors can contact MGA to understand the learning format and admission process.",
    },
    {
      q: "What is the fee for the Online Course in Pulmonary Medicine?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both total fees and is not an additional charge.",
    },
    {
      q: "What certifications are provided after completing the Fellowship in Pulmonary Medicine?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements. Interested doctors can contact Medical Global Academy for certification details and admission guidance.",
    },
  ],
  "fellowship-in-pediatric-pulmonology": [
    {
      q: "Who is eligible for the Fellowship in Pediatric Pulmonology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to qualified doctors practising in India and internationally.",
    },
    {
      q: "What topics are covered in the Pediatric Pulmonology Fellowship?",
      a: "The 24-module curriculum covers pediatric respiratory assessment, pulmonary function testing, asthma, recurrent wheezing, bronchiolitis, respiratory infections, neonatal respiratory disorders, bronchopulmonary dysplasia, cystic fibrosis and bronchiectasis. It also includes respiratory emergencies, non-invasive ventilation, bronchoscopy, congenital lung diseases, pulmonary hypertension, sleep medicine, pulmonary genetics and precision pulmonology.",
    },
    {
      q: "What is the duration and learning format of the Pediatric Pulmonology Course?",
      a: "The Fellowship in Pediatric Pulmonology is a 12-month programme available in online and hybrid formats. Both formats include the programme curriculum and mentorship from practising faculty. Doctors can contact MGA for details about the available learning format and admission process.",
    },
    {
      q: "What are the fees for the Online Pediatric Pulmonology Course?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both total programme fees and is not an additional charge.",
    },
    {
      q: "What certifications are provided after completing the Fellowship in Pediatric Pulmonology?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements. Doctors can contact Medical Global Academy for certification details and admission guidance.",
    },
  ],
  "fellowship-in-pediatric-neuro-oncology": [
    {
      q: "Who is eligible for the Fellowship in Pediatric Neuro-Oncology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should confirm the applicable registration requirements with Medical Global Academy.",
    },
    {
      q: "What topics are covered in the Pediatric Neuro-Oncology Fellowship?",
      a: "The 24-module curriculum covers pediatric brain and CNS tumour classification, neuroimaging, molecular diagnostics, genomic profiling, pediatric gliomas, medulloblastoma, ependymoma, germ cell tumours and spinal tumours. It also explores neurosurgical principles, chemotherapy, radiotherapy, immunotherapy, targeted therapies, clinical trials, supportive care and long-term survivorship.",
    },
    {
      q: "What is the duration and learning format of the Clinical Fellowship in Pediatric Neuro-Oncology?",
      a: "The Clinical Fellowship in Pediatric Neuro-Oncology is a 12-month programme available in online and hybrid formats. It includes structured digital learning resources through the MGA LMS and mentorship from practising faculty. Doctors can contact MGA to understand the learning arrangements and choose an available format.",
    },
    {
      q: "What is the fee for the Pediatric Neuro-Oncology Fellowship Programme?",
      a: "The total fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge. Doctors can contact Medical Global Academy for admission-related fee details.",
    },
    {
      q: "What certifications are provided after completing the fellowship?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements. Doctors can contact Medical Global Academy to confirm certification details before enrolling.",
    },
  ],
  "fellowship-in-otorhinolaryngology": [
    {
      q: "Who is eligible for the Fellowship in Otorhinolaryngology?",
      a: "MBBS doctors with at least one year of clinical experience after qualification can apply. Applicants practising in India must have valid NMC or State Medical Council registration. International applicants should contact MGA to confirm the accepted medical qualifications, registration requirements and admission process.",
    },
    {
      q: "What topics are covered in the Otorhinolaryngology Fellowship?",
      a: "The 24-module curriculum covers ENT anatomy, clinical assessment, diagnostic tests, ear and hearing disorders, audiology, balance disorders, nasal and sinus conditions, voice and throat disorders, paediatric ENT and sleep-related breathing disorders. It also includes advanced academic topics such as cochlear implants, endoscopic sinus techniques, skull-base conditions, ENT emergencies, head and neck oncology, facial reconstruction and digital ENT.",
    },
    {
      q: "What is the duration and learning format of this ENT fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Both modes include structured learning and mentorship from practising faculty. Online mode focuses on academic learning, while Hybrid mode also offers clinical training opportunities, subject to confirmed centre arrangements. Clinical training is not included in Online mode.",
    },
    {
      q: "Does the Fellowship in Otorhinolaryngology include clinical training?",
      a: "Clinical training opportunities are available only in Hybrid mode. The listed learning areas include ENT history-taking and examination, hearing-test interpretation, endoscopy principles, balance assessment, head and neck examination, emergency case discussions and patient counselling. The actual activities, practical exposure and supervision depend on the training centre and confirmed schedule. Contact MGA before enrolment to confirm the centre, training duration, supervision and practical activities. Online mode does not include clinical training.",
    },
    {
      q: "What are the fees for the Fellowship in Otorhinolaryngology?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is already included in both programme fees, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-molecular-genetics": [
    {
      q: "What topics are covered in the Fellowship in Molecular Genetics?",
      a: "The Fellowship in Molecular Genetics covers human genomics, DNA and RNA biology, gene expression, genetic mutations, molecular diagnostic techniques, next-generation sequencing, genomic bioinformatics and clinical variant interpretation. Its 24-module curriculum also explores rare genetic disorders, cancer genetics, pharmacogenomics, genetic counselling, gene therapy and precision medicine.",
    },
    {
      q: "What is the duration and learning format of the Molecular Genetics Fellowship?",
      a: "The Molecular Genetics Fellowship is a 12-month programme available in online and hybrid formats. It includes structured digital learning resources through the MGA LMS and mentorship from practising faculty. Doctors can contact MGA for details about the available learning arrangements.",
    },
    {
      q: "What are the fees for the Molecular Genetics Course?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge.",
    },
    {
      q: "Does the molecular genetics course cover molecular genetic testing?",
      a: "Yes. The curriculum covers molecular biology techniques, genetic diagnostic methods, next-generation sequencing, genomic analysis, variant interpretation and genetic test selection. These topics help participants understand how molecular genetic testing contributes to the evaluation of inherited and acquired genetic conditions.",
    },
    {
      q: "Who can apply for the Molecular Genetics Fellowship?",
      a: "Doctors and medical professionals interested in molecular genetics, genomics and genetic diagnostics can contact Medical Global Academy to confirm the programme's eligibility criteria. Applicants should verify the applicable academic qualifications, registration requirements and other admission conditions with MGA before applying.",
    },
  ],
  "fellowship-in-general-medicine": [
    {
      q: "Who is eligible for the Fellowship in General Medicine?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the General Medicine Fellowship?",
      a: "The 24-module curriculum covers clinical assessment, diagnostic reasoning, cardiovascular and respiratory diseases, diabetes, endocrine disorders, gastrointestinal and liver diseases, renal and neurological conditions, infectious diseases and hematology. It also explores rheumatology, geriatric medicine, oncology, emergency medicine, critical care, clinical pharmacology and preventive medicine.",
    },
    {
      q: "What is the duration of the General Medicine Fellowship for Doctors?",
      a: "The Fellowship in General Medicine is a 12-month programme. It includes structured academic learning, case-based education, lectures, assessments and mentorship from practising faculty.",
    },
    {
      q: "How does clinical general medicine training support doctors?",
      a: "Clinical general medicine training helps doctors strengthen their understanding of patient assessment, diagnostic reasoning, interpretation of investigations and evidence-based management of medical conditions. The programme covers multiple areas of adult medicine, including cardiovascular, respiratory, renal, neurological and infectious diseases.",
    },
    {
      q: "What certifications are provided after completing the Fellowship in General Medicine?",
      a: "Participants receive CPD-aligned and ACTD-aligned certifications, along with a programme completion certificate, subject to fulfilling the applicable programme requirements. Doctors can contact Medical Global Academy for further information about certification and admission.",
    },
  ],
  "fellowship-in-child-psychiatry": [
    {
      q: "Who is eligible for the Fellowship in Child Psychiatry?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the Child Psychiatry Fellowship?",
      a: "The 24-module curriculum covers child and adolescent psychiatric assessment, developmental neuroscience, autism spectrum disorder, ADHD, intellectual and learning disorders, anxiety, OCD, depression, bipolar disorder and behavioural conditions. It also explores pediatric psychopharmacology, psychotherapy, family therapy, psychiatric emergencies, trauma, eating disorders, sleep disorders, substance use and early psychosis.",
    },
    {
      q: "What learning formats are available for the Fellowship in Child Psychiatry?",
      a: "Medical Global Academy offers the Fellowship in Child Psychiatry in online and hybrid formats. The programme includes expert-led academic sessions, case-based learning, clinical scenarios, digital learning resources and assessments. Doctors can contact MGA to understand the learning arrangements available with each format.",
    },
    {
      q: "What are the fees for the Child Psychiatry Course?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge.",
    },
    {
      q: "How can doctors enrol in the Fellowship in Child Psychiatry?",
      a: "Eligible MBBS-qualified doctors can contact Medical Global Academy to enquire about the admission process, confirm their eligibility and understand the available online and hybrid learning formats. The admissions team can also guide applicants regarding programme fees and registration requirements.",
    },
  ],
  "fellowship-in-aesthetic-medicine": [
    {
      q: "Who is eligible for the Fellowship in Aesthetic Medicine?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Aesthetic Medicine?",
      a: "The 24-module curriculum covers facial anatomy, skin assessment, botulinum toxin, dermal fillers, chemical peels, laser and energy-based treatments, microneedling, hair restoration, facial rejuvenation and body contouring. It also explores patient consultation, treatment planning, vascular safety, complication management, regenerative aesthetics and evidence-based aesthetic practice.",
    },
    {
      q: "Does the Fellowship in Aesthetic Medicine include workshops?",
      a: "The programme covers key areas of aesthetic medicine, including injectables, chemical peels, laser treatments, facial rejuvenation and procedure safety. Mentorship from practising faculty is also included. However, separate workshop sessions and their practical arrangements are not specified in the available programme details. Contact MGA to confirm workshop availability.",
    },
    {
      q: "What are the fees for the online and hybrid Aesthetic Medicine Course?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge.",
    },
    {
      q: "What certification do doctors receive after completing the Fellowship in Aesthetic Medicine?",
      a: "The 12-month programme offers CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Doctors can contact Medical Global Academy to confirm the applicable certification details and completion requirements.",
    },
  ],
  "fellowship-in-vascular-surgery": [
    {
      q: "Who is eligible for the Fellowship in Vascular Surgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in this vascular surgery fellowship?",
      a: "The 24-module curriculum covers vascular anatomy, diagnostic imaging, peripheral arterial disease, aortic disorders, carotid and venous conditions, vascular trauma, diabetic foot, limb salvage and vascular emergencies. It also explores angiography, angioplasty, stenting, EVAR, open vascular reconstruction, endovascular interventions, dialysis access and perioperative care.",
    },
    {
      q: "Does the Fellowship in Vascular Surgery include workshops and clinical training?",
      a: "The programme highlights include surgical workshops with real vascular case simulations and clinical training through partner vascular surgery centres and hospitals. Doctors also receive mentorship from practising faculty and learn from vascular surgeons and endovascular experts. Contact MGA to confirm the available training locations, schedules, format and participation arrangements.",
    },
    {
      q: "What is the fee for the Fellowship in Vascular Surgery, and what certification is offered?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. Both fees include the ₹50,000 registration fee, so it is not an additional charge. The programme offers CPD-aligned and ACTD-aligned certifications, along with a certificate on completion. Contact MGA for details about the awarding bodies and certification requirements.",
    },
    {
      q: "How can doctors choose the best vascular surgery fellowship programme?",
      a: "When comparing vascular surgery fellowship programs, doctors should assess the curriculum, faculty expertise, clinical training arrangements, surgical workshops, learning format and certification. MGA offers a 12-month programme with 24 modules and online and hybrid learning options. Eligible doctors can contact Medical Global Academy to discuss the course, confirm programme details and understand the vascular surgery fellowship application process.",
    },
  ],
  "fellowship-in-urology-surgery": [
    {
      q: "Who is eligible for the Fellowship in Urology Surgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the Urology Surgery Fellowship?",
      a: "The 24-module curriculum covers urological oncology, endourology, urinary stone disease, laparoscopic and robotic-assisted techniques, reconstructive urology, andrology, female and paediatric urology, renal transplantation, prostate disorders and urological emergencies. It also explores cystoscopy, urodynamics, diagnostic imaging and perioperative care.",
    },
    {
      q: "Can doctors apply for a urology fellowship after general surgery?",
      a: "Doctors searching for a urology fellowship after general surgery should check the stated eligibility criteria before applying. MGA requires an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. An MS or DNB in General Surgery is not listed as a mandatory requirement.",
    },
    {
      q: "What are the fees and certification options for this fellowship?",
      a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. Both fees include the ₹50,000 registration fee. The programme offers CPD-aligned and ACTD-aligned certifications, along with a certificate on completion. Contact MGA to confirm certification details and requirements.",
    },
    {
      q: "Does the online urology surgery course include clinical training?",
      a: "MGA offers online and hybrid learning options, mentorship from practising faculty, and programme highlights that include surgical practice with live cases at high-volume hospitals. Clinical training locations, schedules and participation arrangements may depend on the selected format. Contact MGA to confirm these details before admission.",
    },
  ],
  "fellowship-in-urogynecology": [
    {
      q: "Who is eligible to apply for the Fellowship in Urogynecology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the Urogynecology Fellowship Program?",
      a: "The 24-module curriculum covers pelvic floor anatomy, urinary incontinence, pelvic organ prolapse, overactive bladder, voiding dysfunction, urodynamics, pelvic imaging and genitourinary fistulae. It also explores reconstructive procedures, mesh and sling complications, pelvic pain, female sexual health, postpartum pelvic floor disorders and evidence-based care.",
    },
    {
      q: "What does the clinical fellowship in urogynecology include?",
      a: "The programme highlights include clinical workshops with real pelvic floor disorder case simulations and clinical training through partner urogynecology centres and hospitals. Doctors also receive mentorship from practising faculty and study diagnostic and management approaches for complex pelvic floor conditions. Contact MGA to confirm clinical locations, workshop schedules and the nature of clinical participation.",
    },
    {
      q: "What are the fees and certification options for the Urogynecology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for online learning and ₹1,80,000 for hybrid learning. Both fees include the ₹50,000 registration fee, so it is not an additional charge. The programme offers CPD-aligned and ACTD-aligned certifications, along with a certificate on completion. Contact MGA to confirm awarding bodies and certification requirements.",
    },
    {
      q: "Is the urogynecology course online, or can doctors choose hybrid learning?",
      a: "MGA offers self-paced online and hybrid learning options for doctors who want to study while continuing their clinical practice. The programme includes faculty mentorship, expert-led sessions and clinical workshops. Doctors comparing a urogynecology course online with the hybrid option should contact MGA to confirm the clinical training arrangements, schedules and facilities available with each format.",
    },
  ],
  "fellowship-in-trauma-surgery": [
    {
      q: "Who is eligible to apply for the Fellowship in Trauma Surgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the Trauma Surgery Fellowship?",
      a: "The 16-module curriculum covers initial trauma assessment, surgical management of injuries, advanced trauma critical care and special patient populations. It also explores paediatric and military trauma, endovascular and minimally invasive techniques, trauma team leadership, rehabilitation, research and evidence-based practices.",
    },
    {
      q: "What does the clinical fellowship in trauma surgery include?",
      a: "The programme highlights clinical training at trauma centres and hospitals, with opportunities to work with real patients and assist in procedures. It also includes surgical workshops with real trauma case simulations and mentorship from practising faculty. Contact MGA to confirm hospital locations, clinical supervision, procedure access, schedules and participation requirements.",
    },
    {
      q: "What are the fees and certification options for the Trauma Surgery Fellowship?",
      a: "The total programme fee is ₹1,50,000 for online learning and ₹1,80,000 for hybrid learning. Both fees include the ₹50,000 registration fee, so it is not an additional charge. The programme lists CPD-aligned and ACTD-aligned certifications and states CPD UK accreditation. Contact MGA to confirm the awarding organisations, accreditation details and certification requirements.",
    },
    {
      q: "How should doctors compare the best trauma surgery fellowships and online trauma surgery courses?",
      a: "Doctors comparing the best trauma surgery fellowships should evaluate the curriculum, faculty experience, hospital-based clinical training, patient exposure, surgical workshops, learning formats and certification. MGA offers a 12-month programme with 16 modules and online and hybrid options. Contact MGA to compare the training arrangements, confirm eligibility and discuss admission.",
    },
  ],
  "fellowship-in-sports-medicine": [
    {
      q: "Who can apply for the Fellowship in Sports Medicine after MBBS?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to eligible doctors practising in India and internationally, subject to applicable registration requirements. Contact MGA to discuss your eligibility and admission process.",
    },
    {
      q: "What will I learn in the Fellowship in Sports Medicine?",
      a: "The 24-module programme covers sports injury assessment, musculoskeletal examination, exercise physiology, biomechanics, sports imaging, ultrasound, acute sports trauma and rehabilitation. It also includes concussion management, joint and soft-tissue injuries, return-to-play planning, sports cardiology, nutrition and athlete health. Doctors considering fellowship programs in sports medicine can review this curriculum to assess whether it matches their learning goals.",
    },
    {
      q: "Does the Sports Medicine Fellowship include clinical training?",
      a: "The programme highlights clinical training at sports medicine centres and hospitals, along with clinical workshops based on sports injury cases and rehabilitation planning. It also mentions opportunities for patient exposure and assisting in procedures. Contact MGA before admission to confirm available training centres, supervision, clinical schedules and participation opportunities.",
    },
    {
      q: "What is the fee for the Fellowship in Sports Medicine, and what certification is offered?",
      a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. Both fees include the ₹50,000 registration fee. MGA lists CPD-aligned and ACTD-aligned certifications and states CPD UK accreditation. Contact the admissions team to confirm the awarding organisations, certification requirements and payment options.",
    },
    {
      q: "Can I enrol in an online fellowship in sports medicine while working?",
      a: "Yes. MGA offers a self-paced online learning option for doctors who want to continue their clinical practice while studying. A hybrid option is also available for doctors interested in the programme's additional clinical training arrangements. Contact MGA to compare both formats, understand the clinical exposure available and choose the suitable learning option.",
    },
  ],
  "fellowship-in-sexology": [
    {
      q: "Who can apply for the Fellowship in Sexology?",
      a: "The 12-month Fellowship in Sexology is designed for MBBS doctors, MD/MS doctors and other qualified medical doctors interested in sexual medicine and sexual health. Applicants should confirm their accepted qualifications and registration requirements with Medical Global Academy before applying. Contact the admissions team to discuss your eligibility and admission process.",
    },
    {
      q: "What does the Sexology Fellowship cover?",
      a: "The programme covers male and female sexual dysfunctions, including erectile dysfunction, premature ejaculation, low sexual desire, orgasmic disorders and sexual pain. It also explores hormonal and reproductive factors, psychosexual care, menopause-related sexual health, evidence-based counselling and multidisciplinary management. Doctors can review these subjects to assess whether the curriculum matches their professional learning goals.",
    },
    {
      q: "Does the Fellowship Course in Clinical Sexology include clinical training?",
      a: "MGA highlights clinical training through sexology clinics, counselling centres and hospitals. The programme also mentions patient exposure and opportunities to assist in procedures. Contact MGA to confirm available training locations, clinical activities, supervision, patient interaction and practical participation before enrolling.",
    },
    {
      q: "What is the fee and certification offered by the Fellowship in Sexology?",
      a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. Both fees include the ₹50,000 registration fee. MGA states that the fellowship is accredited by CPD UK. Contact the admissions team to confirm accreditation and certificate details, payment options and admission requirements.",
    },
    {
      q: "Can I pursue the Fellowship in Sexology online while continuing my clinical practice?",
      a: "Yes. MGA offers a self-paced online learning option for doctors who want to study while continuing their clinical practice. A hybrid option is also available for doctors interested in additional clinical training arrangements. Contact MGA to compare both formats and understand the differences in learning delivery, clinical exposure and training schedules before admission.",
    },
  ],
  "fellowship-in-regenerative-medicine": [
    {
      q: "Who can apply for the Fellowship in Regenerative Medicine after MBBS?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and understand the admission process.",
    },
    {
      q: "What topics are covered in the Regenerative Medicine Fellowship?",
      a: "The 24-module curriculum covers stem cell biology, cellular therapies, PRP, exosomes, tissue engineering, gene therapy, regenerative immunology and orthobiologics. It also explores applications in orthopaedics, cardiology, neurology, dermatology and wound healing. Doctors considering a stem cell and regenerative medicine course can review these topics to evaluate the programme's curriculum and suitability for their professional goals.",
    },
    {
      q: "Does the Fellowship in Regenerative Medicine include clinical and laboratory training?",
      a: "Yes. The programme highlights clinical and laboratory workshops, regenerative therapy case simulations and clinical and research training through partner institutes and centres. It also mentions opportunities for patient exposure and practical learning. Contact MGA to confirm training locations, laboratory access, clinical supervision and available practical activities before admission.",
    },
    {
      q: "What is the fee and certification offered by the Fellowship in Regenerative Medicine?",
      a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. Both fees include the ₹50,000 registration fee. The programme lists CPD-aligned and ACTD-aligned certifications and states CPD UK accreditation. Contact MGA to confirm the awarding organisations, certification requirements and available payment options.",
    },
    {
      q: "Can I enrol in a regenerative medicine course online while continuing clinical practice?",
      a: "Yes. MGA offers a self-paced online learning option for doctors who want to study while continuing their clinical practice. A hybrid option is also available for doctors interested in additional clinical and laboratory training arrangements. Contact MGA to compare both formats, understand the available training opportunities and choose the suitable option before admission.",
    },
  ],
  "fellowship-in-psychiatric": [
    {
      q: "Who can apply for the Fellowship in Psychiatry after MBBS?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and understand the admission process.",
    },
    {
      q: "What topics are covered in the Psychiatry Fellowship?",
      a: "The 24-module curriculum covers mood disorders, anxiety, bipolar disorder, schizophrenia, OCD, trauma-related conditions, addiction psychiatry, psychotherapy and psychopharmacology. It also explores child and adolescent psychiatry, geriatric psychiatry, emergency care, precision psychiatry, neuromodulation and digital mental health.",
    },
    {
      q: "Does the clinical fellowship in psychiatry include hospital training?",
      a: "The programme highlights supervised clinical training at hospitals and mental health centres, along with practical workshops, psychiatric case discussions and simulations. Doctors can enquire about patient-facing activities and practical learning opportunities. Contact MGA to confirm the training locations, supervision and activities available in your chosen learning format.",
    },
    {
      q: "Is an online fellowship in psychiatry available for practising doctors?",
      a: "Yes. MGA offers online and hybrid learning options. The self-paced online format allows doctors to study alongside their clinical responsibilities. The hybrid option is available for doctors seeking a combination of online learning and additional training opportunities. Contact MGA to compare the formats and confirm their clinical training arrangements.",
    },
    {
      q: "Can doctors practising outside India apply for this Fellowship in Psychiatry?",
      a: "Yes. The programme is open to eligible doctors practising in India and internationally. It lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. International applicants should contact MGA to confirm eligibility, admission requirements and the certification details applicable to their location.",
    },
  ],
  "fellowship-in-prosthodontics": [
    {
      q: "Who can apply for the Fellowship in Prosthodontics?",
      a: "BDS and MDS-qualified dental professionals can enquire about admission. BDS applicants must have at least one year of clinical experience. Applicants should confirm the required dental registration and other admission conditions with Medical Global Academy before applying.",
    },
    {
      q: "What topics are covered in the Prosthodontics Fellowship?",
      a: "The 12-module curriculum covers fixed, removable and implant prosthodontics, aesthetic dentistry, complex rehabilitation and full-mouth rehabilitation. It also includes digital prosthodontics, CAD/CAM technologies, implant-supported restorations, bone and soft-tissue considerations, and evidence-based practice. The curriculum supports prosthodontic advanced clinical training through structured learning and case discussions.",
    },
    {
      q: "Does the Fellowship in Prosthodontics include clinical training?",
      a: "The programme highlights clinical workshops, restorative case discussions and training through partner dental colleges and prosthodontic centres. It also describes patient-based learning and opportunities to assist in procedures. Contact MGA to confirm training locations, clinical supervision and practical activities available to enrolled learners.",
    },
    {
      q: "Is an online prosthodontics course available, and can I choose hybrid learning?",
      a: "Yes. MGA offers online and hybrid learning options. The online prosthodontics course provides flexible, self-paced learning, while the hybrid format combines online modules with additional training arrangements. Contact MGA to understand the clinical exposure and practical learning opportunities available with each format.",
    },
    {
      q: "What are the fees and certification details for this Fellowship Programme in Prosthodontics?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge. The programme lists CPD-aligned and ACTD-aligned certification. Contact MGA to confirm payment options, certification requirements and awarding organisations.",
    },
  ],
  "fellowship-in-pediatric-surgery": [
    {
      q: "Who can apply for the Fellowship in Pediatric Surgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and admission requirements.",
    },
    {
      q: "What topics are covered in the Pediatric Surgery Fellowship?",
      a: "The 15-module curriculum covers paediatric anatomy, neonatal surgery, gastrointestinal surgery, paediatric urology, thoracic surgery, paediatric oncology and trauma care. It also includes cardiac, vascular, endocrine, transplant, plastic and reconstructive surgery, along with laparoscopic and robotic techniques, neurosurgery and pain management. Doctors comparing pediatric surgery fellowship programs can review these topics to understand the programme's academic scope.",
    },
    {
      q: "Does the Fellowship in Pediatric Surgery include hospital-based clinical training?",
      a: "The programme highlights surgical workshops, paediatric case discussions and clinical training through partner children's hospitals and paediatric surgery centres. Contact MGA to confirm hospital locations, supervised patient exposure, opportunities to assist in procedures and the practical activities available in your chosen learning format.",
    },
    {
      q: "Can international doctors apply for this Pediatric Surgery Fellowship?",
      a: "Yes. Eligible doctors practising outside India can enquire about admission. The programme offers online and hybrid learning options. Doctors considering an international pediatric surgery fellowship should confirm eligibility, learning format, clinical training availability and certification requirements for their country before enrolling.",
    },
    {
      q: "What are the fees and certification details of the Pediatric Surgery Fellowship Programme?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge. The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Contact MGA to discuss payment options, certification requirements and the admission process.",
    },
  ],
  "fellowship-in-pediatric-urology": [
    {
      q: "Who can apply for the Fellowship in Paediatric Urology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and admission requirements.",
    },
    {
      q: "What topics are covered in the Pediatric Urology Fellowship?",
      a: "The 24-module curriculum covers congenital urinary tract anomalies, fetal urology, prenatal diagnosis, hydronephrosis, vesicoureteral reflux, urinary infections, bladder dysfunction, neuro-urology, hypospadias and undescended testes. It also explores paediatric stone disease, endourology, urological endoscopy, robotic and laparoscopic techniques, reconstruction and paediatric oncology.",
    },
    {
      q: "Is an online Fellowship in Paediatric Urology available?",
      a: "MGA offers online and hybrid programme formats. Doctors can enquire about the online format for flexible learning or the hybrid format for a combination of online study and additional learning arrangements. Contact MGA to understand the course structure, learning resources and format-specific requirements before admission.",
    },
    {
      q: "What is the fee for the Pediatric Urology Fellowship Program?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both amounts and is not an additional charge. Contact MGA to discuss payment options and the admission process.",
    },
    {
      q: "Can international doctors apply for this International Pediatric Urology Fellowship?",
      a: "Yes. Eligible doctors practising outside India can enquire about admission. International applicants should contact MGA to confirm eligibility, available learning formats, admission requirements and any location-specific conditions before enrolling.",
    },
  ],
  "fellowship-in-pediatrics-nutrition": [
    {
      q: "Who can apply for the Fellowship in Pediatrics Nutrition?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Pediatric Nutrition Fellowship?",
      a: "The 12-module curriculum covers growth assessment, nutritional diagnosis, nutrition in acute and chronic illnesses, childhood obesity, metabolic syndrome, feeding disorders and nutrient absorption. It also explores nutrition for specific paediatric populations, immune function, endocrine disorders, research methods, evidence-based practice and global child nutrition.",
    },
    {
      q: "Is an Online Fellowship in Pediatric Nutrition available?",
      a: "Yes. MGA offers an online and a hybrid learning format. Doctors looking for an online pediatric nutrition course can enquire about the course structure, digital learning resources, mentorship and any practical training arrangements. Contact MGA to understand the learning requirements for each format before admission.",
    },
    {
      q: "What is the fee for the Fellowship in Pediatric Nutrition?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both totals and is not an additional charge. Contact MGA to discuss payment options and the admission process.",
    },
    {
      q: "Can international doctors apply for this fellowship?",
      a: "Yes. Eligible doctors practising outside India can enquire about admission. International applicants should contact Medical Global Academy to confirm eligibility, registration requirements, available learning formats, documentation and location-specific admission conditions.",
    },
  ],
  "fellowship-in-pediatric-gastroenterology": [
    {
      q: "Who can apply for the Pediatric Gastroenterology Fellowship?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. Contact MGA to confirm your eligibility and admission requirements.",
    },
    {
      q: "What topics are covered in this fellowship?",
      a: "The 24-module curriculum covers inflammatory bowel disease, GI motility disorders, celiac disease, food allergies, paediatric nutrition, intestinal failure, hepatology, liver transplantation and pancreatitis. It also explores advanced endoscopy, intestinal ultrasound, GI infections, neonatal digestive disorders, GI oncology, MASLD/MASH, microbiome medicine and emerging technologies.",
    },
    {
      q: "Does the fellowship include clinical training at children's hospitals?",
      a: "The programme highlights clinical workshops based on real paediatric GI cases and clinical training through partner children's hospitals and gastroenterology centres. Training may include patient-based learning and assistance with procedures, depending on the centre and supervision arrangements. Contact MGA to confirm available locations, practical exposure and training requirements before admission.",
    },
    {
      q: "What is the fee for the Pediatric Gastroenterology Fellowship Program?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both totals and is not an additional charge. Contact MGA to discuss payment options and the admission process.",
    },
    {
      q: "What certification do doctors receive after completing the fellowship?",
      a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Applicants should confirm the awarding organisations, certification requirements and applicable recognition before enrolling. International doctors can also contact MGA to check eligibility, documentation and available learning formats.",
    },
  ],
  "fellowship-in-pediatric-nephrology": [
    {
      q: "Who can apply for the Pediatric Nephrology Fellowship?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm applicable registration, documentation and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Pediatric Nephrology?",
      a: "The 24-module curriculum covers paediatric renal physiology, diagnostic evaluation, congenital kidney disorders, nephrotic syndrome, glomerulonephritis, acute kidney injury, chronic kidney disease and paediatric hypertension. It also explores genetic kidney diseases, renal imaging, dialysis, kidney transplantation, fluid and electrolyte disorders, renal nutrition and advanced nephrology practice.",
    },
    {
      q: "Are online learning options available for this fellowship?",
      a: "Yes. MGA offers an online learning format with live interactive classes, recorded lectures, digital study resources, case discussions and assessments. Doctors comparing pediatric nephrology online courses can contact MGA to understand the class schedule, learning resources, faculty mentorship and examination requirements.",
    },
    {
      q: "Does the fellowship include clinical training in paediatric nephrology?",
      a: "The programme highlights clinical exposure through paediatric nephrology departments and children's hospitals. Training activities may include case discussions, ward rounds, renal imaging, dialysis-related learning and transplant follow-up, depending on the training centre and supervision arrangements. Contact MGA to confirm available locations, practical activities and clinical training requirements before admission.",
    },
    {
      q: "What is the fee and certification for the Pediatric Nephrology Fellowship Program?",
      a: "The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in both totals and is not an additional charge. The programme lists CPD-aligned and ACTD-aligned certification, with a certificate on completion. Contact MGA to confirm payment options, certification requirements and the awarding organisations.",
    },
  ],
  "fellowship-in-pediatric-hematology": [
    {
      q: "Who can apply for the Pediatric Hematology Fellowship?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The program is open to eligible doctors practising in India and internationally.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Pediatric Hematology Fellowship runs for 12 months. Doctors can choose between online and hybrid learning formats, with self-paced study resources and academic sessions.",
    },
    {
      q: "What topics are covered in the Pediatric Hematology Fellowship?",
      a: "The 24-module curriculum covers anemia, thalassemia, sickle cell disease, hemophilia, bleeding and platelet disorders, leukemia, lymphoma, bone marrow failure, transfusion medicine, stem cell transplantation, CAR-T therapy, molecular hematology, and pediatric hematology emergencies.",
    },
    {
      q: "What is the fee for the online and hybrid programs?",
      a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in the total program fee and is not an additional charge.",
    },
    {
      q: "Does the fellowship include clinical training and certification?",
      a: "The program includes clinical workshops based on real pediatric hematology cases and clinical training through partner pediatric hematology units and specialized centres. Doctors also receive faculty mentorship. CPD-aligned and ACTD-aligned certification is offered on successful completion.",
    },
  ],
  "fellowship-in-orthopedic-surgery": [
    {
      q: "Who is eligible for the Fellowship in Orthopedic Surgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The program is open to eligible doctors practising in India and internationally.",
    },
    {
      q: "What is the duration of the Orthopedic Surgery Fellowship?",
      a: "The program runs for 12 months. Doctors can choose between online and hybrid learning modes.",
    },
    {
      q: "What topics are covered in the Fellowship in Orthopedic Surgery?",
      a: "The 24-module curriculum covers orthopedic trauma, fracture fixation, hip and knee replacement, sports medicine, arthroscopy, spine surgery, shoulder and elbow conditions, hand and wrist surgery, pediatric orthopedics, foot and ankle reconstruction, orthopedic oncology, rehabilitation, and emerging technologies such as robotic-assisted and AI-enabled orthopedic approaches.",
    },
    {
      q: "What is the fee for the Fellowship in Orthopedic Surgery?",
      a: "The total program fee is ₹1,50,000 for the online mode and ₹1,80,000 for the hybrid mode. The ₹50,000 registration fee is included in the total program fee and is not charged separately.",
    },
    {
      q: "Does the program include surgical workshops, clinical training, and certification?",
      a: "The program includes surgical workshops based on real patient case studies and academic mentorship from practising orthopedic faculty. Its program highlights also list clinical training through partner hospitals and surgery centres. Contact MGA to confirm the available training format and schedule. Participants receive CPD-aligned and ACTD-aligned certification after successful completion.",
    },
  ],
  "fellowship-in-oral-implantology": [
    {
      q: "Can I apply for the Fellowship in Oral Implantology after BDS?",
      a: "Yes. BDS graduates with 1–2 years of clinical experience can apply. MDS-qualified dental professionals can also apply without prior clinical experience. The program is open to eligible dental professionals practising in India and internationally.",
    },
    {
      q: "What is the duration of the Oral Implantology Fellowship?",
      a: "The program runs for 12 months. Participants can choose between online and hybrid learning modes.",
    },
    {
      q: "What topics are covered in the Dental Implantology Fellowship?",
      a: "The 24-module curriculum covers implant biology, osseointegration, patient assessment, treatment planning, implant surgery principles, implant prosthodontics, bone augmentation, regenerative procedures, digital implant dentistry, implant complications, peri-implant health, aesthetic implant dentistry, full-arch rehabilitation, implant occlusion, and long-term implant maintenance.",
    },
    {
      q: "What is the fee for the Fellowship in Oral Implantology?",
      a: "The total program fee is ₹1,50,000 for the online mode and ₹1,80,000 for the hybrid mode. The ₹50,000 registration fee is included in the total program fee. It is not an additional charge.",
    },
    {
      q: "Does the Fellowship in Oral Implantology include clinical exposure and certification?",
      a: "Yes. The program includes clinical exposure workshops based on real implant cases and academic mentorship from practising faculty. Clinical training through partner dental colleges and implant centres is also listed among the program highlights. Contact MGA to confirm the training format and schedule. Participants receive CPD-aligned and ACTD-aligned certification after successful completion.",
    },
  ],
  "fellowship-in-oncosurgery": [
    {
      q: "Who is eligible for the Fellowship in Oncosurgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. International applicants can also apply, subject to applicable medical registration requirements.",
    },
    {
      q: "What topics are covered in the Oncosurgery course?",
      a: "The curriculum covers the fundamentals of oncosurgery, surgical techniques, head and neck cancers, and thoracic and abdominal cancers. Online learning also includes cancer biology, cancer staging, preoperative evaluation, tumor resection techniques, reconstruction methods, and perioperative care.",
    },
    {
      q: "What online learning and mentorship support does MGA provide?",
      a: "MGA offers live online faculty sessions, recorded lectures, dedicated Q&A sessions, e-books, notes, and study materials. Doctors also receive one-year mentorship to support their learning. Around 2–3 classes take place each month, usually during evenings and weekends.",
    },
    {
      q: "Does the fellowship include clinical training at cancer hospitals?",
      a: "The program offers clinical workshops based on cancer-related case simulations and clinical training opportunities through cancer hospitals and oncology centers. Practical exposure, including patient interaction and assistance in procedures, depends on the training center, supervision, and available arrangements. Contact MGA to confirm the training location, activities, learner responsibilities, and schedule before applying.",
    },
    {
      q: "What are the fees for the Fellowship in Oncosurgery?",
      a: "The total online program fee is ₹1,50,000, while the total hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. Contact MGA for admission guidance and available payment options.",
    },
  ],
  "fellowship-in-neurophysiology": [
    {
      q: "What are the eligibility criteria for admission to this program?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International applicants should confirm the accepted medical registration requirements with the MGA admissions team.",
    },
    {
      q: "Are online and hybrid learning options available for this fellowship?",
      a: "Yes. Doctors can choose between online and hybrid learning options for this 12-month program. Both options provide access to the structured curriculum, while the hybrid option follows its designated learning and clinical training format.",
    },
    {
      q: "Which neurophysiology subjects and clinical techniques are included in the curriculum?",
      a: "The 15-module curriculum covers EEG, EMG, nerve conduction studies (NCS), evoked potentials, and advanced electrophysiological techniques. It also includes movement disorders, pediatric neurology, neurophysiological emergencies, stroke, and neurodegenerative diseases.",
    },
    {
      q: "What is the total fee for the online and hybrid programs?",
      a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in the total fee and is not an additional charge. Contact MGA for current payment and EMI options.",
    },
    {
      q: "What certification is awarded after successful program completion?",
      a: "Participants who successfully complete the program receive CPD-aligned and ACTD-aligned certification. Certification is subject to the program's completion requirements.",
    },
  ],
  "fellowship-in-neuropathology": [
    {
      q: "What are the eligibility criteria for admission to this program?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International applicants should confirm the accepted medical registration requirements with the MGA admissions team.",
    },
    {
      q: "Can doctors choose between online and hybrid learning options?",
      a: "Yes. Eligible doctors can choose between online and hybrid learning options for this 12-month program. Contact the MGA admissions team for details about the learning format, schedule, and clinical training arrangements for each option.",
    },
    {
      q: "What subjects and diagnostic techniques are covered in the curriculum?",
      a: "The 24-module curriculum covers CNS tumours, molecular neuropathology, neurodegenerative diseases, CNS infections, and neuroinflammatory conditions. It also includes immunohistochemistry, biomarker interpretation, digital neuropathology, and peripheral nerve and muscle pathology.",
    },
    {
      q: "What is the total fee for the online and hybrid programs?",
      a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. Contact MGA for current payment and EMI options.",
    },
    {
      q: "What certification do doctors receive after completing the program?",
      a: "Participants who successfully complete the program receive CPD-aligned and ACTD-aligned certification. Certification is subject to the program's completion requirements.",
    },
  ],
  "fellowship-in-nephrology": [
    {
      q: "What are the eligibility criteria for the Fellowship in Nephrology?",
      a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and eligible international applicants can apply, subject to applicable registration requirements.",
    },
    {
      q: "What is the duration of the nephrology fellowship program?",
      a: "The Fellowship in Nephrology is a 12-month program. Doctors can choose between the available online and hybrid learning options.",
    },
    {
      q: "What topics are covered in the nephrology fellowship curriculum?",
      a: "The 24-module curriculum covers renal physiology, acute kidney injury, chronic kidney disease, glomerular diseases, hypertension, fluid and electrolyte disorders, dialysis, kidney transplantation, interventional nephrology, pediatric nephrology, and other advanced kidney care topics.",
    },
    {
      q: "What is the fee for the online and hybrid nephrology fellowship programs?",
      a: "The total online program fee is ₹1,50,000, while the hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge.",
    },
    {
      q: "How can eligible doctors apply for the nephrology fellowship program?",
      a: "Eligible MBBS doctors can check the admission details and submit a nephrology fellowship application through Medical Global Academy. Applicants should review the eligibility criteria, available learning options, and program fees before applying.",
    },
  ],
  "fellowship-in-musculoskeletal": [
    {
      q: "Who is eligible to apply for the Fellowship in Musculoskeletal?",
      a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Eligible doctors practising in India and international applicants can apply, subject to applicable registration requirements.",
    },
    {
      q: "What is the duration of the Musculoskeletal Fellowship?",
      a: "The Fellowship in Musculoskeletal is a 12-month program. Doctors can choose an available online or hybrid learning option based on their learning needs.",
    },
    {
      q: "What topics are covered in the musculoskeletal fellowship curriculum?",
      a: "The 17-module curriculum covers musculoskeletal diagnostics and imaging, non-surgical management, orthopedic interventions, sports injuries, spine and joint conditions, pediatric and geriatric musculoskeletal health, tumours, infections, regenerative medicine, biomechanics, and rehabilitation technologies.",
    },
    {
      q: "Can doctors choose online and hybrid learning options?",
      a: "Yes. The program offers flexible, self-paced online and hybrid learning options. Doctors can select an available format according to their learning needs. Contact MGA to confirm the clinical workshop schedule and training arrangements for each option.",
    },
    {
      q: "What is the fee for the online and hybrid Musculoskeletal Fellowship?",
      a: "The total online program fee is ₹1,50,000, while the hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. Participants who successfully complete the program receive CPD-aligned and ACTD-aligned certification, subject to completion requirements.",
    },
  ],
  "fellowship-in-movement-disorders": [
    {
      q: "Who is eligible to apply for the Fellowship in Movement Disorders?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The program is open to eligible doctors practising in India and internationally, subject to applicable registration requirements.",
    },
    {
      q: "What topics are covered in the Movement Disorders Fellowship?",
      a: "The 24-module curriculum covers Parkinson's disease, essential tremor, dystonia, Huntington's disease, chorea, tics, myoclonus, ataxia, and other movement disorders. It also includes clinical assessment, neurodiagnostic tests, botulinum toxin therapy, deep brain stimulation, rehabilitation, genetic and metabolic conditions, and emerging treatment approaches.",
    },
    {
      q: "What online and hybrid learning options are available?",
      a: "MGA offers online and hybrid learning options. Online training includes live faculty sessions, recorded lectures, clinical case discussions, study materials, and one-year mentorship. Around 2–3 live classes take place each month, usually during evenings and weekends. Contact MGA to confirm the schedule and learning arrangements for each option.",
    },
    {
      q: "Does the fellowship include clinical training at hospitals?",
      a: "The program offers clinical training opportunities through partner hospitals, neurology centres, and movement disorder clinics. Depending on the centre and its arrangements, training may include patient exposure and supervised learning during procedures. Contact MGA to confirm the training location, availability, schedule, supervision, and activities before applying.",
    },
    {
      q: "How can doctors apply for the Movement Disorders Fellowship, and what is the fee?",
      a: "Doctors interested in starting their movement disorder fellowship application can contact MGA for admission guidance and the next steps. The total online program fee is ₹1,50,000, while the total hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge.",
    },
  ],
  /* ---- Slug-based Fellowship FAQs (batch 2) ---- */
  "fellowship-in-minimally-invasive-gynecologic-surgery": [
    {
      q: "Who is eligible for the Fellowship in Minimally Invasive Gynecologic Surgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. International applicants can also apply, subject to applicable medical registration requirements.",
    },
    {
      q: "What surgical techniques does the fellowship cover?",
      a: "The program introduces laparoscopic surgical techniques, robotic-assisted gynecologic surgery, and advanced laparoscopic and robotic techniques. It also covers hysteroscopic approaches and clinical topics related to minimally invasive gynecologic surgery through faculty-led learning and case discussions.",
    },
    {
      q: "What online learning and mentorship support does MGA provide?",
      a: "MGA provides live online faculty sessions, recorded lectures, dedicated Q&A sessions, e-books, notes, and study materials. Doctors also receive one-year mentorship to support their learning. Around 2–3 classes take place each month, usually during evenings and weekends.",
    },
    {
      q: "Does the fellowship include clinical training and live surgery exposure?",
      a: "The program includes clinical workshops based on real gynecologic cases and clinical training opportunities at hospitals and gynecology centers. Live surgery observation and supervised participation depend on center availability and training arrangements. Contact MGA to confirm the training location, practical activities, supervision, and schedule before applying.",
    },
    {
      q: "What are the fees for the Minimally Invasive Gynecologic Surgery Fellowship?",
      a: "The total online program fee is ₹1,50,000, while the total hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. Contact MGA for admission guidance and available payment options.",
    },
  ],
  "fellowship-in-liposuction": [
    {
      q: "Who is eligible for the Fellowship in Liposuction?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. International doctors may also apply, subject to MGA's accepted registration requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What does the Fellowship in Liposuction curriculum cover?",
      a: "The 17-module curriculum covers aesthetic surgery basics, fat anatomy, body contouring, liposuction techniques, patient assessment and treatment planning. It also includes advanced topics such as fat transfer, 360-degree liposuction, face and neck liposuction, complication management, postoperative care, anesthesia and sedation.",
    },
    {
      q: "What is the duration and learning format of this liposuction fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the Online Mode of the Fellowship in Liposuction include clinical training?",
      a: "No. Clinical training is available only in Hybrid Mode. Hybrid learners may get training opportunities at cosmetic surgery centres and hospitals, subject to centre availability and training arrangements. Contact MGA to confirm the centre, schedule, supervision and practical participation.",
    },
    {
      q: "What are the fees for the Fellowship in Liposuction?",
      a: "The programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee, so there is no additional registration charge.",
    },
  ],
  "fellowship-in-endodontics": [
    {
      q: "Who is eligible for the Fellowship in Endodontics?",
      a: "BDS and MDS dentists can apply for the program. BDS applicants need 1–2 years of post-qualification clinical experience, while MDS applicants do not need prior work experience. Applicants must also meet the applicable dental registration requirements.",
    },
    {
      q: "What topics are covered in the fellowship in clinical endodontics?",
      a: "The curriculum covers advanced endodontic diagnosis, dental imaging, pulpal and periapical diseases, access cavity design, and root canal instrumentation. It also includes irrigation, obturation, endodontic retreatment, microsurgery, dental trauma, and modern endodontic technologies. The program has 24 modules. Contact MGA through the enquiry form to confirm module access and unlock schedules.",
    },
    {
      q: "What online learning and mentorship support does MGA provide?",
      a: "MGA offers live online faculty sessions, recorded lectures, dedicated Q&A sessions, e-books, notes, and study materials. Dentists also receive one-year mentorship from practising faculty. The program generally includes 2–3 classes each month, usually scheduled during evenings and weekends.",
    },
    {
      q: "Does the fellowship include clinical training at dental clinics?",
      a: "The program includes clinical workshops based on root canal cases and may offer clinical training at dental clinics and endodontic centres. Practical exposure, patient interaction, and assistance in procedures depend on the training centre, supervision, and available arrangements. Fill out the enquiry form to confirm the training location, activities, schedule, and level of hands-on exposure.",
    },
    {
      q: "What is the fee for the Fellowship in Endodontics?",
      a: "The total online program fee is ₹1,50,000, while the total hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. Contact MGA for admission guidance and available payment options.",
    },
  ],
  "fellowship-in-endodontics-with-rotary": [
    {
      q: "Who can apply for the Fellowship in Endodontics with Rotary?",
      a: "BDS and MDS dentists can apply for this program. BDS dentists need 1–2 years of experience after graduation, while MDS dentists do not need prior work experience. Dentists looking for a fellowship in rotary endodontics after MDS can also explore this program. Applicants must meet the applicable dental registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Endodontics with Rotary?",
      a: "The 18-module curriculum covers canal anatomy, access cavity preparation, rotary instrumentation, irrigation, disinfection and obturation techniques. It also introduces advanced topics such as endodontic retreatment, complex cases, digital endodontics, CBCT and laser-assisted endodontics. Some modules are currently locked, so applicants should confirm module access and availability with MGA.",
    },
    {
      q: "Does the program offer online classes and recorded lectures?",
      a: "Yes. The program combines self-paced learning with live online sessions, recorded lectures, faculty-led discussions and question-and-answer sessions. Participants can attend around 2–3 online classes each month, usually during evenings or weekends. They also receive e-books, notes, study materials and one-year mentorship.",
    },
    {
      q: "Does the fellowship include practical workshops and clinical training?",
      a: "Yes. The program includes clinical workshops with root canal case simulations. Additional clinical training opportunities may be available at associated dental clinics or endodontic centres, depending on availability and confirmed arrangements. Applicants should check the training location, duration, supervision and scope of practical participation with MGA before admission.",
    },
    {
      q: "What are the fees for the Fellowship in Endodontics with Rotary?",
      a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in the total fee and is not an additional charge. Contact MGA to confirm current admission and payment details. Participants who meet the course completion and assessment requirements receive a certificate from the academy.",
    },
  ],
  "fellowship-in-facial-aesthetic-cosmetology": [
    {
      q: "Who is eligible for the Fellowship in Facial Aesthetic Cosmetology?",
      a: "BDS and MDS dentists can apply for the Fellowship in Facial Aesthetic Cosmetology at MGA, subject to the academy's admission requirements. Applicants should confirm the required dental registration documents and other eligibility conditions with the admissions team. Admission to the fellowship does not extend a dentist's professional scope beyond applicable qualifications and regulations.",
    },
    {
      q: "What does the 24-module facial aesthetic cosmetology curriculum include?",
      a: "The 24-module curriculum covers facial anatomy, skin biology, aesthetic assessment, facial ageing, skincare, chemical peels, botulinum toxin, dermal fillers, PRP, microneedling and laser technologies. It also includes pigmentation, acne scars, non-surgical facial contouring, hair and scalp aesthetics, complication management and patient safety. Currently, the first four modules are unlocked. Contact MGA to confirm the release schedule and access to the remaining modules.",
    },
    {
      q: "Does the fellowship offer online classes and recorded lectures?",
      a: "Yes. The program combines self-paced learning with 2–3 live online classes each month, usually during evenings or weekends. Participants can access recorded lectures for later revision and join faculty discussions and dedicated Q&A sessions. The program also provides e-books, notes, study materials and one-year mentorship.",
    },
    {
      q: "Does the fellowship include practical workshops and clinical training?",
      a: "The program includes practical workshops with facial aesthetic case simulations and clinical case discussions. Additional training opportunities may be available through associated aesthetic clinics or dermatology centres, depending on confirmed arrangements and availability. Applicants should confirm the training location, duration, supervision and type of clinical participation with MGA before admission. All clinical activities must follow applicable professional qualifications and regulations.",
    },
    {
      q: "What are the fees for the Fellowship in Facial Aesthetic Cosmetology?",
      a: "The online program fee is ₹1,50,000, while the hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. The program includes a final assessment and MCQ-based examination. Participants receive a certificate on successful completion. Contact the MGA admissions team to confirm the current fee structure, payment options and details of the hybrid learning format.",
    },
  ],
  "fellowship-in-fetal-echocardiography": [
    {
      q: "Who is eligible for the Fellowship in Fetal Echocardiography?",
      a: "Indian and international MBBS doctors can apply for the Fellowship in Fetal Echocardiography. Applicants must have at least one year of post-qualification clinical experience and valid registration with the relevant medical council in their country of practice. Contact MGA's admissions team to confirm the required documents and eligibility before applying.",
    },
    {
      q: "What topics does the fetal echocardiography course cover?",
      a: "The 24-module curriculum covers fetal cardiac anatomy, embryology, ultrasound physics, fetal cardiac screening, advanced imaging views, Doppler assessment, congenital heart defects, fetal arrhythmias, cardiac function, high-risk pregnancies, genetic conditions, 3D and 4D imaging, and perinatal management. The first four modules are currently unlocked, while the remaining modules are locked. Contact MGA to confirm the module release schedule and access details.",
    },
    {
      q: "Does the fellowship offer online classes and recorded lectures?",
      a: "Yes. The program combines self-paced online learning with 2–3 live online classes each month, usually scheduled during evenings or weekends. Participants can access recordings of live sessions for later revision. The learning support also includes faculty discussions, Q&A sessions, e-books, notes, study materials and one-year mentorship.",
    },
    {
      q: "Does the fellowship include practical workshops and clinical training?",
      a: "Yes. The program includes practical workshops with fetal cardiac case simulations. The hybrid option also includes clinical training at associated fetal cardiology and maternal-fetal medicine centres alongside online learning. The centre, training duration, supervision and exact participation format should be confirmed with MGA's admissions team before admission. Clinical activities must remain within the participant's qualifications and applicable professional regulations.",
    },
    {
      q: "What are the fees for the online and hybrid fellowship?",
      a: "The total fee for the online program is ₹1,50,000, while the hybrid program costs ₹1,80,000. The hybrid option includes clinical-centre training in addition to online learning. The ₹50,000 registration fee is included in the total program fee and is not an additional charge. Participants complete the final assessment and MCQ-based examination to receive their certificate on successful completion. Contact MGA for current fee details and available payment options.",
    },
  ],
  "fellowship-in-gastrointestinal-endoscopy": [
    {
      q: "Who is eligible for the Fellowship in Gastrointestinal Endoscopy?",
      a: "Doctors with an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience can apply. International applicants should contact Medical Global Academy to confirm the accepted medical qualification and registration requirements before applying.",
    },
    {
      q: "What topics are covered in the Gastrointestinal Endoscopy Fellowship?",
      a: "The 15-module curriculum covers upper GI endoscopy (OGD), lower GI endoscopy (colonoscopy), ERCP, EUS, advanced endoscopic techniques and therapeutic endoscopy. It also includes paediatric and elderly endoscopy, endoscopic bleeding management, obesity-related conditions, IBD, GERD, hepatobiliary diseases and gastrointestinal cancer. The programme combines core concepts with case-based learning and endoscopy simulations.",
    },
    {
      q: "What is the duration and learning mode of the fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes live faculty sessions, recorded classes, Q&A, e-books, study materials and one-year mentorship. Around 2–3 live classes take place each month, usually in the evenings or on weekends. Clinical training opportunities are available only in Hybrid mode and depend on confirmed centre arrangements.",
    },
    {
      q: "Does the fellowship include practical clinical training in gastrointestinal endoscopy?",
      a: "The programme includes clinical workshops with endoscopy case simulations. Hospital- or endoscopy-centre-based clinical training opportunities are available only in Hybrid mode, not Online mode. These opportunities depend on centre availability and confirmed arrangements. Applicants should contact MGA to check the training location, schedule, supervision and activities included before enrolment. The curriculum covers procedures such as ERCP and EUS, but this does not guarantee independent procedural competence.",
    },
    {
      q: "What is the fee for the Fellowship in Gastrointestinal Endoscopy?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is already included in the total programme fee, so applicants do not need to pay it separately. Contact MGA for admission guidance and confirmation of the applicable fee.",
    },
  ],
  "fellowship-in-general-surgery": [
    {
      q: "Who is eligible for the Fellowship in General Surgery?",
      a: "The Fellowship in General Surgery is open to Indian and international MBBS doctors with at least one year of post-qualification clinical experience. Applicants must hold valid registration with the NMC, a State Medical Council or the relevant medical regulatory authority in their country of practice. Contact MGA's admissions team to confirm the required documents and eligibility before applying.",
    },
    {
      q: "What subjects are covered in the General Surgery course?",
      a: "The 24-module curriculum covers surgical foundations, clinical decision-making, emergency and trauma surgery, gastrointestinal and hepatobiliary surgery, colorectal conditions, laparoscopic techniques, hernia surgery, surgical oncology, breast and endocrine surgery, vascular conditions and surgical critical care. It also covers perioperative care, wound management, infection control and evidence-based surgery. Currently, the first four modules are unlocked and the remaining 20 are locked. Contact MGA for the module release schedule.",
    },
    {
      q: "How long is the Fellowship in General Surgery, and how are classes conducted?",
      a: "The program runs for 12 months. It includes self-paced online modules and 2–3 live online classes each month, generally scheduled during evenings or weekends. Participants can use recorded sessions for revision and catch-up. The program also provides faculty discussions, Q&A support, e-books, study materials and one-year mentorship.",
    },
    {
      q: "Is clinical training included in the online and hybrid modes?",
      a: "Clinical training is available only in the hybrid mode. It combines online learning with clinical training at partner hospitals and surgical centres. The online mode includes structured online learning but does not include hospital-based clinical training. Contact MGA before admission to confirm the clinical training location, duration, supervision arrangements and participation format.",
    },
    {
      q: "What is the fee for the Fellowship in General Surgery?",
      a: "The total fee is ₹1,50,000 for the online mode and ₹1,80,000 for the hybrid mode. The ₹50,000 registration fee is included in the total program fee, so it is not an additional charge. Contact MGA's admissions team to confirm the current fees and available payment options before enrolment.",
    },
  ],
  "fellowship-in-gynecologic-pathology": [
    {
      q: "Who is eligible for the Fellowship in Gynecologic Pathology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. International applicants should confirm their accepted medical qualification and registration requirements with MGA before applying.",
    },
    {
      q: "What topics are covered in the Gynecologic Pathology Fellowship programme?",
      a: "The 24-module curriculum covers cervical and endometrial pathology, ovarian and uterine tumours, vulvar and vaginal conditions, pregnancy-related and placental pathology, histopathology, cervical cytology, specimen handling, immunohistochemistry and molecular diagnostics. It also introduces tumour classification, staging, grading, digital pathology, artificial intelligence and challenging diagnostic cases. Detailed information about locked modules is available after submitting the enquiry form.",
    },
    {
      q: "What is the duration and learning mode of this fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced study materials, around 2–3 live classes each month, recorded sessions, faculty Q&A, e-books and one-year mentorship. Hybrid mode also offers clinical training opportunities, subject to centre availability and confirmed arrangements.",
    },
    {
      q: "How is MGA's programme different from other gynecologic pathology fellowship programs?",
      a: "MGA offers a professional skill-development fellowship for eligible MBBS doctors. It is not a government postgraduate medical degree, NEET-based residency or equivalent to a formal post-residency clinical pathology fellowship. Clinical training opportunities are available only in Hybrid mode, not Online mode, and depend on confirmed arrangements with the training centre.",
    },
    {
      q: "What are the fees for the Fellowship in Gynecologic Pathology?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in the total programme fee, so it is not an additional charge.",
    },
  ],
  "fellowship-in-head-and-neck-oncosurgery": [
    {
      q: "Who is eligible for the Fellowship in Head and Neck Oncosurgery?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. International applicants should confirm accepted qualifications and registration requirements with MGA before applying.",
    },
    {
      q: "What topics are covered in the Head and Neck Oncosurgery Fellowship programme?",
      a: "The 24-module head and neck oncosurgery fellowship program covers cancer assessment, diagnosis, staging, imaging, pathology and multidisciplinary treatment planning. It also explores oral cavity and throat cancers, thyroid and salivary gland cancers, neck dissection, reconstructive methods, immunotherapy, targeted therapy, rehabilitation and clinical case discussions. Detailed information about locked modules is available after submitting the enquiry form.",
    },
    {
      q: "What is the duration and learning mode of this fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced study materials, around 2–3 live classes each month, recorded sessions, faculty Q&A, e-books and one-year mentorship. Hybrid mode also offers clinical training opportunities, subject to centre availability and confirmed arrangements.",
    },
    {
      q: "Does the online fellowship include hospital-based clinical training?",
      a: "No. Hospital-based clinical training opportunities are available only in Hybrid mode, not Online mode. The training centre, schedule, supervision and scope of clinical exposure depend on availability and confirmed arrangements. Applicants should contact MGA for details before enrolment.",
    },
    {
      q: "What are the fees for the Fellowship in Head and Neck Oncosurgery?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in the total programme fee, so it is not an additional charge.",
    },
  ],
  "fellowship-in-hematopathology": [
    {
      q: "Who is eligible for the Fellowship in Hematopathology?",
      a: "Doctors in India need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. International applicants should contact MGA to confirm accepted qualifications and registration requirements before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Hematopathology?",
      a: "The 24-module curriculum covers blood and bone marrow morphology, laboratory techniques, flow cytometry, immunohistochemistry, leukaemias, lymphomas and other blood disorders. It also includes molecular diagnostics, cytogenetics, plasma-cell disorders, paediatric hematopathology, transplant-related conditions and digital pathology.",
    },
    {
      q: "What is the duration and learning format of the programme?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Is clinical training available in the Online Fellowship in Hematopathology?",
      a: "No. Clinical training opportunities are available only in Hybrid Mode and depend on centre availability and confirmed arrangements. Online Mode focuses on academic learning through modules, live classes, recorded sessions and case-based learning. Contact MGA to confirm the available clinical training activities before admission.",
    },
    {
      q: "What are the fees for the Fellowship in Hematopathology?",
      a: "The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no separate registration payment. Contact MGA for admission and payment details.",
    },
  ],
  "fellowship-in-hepatobiliary": [
    {
      q: "Who is eligible for the Fellowship in Hepatobiliary?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply for the Fellowship in Hepatobiliary at MGA. International doctors may also apply, subject to the registration requirements accepted by MGA.",
    },
    {
      q: "What topics does the Fellowship in Hepatobiliary cover?",
      a: "The 19-module curriculum covers hepatobiliary anatomy, diagnostic imaging, hepatocellular carcinoma (HCC), liver tumours, biliary tract diseases, liver transplantation and pancreatic disorders. It also includes laparoscopic and robotic surgery, liver failure, portal hypertension, emergency care, postoperative complications, paediatric hepatobiliary surgery, molecular advances, cancer immunotherapy and ethical challenges. Clinical workshops use real hepatobiliary case studies. The first four modules are unlocked, and learners can access the remaining 15 modules after submitting the curriculum enquiry form.",
    },
    {
      q: "What is the duration and learning format of the Hepatobiliary Fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, e-books, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the Online Fellowship in Hepatobiliary include clinical training?",
      a: "No. Clinical training is available only in Hybrid Mode and is not included in Online Mode. Hybrid learners may receive training at partner hepatobiliary and transplant centres, subject to centre availability and confirmed arrangements. Contact MGA before admission to confirm the training centre, schedule, supervision and practical activities.",
    },
    {
      q: "What are the fees for the Fellowship in Hepatobiliary?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both amounts, so no separate registration payment is required. Contact MGA for application and payment details.",
    },
  ],
  "fellowship-in-histopathology": [
    {
      q: "Who is eligible for the Fellowship in Histopathology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International doctors may also apply, subject to MGA's accepted registration requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What does the Fellowship in Histopathology curriculum cover?",
      a: "The 24-module curriculum covers histotechnology, tissue processing, special staining, immunohistochemistry, molecular diagnostics, digital pathology and AI applications. It also includes surgical pathology, oncopathology, organ-based histopathology, hematopathology, bone-marrow pathology, cytopathology, transplant and infectious disease pathology, laboratory quality and diagnostic reporting. Workshops use biopsy and surgical specimen case studies.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The Fellowship in Histopathology is a 12-month programme with Online and Hybrid learning modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, e-books, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the online fellowship include practical laboratory training?",
      a: "No. Practical laboratory training is available only in Hybrid Mode, not Online Mode. Hybrid learners may receive training at partner diagnostic laboratories and hospitals, subject to centre availability and confirmed arrangements. Contact MGA to check the training centre, schedule, supervision and practical activities before selecting Hybrid Mode.",
    },
    {
      q: "What are the fees for the Fellowship in Histopathology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both total programme fees, so applicants do not have to pay it separately. There is no additional registration charge. Contact MGA to confirm the payment terms and admission process.",
    },
  ],
  "fellowship-in-implantology": [
    {
      q: "Who can apply for the Fellowship in Implantology?",
      a: "BDS and MDS graduates can apply for the Fellowship in Implantology at MGA. BDS applicants need 1–2 years of clinical experience, while MDS applicants do not need prior experience. Contact MGA to confirm the accepted MDS specialities, registration requirements and exact experience criteria before applying.",
    },
    {
      q: "What topics does the Fellowship in Implantology cover?",
      a: "The 14-module curriculum covers implant foundations, surgical placement, implant prosthetics and advanced procedures. It also includes digital planning, full-arch rehabilitation, complication management, care for compromised implant patients, soft tissue management, aesthetic implant dentistry, regenerative techniques, and sedation and anaesthesia. Workshops with real implant cases help learners connect course topics with clinical situations.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The Fellowship in Implantology runs for 12 months and offers Online and Hybrid learning modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, e-books, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the online fellowship include clinical training?",
      a: "No. Clinical training is available only in Hybrid Mode. Hybrid learners may receive training at dental and implantology centres, subject to centre availability and confirmed arrangements. Contact MGA to check the training centre, schedule, supervision and practical participation before choosing this mode.",
    },
    {
      q: "What are the fees for the Fellowship in Implantology?",
      a: "The programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee. Contact MGA to confirm the current fee structure, payment terms and admission process.",
    },
  ],
  "fellowship-in-infectious-diseases": [
    {
      q: "Who is eligible for the Fellowship in Infectious Diseases?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International doctors may also apply, subject to MGA's accepted registration requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics does the Fellowship in Infectious Diseases cover?",
      a: "The 24-module curriculum covers clinical microbiology, molecular diagnostics, antimicrobial therapy, antimicrobial resistance, antimicrobial stewardship and sepsis management. It also includes bacterial and viral infections, tuberculosis, HIV, fungal diseases, tropical medicine, emerging infections and transplant-related infections. Advanced topics include genomics, microbiome medicine, vaccinology, One Health, infection prevention and public health.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The Fellowship in Infectious Diseases is a 12-month programme available in Online and Hybrid modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, study materials and one-year mentorship. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the Online Mode include clinical training?",
      a: "No. Clinical training is available only in Hybrid Mode. Hybrid training takes place at hospitals and infectious disease centres, subject to centre availability and training arrangements. Contact MGA to confirm the training centre, schedule, supervision and practical participation before applying.",
    },
    {
      q: "What are the fees for the Fellowship in Infectious Diseases?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee, so there is no additional registration charge. Contact MGA for admission details and confirmation of the applicable fee.",
    },
  ],
  "fellowship-in-interventional-pulmonology": [
    {
      q: "Who is eligible for the Fellowship in Interventional Pulmonology?",
      a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International doctors may also apply, subject to MGA's accepted registration requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What does the Fellowship in Interventional Pulmonology curriculum cover?",
      a: "The 24-module curriculum covers diagnostic procedures such as flexible and rigid bronchoscopy, EBUS, navigational bronchoscopy and pulmonary nodule diagnosis. It also includes therapeutic topics such as airway stenting, cryobiopsy and advanced airway interventions. Other areas include medical thoracoscopy, pleural interventions, thoracic ultrasound, lung cancer care, airway management and complication management.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid modes. Online learning includes self-paced modules, 2–3 live online classes each month, recorded sessions, Q&A, study materials and one-year mentorship. Classes are planned for evenings and weekends. Learners also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Does the Online Mode include clinical training?",
      a: "No. Clinical training is included only in Hybrid Mode. Hybrid learners receive clinical training at partner hospitals and interventional centres, subject to centre availability and training arrangements. Contact MGA to confirm the centre, schedule, supervision and practical participation before applying.",
    },
    {
      q: "What are the fees for the Fellowship in Interventional Pulmonology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee, so there is no additional registration charge.",
    },
  ],
  "fellowship-in-laser-cosmetic-dentistry": [
    {
      q: "Who is eligible for the Fellowship in Laser Cosmetic Dentistry?",
      a: "MDS-qualified dental specialists with valid dental registration can apply. Contact MGA to confirm the accepted MDS specialities and any additional experience requirements before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Laser Cosmetic Dentistry?",
      a: "The 14-module curriculum covers laser dentistry fundamentals, soft and hard tissue procedures, aesthetic enhancements, advanced laser applications, equipment, patient management and clinical case studies. It also includes laser applications in orthodontics, facial aesthetics, TMJ disorders, aesthetic periodontics and prosthodontics.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The programme runs for 12 months. It includes self-paced online modules, 2–3 live online classes each month, recorded sessions, question-and-answer support, e-books, study materials and one-year mentorship. Learners must also complete a final assessment and MCQ-based exam.",
    },
    {
      q: "Is clinical training available in the Online Mode of this fellowship?",
      a: "No. Clinical training is available only in Hybrid Mode. Online Mode includes online learning but does not include clinical training. Hybrid learners can contact MGA for details about the training centre, schedule, supervision and practical participation.",
    },
    {
      q: "What are the Fellowship in Laser Cosmetic Dentistry fees?",
      a: "The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee.",
    },
  ],
  "fellowship-in-colorectal-surgery": [
    {
      q: "Who is eligible for the Fellowship in Colorectal Surgery?",
      a: "Doctors with an MBBS degree, at least one year of post-qualification clinical experience and valid registration with the NMC, a State Medical Council or the relevant medical authority in their country can apply. Both Indian and international doctors can enquire about eligibility.",
    },
    {
      q: "What topics does the Colorectal Surgery fellowship cover?",
      a: "The 24-module curriculum covers colorectal assessment, diagnostic investigations, colonoscopy, anorectal disorders, colorectal cancer, inflammatory bowel disease, minimally invasive surgery, stoma care, pelvic floor conditions and postoperative care. Contact MGA to confirm the current module access and release schedule, as the first four modules are currently unlocked and the remaining modules are locked.",
    },
    {
      q: "How long is the Fellowship in Colorectal Surgery, and how are classes conducted?",
      a: "The programme runs for 12 months. It includes self-paced online modules, 2–3 live online classes each month, recorded sessions, faculty discussions and Q&A support. Participants also receive study materials and one-year mentorship, along with a final assessment and MCQ-based examination.",
    },
    {
      q: "Does the fellowship include hospital-based clinical training?",
      a: "MGA offers online and hybrid learning options. Contact the admissions team to confirm whether hospital-based clinical training is included in your selected mode. Before applying, ask about the training location, duration, supervision and whether the programme involves observation, case discussions or supervised clinical participation.",
    },
    {
      q: "What is the fee for the Fellowship in Colorectal Surgery?",
      a: "The online programme fee is ₹1,50,000, while the hybrid programme fee is ₹1,80,000. The ₹50,000 registration fee is included in the total programme fee; it is not an additional charge. Contact MGA to confirm the current fee structure and available payment options.",
    },
  ],
  "fellowship-in-cosmetic-gynaecology": [
    {
      q: "Who can apply for the Fellowship in Cosmetic Gynaecology?",
      a: "Doctors with an MBBS degree, at least one year of post-qualification clinical experience and valid NMC, State Medical Council or relevant medical authority registration can apply. Indian and international doctors can contact MGA to confirm their eligibility and registration requirements.",
    },
    {
      q: "What topics does the cosmetic gynecology fellowship cover?",
      a: "The 24-module curriculum covers vulvovaginal anatomy, patient assessment, sexual health, vulvar conditions, labiaplasty, vaginoplasty, non-surgical aesthetic approaches, energy-based devices, injectable techniques, pelvic floor health and complication management. It also includes patient safety, informed consent and ethical practice. Contact MGA to confirm the module access schedule.",
    },
    {
      q: "How long is the programme, and what is the learning format?",
      a: "The fellowship runs for 12 months. It includes self-paced online modules, 2–3 live online classes each month, recorded sessions, faculty discussions, Q&A support, e-books and study materials. Participants also receive one-year mentorship and complete a final assessment with an MCQ-based examination.",
    },
    {
      q: "Does the fellowship include clinical training?",
      a: "Yes. Clinical training at partner aesthetic and gynaecology centres is available only with the Hybrid Mode of the Fellowship in Cosmetic Gynaecology. The Online Mode does not include this clinical training. Contact MGA to confirm the training centre, duration, supervision and whether the sessions involve observation, demonstrations or supervised clinical assistance.",
    },
    {
      q: "What are the fees for the Fellowship in Cosmetic Gynaecology?",
      a: "The programme fee is ₹1,50,000 for the Online Mode and ₹1,80,000 for the Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee and is not an additional charge. Contact MGA for the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-dentistry": [
    {
      q: "Who can apply for the Fellowship in Dentistry?",
      a: "BDS and MDS doctors can apply for the Fellowship in Dentistry. BDS applicants must have 1–2 years of post-qualification clinical experience and valid dental registration. MDS applicants do not need prior work experience but must meet the applicable registration requirements. Contact MGA to confirm your eligibility before enrolment.",
    },
    {
      q: "What subjects are covered in the Fellowship in Dentistry?",
      a: "The 12-module curriculum covers clinical diagnosis, treatment planning, periodontics, implantology, endodontics, paediatric dentistry, orthodontics and oral and maxillofacial surgery. It also includes aesthetic dentistry, smile design, digital dentistry, oral pathology, oral medicine, geriatric dentistry, forensic odontology and dental practice management.",
    },
    {
      q: "What is the duration and learning format of the dentistry fellowship?",
      a: "The programme runs for 12 months. It includes self-paced online modules, 2–3 live online classes each month, recorded sessions, faculty discussions and Q&A support. Participants also receive e-books, study materials and one-year mentorship from practising faculty. The programme includes a final assessment and MCQ-based examination.",
    },
    {
      q: "Does the Fellowship in Dentistry include clinical training?",
      a: "Yes. Clinical training at partner dental clinics and hospitals is available only with the Hybrid Mode. The Online Mode does not include this clinical training. Contact MGA to confirm the training centre, duration, supervision and whether the sessions involve observation, demonstrations or supervised assistance in dental procedures.",
    },
    {
      q: "What are the fees for the Fellowship in Dentistry?",
      a: "The total programme fee is ₹1,50,000 for the Online Mode and ₹1,80,000 for the Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee, so there is no additional registration charge. Contact MGA for the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-diabetes-mellitus": [
    {
      q: "Who is eligible for the Fellowship in Diabetes Mellitus?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Applicants practising in India must have valid NMC or State Medical Council registration. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Diabetes Mellitus?",
      a: "The 24-module curriculum covers diabetes diagnosis, glycemic assessment, insulin therapy, modern diabetes medicines, continuous glucose monitoring and diabetes technology. It also includes obesity management, nutrition, diabetic kidney disease, retinopathy, neuropathy, diabetic foot care, diabetes in pregnancy, paediatric diabetes and inpatient diabetes management.",
    },
    {
      q: "What is the duration and learning format of the diabetes fellowship?",
      a: "The programme runs for 12 months. It includes self-paced online modules, 2–3 live online classes each month, recorded sessions, faculty discussions, Q&A support, e-books and study materials. Participants also receive one-year mentorship and complete a final assessment followed by an MCQ-based examination.",
    },
    {
      q: "Does the Fellowship in Diabetes Mellitus include clinical training?",
      a: "Yes. Clinical training at diabetes hospitals and care centres is available only with the Hybrid Mode. The Online Mode does not include clinical training. Contact MGA to confirm the Hybrid training centre, schedule, duration, supervision and practical participation format before enrolment.",
    },
    {
      q: "What are the fees for the Fellowship in Diabetes Mellitus?",
      a: "The Online programme fee is ₹1,50,000, while the Hybrid programme fee is ₹1,80,000. The ₹50,000 registration fee is included in the total programme fee, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-cardiovascular": [
    {
      q: "Who is eligible for the Fellowship in Cardiovascular?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What subjects are included in the cardiovascular fellowship curriculum?",
      a: "The curriculum covers clinical cardiology, coronary artery disease, acute coronary syndrome, heart failure, cardiomyopathies, arrhythmias, electrophysiology, valvular heart disease, preventive cardiology, cardiovascular imaging, clinical research and cardiovascular emergencies.",
    },
    {
      q: "What is the duration and learning format of this cardiovascular course?",
      a: "The programme runs for 12 months. It includes self-paced online modules, 2–3 live online classes each month, recorded sessions, faculty discussions, Q&A support, e-books, study materials and one-year mentorship. Students also complete a final assessment and MCQ-based examination.",
    },
    {
      q: "Is clinical training available in both Online and Hybrid Modes?",
      a: "No. Clinical training at partner hospitals and cardiovascular units is available only in Hybrid Mode. Online Mode includes academic learning but does not include clinical training. Contact MGA to confirm the training location, schedule, supervision and practical participation format.",
    },
    {
      q: "What are the fees for the Fellowship in Cardiovascular?",
      a: "The programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in the total programme fee and is not an additional charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
};

/* ==================================================================
   FELLOWSHIP & CERTIFICATE FAQs — Title / Normalized keys
================================================================== */
const COURSE_FAQS = {
  "Fellowship in Cardiothoracic Surgery": [
    { q: "What does the Fellowship in Cardiothoracic Surgery include?", a: "The program combines structured learning, clinical attachment, practical training, specialist faculty guidance, updated course resources, and one-year mentorship. It provides focused training across relevant cardiac and thoracic surgery areas." },
    { q: "Does the fellowship include clinical training?", a: "Yes. The program includes clinical attachment and practical exposure, helping doctors connect academic learning with clinical settings and strengthen their cardiothoracic surgery training." },
    { q: "Does the program cover cardiac and thoracic surgery?", a: "Yes. The fellowship covers key areas of both cardiac and thoracic surgery within a broader cardiothoracic training structure. This gives doctors focused exposure to relevant surgical practices." },
    { q: "Is this a 12-month cardiothoracic fellowship?", a: "Yes. Medical Global Academy offers a 12-month cardiothoracic fellowship with structured learning, clinical exposure, practical training, and ongoing mentorship throughout the program." },
    { q: "Does the program offer flexible learning?", a: "Yes. The program combines flexible learning with clinical attachment, allowing doctors to pursue focused cardiothoracic surgery training while managing their professional commitments." },
  ],
  "Fellowship in Radiology": [
    { q: "Who can apply for the Fellowship in Radiology?", a: "The programme is designed for doctors seeking focused training in diagnostic imaging. Doctors considering a radiology fellowship after MBBS can review the programme eligibility and admission requirements before applying." },
    { q: "Is this an online radiology fellowship?", a: "Yes. The programme combines online learning with clinical exposure. Doctors can access structured learning resources while gaining practical experience through clinical attachment." },
    { q: "Is the Fellowship in Radiology available in India?", a: "Yes. Medical Global Academy offers the Fellowship in Radiology in India with online learning, clinical exposure, expert faculty support and a structured 12-month programme." },
    { q: "How long does the radiology fellowship programme take?", a: "The programme runs for 12 months and combines structured learning with clinical attachment, recorded lectures, Q&A support and one-year mentorship." },
    { q: "How can I apply for the radiology fellowship?", a: "You can review the programme, eligibility and admission details before applying. Contact Medical Global Academy for the current admission process, available intake and enrolment support." },
  ],
  "Fellowship in Dermatology": [
    { q: "Who can apply for a Fellowship in Dermatology after MBBS?", a: "Doctors who meet the program’s eligibility requirements can apply. The course suits MBBS doctors who want focused training in dermatology and want to develop additional skills alongside their clinical practice." },
    { q: "Is this an online dermatology fellowship?", a: "Yes. The program offers flexible online learning with expert-led sessions, structured course resources, case-based education, and ongoing mentorship. This format allows doctors to continue their professional work while completing the course." },
    { q: "How long is the 12-month Dermatology Fellowship?", a: "The course runs for 12 months and follows a structured learning plan. During this period, doctors receive access to course resources, expert guidance, case-based learning, and mentorship." },
    { q: "What does the Dermatology Fellowship program include?", a: "The program covers clinical, cosmetic, and procedural dermatology. Key learning areas include skin, hair and nail conditions, dermoscopy, cosmetic dermatology, dermatologic procedures, and laser-based skills." },
    { q: "Is the Fellowship in Dermatology suitable for doctors?", a: "Yes. The course is designed for doctors who want focused dermatology training and additional clinical skills. Its flexible learning format, structured curriculum, expert guidance, and mentorship make it suitable for doctors managing professional commitments alongside further education." },
  ],
  "Fellowship in Obstetrics and Gynaecology": [
    { q: "Who is eligible for the Fellowship in Obstetrics and Gynaecology at MGA?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally, subject to verification of their qualifications and registration." },
    { q: "What is the duration of the Fellowship in Obstetrics and Gynaecology?", a: "The programme runs for 12 months and includes 24 curriculum modules covering obstetric medicine, high-risk pregnancy, labour management, maternal-fetal medicine, reproductive health and advanced gynaecology." },
    { q: "Are online and hybrid options available for this fellowship course?", a: "Yes. Medical Global Academy lists both online and hybrid programme options, with flexible, self-paced learning modules. Clinical workshops and any partner-hospital training should be confirmed for the selected format before enrolment." },
    { q: "What is the fee for the Fellowship in Obstetrics and Gynaecology at MGA?", a: "The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The registration fee is ₹50,000. Before paying, contact the admissions team to confirm whether the registration fee is included in the total cost or payable separately, and whether any additional charges apply." },
    { q: "What certification do participants receive after completing the programme?", a: "MGA lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Before enrolling, applicants should confirm the issuing organisations, applicable recognition, assessment requirements and certificate eligibility directly with Medical Global Academy." },
  ],
  "Fellowship in Neurosurgery": [
    { q: "Who is eligible for a Fellowship in Neurosurgery?", a: "Eligible doctors who meet the program requirements can apply for the Fellowship in Neurosurgery. The admission team reviews the applicant's medical qualification and relevant clinical background as part of the admission process." },
    { q: "How long is the Neurosurgery Fellowship program?", a: "The Neurosurgery Fellowship program runs for 12 months. It combines structured learning, clinical exposure, expert guidance, and focused training across key areas of neurosurgical practice." },
    { q: "What are the fees for the Neurosurgery Fellowship?", a: "The Neurosurgery Fellowship fees depend on the current program terms. Applicants can contact Medical Global Academy or check the latest course details for the current fee and payment options." },
    { q: "How can I apply for a Neurosurgery Fellowship?", a: "Doctors can apply through the admission process for the Neurosurgery Fellowship course. Applicants can review the eligibility criteria, course details, and admission requirements before submitting their application." },
    { q: "What does the Neurosurgery Fellowship course include?", a: "The Neurosurgery Fellowship course includes structured learning, clinical exposure, expert faculty guidance, study material, and mentorship. Training covers relevant areas such as cranial, spine, cerebrovascular, neuro-oncology, and functional neurosurgical practice." },
  ],
  "Fellowship in Minimal Access Surgery": [
    { q: "Who can apply for the Fellowship in Minimal Access Surgery?", a: "The Fellowship in Minimal Access Surgery is designed for eligible doctors and surgeons who want focused training in minimally invasive surgical practice. Applicants should review Medical Global Academy’s current eligibility requirements before applying." },
    { q: "What is the duration of the Minimal Access Surgery Fellowship?", a: "The Fellowship in Minimal Access Surgery is a 12-month program. It combines structured learning, clinical exposure, surgical training, and mentorship throughout the program." },
    { q: "What does the Fellowship in Minimal Access Surgery cover?", a: "The program covers key areas of minimal access surgery, including laparoscopic surgery, endoscopic techniques, robotic-assisted surgery, surgical decision-making, patient safety, perioperative care, and complication management." },
    { q: "Does the Minimal Access Surgery Fellowship include clinical training?", a: "Yes. The program follows a clinical-focused learning approach and includes clinical exposure, structured learning, and expert mentorship. The exact clinical activities depend on the program structure and applicable eligibility requirements." },
    { q: "Is this Fellowship in Minimal Access Surgery suitable for doctors seeking advanced surgical training?", a: "Yes. The fellowship is designed for eligible doctors and surgeons who want to strengthen their knowledge and skills in minimal access surgery and develop focused training in modern minimally invasive surgical techniques." },
  ],
  "Fellowship in Clinical Genetics": [
    { q: "Who can apply for the Fellowship in Clinical Genetics?", a: "Doctors who meet the program’s eligibility requirements can apply for the Fellowship in Clinical Genetics. It suits doctors seeking focused training and practical exposure in clinical genetics." },
    { q: "How long is the clinical genetics fellowship program?", a: "The clinical genetics fellowship program runs for 12 months. The program combines structured learning, clinical exposure, and mentorship throughout the training period." },
    { q: "What does the clinical genetics fellowship include?", a: "The clinical genetics fellowship covers areas such as molecular genetics, genetic testing, inherited disorders, genetic counseling, pediatric genetics, cancer genetics, reproductive genetics, cardiogenetics, and pharmacogenomics." },
    { q: "Does the medical genetics fellowship include clinical exposure?", a: "Yes. The medical genetics fellowship includes clinical attachment and practical exposure. This allows doctors to connect structured learning with clinical settings." },
    { q: "What can I expect from this clinical genetics course?", a: "This clinical genetics course provides structured learning, clinical exposure, mentorship, and guidance from experienced faculty. It is designed for doctors who want focused training in clinical genetics and related areas of medical genetics." },
  ],
  "Fellowship in Diabetology": [
    { q: "Why choose this Fellowship in Diabetology?", a: "This Fellowship in Diabetology combines structured learning, clinical training, expert guidance, recorded lectures, clinical attachment, study resources, and one-year mentorship. It gives doctors a focused pathway to strengthen their skills in diabetes care." },
    { q: "Is the Diabetology Fellowship available through online learning?", a: "Yes. The Diabetology Fellowship offers flexible online and hybrid learning with clinical attachment. This format helps doctors balance professional commitments with structured course learning and practical clinical exposure." },
    { q: "Does the Fellowship in Diabetology include clinical training?", a: "Yes. The program includes clinical training through hospital or clinic-based exposure. Doctors can connect their structured learning with practical diabetes care and develop stronger clinical skills." },
    { q: "Does the Fellowship in Diabetes include diabetes management training?", a: "Yes. The program focuses on diabetes management, including patient assessment, glucose monitoring, insulin therapy, Type 1 and Type 2 diabetes, gestational diabetes, and diabetes complications. It also supports practical clinical decision-making." },
    { q: "What professional opportunities can a Diabetes Fellowship support?", a: "The program can support doctors seeking focused skills for diabetes clinics, hospitals, metabolic care, teaching, and research. The training can complement existing medical practice and support continued professional development." },
  ],
  "Fellowship in Oncology": [
    { q: "Who can apply for the Fellowship in Oncology?", a: "MBBS graduates, physicians, residents, general practitioners, and other qualified doctors can apply for the Fellowship in Oncology, subject to the programme’s eligibility requirements." },
    { q: "What does the Medical Oncology Fellowship include?", a: "The Medical Oncology Fellowship includes live classes, recorded lectures, case discussions, LMS access, specialist-led sessions, study resources, and one-year mentorship." },
    { q: "How long is the Online Fellowship in Oncology?", a: "The Online Fellowship in Oncology is a 12-month programme. Doctors get structured learning, recorded content, live sessions, and one-year mentorship throughout the programme." },
    { q: "Why choose this Oncology Fellowship course?", a: "This Oncology Fellowship course offers specialist-led learning, flexible online study, clinical case discussions, updated course content, LMS access, one-year mentorship, and a CPD-accredited certificate." },
    { q: "What is the fee for the Fellowship in Oncology?", a: "The Fellowship in Oncology fee follows the current programme fee provided by Medical Global Academy. Doctors can contact the academy for the latest fee, payment options, and admission details." },
  ],
  "Fellowship in Critical Care Medicine": [
    { q: "Who can apply for the Critical Care Fellowship?", a: "Doctors who meet the programme’s current eligibility requirements can apply for the Critical Care Fellowship. Applicants should check the required medical qualification and other admission criteria before submitting an application." },
    { q: "What is the duration of the Critical Care Fellowship?", a: "The programme runs for 12 months. This 1-year critical care fellowship combines structured learning with focused clinical training to help doctors develop practical skills in critical care medicine." },
    { q: "What does the Critical Care Fellowship cover?", a: "The programme covers key areas of critical care medicine, including airway management, mechanical ventilation, sepsis, shock, hemodynamic monitoring, organ support, emergency care and critical care ultrasound." },
    { q: "Does the fellowship include clinical training and practical exposure?", a: "Yes. The programme includes clinical training and practical exposure as part of its learning structure. This allows doctors to connect their academic learning with clinical practice and strengthen their skills in critical care settings." },
    { q: "What certification is provided after completing the fellowship?", a: "Doctors who complete the programme and meet all required completion criteria receive the certification specified for the fellowship. Applicants should review the current programme details for the exact certification and awarding information." },
  ],
  "Fellowship in Gastroenterology": [
    { q: "Can I pursue a gastroenterology fellowship after MBBS?", a: "Yes, eligible MBBS doctors can apply for a gastroenterology fellowship after MBBS, subject to the program’s current admission and eligibility requirements. The course provides structured learning focused on gastroenterology and related clinical areas." },
    { q: "Is an online fellowship in gastroenterology suitable for working doctors?", a: "Yes. An online fellowship in gastroenterology offers flexible learning that can fit around a doctor’s clinical schedule. Recorded lectures, study resources, Q&A support, and mentorship help doctors follow a structured learning path." },
    { q: "Can I join a gastroenterology fellowship after MD Medicine?", a: "Yes, eligible doctors can pursue a gastroenterology fellowship after MD Medicine to develop focused knowledge in gastroenterology. The curriculum includes hepatology, IBD, gastrointestinal endoscopy, GI imaging, and pancreatobiliary conditions." },
    { q: "What does the gastroenterology fellowship course offer?", a: "The gastroenterology fellowship course covers core gastroenterology, hepatology, gastrointestinal endoscopy, IBD, liver disorders, GI imaging, and pancreatobiliary conditions. It also provides structured study resources, Q&A support, and mentorship." },
    { q: "What support is included in the gastroenterology fellowship?", a: "The gastroenterology fellowship includes structured online learning, recorded lectures, study resources, Q&A support, and mentorship. These resources help eligible doctors follow a focused learning pathway while managing their clinical practice." },
  ],
  "Fellowship in Neuro-Oncology": [
    { q: "Who can apply for the Neuro-Oncology Fellowship?", a: "The Neuro-Oncology Fellowship is designed for eligible medical professionals who want focused training and advanced knowledge in neuro-oncology. It suits doctors seeking structured learning and professional development in brain tumor care." },
    { q: "What does the Neuro Oncology Fellowship course cover?", a: "The Neuro Oncology Fellowship course covers brain and spinal tumors, neuroimaging, neuropathology, medical and radiation oncology, surgical neuro-oncology, pediatric neuro-oncology, and multidisciplinary cancer care." },
    { q: "Does the Neuro Oncology Fellowship include clinical training?", a: "Yes. The program combines structured learning with clinical-focused training, helping doctors build focused knowledge in neuro-oncology and related areas of cancer care." },
    { q: "Does the program offer an online learning option?", a: "Yes. The program offers flexible learning with structured course content, specialist guidance, study resources, Q&A support, assessments, and clinical exposure." },
    { q: "Is this a Neuro Oncology Course for Doctors?", a: "Yes. The program supports eligible doctors who want focused neuro-oncology training, specialist guidance, and structured professional development in brain tumor care and related clinical areas." },
  ],
  "Fellowship in Clinical Cardiology": [
    { q: "Who is eligible for the Fellowship in Clinical Cardiology?", a: "The Fellowship in Clinical Cardiology is suitable for eligible MBBS graduates, MD/MS doctors, and registered medical professionals who want structured training in clinical cardiology. Admission follows the current program eligibility criteria." },
    { q: "Can MBBS doctors apply for the Fellowship in Clinical Cardiology?", a: "Yes. Eligible MBBS doctors can apply for the Fellowship in Clinical Cardiology to develop practical skills in cardiovascular diagnosis, ECG interpretation, patient evaluation, and cardiac care." },
    { q: "How can I enroll in the Fellowship in Clinical Cardiology?", a: "Eligible doctors can apply through Medical Global Academy. The admission team can guide you through eligibility, enrollment, course options, and the available learning format." },
    { q: "What does the Clinical Cardiology Fellowship include?", a: "The Clinical Cardiology Fellowship includes live and recorded classes, clinical training, study material, e-library access, Q&A sessions, expert faculty guidance, and academic mentorship." },
    { q: "Can practicing doctors join the Clinical Cardiology Fellowship?", a: "Yes. The flexible learning format supports eligible practicing doctors who want to continue their medical practice while developing stronger clinical cardiology skills." },
  ],
  "Fellowship in Neonatology": [
    { q: "Who is eligible for the Fellowship in Neonatology?", a: "The Fellowship in Neonatology is designed for eligible healthcare professionals who want structured training in neonatal and NICU care. Admission depends on the eligibility criteria set by Medical Global Academy. Applicants should review the current course requirements before applying." },
    { q: "What is the duration of the Fellowship in Neonatology?", a: "The fellowship in neonatology duration follows the course structure defined by Medical Global Academy. The program combines structured learning with the relevant clinical training included in the fellowship. Applicants can check the current course details for the exact duration and schedule." },
    { q: "Is the Fellowship in Neonatology available online?", a: "Yes, the program supports an online fellowship in neonatology format for structured learning. The course provides online access to the academic component while the applicable clinical component provides practical exposure. This format suits healthcare professionals seeking flexible online neonatology fellowship learning." },
    { q: "Does the Neonatology Fellowship include clinical training?", a: "The neonatology fellowship includes clinical training focused on practical neonatal and NICU care, according to the course structure. Learners can develop relevant skills across areas covered by the program, including neonatal emergencies, resuscitation, respiratory support and newborn care." },
    { q: "How can I apply for the Fellowship in Neonatology?", a: "To apply for the Fellowship in Neonatology, review the eligibility requirements, course details and admission process provided by Medical Global Academy. Complete the application process with the required information to begin your admission journey." },
  ],
  "Fellowship in Internal Medicine": [
    { q: "Can I pursue a Fellowship in Internal Medicine after MBBS?", a: "Yes. Eligible MBBS doctors can pursue the Fellowship in Internal Medicine after MBBS, subject to the programme’s admission requirements. The fellowship is designed to help doctors strengthen their skills in clinical assessment, diagnosis, patient management, treatment planning, and clinical decision-making in adult medicine." },
    { q: "What are the eligibility requirements for an Internal Medicine Fellowship?", a: "The Internal Medicine Fellowship is available to eligible medical professionals who meet the programme’s stated admission requirements. MBBS qualification is accepted for the post-MBBS pathway, subject to the applicable registration and admission criteria. Doctors should review the current eligibility requirements before applying." },
    { q: "What is the duration of an Internal Medicine Fellowship?", a: "The Fellowship in Internal Medicine is a 12-month programme. It provides structured learning through the programme’s academic content, clinical case discussions, mentorship, and learning resources. The exact schedule and learning format may vary according to the selected programme mode." },
    { q: "What does the Internal Medicine Fellowship curriculum include?", a: "The Internal Medicine Fellowship curriculum covers key areas of adult medicine and focuses on clinical diagnosis, diagnostic reasoning, patient management, treatment planning, and clinical decision-making. The curriculum includes areas such as cardiology, pulmonology, endocrinology, gastroenterology, nephrology, infectious diseases, hematology and oncology, geriatrics, rheumatology, psychiatry, and vascular medicine." },
    { q: "What are the fees for a Fellowship in Internal Medicine?", a: "The Fellowship in Internal Medicine fees depend on the selected programme option and learning mode. The programme provides different fee and payment options, including EMI facilities. Doctors should check the current fee displayed for their selected programme option before enrolment." },
  ],
  "Fellowship in Reproductive Medicine": [
    { q: "What is the eligibility for the Fellowship in Reproductive Medicine?", a: "Candidates should meet the eligibility requirements set by Medical Global Academy before applying. Doctors should review the stated academic and professional requirements on the programme page to confirm their eligibility for the Fellowship in Reproductive Medicine." },
    { q: "What is the duration of the Reproductive Medicine Fellowship?", a: "The Reproductive Medicine Fellowship runs for 12 months and follows a hybrid programme format. The structure combines academic learning with a clinical attachment, giving doctors a focused path for advanced training in reproductive medicine." },
    { q: "What are the fees for the Fellowship in Reproductive Medicine?", a: "The reproductive medicine fellowship fees include a ₹50,000 registration fee. The total cost is ₹1,80,000 for the Hybrid programme and ₹1,50,000 for the Online programme. Candidates can choose the programme format based on their learning and clinical training needs." },
    { q: "Does the Fellowship in Reproductive Medicine include clinical training?", a: "Yes. The programme includes a clinical attachment along with its hybrid learning format. The curriculum covers reproductive medicine, infertility care, IVF, ICSI, and assisted reproductive technology (ART), giving doctors structured academic learning with clinical exposure." },
    { q: "How can I apply for admission to the Reproductive Medicine Fellowship?", a: "Candidates can review the programme eligibility, duration, fees, and admission requirements before starting the reproductive medicine fellowship admission process. Applicants should follow the official Medical Global Academy application process and submit the required details for admission." },
  ],
  "Fellowship in Interventional Radiology Fellowship": [
    { q: "Who can apply for the Interventional Radiology Fellowship?", a: "The Interventional Radiology Fellowship is designed for eligible radiologists, including doctors with MD or DNB in Radiology. Applicants should review the current eligibility requirements before starting the admission process." },
    { q: "What is the duration of the Interventional Radiology Fellowship?", a: "The Interventional Radiology Fellowship runs for 12 months. The program combines structured academic learning, clinical exposure, case-based training, and focused interventional radiology training." },
    { q: "What are the fees for the Interventional Radiology Fellowship?", a: "The fellowship fees depend on the current program fee structure. Applicants should check the latest fee details, payment terms, and admission information before applying for the fellowship in India." },
    { q: "How can I apply for the Interventional Radiology Fellowship?", a: "Eligible doctors can review the admission requirements and application process before applying. The admission process provides the key steps, required documents, and other details needed to apply for the program." },
    { q: "What clinical training does the Interventional Radiology Fellowship include?", a: "The program provides focused clinical training across vascular and non-vascular interventions. It also covers interventional oncology, hepatobiliary procedures, neurointerventional work, trauma care, and endovascular techniques." },
  ],
  " Fellowship in Pediatric Cardiology": [
    { q: "What are the eligibility requirements for a Pediatric Cardiology Fellowship?", a: "Doctors and other medical professionals who meet the current program requirements can apply for the Pediatric Cardiology Fellowship. Applicants should review Medical Global Academy’s latest eligibility criteria before applying to confirm that they meet the required academic and professional qualifications." },
    { q: "What is the duration of a Pediatric Cardiology Fellowship?", a: "The Pediatric Cardiology Fellowship has a duration of 12 months. The program provides structured learning across pediatric cardiology, congenital heart disease, diagnostic methods, cardiac imaging, arrhythmias, heart failure and other important areas of pediatric cardiovascular care." },
    { q: "How can I apply for a Pediatric Cardiology Fellowship?", a: "Applicants can review the admission requirements and complete the Pediatric Cardiology Fellowship application process through Medical Global Academy. The admissions team can provide the latest details about available batches, required documents and enrollment steps." },
    { q: "What does the Pediatric Cardiology Fellowship curriculum cover?", a: "The Pediatric Cardiology Fellowship curriculum covers congenital heart disease, pediatric ECG, echocardiography, cardiac imaging, arrhythmias, heart failure, cardiomyopathies, neonatal cardiac conditions and pediatric cardiac interventions. Case-based learning and expert mentorship help doctors connect core concepts with clinically relevant decision-making." },
    { q: "Is the Pediatric Cardiology Fellowship available online?", a: "Yes. The Pediatric Cardiology Fellowship follows an online learning format and provides access to structured educational resources through the LMS. Doctors can study the curriculum, use available learning materials and receive mentorship through the program. Applicants should review the current program details for the latest information about the learning format and certification." },
  ],
  "Cosmetic Surgery Fellowship": [
    { q: "Who can apply for the Cosmetic Surgery Fellowship?", a: "The Cosmetic Surgery Fellowship is designed for doctors who want to develop focused skills in cosmetic and aesthetic practice. Applicants should check the current eligibility criteria and ensure that their medical qualification and professional background meet the requirements before enrolment." },
    { q: "Can doctors pursue a Cosmetic Surgery Fellowship after General Surgery?", a: "Doctors considering a cosmetic surgery fellowship after general surgery can explore this program if they meet the eligibility criteria. The training focuses on cosmetic and aesthetic procedures, patient assessment, treatment planning, clinical learning, and safe patient care." },
    { q: "What does the Cosmetic Surgery Training include?", a: "The cosmetic surgery training covers areas such as patient assessment, treatment planning, facial aesthetic procedures, body contouring, breast procedures, postoperative care, and complication management. Learners also receive access to lectures, study resources, Q&A support, and mentorship." },
    { q: "Is there a Cosmetic Surgery Course in India for doctors?", a: "Yes. Doctors looking for a cosmetic surgery course in India can explore the Medical Global Academy program. The course combines structured academic learning, specialist guidance, clinical-focused learning, study resources, and mentorship to support professional skill development." },
    { q: "Does the Fellowship in Cosmetic Surgery provide certification?", a: "The Fellowship in Cosmetic Surgery includes certification as part of the program, subject to the applicable completion and assessment requirements. Doctors should review the current certification details and course terms before enrolment." },
  ],
  "Fellowship in Interventional Pain Management ": [
    { q: "Who is eligible for the Interventional Pain Management Fellowship?", a: "The Interventional Pain Management Fellowship is designed for eligible doctors who want structured training in interventional pain care. Applicants should meet the program’s current eligibility requirements and review the admission criteria before applying." },
    { q: "How long is the Interventional Pain Management Fellowship?", a: "The Interventional Pain Management Fellowship is a 12-month program. It combines academic learning, clinical exposure, and practical training to help doctors develop relevant skills in interventional pain management." },
    { q: "What training is included in the Interventional Pain Management Fellowship?", a: "The fellowship provides structured training in pain assessment, clinical decision-making, and interventional procedures. Doctors receive practical exposure to areas such as nerve blocks, epidural injections, radiofrequency procedures, ultrasound-guided interventions, neuromodulation, and other advanced pain interventions." },
    { q: "How can I apply for the Interventional Pain Management Fellowship?", a: "Doctors interested in the fellowship can review the current admission requirements and application process provided by Medical Global Academy. Applicants can then submit the required information through the official application process." },
    { q: "Is the Interventional Pain Management Fellowship available in India?", a: "Yes, the program is positioned as an Interventional Pain Management Fellowship in India for doctors seeking structured training in interventional pain care. Applicants should check the current program details for the latest training structure, eligibility, and admission information." },
  ],
  "Fellowship in Pain Management": [
    { q: "Who can apply for the Fellowship in Pain Management?", a: "The Fellowship in Pain Management is intended for eligible doctors seeking structured training in pain medicine. Applicants should meet the eligibility requirements set by Medical Global Academy before submitting their application." },
    { q: "Is the Fellowship in Pain Management offered online?", a: "Yes. Medical Global Academy offers the fellowship through an online learning format, allowing eligible doctors to access the program curriculum while continuing their professional work." },
    { q: "What is the duration of the Pain Management Fellowship?", a: "The Pain Management Fellowship is a 12-month program. The program follows a structured timeline that allows enrolled doctors to progress through the required curriculum and program components." },
    { q: "What does the Pain Management Fellowship program include?", a: "The program includes structured learning across pain assessment, pharmacology, neuropathic pain, cancer pain, pediatric pain, palliative care, interventional approaches, regenerative medicine, neuromodulation, research, and multidisciplinary pain care." },
    { q: "What certificate will I receive after completing the fellowship?", a: "Doctors who successfully complete the program receive the certificate specified by Medical Global Academy under its current certification requirements. Applicants should review the official certification and completion requirements before enrolment." },
  ],
  "Fellowship in Cosmetic Gynecology ": [
    { q: "Who can apply for the Cosmetic Gynecology Fellowship?", a: "The Cosmetic Gynecology Fellowship is designed for qualified doctors and gynecologists seeking focused training in cosmetic and aesthetic gynecology. Applicants should review the current eligibility requirements before applying." },
    { q: "What is the duration of the Cosmetic Gynecology Fellowship?", a: "The Cosmetic Gynecology Fellowship follows the duration defined by the program structure. Doctors should check the latest course details for the current fellowship duration and training schedule before enrollment." },
    { q: "What are the fees for the Cosmetic Gynecology Fellowship?", a: "Cosmetic Gynecology Fellowship fees depend on the current program and enrollment terms. Prospective applicants should contact Medical Global Academy for the latest fee details before confirming admission." },
    { q: "How can doctors apply for the Cosmetic Gynecology Fellowship?", a: "Doctors can review the current eligibility criteria and complete the official application process for the fellowship. Contact Medical Global Academy for the latest application steps and enrollment guidance." },
    { q: "Is the Cosmetic Gynecology Fellowship suitable for gynecologists?", a: "Yes. The fellowship is suitable for qualified gynecologists and doctors who want focused training in cosmetic and aesthetic gynecology and wish to expand their professional clinical expertise." },
  ],
  "Fellowship in Oral Surgery": [
    { q: "What does the Fellowship in Oral Surgery include?", a: "The Fellowship in Oral Surgery includes online learning, clinical attachment and expert mentorship. Doctors can study topics such as patient assessment, diagnosis, treatment planning, surgical techniques, surgical extractions, impacted teeth, minor oral surgery, implantology, oral pathology, trauma care, anesthesia and post-operative care." },
    { q: "How long is the Oral Surgery Fellowship?", a: "The Oral Surgery Fellowship is a 12-month program. It combines structured online learning with clinical attachment and mentorship to give doctors a focused learning pathway in oral surgery." },
    { q: "Does the Oral Surgery Fellowship include clinical attachment?", a: "Yes. The program includes clinical attachment along with online learning. This allows doctors to add practical clinical exposure to their academic learning during the oral surgery fellowship." },
    { q: "Can doctors complete the Oral Surgery Fellowship through online learning?", a: "Yes. The oral surgery fellowship includes online learning with recorded lectures and study resources. Doctors can use these resources to study the course content in a flexible format while also taking part in the clinical component of the program." },
    { q: "How can doctors apply for the Fellowship in Oral Surgery?", a: "Doctors interested in the Fellowship in Oral Surgery can use the enquiry or enrolment option on the Medical Global Academy course page. The admissions team can provide the latest information about the application process, course requirements and enrolment steps." },
  ],
  "Fellowship in Minimally Invasive Surgery": [
    { q: "What does the Fellowship in Minimally Invasive Surgery include?", a: "The Fellowship in Minimally Invasive Surgery includes structured learning in laparoscopic, endoscopic, and robotic surgical techniques. Doctors learn about patient assessment, surgical planning, operative care, complication management, and post-operative care. The course also includes clinical training and expert guidance to connect learning with clinical practice." },
    { q: "Who is the Minimally Invasive Surgery Fellowship for?", a: "The Minimally Invasive Surgery Fellowship is designed for doctors and surgeons who want to strengthen their skills in minimally invasive surgical techniques. It is suitable for medical professionals who want structured learning and clinical exposure in modern laparoscopic, endoscopic, and robotic approaches. Doctors should confirm the current admission requirements before enrolment." },
    { q: "Does the fellowship include clinical training?", a: "Yes. The fellowship includes clinical training along with structured learning. It helps doctors connect surgical concepts with clinical practice. Training covers areas such as patient assessment, surgical planning, operative techniques, complication management, and post-operative care within the course structure." },
    { q: "What techniques are covered in the Minimally Invasive Surgery Fellowship?", a: "The fellowship covers laparoscopic, endoscopic, and robotic approaches to minimally invasive surgery. The curriculum also includes applications across general and gastrointestinal surgery, with additional learning related to gynecological and urological procedures." },
    { q: "How can I apply for the Fellowship in Minimally Invasive Surgery?", a: "Doctors interested in the Fellowship in Minimally Invasive Surgery can use the course enquiry or enrolment option provided by Medical Global Academy. The admissions team can provide the latest details about eligibility, course format, clinical training, fees, and enrolment requirements before registration." },
  ],
  "Fellowship in Preventive Cardiology": [
    { q: "Who is eligible for the Fellowship in Preventive Cardiology?", a: "The Fellowship in Preventive Cardiology is designed for eligible medical professionals who meet the program’s admission requirements. MBBS-qualified doctors and other eligible healthcare professionals may apply, subject to the Academy’s stated eligibility criteria. Applicants should review the current requirements before enrolling to confirm that they meet the eligibility criteria for the preventive cardiology fellowship." },
    { q: "What is the duration of the Preventive Cardiology Fellowship?", a: "The Preventive Cardiology Fellowship is a 12-month program. It combines structured learning with a hybrid learning approach, clinical attachment, and expert mentorship, providing participants with an extended learning pathway focused on preventive cardiovascular care and risk management." },
    { q: "What does the Preventive Cardiology Fellowship curriculum cover?", a: "The Preventive Cardiology Fellowship curriculum covers cardiovascular risk assessment, hypertension, dyslipidemia, diabetes, obesity, lifestyle medicine, nutrition, exercise, and evidence-based preventive care. The program is designed to strengthen participants’ understanding of cardiovascular risk management and prevention-focused approaches that can support their clinical practice." },
    { q: "What clinical training is included in the Preventive Cardiology Fellowship?", a: "The fellowship includes a clinical attachment that complements structured learning with practical exposure to preventive cardiovascular care. Participants can strengthen their understanding of cardiovascular risk assessment, prevention-focused approaches, and risk-factor management through the program’s clinical learning and expert mentorship framework." },
    { q: "What certification and professional recognition does the fellowship provide?", a: "On successful completion, participants receive certification from Medical Global Academy. The program also highlights CPD and ACTD-aligned certification, providing an additional professional-development credential for participants. Applicants should review the current certification and recognition details provided by the Academy before enrolling." },
  ],
  "Fellowship in Orthopedics": [
    { q: "Who can apply for the Fellowship in Orthopedics?", a: "Doctors who meet the program’s eligibility criteria can apply for the Fellowship in Orthopedics. Review the official eligibility requirements and contact the Medical Global Academy admissions team if you need confirmation based on your qualifications." },
    { q: "How long is the Orthopedic Fellowship Program?", a: "The Orthopedic Fellowship Program has a duration of 12 months. Review the study format and course schedule to understand the expected time commitment before you apply." },
    { q: "What does the Orthopedic Fellowship Training include?", a: "The course includes structured learning, clinical training, and expert mentorship focused on orthopedic care. Review the official curriculum for the complete course structure and training details." },
    { q: "What are the fees for the Orthopedic Fellowship?", a: "The current fees depend on the program’s official fee structure. Contact Medical Global Academy for the latest fee details, payment options, and enrollment information before applying." },
    { q: "How can doctors apply for the Orthopedic Fellowship?", a: "Doctors can review the eligibility criteria and course details before submitting the application. If you need help with the admission process or application requirements, contact the Medical Global Academy admissions team." },
  ],
  "Fellowship in Palliative Medicine": [
    { q: "Who is eligible for the Fellowship in Palliative Medicine at MGA?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply." },
    { q: "What is the duration and learning format of the Palliative Medicine Fellowship?", a: "The programme runs for 12 months and offers online and hybrid learning options. Its learning features include self-paced modules, clinical workshops, case simulations and mentorship from practising faculty. Contact MGA to confirm the practical training arrangements for your chosen format." },
    { q: "What are the fees for the online and hybrid programmes?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in each total and is not an additional charge on top of the programme fee." },
    { q: "What topics are covered in the Fellowship in Palliative Medicine curriculum?", a: "The 15-module curriculum covers foundations of palliative care, symptom management, communication skills, paediatric and geriatric palliative care, psychosocial aspects, end-of-life care, ethical issues, research and palliative care for cancer and non-cancer illnesses. It also includes clinical skills and advanced palliative care topics. Confirm module access and practical training details with MGA." },
    { q: "What certification do participants receive after completing the programme?", a: "The programme offers CPD-aligned and ACTD-aligned certification and a certificate on completion. Contact Medical Global Academy to confirm the applicable completion requirements and the details of each certification alignment before enrolling." },
  ],
  "Fellowship in Breast Surgery  (Breast Surgical Oncology)": [
    { q: "Who is eligible for the Breast Surgery Fellowship at Medical Global Academy?", a: "Applicants must hold an MBBS degree with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. The programme is open to eligible doctors in India and internationally. Contact Medical Global Academy to confirm your eligibility before registering." },
    { q: "What does the 12-month Fellowship in Breast Surgery cover?", a: "The programme includes 24 modules covering breast assessment, imaging, benign breast disease, breast cancer staging, breast-conserving surgery, mastectomy, axillary procedures, oncoplastic techniques, reconstruction and multidisciplinary oncology. Review the full curriculum to assess its relevance to your professional learning goals." },
    { q: "What is the difference between the online and hybrid Breast Surgery Fellowship options?", a: "The programme offers online and hybrid learning options. The hybrid programme has a higher total cost than the online option. Contact Medical Global Academy to confirm the delivery format, workshop access, attendance requirements and schedule for each option." },
    { q: "Does the Breast Surgery Fellowship include surgical workshops and faculty mentorship?", a: "The programme highlights surgical workshops using breast surgery case simulations and mentorship from practising faculty. Contact Medical Global Academy to confirm workshop arrangements, faculty involvement and the learning activities available in your selected programme format." },
    { q: "What certification is offered after completing the Breast Surgery Fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Before enrolling, confirm the applicable certification, certificate-awarding institution and completion requirements directly with Medical Global Academy." },
  ],
  "Fellowship in Pediatric Orthopedic ": [
    { q: "Who is eligible for the Pediatric Orthopedic Fellowship?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally can contact Medical Global Academy to confirm their eligibility before applying." },
    { q: "What is the duration and curriculum of the Pediatric Orthopedic Fellowship Program?", a: "The program lasts 12 months and includes 24 curriculum modules. Topics cover pediatric musculoskeletal assessment, childhood fractures, growth-plate injuries, hip and spinal disorders, limb reconstruction, deformity correction, rehabilitation, and evidence-based practice." },
    { q: "What is the fee for the Pediatric Orthopedic Fellowship Course?", a: "The total online program fee is ₹1,50,000, and the total hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in each total and is not an additional charge. Contact MGA admissions to confirm current payment terms and available intakes." },
    { q: "What learning formats are available for the Fellowship in Pediatric Orthopedics?", a: "The program offers online and hybrid options, with self-paced learning, case-based discussions, mentorship from practising faculty, and clinical workshops. Contact Medical Global Academy to confirm the schedule, in-person requirements, and clinical training arrangements for your selected format." },
    { q: "What certification is offered after completing the Pediatric Orthopedic Fellowship?", a: "The program lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion, subject to applicable programme requirements. Before enrolling, confirm the certification issuer, eligibility conditions, and completion requirements directly with Medical Global Academy." },
  ],
  "Fellowship in Rheumatology": [
    { q: "Who is eligible for the Fellowship in Rheumatology?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally, subject to MGA’s eligibility requirements." },
    { q: "Is the Fellowship in Rheumatology available online and in hybrid mode?", a: "Yes. MGA offers online and hybrid learning options. Review the format that best suits your professional commitments, and confirm the clinical training arrangements available with your selected option before registering." },
    { q: "What is the fee for the online and hybrid Rheumatology Fellowship?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the total programme fee, not charged separately. Confirm the current payment terms with MGA before enrolling." },
    { q: "Does the Rheumatology Fellowship include clinical training?", a: "The programme highlights clinical workshops, real-case simulations and clinical training partnerships with hospitals and rheumatology centres. Hospital-based training arrangements may depend on the selected format and availability. Contact MGA to confirm the specific training options before registration." },
    { q: "What certification is provided after completing the Fellowship in Rheumatology?", a: "MGA lists CPD-aligned and ACTD-aligned certifications, along with a certificate on completion. Confirm the exact certificate, awarding body and applicable requirements with MGA before enrolling. The programme provides professional training and should not be treated as a recognised postgraduate medical degree unless formally confirmed by the relevant authority." },
  ],
  "Fellowship in Laparoscopic Surgery (FALS)": [
    { q: "Who is eligible for the Fellowship in Laparoscopic Surgery?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally. Applicants should confirm their eligibility with Medical Global Academy before applying." },
    { q: "How long is the Fellowship in Laparoscopic Surgery?", a: "The Fellowship in Laparoscopic Surgery is a 12-month programme offering flexible, self-paced learning through online and hybrid modules. Prospective applicants can contact Medical Global Academy to confirm the current batch schedule, learning requirements, and programme format before enrolling." },
    { q: "What does the Laparoscopic Surgery Fellowship curriculum include?", a: "The programme features a 24-module curriculum covering laparoscopic foundations, surgical equipment, safe access techniques, suturing, knot-tying, advanced surgical specialties, surgical complications, patient safety, simulation, robotic and image-guided techniques, and AI applications in surgery. The curriculum also highlights clinical workshops based on real surgical case scenarios. Applicants should confirm module availability and the practical training included in their selected programme." },
    { q: "What certification is offered with the Fellowship in Laparoscopic Surgery?", a: "Medical Global Academy lists CPD-aligned and ACTD-aligned certification for the programme. Applicants should confirm the certificate-issuing organisation, assessment and completion requirements, and applicable recognition directly with the academy before enrolling. CPD or ACTD alignment should not automatically be interpreted as formal accreditation by a medical regulator." },
    { q: "What are the registration fees and total cost of the Fellowship in Laparoscopic Surgery?", a: "The registration fee for the Fellowship in Laparoscopic Surgery at Medical Global Academy is ₹50,000. The total programme cost is ₹1,80,000 for the hybrid programme and ₹1,50,000 for the online programme. Prospective applicants should contact the academy to confirm the payment schedule, programme inclusions, and admission process before registering." },
  ],
  "Fellowship in Anesthesia / Anesthesiology": [
    { q: "Who is eligible for the Fellowship in Anesthesia at Medical Global Academy?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply, subject to verification of their qualifications and registration." },
    { q: "What is the duration and format of the anesthesia fellowship program?", a: "The Fellowship in Anesthesia is a 12-month program with online and hybrid options. Program highlights include flexible learning, mentorship from practising faculty, clinical workshops, and clinical training partnerships. Contact Medical Global Academy to confirm the schedule and the practical training available in your selected format." },
    { q: "What is the fee for the Fellowship in Anesthesia?", a: "The listed total cost is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000. Before paying, confirm with the admissions team whether the registration fee is included in the total program cost or payable separately, and request the current payment schedule." },
    { q: "What does the anesthesiology fellowship curriculum include?", a: "The 24-module curriculum covers advanced perioperative medicine, airway management, anesthetic pharmacology, intraoperative monitoring, regional anesthesia, acute pain management, critical care, and specialized anesthesia practice. Other learning areas include pediatric and obstetric anesthesia, neuroanesthesia, cardiovascular and thoracic anesthesia, trauma care, patient safety, simulation, and emerging technologies." },
    { q: "What certificate is provided after completing the Fellowship in Anesthesia?", a: "The program lists a certificate on completion and CPD-aligned and ACTD-aligned certification, subject to applicable program requirements. Before enrolling, ask Medical Global Academy to confirm the certificate issuer, completion criteria, and the professional recognition applicable to your intended practice. Do not assume that course completion automatically grants specialist registration or statutory recognition." },
  ],
  "Fellowship in Gynae Oncology": [
    { q: "Who is eligible for the Gynae Oncology Fellowship?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. Doctors practising in India and internationally may apply, subject to the programme’s eligibility requirements." },
    { q: "What is the duration and curriculum of the fellowship in gynae oncology?", a: "The programme runs for 12 months and includes 24 modules covering gynaecological cancers, imaging, precision diagnosis, surgery, systemic therapy, radiotherapy, genetics, fertility preservation, immunotherapy and multidisciplinary care." },
    { q: "What are the online and hybrid fellowship fees?", a: "The total online programme fee is ₹1,50,000, and the total hybrid programme fee is ₹1,80,000. The listed registration fee is ₹50,000. Contact Medical Global Academy to confirm whether this registration fee is included in the total cost and to check the applicable payment terms." },
    { q: "What mentorship and certification does the fellowship provide?", a: "The programme lists mentorship from practising faculty, CPD-aligned certification, ACTD-aligned certification and a certificate on completion. Applicants should confirm the applicable certification criteria and completion requirements with Medical Global Academy before enrolment." },
    { q: "How can I apply for the Gynae Oncology Fellowship in India?", a: "Review the course page for eligibility, curriculum, fees and programme format. Contact Medical Global Academy to confirm current admission requirements and the application process before registering." },
  ],
  "Fellowship in Laparoscopy and Hysteroscopy": [
    { q: "Who is eligible for the Fellowship in Laparoscopy and Hysteroscopy?", a: "The programme is open to doctors practising in India and internationally who hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. Applicants should confirm their eligibility with Medical Global Academy before applying." },
    { q: "What does the laparoscopy fellowship curriculum cover?", a: "The curriculum includes minimal access surgery foundations, diagnostic and operative laparoscopy, operative hysteroscopy, simulation-based training, suturing, endometriosis surgery, fertility preservation, urogynecology, oncologic applications and robotic surgical platforms. Confirm which modules and clinical training components are available in your selected programme format." },
    { q: "What is the duration and learning format of the hysteroscopy fellowship?", a: "The programme runs for 12 months and offers online and hybrid options. Programme highlights include self-paced learning, mentorship from practising faculty and clinical case studies. Contact Medical Global Academy to confirm the schedule, delivery format and availability of clinical training opportunities." },
    { q: "What are the fees for the Fellowship in Laparoscopy and Hysteroscopy?", a: "The listed total programme fee is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. A ₹50,000 registration fee is also listed. Before enrolling, confirm with Medical Global Academy whether the registration fee is included in or adjusted against the total programme fee, and ask about the payment terms." },
    { q: "What certification is offered after completing the programme?", a: "The programme lists CPD-aligned certification, ACTD-aligned certification and a certificate on completion. Doctors considering laparoscopy courses for gynaecologists should confirm the applicable certification requirements, completion criteria and terms directly with Medical Global Academy before enrolment." },
  ],
  "Fellowship in Endocrinology": [
    { q: "Can I enroll in an online Fellowship in Endocrinology in India?", a: "Yes. MGA offers a 12-month online fellowship for eligible doctors in India. Join live classes, access recorded lessons and study alongside your medical practice. Contact our admissions team to enrol in the next available batch." },
    { q: "Can MBBS doctors apply for MGA's Fellowship in Endocrinology?", a: "MBBS graduates can contact MGA's admissions team to check their eligibility under the current admission criteria. Share your qualifications and medical registration details to confirm whether you can apply." },
    { q: "What is the fee for MGA's online endocrinology fellowship course?", a: "MGA offers online and hybrid study options with different fees. Request the latest fee structure, payment details and upcoming batch information from our admissions team before enrolling." },
    { q: "Can I enroll in a hybrid Fellowship in Endocrinology at MGA?", a: "MGA offers a hybrid option that combines online study with a hospital-based learning period, subject to current availability. Contact our team to confirm the next batch, location and fees." },
    { q: "How can I apply for MGA's Fellowship in Endocrinology?", a: "Request the course brochure or contact our admissions team. We can help you check eligibility, compare online and hybrid options, review current fees and complete your application for the next available batch." },
  ],
  "Fellowship in Interventional Cardiology": [
    { q: "What does the Fellowship in Interventional Cardiology include?", a: "The fellowship includes live sessions, recorded lectures, study material, LMS access, specialist faculty support, Q&A sessions, e-library access and one-year mentorship." },
    { q: "What learning options are available for the Interventional Cardiology Fellowship?", a: "The programme offers flexible learning options designed to help doctors continue their professional commitments while completing their fellowship training." },
    { q: "What accreditation does the Interventional Cardiology Fellowship provide?", a: "The programme provides CPD and ACTD accreditation as stated for the course. These accreditations support the professional learning and certification offered through the programme." },
    { q: "Does the fellowship offer clinical attachment or observation?", a: "Clinical attachment or observation may be available as part of the programme, subject to the course structure, location, hospital or clinic availability and applicable conditions." },
    { q: "Are EMI options available for the Interventional Cardiology Fellowship?", a: "EMI options may be available for the programme. Doctors can check the current fee structure and available payment options with Medical Global Academy before enrolment." },
  ],
  "Fellowship in Pathology": [
    { q: "Who is the Fellowship in Pathology designed for?", a: "The Fellowship in Pathology is designed for doctors seeking focused learning and professional development in pathology. Doctors can review the programme eligibility, curriculum and learning format to determine whether the fellowship aligns with their academic background and professional objectives." },
    { q: "Is the Pathology Fellowship available in online and hybrid modes?", a: "Yes. The programme is available through online and hybrid learning modes, providing flexibility for doctors with ongoing professional commitments. Doctors comparing online fellowship courses in pathology can review the programme structure, curriculum and academic support before selecting a suitable learning format." },
    { q: "Is this fellowship suitable for doctors after MD Pathology?", a: "Doctors considering a fellowship after MD Pathology can review the programme eligibility, curriculum and learning format to assess its suitability for their professional goals. If you are comparing fellowship courses after MD Pathology, consider how the programme aligns with your qualification and intended professional development." },
    { q: "Why should doctors consider this pathology fellowship in India?", a: "Doctors should evaluate the curriculum, eligibility, programme duration, learning mode, academic support and overall relevance to their professional objectives when choosing a pathology fellowship in India. The online and hybrid formats can offer flexibility while doctors continue their professional commitments." },
    { q: "How can doctors apply for the Pathology Fellowship?", a: "Doctors interested in the programme can review the course details and eligibility requirements and submit the enquiry form on the page. If you need clarification before applying, contact Medical Global Academy to discuss your requirements and understand the next steps towards enrolment." },
  ],
  "Fellowship in Robotic Surgery ": [
    { q: "Who is eligible for the Robotic Surgery Fellowship?", a: "The Robotic Surgery Fellowship is designed for qualified surgeons and medical professionals who meet the programme’s academic and professional requirements. Applicants should review the current eligibility criteria before applying." },
    { q: "What does the Robotic Surgery Fellowship curriculum cover?", a: "The robotic surgery fellowship curriculum covers robotic surgical systems, surgical planning, clinical workflows, patient selection, minimally invasive techniques, patient safety, and clinical applications of robotic-assisted surgery." },
    { q: "How long is the Robotic Surgery Fellowship?", a: "The robotic surgery fellowship duration follows the programme structure set by Medical Global Academy. Applicants should check the current programme information for the latest duration and learning schedule." },
    { q: "What are the fees for the Robotic Surgery Fellowship?", a: "The robotic surgery fellowship fees depend on the programme terms and applicable enrolment options. Applicants should confirm the current fee details with Medical Global Academy before enrolment." },
    { q: "How can I apply for the Robotic Surgery Fellowship?", a: "To apply for the Robotic Surgery Fellowship, review the programme eligibility and admission requirements, then follow Medical Global Academy’s application process. The admissions team can provide the latest enrolment and batch information." },
  ],
  "Fellowship in Ophthalmology": [
    { q: "Who can apply for the Fellowship in Ophthalmology?", a: "The Fellowship in Ophthalmology is designed for eligible doctors and medical professionals who want to strengthen their knowledge and skills in ophthalmology. Applicants should meet the eligibility requirements set by Medical Global Academy before applying. Please check the current program requirements for the latest admission details." },
    { q: "Is the Ophthalmology Fellowship available online?", a: "Yes. Medical Global Academy offers the Ophthalmology Fellowship through an online learning format. This flexible approach allows eligible doctors to continue their clinical or professional commitments while completing structured academic learning in ophthalmology." },
    { q: "What does the Ophthalmology Fellowship cover?", a: "The program covers key areas of ophthalmology, including cataract, retina, glaucoma, pediatric ophthalmology, uveitis, ocular oncology, oculoplastic surgery, and ophthalmic imaging. It provides structured academic learning and case-based knowledge across these core areas of ophthalmology." },
    { q: "Does the fellowship include CPD UK and ACTD certification?", a: "Yes. The fellowship includes CPD UK and ACTD-aligned certification for eligible participants who successfully complete the program. These credentials can support professional development and add value to a professional profile." },
    { q: "Who is the Ophthalmology Fellowship designed for?", a: "The fellowship is designed for eligible doctors and ophthalmology professionals who want to strengthen their knowledge across key areas of eye care. Its online format provides flexibility for professionals who want to continue their existing clinical or professional commitments while pursuing structured academic development." },
  ],
  "Fellowship in Urology": [
    { q: "Who can apply for the Fellowship in Urology?", a: "The Fellowship in Urology is designed for eligible doctors and medical professionals who meet the programme’s admission requirements. Candidates should review the applicable academic qualification, professional registration, experience and other eligibility criteria before submitting an application." },
    { q: "Can international doctors apply for the Fellowship in Urology?", a: "International doctors can explore the Fellowship in Urology subject to the programme’s eligibility, admission and documentation requirements. Candidates practising outside India should confirm the applicable requirements with Medical Global Academy before enrolment." },
    { q: "What does the Urology Fellowship Program include?", a: "The Urology Fellowship Program combines structured academic learning with practical and clinical training, supported by expert faculty and mentorship. Doctors can review the programme curriculum, study mode, practical training components and applicable schedule to understand the learning pathway before enrolment." },
    { q: "What certification is provided after completing the Fellowship in Urology?", a: "Eligible candidates who successfully complete the Fellowship in Urology receive the applicable programme certification from Medical Global Academy. Candidates should review the certification details, completion requirements and applicable certificate option before enrolment." },
    { q: "How can doctors enroll in the Fellowship in Urology?", a: "Doctors interested in the Fellowship in Urology can review the programme eligibility, curriculum, study mode, certification and current enrolment details before applying. Eligible candidates can then proceed through Medical Global Academy’s application process and confirm the required documentation with the admissions team." },
  ],
  "Fellowship in Orthodontics": [
    { q: "Who is eligible for the Fellowship in Orthodontics?", a: "The programme is intended for eligible dental professionals who meet Medical Global Academy’s accepted qualification and applicable dental registration requirements. Contact the admissions team to confirm whether your qualification meets the programme’s eligibility criteria before applying." },
    { q: "What is the total fee for the Fellowship in Orthodontics?", a: "The total fee is ₹1,80,000 for the hybrid programme and ₹1,50,000 for the online programme. The ₹50,000 registration fee is included in the respective total programme fee, not charged separately in addition to it." },
    { q: "What is the difference between the online and hybrid orthodontics fellowship formats?", a: "Medical Global Academy lists online and hybrid programme options. Contact the admissions team to confirm the delivery format, learning requirements and any differences between the two options before selecting a programme." },
    { q: "What topics are covered in the orthodontic fellowship curriculum?", a: "The curriculum includes craniofacial growth and development, dental anatomy and occlusion, malocclusion classification, orthodontic diagnosis and treatment planning, cephalometric analysis, dental imaging, fixed and removable appliances, clear aligners, digital orthodontics, and biomechanics and tooth movement." },
    { q: "What certification do learners receive after completing the programme?", a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Prospective applicants should confirm the applicable certification details and issuing organisation with Medical Global Academy before enrolment." },
  ],
  "Fellowship in Maxillofacial Surgery": [
    { q: "Who is eligible for the Fellowship in Maxillofacial Surgery?", a: "The fellowship is designed for qualified dental and medical professionals seeking focused postgraduate-level training and professional development in maxillofacial surgery. Candidates should review the current admission requirements before applying." },
    { q: "What does the Maxillofacial Surgery Fellowship include?", a: "The fellowship focuses on specialist knowledge and key concepts related to maxillofacial surgery. It is structured to help participants strengthen their understanding and develop greater confidence in their specialist field." },
    { q: "How long is the Maxillofacial Surgery Fellowship?", a: "The Fellowship in Maxillofacial Surgery is a 12-month program, providing a structured period of focused learning and professional development in maxillofacial surgery." },
    { q: "Is clinical training included in the Maxillofacial Fellowship?", a: "The course structure and available clinical training should be reviewed on the current course page before applying, as the exact training format and requirements may vary by program." },
    { q: "How can I apply for the Maxillofacial Surgery Fellowship?", a: "Candidates can apply through Medical Global Academy after reviewing the course requirements, eligibility criteria, and admission process. Applicants should check the current course page for the latest application details." },
  ],
  "Fellowship in Neuroradiology": [
    { q: "Is this an online Neuroradiology Fellowship with clinical training?", a: "Yes. The programme follows a hybrid format that combines online academic learning with clinical attachment and practical exposure to neuroimaging cases." },
    { q: "Who can apply for this Neuroradiology Fellowship?", a: "The programme is intended for radiologists, neurologists, MBBS graduates, and physicians interested in specialised neuroimaging training, subject to the programme’s eligibility requirements." },
    { q: "What is the duration of the Neuroradiology Fellowship?", a: "The programme has a duration of 12 months, combining structured academic learning, case-based discussions, mentorship, and clinical training." },
    { q: "Which areas are covered in the programme?", a: "Training includes brain, spine, and head & neck imaging, MRI and CT techniques, advanced neuroimaging, neurovascular imaging, neuro-oncology, pediatric neuroradiology, neurodegenerative disorders, and structured reporting." },
    { q: "Does the programme include practical clinical exposure?", a: "Yes. The clinical component includes exposure to actual neuroimaging cases, monitored reporting and diagnostic processes, radiology department experience, and multidisciplinary clinical discussions." },
  ],
  "Fellowship in Endoscopy": [
    { q: "Who can apply for the Fellowship in Endoscopy?", a: "The programme is designed for eligible doctors and medical professionals who want focused training in gastrointestinal endoscopy. It suits professionals who want to strengthen their procedural knowledge, clinical skills, and confidence through structured learning." },
    { q: "Is this an endoscopy fellowship for surgeons?", a: "Yes. The programme suits surgeons who want focused endoscopy training and want to expand their clinical skill set. It provides a structured learning path for doctors seeking stronger knowledge and practical exposure in GI endoscopy." },
    { q: "What does the GI endoscopy fellowship cover?", a: "The programme covers core areas of gastrointestinal endoscopy and includes structured training around relevant endoscopic procedures. Where included in the curriculum, the fellowship also covers endoscopy and colonoscopy training with a focus on practical clinical learning." },
    { q: "How long does the Fellowship in Endoscopy take?", a: "The fellowship runs for 12 months. This duration gives participants time to follow the structured curriculum, build their endoscopy knowledge, and develop their skills through the programme’s learning and clinical components." },
    { q: "What training does the Fellowship in Endoscopy provide?", a: "The programme provides structured learning focused on gastrointestinal endoscopy, supported by clinical exposure, faculty guidance, and course resources. It helps eligible doctors develop focused endoscopy skills and strengthen their professional clinical practice." },
  ],
  "Fellowship in Echocardiography": [
    { q: "Who is eligible for the Fellowship in Echocardiography?", a: "Eligibility depends on the admission requirements for this fellowship. Contact Medical Global Academy to confirm accepted medical qualifications, registration requirements, and the documents needed before applying." },
    { q: "What is the duration and fee of the Fellowship in Echocardiography?", a: "MGA lists a 12-month Fellowship option in its Echocardiography programme details. Confirm the current fee for your selected study mode, registration charges, applicable taxes, payment options, and upcoming batch dates with the admissions team." },
    { q: "Is the Fellowship in Echocardiography available online or in hybrid mode?", a: "Yes, the Fellowship in Echocardiography offers online and hybrid study options. The online mode provides online learning, while the hybrid mode combines online learning with clinical training. Contact Medical Global Academy to confirm the clinical training arrangements, applicable fees, and availability for your selected mode." },
    { q: "Does the Fellowship in Echocardiography offer CPD and ACTD certification?", a: "MGA lists CPD and ACTD-aligned certification options across its programmes. Before enrolling, confirm which certificate is available for this fellowship, the relevant issuing or accrediting organisations, and the scope of each credential." },
    { q: "How can I apply for the Fellowship in Echocardiography in India?", a: "Contact Medical Global Academy through the course enquiry option to confirm eligibility, curriculum, fees, study mode, and required documents. Review the confirmed details before submitting your application and payment." },
  ],
  "Fellowship in Hematology": [
    { q: "Who is eligible for the Fellowship in Hematology?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of clinical experience after qualification. The programme is open to eligible doctors practising in India and internationally." },
    { q: "Is the Fellowship in Hematology available online and in hybrid mode?", a: "Yes, the Fellowship in Hematology offers online and hybrid study options. Applicants should confirm the learning format, any in-person requirements and the arrangements for their selected mode before enrolling." },
    { q: "What topics are covered in the Fellowship in Hematology curriculum?", a: "The Fellowship in Hematology focuses on learning related to hematological conditions, including their diagnosis, evaluation and management. For the complete list of curriculum modules and learning outcomes, refer to the latest course curriculum provided by Medical Global Academy." },
    { q: "What certification or accreditation is associated with the Fellowship in Hematology?", a: "The programme information references CPD and ACTD. Before enrolling, applicants should review the applicable certification and accreditation details to understand the certificate provided, the issuing body and the scope of the stated accreditation." },
    { q: "How can I apply for the Fellowship in Hematology at Medical Global Academy?", a: "First, confirm that you meet the eligibility criteria. Then contact Medical Global Academy to check the current fees, duration, available study mode, admission availability and application requirements. Once these details are confirmed, follow the academy’s enrolment process." },
  ],
  "Fellowship in Otology": [
    { q: "How do I apply for the Fellowship in Otology at Medical Global Academy?", a: "Contact Medical Global Academy to request the current application process, admission requirements, required documents and upcoming intake dates." },
    { q: "Can I enroll in the Fellowship in Otology through online or hybrid mode?", a: "Yes. The programme is available in online and hybrid modes. Contact the admissions team to confirm the requirements, delivery format and arrangements for your preferred option." },
    { q: "Does the Fellowship in Otology include CPD and ACTD accreditation?", a: "The programme is stated to include CPD and ACTD accreditation. Request the applicable accreditation and certificate details from Medical Global Academy before registration." },
    { q: "How can I get the current otology fellowship fees?", a: "Contact Medical Global Academy for the latest course fee, payment options and any additional charges applicable to your selected study mode." },
    { q: "How can I confirm eligibility and the next admission intake?", a: "Contact the admissions team to verify accepted qualifications, required documents, upcoming batch dates, application deadlines and the steps needed to complete enrolment." },
  ],
  "Fellowship in Laparoscopy": [
    { q: "Who is eligible for the Fellowship in Laparoscopy?", a: "Doctors must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply." },
    { q: "What is the duration of the Fellowship in Laparoscopy?", a: "The program runs for 12 months and introduces doctors to laparoscopic techniques, patient selection, preoperative assessment, diagnostic laparoscopy, procedural planning, patient safety and postoperative care." },
    { q: "What are the online and hybrid program fees?", a: "The online program costs ₹1,50,000, while the hybrid program costs ₹1,80,000. The ₹50,000 registration fee is included in the total program fee. Contact Medical Global Academy to confirm the applicable payment terms before enrolment." },
    { q: "What does the Laparoscopy Fellowship Course include?", a: "The curriculum covers laparoscopic instruments, operating-room setup, patient assessment, abdominal access, diagnostic laparoscopy, procedural planning, complication awareness and postoperative care. The program also includes case-based learning, mentorship from practising faculty, and CPD-aligned and ACTD-aligned certification upon completion." },
    { q: "How can doctors apply for the Fellowship in Laparoscopy?", a: "Doctors can contact Medical Global Academy to enquire about admission, confirm their eligibility and review the online or hybrid learning options. Applicants should verify the current course requirements and payment terms before proceeding with enrolment." },
  ],
  "Fellowship in Pediatric Critical Care ": [
    { q: "Who can apply for the Fellowship in Paediatric Critical Care?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience can apply. The program is open to doctors practising in India and internationally, subject to the stated eligibility requirements." },
    { q: "How long is the Pediatric Critical Care Fellowship?", a: "The pediatric critical care fellowship runs for 12 months. The program includes self-paced learning, case-based discussions, assessments and clinical workshops featuring pediatric ICU case simulations. Applicants should review the program schedule and delivery format before enrolling." },
    { q: "What are the fees for the online and hybrid programs?", a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in the total program fee. Contact Medical Global Academy to confirm the applicable payment process before registration." },
    { q: "Can international doctors apply for the Pediatric Critical Care Fellowship in India?", a: "Medical Global Academy states that the program is open to doctors practising in India and internationally. Applicants should meet the eligibility requirements and confirm the availability of the selected learning format and any applicable clinical-training arrangements." },
    { q: "What topics are covered in the PICU Fellowship?", a: "The PICU fellowship covers pediatric resuscitation, airway management, mechanical ventilation, respiratory failure, sepsis, shock, hemodynamic monitoring, cardiac and neurological emergencies, acute kidney injury, metabolic disorders, trauma and postoperative critical care. The program also lists faculty mentorship, clinical workshops and certification on completion." },
  ],
  "Fellowship in Dermatopathology ": [
    { q: "What are the eligibility requirements for the Dermatopathology Fellowship?", a: "Applicants should hold an MBBS degree, have valid registration with the NMC or a State Medical Council, and possess at least one year of post-qualification clinical experience. International applicants should confirm their eligibility and applicable registration requirements with Medical Global Academy before applying." },
    { q: "What is the fee for the Dermatopathology Fellowship?", a: "The listed programme fee is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. A registration fee of ₹50,000 is also listed. Applicants should confirm whether the registration fee is included in the programme fee and whether any additional charges apply before enrolment." },
    { q: "Is the Dermatopathology Fellowship available online and in hybrid mode?", a: "Medical Global Academy lists online and hybrid programme options. Applicants should confirm the teaching format, assessment requirements, any in-person attendance, and whether the hybrid option includes a clinical attachment. The location and requirements of any in-person component should be verified before enrolment." },
    { q: "What does the Dermatopathology Fellowship curriculum cover?", a: "The 24-module curriculum includes inflammatory and autoimmune skin diseases, cutaneous infections, melanocytic pathology, skin tumours, and advanced diagnostic techniques. Doctors should review the complete curriculum on the programme page to assess its relevance to their learning objectives and clinical interests." },
    { q: "What certificate or qualification is awarded after completing the Dermatopathology Fellowship?", a: "Applicants should confirm the exact certificate or qualification awarded, the completion requirements, and the accreditation applicable to this specific programme before enrolling. Recognition may vary by country and regulatory body. Completing the programme should not be assumed to confer specialist registration or independent medical licensing." },
  ],
  "Fellowship in Laser Proctology": [
    { q: "Is the Fellowship in Laser Proctology a 12-month course?", a: "Yes. The programme runs for 12 months and covers anorectal care, laser methods, patient care, case learning, and related clinical topics." },
    { q: "Is this programme suitable for doctors who want to learn laser proctology?", a: "Yes. The programme is designed for doctors who want to build their skills in anorectal care and laser-based treatment." },
    { q: "Does the programme include clinical exposure and case learning?", a: "Yes. It includes clinical exposure, case talks, and mentor support. These help doctors connect course learning with clinical cases." },
    { q: "Does the programme offer online classes and study material?", a: "Yes. Doctors can learn through online classes, recorded lectures, and study material. Q&A support is also available during the programme." },
    { q: "Does the Fellowship in Laser Proctology include mentor support?", a: "Yes. The programme includes 1 year of mentor support. Doctors can use this support to discuss course topics and learn from case-based sessions." },
  ],
  "Fellowship in Oncopathology": [
    { q: "Who can apply for the Fellowship in Oncopathology?", a: "The Fellowship in Oncopathology is intended for medical professionals interested in developing their knowledge of cancer pathology and diagnostic oncology. Applicants should contact Medical Global Academy (MGA) to confirm the required medical qualifications, registration and professional experience before applying." },
    { q: "Is the Oncopathology Fellowship available online?", a: "Yes, Medical Global Academy lists the Oncopathology Fellowship as a 12-month online programme with LMS access. The page also describes learning materials and case-based activities. Contact MGA to confirm the current learning schedule and how any practical or clinical activities are delivered." },
    { q: "What topics are covered in the Fellowship in Oncopathology curriculum?", a: "The oncopathology curriculum covers tumour biology, histopathology, immunohistochemistry (IHC), molecular pathology, tumour grading and staging, cancer biomarkers, cancer genomics and precision oncology. It also introduces diagnostic techniques such as PCR, FISH and next-generation sequencing (NGS), alongside tumour-specific pathology and case-based learning." },
    { q: "Does the Fellowship in Oncopathology include CPD and ACTD accreditation?", a: "The programme page lists CPD and ACTD accreditation, along with one year of mentorship. Applicants should confirm the applicable accreditation details, certificate issuer, mentorship arrangements and completion requirements directly with Medical Global Academy before enrolment." },
    { q: "How can I apply for the Fellowship in Oncopathology?", a: "Visit the Medical Global Academy Fellowship in Oncopathology course page and use the enquiry or application option. Contact the admissions team to confirm eligibility, current batch availability, programme fees and enrolment requirements before proceeding." },
  ],
  "Fellowship in Musculoskeletal Ultrasound": [
    { q: "Who is eligible for the Fellowship in Musculoskeletal Ultrasound?", a: "Applicants must hold an MBBS degree or higher medical qualification, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may apply if they meet these requirements." },
    { q: "Can international doctors apply for the MSK ultrasound fellowship?", a: "Yes. Eligible doctors practising internationally may apply. Contact Medical Global Academy to confirm which registration documents and additional application requirements apply to your country." },
    { q: "How long is the MSK ultrasound fellowship?", a: "The Fellowship in Musculoskeletal Ultrasound is a 12-month programme. Review the course schedule and study requirements before enrolling." },
    { q: "Is the Fellowship in Musculoskeletal Ultrasound available online?", a: "The programme offers online and hybrid learning modes. Contact Medical Global Academy to confirm the delivery format, any required in-person sessions and the arrangements available for your location." },
    { q: "What accreditation does the MSK ultrasound fellowship offer?", a: "The programme lists CPD and ACTD accreditation. Review the official course documentation to confirm the certificate issued and the scope of each accreditation. Contact Medical Global Academy if you need clarification before applying." },
  ],
  "Fellowship in Family Medicine": [
    { q: "Who is eligible for the Fellowship in Family Medicine?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. International applicants should confirm the registration and admission requirements applicable to their qualifications and country of practice." },
    { q: "What does the 12-month Family Medicine Fellowship cover?", a: "The curriculum includes advanced diagnostic skills, chronic disease management, paediatric and geriatric care, women’s health, emergency management, preventive medicine and evidence-based medicine. The programme also features self-paced learning and clinical workshops using real-life primary care case simulations. Contact the academy for the complete curriculum and assessment details." },
    { q: "Is the Family Medicine Fellowship available online?", a: "The programme offers online learning and hybrid modules. Applicants should confirm the schedule, in-person attendance requirements and arrangements for clinical workshops or practical training with Medical Global Academy before enrolling." },
    { q: "Can international doctors apply for the Family Medicine Fellowship in India?", a: "The programme is open to eligible doctors practising in India and internationally. Applicants outside India should confirm whether their medical qualifications, professional registration and location meet the programme’s admission requirements." },
    { q: "What CPD and ACTD accreditation does the programme offer?", a: "Applicants should review the official accreditation documentation to verify the accrediting bodies, the approval applicable to this specific programme and the scope of recognition. Contact Medical Global Academy for confirmation before enrolling." },
  ],
  "Fellowship in Thoracic Surgery ": [
    { q: "What are the eligibility requirements for the Fellowship in Thoracic Surgery?", a: "Applicants must have an MBBS degree or a higher medical qualification, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Contact Medical Global Academy to confirm your eligibility and required application documents before applying." },
    { q: "How do I apply for the Fellowship in Thoracic Surgery?", a: "To enquire about admission, contact Medical Global Academy and request the current application process, available batch dates, required documents and enrolment steps. Confirm that your preferred batch is accepting applications before proceeding." },
    { q: "What is the fee for the Fellowship in Thoracic Surgery?", a: "Contact Medical Global Academy for the current fellowship fee, payment terms and any additional charges. Confirm the total payable amount before enrolment, as fees and payment conditions may change." },
    { q: "Can I enroll in the online or hybrid Fellowship in Thoracic Surgery?", a: "Medical Global Academy lists online and hybrid learning options for this fellowship. Before enrolling, confirm which mode is available for your batch and whether clinical attachment, in-person attendance or other practical requirements apply." },
    { q: "Which certificate will I receive after completing the Fellowship in Thoracic Surgery?", a: "Before enrolling, ask Medical Global Academy to confirm the certificate awarded, the issuing organisation and the applicable CPD or ACTD credentials. Verify the certificate details and its relevance to your professional requirements before making an admission decision." },
  ],
  "Fellowship in Pediatric Echocardiography": [
    { q: "Who can apply for the Fellowship in Pediatric Echocardiography?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of clinical experience after qualification can apply. The programme welcomes eligible doctors from India and abroad. Contact the admissions team to confirm your eligibility before applying." },
    { q: "What does the Pediatric Echocardiography Course cover?", a: "The course covers pediatric cardiovascular anatomy, advanced echocardiography and Doppler techniques, congenital and acquired heart disease, heart failure, neonatal and pediatric cardiac care, and pulmonary hypertension. It also includes cardiac imaging topics related to pediatric surgery and interventions." },
    { q: "How long is the fellowship, and what learning formats are available?", a: "The fellowship runs for 12 months. Doctors can choose the available online or hybrid format and access self-paced modules, clinical workshops, case studies, and faculty guidance. Contact admissions to confirm any in-person clinical training requirements." },
    { q: "What accreditation does the fellowship offer?", a: "The programme lists CPD and ACTD accreditation. Before enrolling, ask Medical Global Academy to confirm the accrediting organisations, the exact certificate or credential awarded, and the requirements for successful completion." },
    { q: "How can I apply for the Fellowship in Pediatric Echocardiography?", a: "Contact Medical Global Academy’s admissions team to request the latest course brochure, fees, application steps, and required documents. Review the eligibility criteria and learning format, and confirm the programme details before submitting your application." },
  ],
  "Pediatric Dermatology Fellowship": [
    { q: "What are the eligibility criteria for the Pediatric Dermatology Fellowship?", a: "Applicants must hold an MBBS degree with valid National Medical Commission (NMC) or State Medical Council registration and have at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally, subject to MGA’s admission requirements." },
    { q: "What is the duration of the Pediatric Dermatology Fellowship?", a: "The Pediatric Dermatology Fellowship is a 12-month training program. It offers flexible, self-paced learning through online and hybrid modules. Applicants should confirm the programme schedule and any in-person attendance requirements with MGA before enrolling." },
    { q: "What are the fees for the online and hybrid Pediatric Dermatology Fellowship?", a: "The total online program cost is ₹1,50,000, while the total hybrid program cost is ₹1,80,000. The listed registration fee is ₹50,000. Contact MGA to confirm whether the registration fee is included in the total program cost or payable separately." },
    { q: "What training components are included in the Pediatric Dermatology Fellowship?", a: "The program includes a curriculum covering pediatric skin disorders, workshops featuring pediatric skin case simulations, and learning from pediatric dermatologists and child skin care experts. Clinical training opportunities are listed through partner hospitals and dermatology centers; confirm the available arrangements and included components with MGA." },
    { q: "What accreditation or certification is offered with the Pediatric Dermatology Fellowship?", a: "MGA lists CPD and ACTD in the program’s accreditation details. Applicants should confirm the relevant accrediting organisations, certificate issuer, and completion requirements with MGA before enrolling." },
  ],
  "Fellowship in Pediatric Dentistry": [
    { q: "What are the eligibility requirements for the Fellowship in Pediatric Dentistry?", a: "The programme is intended for BDS-qualified dental professionals. Applicants should contact Medical Global Academy to confirm accepted qualifications, applicable dental council registration, any minimum clinical experience requirement, and the documents needed for admission." },
    { q: "What is the duration of the Pediatric Dentistry Fellowship?", a: "The Fellowship in Pediatric Dentistry is a 12-month programme. Its curriculum covers pediatric dental diagnosis and treatment planning, preventive and interceptive orthodontics, restorative dentistry, oral surgery and trauma, dental emergencies, radiology, and special care dentistry. Contact admissions to confirm the current schedule and completion requirements." },
    { q: "What is the fee for the Fellowship in Pediatric Dentistry?", a: "The Fellowship in Pediatric Dentistry at Medical Global Academy has a registration fee of ₹50,000. The total programme cost is ₹1,80,000 for the hybrid option and ₹1,50,000 for the online option. Applicants are advised to contact the admissions team to confirm whether the registration fee is included in the total programme cost or payable separately, along with the available payment schedule and any additional charges." },
    { q: "Does the Pediatric Dentistry Fellowship offer online and hybrid learning?", a: "Yes. The programme lists online and hybrid learning options with self-paced modules and case-based clinical workshops. Clinical training opportunities through dental hospitals and children’s clinics are also highlighted. Confirm the practical training arrangements, location, supervision, attendance requirements, and differences between the online and hybrid options before enrolling." },
    { q: "What certification is offered after completing the Fellowship in Pediatric Dentistry?", a: "The programme highlights CPD-aligned and ACTD-aligned certification. Applicants should request confirmation of the certificate issuer, completion requirements, and the documented status of each alignment before enrolment. These descriptions should not be interpreted as automatic specialist recognition or equivalence to a recognised postgraduate dental qualification." },
  ],
  "Fellowship in Head & Neck Surgery": [
    { q: "Am I eligible to enroll in the Fellowship in Head and Neck Surgery?", a: "Applicants need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and the documents required for admission." },
    { q: "What is the total fee for the online and hybrid Head and Neck Surgery Fellowship?", a: "The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. A registration fee of ₹50,000 is also listed. Before enrolling, confirm with Medical Global Academy whether this registration fee is included in or payable separately from the total cost, along with the payment schedule and any additional charges." },
    { q: "How can I apply for admission to the Head and Neck Surgery Fellowship?", a: "Contact Medical Global Academy to enquire about current admissions, eligibility verification, required documents and enrolment steps. Prospective applicants should confirm the next available intake and complete the academy’s application requirements before paying the registration fee." },
    { q: "Should I choose the online or hybrid Fellowship in Head and Neck Surgery?", a: "The online option has a listed total cost of ₹1,50,000, while the hybrid option costs ₹1,80,000. If practical learning is important to you, confirm which workshops, clinical training sessions and hospital-based activities are included in each format. Choose the option that matches your learning needs, schedule and confirmed programme requirements." },
    { q: "What certification will I receive after completing the Fellowship in Head and Neck Surgery?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolment, ask Medical Global Academy to confirm the certificate issuer, exact designation, completion requirements and applicable recognition so you can assess whether the certification meets your professional needs." },
  ],
  "Fellowship in Hospital Management": [
    { q: "Who is eligible for the Fellowship in Hospital Management?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of clinical experience after qualification can apply. The programme is open to doctors practising in India and internationally." },
    { q: "What is the duration of the Fellowship in Hospital Management?", a: "The programme runs for 12 months. It covers hospital operations, finance, staff management, quality assurance, patient safety, and other key areas of hospital administration." },
    { q: "What is the fee for the Fellowship in Hospital Management?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the stated total fee. Contact Medical Global Academy to confirm the current fee structure before applying." },
    { q: "Is the Fellowship in Hospital Management available online?", a: "Yes, online and hybrid options are listed for the programme. Contact Medical Global Academy to confirm the learning format, schedule, and details of the option you prefer." },
    { q: "What certification and mentorship does the programme offer?", a: "The programme includes mentorship from practising faculty, CPD-aligned and ACTD-aligned certification, and a certificate on completion. Contact Medical Global Academy to confirm the applicable certification terms and completion requirements." },
  ],
  "Fellowship in Pediatric Endocrinology": [
    { q: "What is the duration of the Fellowship in Paediatric Endocrinology?", a: "Medical Global Academy offers a 12-month Fellowship in Paediatric Endocrinology. The programme includes a comprehensive curriculum, clinical workshops with real case studies, and online or hybrid study options. Contact the admissions team for the current schedule and completion requirements." },
    { q: "What are the eligibility criteria for the Paediatric Endocrinology Fellowship?", a: "Applicants need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme welcomes eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and required documents before applying." },
    { q: "What are the fees for the Pediatric Endocrinology Fellowship?", a: "The listed fee for the online programme is ₹1,50,000, while the hybrid programme costs ₹1,80,000. Medical Global Academy also lists a registration fee of ₹50,000. Contact the admissions team to confirm the total payable amount, payment schedule and whether the registration fee is additional to the programme fee." },
    { q: "Can doctors choose an online or hybrid Paediatric Endocrinology Fellowship?", a: "Yes. The programme offers online and hybrid study options. The online option supports self-paced learning, while the hybrid option combines online modules with clinical training. Contact Medical Global Academy to confirm the clinical training schedule, hospital arrangements and attendance requirements for each option." },
    { q: "What certification does the Paediatric Endocrinology Fellowship offer?", a: "Medical Global Academy lists CPD-aligned and ACTD-aligned certification for the programme. Before enrolling, ask the admissions team to confirm the certificate issuer, assessment requirements and the exact professional recognition associated with the certification." },
  ],
  "Fellowship in Orthopedic Oncology ": [
    { q: "Who can apply for the Orthopedic Oncology Fellowship?", a: "Applicants need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The program is open to eligible doctors in India and internationally." },
    { q: "What is the fee for the online and hybrid programs?", a: "The registration fee is ₹50,000. The listed total cost is ₹1,50,000 for online learning and ₹1,80,000 for the hybrid program. Contact Medical Global Academy to confirm whether the registration fee is included in these totals and to check the payment terms." },
    { q: "How long does the fellowship program take to complete?", a: "The Orthopedic Oncology Fellowship runs for 12 months and includes 17 modules. The curriculum covers imaging, tumor resection, soft-tissue tumors, pediatric orthopedic oncology, metastatic bone disease, pathology, reconstruction, rehabilitation and systemic therapy." },
    { q: "Can I choose between online and hybrid learning?", a: "Yes. Both online and hybrid options are listed. The program highlights self-paced online learning, clinical workshops and real case studies. Contact Medical Global Academy to confirm the in-person requirements and clinical-training arrangements for each format." },
    { q: "How do I apply for the fellowship?", a: "Contact Medical Global Academy for current admission instructions, registration requirements and batch availability. Before enrolling, confirm your eligibility, fee inclusions, preferred learning format and certification details. The program lists CPD-aligned and ACTD-aligned certification options." },
  ],
  "Fellowship in Maxillofacial Radiology": [
    { q: "Who can join this maxillofacial radiology fellowship?", a: "The programme is designed for dental professionals who want to build skills in maxillofacial imaging, CBCT, scan review and diagnostic reporting." },
    { q: "How long is the maxillofacial radiology programme?", a: "The programme runs for 12 months and includes online learning, clinical case discussions, study resources and expert guidance." },
    { q: "Does the course include CBCT imaging and reporting?", a: "Yes. You will learn CBCT imaging, scan review, reporting, image quality and artifact management, along with other key imaging methods." },
    { q: "Will I learn implant and TMJ imaging in this course?", a: "Yes. The programme covers CBCT-based implant planning, TMJ imaging, airway and sinus checks, and other dental and maxillofacial imaging areas." },
    { q: "Which areas can I build skills in after this fellowship?", a: "The programme can help you build skills in CBCT reporting, dental imaging, implant planning, digital dentistry, teaching and clinical research." },
  ],
  "Fellowship in Robotic Gynaecology": [
    { q: "What does the Fellowship in Robotic Gynecologic Surgery cover?", a: "MGA’s Fellowship in Robotic Gynecologic Surgery covers minimally invasive robotic-assisted surgical techniques for gynecologists. It focuses on procedures such as hysterectomy, myomectomy and endometriosis treatment, using modern robotic systems." },
    { q: "Can gynecologists apply for the Fellowship in Robotic Gynecologic Surgery with an MBBS degree?", a: "Yes, if you meet the eligibility. Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "How is the Fellowship in Robotic Gynecologic Surgery taught?", a: "The Fellowship in Robotic Gynecologic Surgery follows a structured curriculum that combines didactic instruction, simulation-based learning and case-based discussions. The focus is on building technical knowledge for complex gynecologic surgeries." },
    { q: "How long is the Fellowship in Robotic Gynecologic Surgery, and is it online?", a: "The Fellowship in Robotic Gynecologic Surgery runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the Fellowship in Robotic Gynecologic Surgery at MGA?", a: "The Fellowship in Robotic Gynecologic Surgery is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the Fellowship in Robotic Gynecologic Surgery?", a: "Yes. After you complete the 12-month Fellowship in Robotic Gynecologic Surgery, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],
  "Fellowship in Endourology": [
    { q: "Who is eligible for the Endourology Fellowship?", a: "Applicants need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally, subject to the stated eligibility criteria." },
    { q: "What topics are covered in the Endourology Fellowship course?", a: "The visible curriculum includes ureteroscopy and laser lithotripsy, percutaneous nephrolithotomy (PCNL), endoscopic management of benign prostatic hyperplasia (BPH), advanced endourologic procedures, functional urology, robotic surgery, research and innovation, and pediatric endourology. The curriculum also includes an introductory module on endourology." },
    { q: "What is the fee for the Endourology Fellowship?", a: "The online programme costs ₹1,50,000, while the hybrid programme costs ₹1,80,000. The registration fee is ₹50,000. Contact Medical Global Academy to confirm the payment schedule and whether the registration fee is included in the total programme cost." },
    { q: "Does the Fellowship in Endourology include clinical exposure?", a: "The programme highlights surgical practice with live cases and clinical exposure through hospital partnerships. Contact MGA to confirm the availability, location, supervision, and structure of clinical training for your chosen programme format before enrolment." },
    { q: "How long is the Endourology Fellowship, and what certification does it offer?", a: "The fellowship runs for 12 months and offers CPD-aligned and ACTD-aligned certification. Contact MGA to verify the exact certificate details, upcoming batch dates, and admission requirements before applying." },
  ],
  "Fellowship in Pediatric Robotic Surgery ": [
    { q: "Who is eligible for the Fellowship in Pediatric Robotic Surgery?", a: "Doctors must hold an MBBS degree, have valid NMC or State Medical Council registration, and possess at least one year of post-qualification clinical experience. The program is open to doctors practising in India and internationally, subject to the academy’s admission requirements." },
    { q: "What is the duration and curriculum of the Pediatric Robotic Surgery Fellowship?", a: "The Fellowship in Pediatric Robotic Surgery is a 12-month program featuring 24 modules. The curriculum covers robotic platforms, operating-room integration, simulation-based training, pediatric surgical anatomy, port planning and advanced pediatric robotic surgery applications across multiple specialties." },
    { q: "Does the Pediatric Robotic Surgery Fellowship include clinical training?", a: "Yes. The program includes clinical training involving pediatric robotic surgery cases, alongside flexible, self-paced learning through online and hybrid modules. Applicants should contact Medical Global Academy for details about the clinical training format, practical exposure and training arrangements." },
    { q: "Is the Fellowship in Pediatric Robotic Surgery CPD- and ACTD-accredited?", a: "The program offers CPD-accredited and ACTD-accredited certification. Applicants can contact Medical Global Academy to confirm the certificate details, issuing organization and applicable completion requirements before enrolling." },
    { q: "How can doctors apply for the Pediatric Robotic Surgery Fellowship?", a: "Eligible doctors can contact Medical Global Academy through its official website to request admission details, current course fees, application requirements and available intakes. Applicants should review the eligibility criteria, 12-month program structure, clinical training arrangements and certification details before applying." },
  ],
  "Fellowship in Laparoscopic Hernia Surgery": [
    { q: "Who is eligible for the Fellowship in Laparoscopic Hernia Surgery?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience meet the stated eligibility criteria. The programme is open to doctors practising in India and internationally. Applicants should confirm the current admission requirements with Medical Global Academy before applying." },
    { q: "What is the duration and learning format of the fellowship?", a: "The Fellowship in Laparoscopic Hernia Surgery is a 12-month programme featuring flexible, self-paced learning through online and hybrid modules. It also highlights clinical workshops and real patient case studies. Contact Medical Global Academy to confirm the current schedule, attendance requirements and available training format." },
    { q: "What does the laparoscopic hernia surgery curriculum cover?", a: "The listed 20-module curriculum includes surgical anatomy and radiology, groin hernia repair, ventral hernia repair, advanced procedures, mesh technology, surgical simulation, complication prevention and emerging technologies. As some modules are marked as locked in the course listing, confirm module access and the complete curriculum with Medical Global Academy before enrolment." },
    { q: "Does the fellowship include clinical workshops and hospital-based training?", a: "The programme highlights clinical workshops, real patient case studies and clinical training partnerships with surgical centres and hospitals. The exact practical training opportunities, participating centres, supervision arrangements and eligibility for clinical activities should be confirmed directly with Medical Global Academy." },
    { q: "What certification is offered, and how can I confirm fees and admission details?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolling, ask Medical Global Academy to confirm the certificate issuer, assessment and completion requirements, applicable recognition or accreditation details, current fees and admission process. These details should be verified directly rather than assumed from the certification labels." },
  ],
  "Fellowship in Pediatric Neurology ": [
    { q: "Who is eligible for the Fellowship in Pediatric Neurology?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The programme welcomes doctors practising in India and internationally, subject to the published eligibility criteria." },
    { q: "What is the duration of the Pediatric Neurology Fellowship?", a: "The programme duration is 12 months. Prospective applicants should review the programme schedule and confirm the expected study commitment with Medical Global Academy before enrolling." },
    { q: "What topics are covered in the Pediatric Neurology Fellowship curriculum?", a: "The 24-module curriculum lists topics including neurodevelopment, pediatric neurogenetics, epilepsy, EEG, neonatal neurology, neuromuscular disorders, neuroimaging, neuroimmunology, neurocritical care, neurorehabilitation and AI in pediatric neurology. Confirm which modules are accessible at enrolment, as some modules are marked as locked in the current course listing." },
    { q: "Does the fellowship offer online learning and clinical training?", a: "The programme describes flexible, self-paced learning through online and hybrid modules, clinical workshops using real case studies, and clinical training partnerships with pediatric hospitals and neuro centres. Contact the academy to confirm the available format, clinical placement arrangements and any in-person attendance requirements." },
    { q: "What certification is offered after the Pediatric Neurology Fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certifications. Before enrolling, ask Medical Global Academy to confirm the certificate issued, the issuing organisation, completion requirements and the precise scope of any recognition or accreditation associated with the certification." },
  ],
  "Fellowship in Addiction Medicine": [
    { q: "Who is eligible for the Fellowship in Addiction Medicine?", a: "Applicants must have an MBBS degree, valid registration with the NMC or a State Medical Council, and at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally. Contact Medical Global Academy to confirm any additional admission requirements." },
    { q: "What are the fees for the Addiction Medicine Fellowship?", a: "The listed total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. A ₹50,000 registration fee is also listed. Confirm whether this registration fee is included in the total, along with the current payment schedule and any additional charges, before registering." },
    { q: "What is the difference between the online and hybrid programme formats?", a: "The academy lists online and hybrid options. Before selecting a format, confirm the teaching schedule, attendance requirements, practical components, and whether clinical rotation or in-person training is required. Ask the academy which components are available in your chosen format and location." },
    { q: "Which modules are included in the Fellowship in Addiction Medicine?", a: "The listed 14-module curriculum covers addiction assessment and diagnosis, pharmacological and psychosocial interventions, integrated care, special populations, research, professional development, neuroscience, harm reduction, and other addiction medicine topics. Clinical rotation and a capstone project are also listed. Confirm module access and completion requirements with the academy, as some modules are marked locked on the programme page." },
    { q: "What certification and clinical training does the programme provide?", a: "The programme describes its certification as CPD-aligned and ACTD-aligned and highlights training partnerships with de-addiction centres and rehabilitation clinics. Before enrolling, confirm the exact certificate title, the organisations responsible for the stated alignment, completion criteria, and whether clinical placements are available for your chosen format." },
  ],
  "Fellowship in Molecular Pathology ": [
    { q: "Who is eligible for the Molecular Pathology Fellowship?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and possess at least one year of post-qualification clinical experience. Eligible doctors in India and internationally can enquire about admission." },
    { q: "What is the duration of the Molecular Pathology Fellowship?", a: "The Molecular Pathology Fellowship at Medical Global Academy is a 12-month programme. Candidates should review the programme schedule and completion requirements before enrolment." },
    { q: "What topics are covered in the Molecular Pathology Fellowship?", a: "The listed curriculum covers advanced molecular biology, human genomics, molecular genetics, molecular diagnostic technologies, next-generation sequencing (NGS), molecular oncology, infectious disease diagnostics, cytogenomics, epigenetics, bioinformatics, variant interpretation, molecular biomarkers, precision therapeutics and laboratory quality management. Candidates should review the modules available to them as part of the programme." },
    { q: "What learning formats are available for the Molecular Pathology Fellowship?", a: "The programme offers online, hybrid and self-paced learning options. Applicants can contact Medical Global Academy to identify the format best suited to their professional commitments and understand the applicable schedule and learning requirements." },
    { q: "What certification does the Molecular Pathology Fellowship offer?", a: "The programme offers certification described as CPD-aligned and ACTD-aligned. Prospective applicants can contact Medical Global Academy for details about the certificate, completion criteria and applicable recognition." },
  ],
  "Fellowship in Embryology": [
    { q: "Who is eligible for the Fellowship in Embryology?", a: "The Fellowship in Embryology at Medical Global Academy is open to doctors with an MBBS degree, valid National Medical Commission (NMC) or State Medical Council registration, and at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply, subject to the programme’s admission requirements." },
    { q: "What is the total fee for the Fellowship in Embryology?", a: "The registration fee is ₹50,000. The total programme fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. Contact Medical Global Academy to confirm the current payment schedule and whether any additional charges apply." },
    { q: "How long is the Fellowship in Embryology, and what does the curriculum cover?", a: "The Fellowship in Embryology is a 12-month programme comprising 12 modules. Topics include fundamentals of embryology, assisted reproductive technology (ART), reproductive genetics and genomics, cryobiology and cryopreservation, reproductive endocrinology, male infertility, and advanced micromanipulation techniques. Confirm the complete curriculum and module-access arrangements with the academy." },
    { q: "Does the Fellowship in Embryology include practical laboratory training?", a: "The programme highlights laboratory practice, case-based learning, expert mentorship and clinical exposure through partner fertility centres. The availability and format of these components may depend on the selected study mode and programme arrangements. Contact Medical Global Academy to confirm the practical training schedule and clinical exposure included in the online or hybrid option." },
    { q: "What certification is offered with the Fellowship in Embryology?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolling, applicants should confirm the certificate issuer, exact certificate wording, applicable alignment or accreditation details, and requirements for certificate completion with Medical Global Academy." },
  ],
  "Fellowship in Thoracic Oncology ": [
    { q: "Who is eligible for the Fellowship in Thoracic Oncology?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about eligibility. International applicants should confirm the applicable registration and admission requirements with Medical Global Academy before applying." },
    { q: "What is the duration and curriculum of the Thoracic Oncology Fellowship?", a: "The program runs for 12 months and comprises 11 modules. The curriculum covers diagnostic evaluation, treatment modalities, precision medicine, immuno-oncology, thoracic imaging, multidisciplinary tumour boards, surgical innovations, radiation oncology, clinical trials and artificial intelligence in oncology." },
    { q: "What are the online and hybrid fellowship fees?", a: "The listed total program cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in the total program cost, the payment schedule and any additional charges before enrolment." },
    { q: "What certification does the Fellowship in Thoracic Oncology offer?", a: "The program lists CPD-aligned and ACTD-aligned certification. Applicants should confirm the certification requirements, issuing organisations and applicable recognition details directly with Medical Global Academy before enrolling. Certification alignment should not be interpreted as a guarantee of statutory recognition, specialist licensing or equivalence to a formal postgraduate qualification." },
    { q: "Does the Thoracic Oncology Fellowship include clinical training?", a: "The program highlights clinical workshops involving lung and chest cancer cases, case-based learning and clinical training in collaboration with cancer hospitals and thoracic oncology centres. The availability of practical training, participating hospitals, clinical placement arrangements and hands-on experience should be confirmed with Medical Global Academy before enrolment." },
  ],
  "Fellowship in Cardiac Surgery": [
    { q: "Who is eligible to apply for the Fellowship in Cardiac Surgery?", a: "The published eligibility criteria include an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. International applicants should contact Medical Global Academy to confirm whether their qualifications and professional registration meet the programme’s admission requirements." },
    { q: "Is the Fellowship in Cardiac Surgery available online and in a hybrid format?", a: "Medical Global Academy lists online and hybrid learning options. Applicants should confirm the teaching schedule, clinical workshops, practical learning components and any in-person attendance requirements before selecting a format. The availability of supervised clinical training or hospital placements should be confirmed directly with the academy." },
    { q: "What are the fees for the online and hybrid cardiac surgery fellowship?", a: "The listed programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option, with a stated registration fee of ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in these totals, the payment schedule and any additional charges." },
    { q: "What does the cardiac surgery fellowship curriculum cover?", a: "The 24-module curriculum covers CABG, valve and aortic surgery, cardiac imaging, structural heart interventions, heart failure, ECMO, congenital cardiac surgery, minimally invasive and robotic techniques, cardiac critical care, simulation and research. Confirm module availability and access restrictions before enrolling, particularly for locked content." },
    { q: "What certification does the Fellowship in Cardiac Surgery provide?", a: "The programme describes its certification as CPD-aligned and ACTD-aligned. Before enrolling, ask Medical Global Academy to confirm the issuing body, certification terms and applicable recognition. If you intend to use the certificate internationally, verify its acceptability with your employer, institution or relevant regulator." },
  ],
  "Fellowship in Oral Oncology": [
    { q: "What are the eligibility criteria for the Oral Oncology Fellowship?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally." },
    { q: "What are the fees for the Oral Oncology Fellowship?", a: "The listed online programme cost is ₹1,50,000, while the hybrid programme cost is ₹1,80,000. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in either programme cost, along with the payment schedule and any additional charges." },
    { q: "What is the duration of the Oral Oncology Fellowship?", a: "The Oral Oncology Fellowship is a 12-month programme comprising 24 modules. The curriculum covers oral cancer prevention and early detection, diagnostics, oncologic surgery, reconstruction, radiotherapy, systemic therapy and multidisciplinary care." },
    { q: "Is the Oral Oncology Fellowship available online and in a hybrid format?", a: "Yes. Medical Global Academy lists online and hybrid formats. The online programme costs ₹1,50,000, and the hybrid programme costs ₹1,80,000. Contact the academy to confirm the teaching schedule, in-person requirements and clinical exposure arrangements for your chosen format." },
    { q: "What certification is offered with the Oral Oncology Fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolling, confirm the certificate issuer, completion requirements and applicable certification terms with Medical Global Academy." },
  ],
  "Fellowship in Neonatal Surgery": [
    { q: "Who is eligible to enroll in the Neonatal Surgery Fellowship?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and possess at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally." },
    { q: "What is the total fee for the Neonatal Surgery Fellowship program?", a: "The total listed fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in the total program cost and to clarify the payment schedule." },
    { q: "Which learning formats are available for the fellowship?", a: "The program is available in online and hybrid formats. Applicants can contact Medical Global Academy to confirm the delivery schedule, any in-person requirements, and the learning arrangements for their selected format." },
    { q: "Which clinical topics are covered in the Neonatal Surgery Fellowship curriculum?", a: "The curriculum covers congenital gastrointestinal anomalies, neonatal intestinal obstruction, oesophageal atresia, tracheoesophageal fistula, diaphragmatic hernia, abdominal wall defects, anorectal malformations, and selected neonatal urological and thoracic conditions. It also includes preoperative stabilisation, perioperative care, postoperative monitoring, and initial management principles for neonatal surgical emergencies." },
    { q: "Does the fellowship include faculty mentorship and certification?", a: "Yes. The program lists mentorship from practising faculty, CPD-aligned certification, ACTD-aligned certification, and a certificate on completion. Applicants should confirm the certification terms and completion requirements with Medical Global Academy before enrolment." },
  ],
  "Fellowship in Pediatric Genetics ": [
    { q: "Who is eligible for the Fellowship in Pediatric Genetics and Metabolism?", a: "Doctors must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally, subject to these eligibility requirements." },
    { q: "What topics are covered in this pediatric genetics fellowship?", a: "The 24-module curriculum covers genomic medicine, clinical genetic assessment, diagnostic testing, variant interpretation, genetic counselling, newborn screening, and inborn errors of metabolism. It also includes inherited metabolic disorders, genetic syndromes, neurometabolic conditions, precision therapies, and complex pediatric cases." },
    { q: "What are the online and hybrid programme fees?", a: "The online programme fee is ₹1,50,000, and the hybrid programme fee is ₹1,80,000. The registration fee is ₹50,000. Contact Medical Global Academy to confirm the payment schedule, whether the registration fee is included in the total, and any additional charges." },
    { q: "How is the fellowship delivered, and does it include clinical training?", a: "The fellowship offers online and hybrid formats with flexible learning modules for working doctors. The exact clinical exposure, hospital arrangements, and practical components depend on the selected programme format. Request written confirmation of the clinical-training arrangements before enrolling." },
    { q: "What certification is offered after completing the fellowship?", a: "The programme offers CPD-aligned and ACTD-aligned certifications. Before enrolling, confirm the certificate issuer, completion requirements, and applicable recognition directly with Medical Global Academy. These certifications should not be presented as equivalent to an MD, DM, or other recognised postgraduate medical qualification." },
  ],
  "Fellowship in Clinical Nutrition": [
    { q: "Who can apply for the Fellowship in Clinical Nutrition?", a: "Doctors with an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience can apply. The program welcomes eligible doctors practising in India and internationally." },
    { q: "What topics does the clinical nutrition fellowship cover?", a: "The curriculum covers nutritional assessment, therapeutic diet planning, nutrition management for diabetes, obesity and cardiovascular conditions, and nutrition considerations in gastrointestinal, renal and liver diseases. It also includes nutritional deficiencies, enteral and parenteral nutrition, hospital and critical care nutrition, life-stage nutritional needs, patient counselling and dietary education." },
    { q: "How long is the program, and which study formats are available?", a: "The program runs for 12 months. Doctors can choose the online or hybrid format according to their learning preferences and professional commitments. Contact Medical Global Academy for details about the available learning arrangements." },
    { q: "What is the fee for the online and hybrid programs?", a: "The online program costs ₹1,50,000, and the hybrid program costs ₹1,80,000. The stated ₹50,000 registration fee is included in the total program fee. Confirm the applicable fee and payment terms with Medical Global Academy before enrolling." },
    { q: "What certification and faculty support does the program offer?", a: "The program includes mentorship from practising faculty, CPD-aligned and ACTD-aligned certification, and a certificate on completion. Contact Medical Global Academy to confirm the certification requirements and completion criteria before enrolment." },
  ],
  "Fellowship in TAVI ": [
    { q: "Who is eligible for the Fellowship in Transcatheter Aortic Valve Implantation?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy if you need to confirm your eligibility before applying." },
    { q: "What is the duration and curriculum of the TAVI fellowship?", a: "The TAVI fellowship is a 12-month programme with 16 curriculum modules. Topics include patient selection, multimodality imaging, valve and device knowledge, vascular access, TAVI deployment, complication management and post-procedure care. The curriculum also lists structural heart team practice, simulation labs, quality and outcomes, and other advanced topics. Confirm module access and delivery details with the academy." },
    { q: "What are the fees for the TAVI fellowship?", a: "The listed total cost is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether this registration fee is included in the total programme cost, along with the current payment terms, before enrolling." },
    { q: "Does the TAVI fellowship include clinical training and case simulations?", a: "The programme highlights clinical workshops, TAVI case simulations and online or hybrid learning. It also describes clinical training partnerships with cardiac centres and TAVI programmes. The availability and format of clinical-centre activities may depend on the programme option and arrangements, so confirm the specific training components with Medical Global Academy before applying." },
    { q: "What certification does the TAVI fellowship offer, and how can I apply?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before applying, confirm the applicable certification requirements and issuing arrangements with Medical Global Academy. To begin the admission process, review the eligibility criteria and contact the academy through its official enquiry or application channel for current instructions." },
  ],
  "Fellowship in GI Surgery": [
    { q: "Who is eligible for the Fellowship in Gastrointestinal (GI) Surgery?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply. Contact Medical Global Academy to confirm the required documents and any additional admission conditions." },
    { q: "What is the duration and format of the GI Surgery Fellowship?", a: "The Fellowship in Gastrointestinal (GI) Surgery runs for 12 months and offers self-paced online and hybrid learning options. The programme includes clinical workshops featuring gastrointestinal case simulations. Clinical training availability may vary by format and programme arrangements, so confirm the details with the admissions team before registering." },
    { q: "What are the fees for the Fellowship in Gastrointestinal (GI) Surgery?", a: "The listed total programme cost is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The registration fee is ₹50,000. The available fee details do not establish whether the registration fee is included in these totals. Please confirm the exact amount payable, payment schedule and any additional charges with Medical Global Academy before making payment." },
    { q: "What does the GI Surgery Fellowship curriculum cover?", a: "The 18-module curriculum includes foundations of GI surgery, upper GI surgery, hepatopancreatobiliary (HPB) surgery, colorectal surgery, minimally invasive and robotic GI surgery, emergency surgery, transplant and advanced HPB surgery, and GI endoscopy. Other modules cover pediatric GI surgery, nutrition, complex abdominal conditions, surgical technology, revisional surgery and career development. Review the official curriculum to confirm module availability and access requirements." },
    { q: "What clinical training and certification are offered?", a: "The programme describes clinical workshops using GI case simulations, training partnerships with GI surgery centres and hospitals, and CPD-aligned and ACTD-aligned certification. Before enrolment, confirm the clinical training arrangements available for your chosen format, the certification issuer, assessment requirements and completion criteria. Certification alignment alone does not guarantee specialist registration, surgical privileges or independent practice rights." },
  ],
  "Fellowship in Endoscopic Spine Surgery": [
    { q: "What are the eligibility requirements for the Endoscopic Spine Surgery Fellowship?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may apply, subject to verification of their qualifications and eligibility." },
    { q: "What does the Fellowship in Endoscopic Spine Surgery cover?", a: "The 12-month programme includes 24 modules covering endoscopic spinal anatomy and imaging, lumbar approaches, biportal techniques, cervical and thoracic procedures, decompression, fusion, complication management, patient safety, emerging technologies and rehabilitation. Confirm module access and practical training arrangements with Medical Global Academy before enrolment." },
    { q: "What are the Endoscopic Spine Surgery Fellowship fees in India?", a: "The registration fee is ₹50,000. The stated total programme cost is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. Ask Medical Global Academy to confirm whether the registration fee is included in these totals, along with the payment schedule and any additional charges." },
    { q: "What is included in the endoscopic spine fellowship online and hybrid formats?", a: "The online format includes self-paced learning resources and online educational activities. The hybrid format follows a different delivery structure. Before choosing, confirm its in-person components, schedule, clinical training arrangements and any attendance requirements with Medical Global Academy." },
    { q: "What certification is offered with the spine endoscopy fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolment, confirm the exact certificate awarded, issuing body and applicable conditions with Medical Global Academy. These certifications should not be assumed to be equivalent to a recognised postgraduate medical degree or specialist licence." },
  ],
  "Fellowship in Robotic Urology ": [
    { q: "What is the duration of the Robotic Urology Fellowship at Medical Global Academy?", a: "The Robotic Urology Fellowship at Medical Global Academy is a 12-month programme comprising 18 modules. It includes self-paced online and hybrid learning, clinical workshops and robotic urologic case simulations. Contact MGA to confirm the schedule and components included in your selected format." },
    { q: "What are the eligibility criteria for the Robotic Urology Fellowship?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally can contact MGA to confirm their eligibility before applying." },
    { q: "What are the fees for the Robotic Urology Fellowship in India?", a: "The listed registration fee is ₹50,000. The total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. Contact Medical Global Academy to confirm the payment schedule, whether the registration fee is adjusted against the total cost, and any additional charges before enrolling." },
    { q: "What does the Robotic Urology Fellowship curriculum cover?", a: "The 18-module curriculum covers robotic surgical techniques, urologic oncology, reconstructive and functional urology, perioperative care, advanced imaging, complication management, multidisciplinary treatment planning, patient safety and professional ethics. Contact MGA to confirm module access and the learning activities available in your selected format." },
    { q: "How can I apply for the Robotic Urology Fellowship at MGA?", a: "To begin the Robotic Urology Fellowship admission process, contact Medical Global Academy through its course page. Request the current application steps, intake dates, eligibility confirmation and fee details. The programme lists CPD-aligned and ACTD-aligned certification; confirm the certificate issuer and applicable terms with MGA before enrolling." },
  ],
  "Fellowship in Andrology": [
    { q: "What is the duration of Medical Global Academy’s Fellowship in Andrology?", a: "The Fellowship in Andrology is a 12-month programme comprising 24 curriculum modules. Topics include male infertility, semen analysis, reproductive endocrinology, sexual medicine, genetic diagnostics, microsurgical andrology and fertility preservation. Contact Medical Global Academy for the current curriculum, module access and programme schedule." },
    { q: "What are the eligibility criteria for the Andrology Fellowship?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The programme is listed as open to eligible doctors practising in India and internationally. Confirm your eligibility with the admissions team before applying." },
    { q: "What are the fees for the Andrology Fellowship in India?", a: "The stated total programme cost is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The listed registration fee is ₹50,000. Before paying, contact Medical Global Academy to confirm whether the registration fee is included in the total cost, the payment schedule, and any additional charges." },
    { q: "Is the Andrology course available online and in hybrid mode?", a: "Yes. Medical Global Academy lists online and hybrid learning options. Programme highlights include online modules, clinical workshops using male infertility and sexual health case studies, and mentorship from practising faculty. The exact practical exposure may depend on the chosen format. Confirm workshop locations, attendance requirements, faculty supervision and clinical-training arrangements before enrolling." },
    { q: "What certification is offered after completing the Andrology Fellowship?", a: "Medical Global Academy lists CPD-aligned and ACTD-aligned certification and a certificate on completion. Prospective applicants should confirm the certificate issuer, completion requirements and the precise meaning and scope of the stated alignment directly with the academy. These descriptions should not be assumed to represent government recognition or equivalence to a formal postgraduate specialist qualification." },
  ],
  "Fellowship in Minimally Invasive Cardiac Surgery  (MICS)": [
    { q: "Who is eligible for the Minimally Invasive Cardiac Surgery Fellowship?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. The program is open to doctors practising in India and internationally. Applicants should confirm any additional admission or registration requirements with MGA Medical Global Academy before applying." },
    { q: "What does the Minimally Invasive Cardiac Surgery Fellowship curriculum include?", a: "The listed curriculum contains 21 modules covering the foundations of minimally invasive cardiac surgery, imaging and diagnostics, surgical techniques, perfusion, anesthesia, complication management and related topics. Robotic-assisted cardiac surgery is listed as an optional advanced track. Confirm which modules and clinical components are accessible under your selected program option." },
    { q: "How long is the fellowship, and which study formats are available?", a: "The fellowship runs for 12 months. Self-paced online learning modules are listed, with online and hybrid program options. Clinical learning highlights include live surgeries and patient interactions. Contact MGA to confirm the schedule, clinical training arrangements, location and participation requirements for your chosen format." },
    { q: "What is the fee for the Minimally Invasive Cardiac Surgery Fellowship?", a: "The total program cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The ₹50,000 registration fee is included in these totals and is not an additional charge. Contact MGA Medical Global Academy for details about the payment schedule and enrolment process." },
    { q: "What certification is provided after completing the fellowship?", a: "The program lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Mentorship from practising faculty is also listed as a program feature. Before enrolling, confirm the certificate issuer, applicable completion requirements, the meaning of the stated alignment and the specific credentials awarded." },
  ],
  "Fellowship in ENT": [
    { q: "Who is eligible for the Fellowship in ENT (Otorhinolaryngology)?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally. Confirm your eligibility with Medical Global Academy before applying." },
    { q: "What is the total fee for the ENT fellowship program?", a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. Both amounts include the ₹50,000 registration fee, so it is not an additional charge. Contact Medical Global Academy to confirm the applicable payment schedule and any other terms." },
    { q: "How long is the Fellowship in ENT, and which formats are available?", a: "The program runs for 12 months and offers online and hybrid formats. The hybrid program includes clinical workshops and ENT case-based learning. Confirm the schedule, practical training components, and attendance requirements for your selected format before enrolling." },
    { q: "What certification is provided after completing the program?", a: "The program lists CPD-aligned and ACTD-aligned certification and a certificate on completion, subject to the applicable requirements. Before enrolling, verify the issuing body, certification terms, recognition, and completion criteria directly with Medical Global Academy." },
    { q: "How can I apply for the Fellowship in ENT at Medical Global Academy?", a: "Review the course curriculum, eligibility criteria, total fee, and available learning formats. If you meet the admission requirements, follow the application instructions on the official Medical Global Academy course page or contact the Academy for guidance on required documents, payment, and the next available intake." },
  ],
  "Fellowship in Vitreo Retina ": [
    { q: "Who is eligible for the Fellowship in Vitreo Retina?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. Doctors practising in India and internationally can enquire about admission, subject to the programme’s eligibility requirements." },
    { q: "What does the Fellowship in Vitreo Retina curriculum cover?", a: "The 24-module curriculum covers retinal imaging, AI-assisted diagnostics, diabetic retinopathy, macular and vascular disorders, vitreoretinal surgery, retinal genetics, emerging therapies, paediatric retina, ocular trauma and retinal oncology. It also includes clinical research, evidence-based practice and an integrated fellowship capstone." },
    { q: "How long is the Fellowship in Vitreo Retina?", a: "The programme duration is 12 months. Contact Medical Global Academy to confirm the study schedule, assessment requirements and learning commitments for your selected format." },
    { q: "What is the fee for the Fellowship in Vitreo Retina?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the stated total programme fee. Confirm the current payment terms and any additional charges before enrolment." },
    { q: "Can international doctors apply for the Fellowship in Vitreo Retina?", a: "Yes. The programme is open to doctors practising in India and internationally. Applicants must meet the stated eligibility criteria and should confirm accepted qualifications, registration requirements, documentation and available learning formats with Medical Global Academy before applying." },
  ],
  "Fellowship in Refractive Surgery ": [
    { q: "What are the eligibility criteria for the Refractive Surgery Fellowship?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally. Contact MGA to confirm your eligibility before applying." },
    { q: "What is the duration and format of the Refractive Surgery Fellowship?", a: "The fellowship runs for 12 months and offers online and hybrid learning options. Contact Medical Global Academy to confirm the current schedule, delivery format and any clinical attendance requirements." },
    { q: "Which procedures are covered in the Refractive Surgery Fellowship?", a: "The curriculum covers LASIK, SMILE, PRK and phakic intraocular lenses (IOLs), alongside diagnostic imaging, laser vision correction, corneal biomechanics and refractive cataract surgery. Additional modules address ocular surface optimization, surgical outcomes and emerging technologies." },
    { q: "Does the fellowship include practical clinical training?", a: "The program describes clinical training opportunities through collaborating eye hospitals and refractive surgery centres. The availability and scope of supervised practice may depend on program arrangements. Contact MGA to confirm clinical placement, hands-on training and supervision before enrolment." },
    { q: "What are the total fees for the online and hybrid programs?", a: "The total online program cost is ₹1,50,000, including the ₹50,000 registration fee. The total hybrid program cost is ₹1,80,000, including the ₹50,000 registration fee. Contact MGA to confirm the payment schedule and any additional charges, if applicable." },
  ],
  "Fellowship in Oral and Maxillofacial Surgery (OMFS)": [
    { q: "Who is eligible for the Fellowship in Oral and Maxillofacial Surgery?", a: "The programme is intended for BDS graduates with relevant experience and MDS-qualified applicants, subject to Medical Global Academy’s admission criteria. Contact MGA to confirm your eligibility and any required documents before registering." },
    { q: "What is the total fee for the OMFS fellowship?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the applicable total programme fee. Confirm the payment schedule and terms with Medical Global Academy before enrolling." },
    { q: "How long is the Fellowship in Oral and Maxillofacial Surgery?", a: "The programme duration is 12 months. Review the curriculum and course requirements with Medical Global Academy to understand the learning schedule and completion criteria before applying." },
    { q: "What is the difference between the online and hybrid OMFS fellowship options?", a: "The online programme costs ₹1,50,000, while the hybrid programme costs ₹1,80,000. The programme highlights flexible online learning and clinical workshops with OMFS case simulations. Contact MGA to confirm the delivery schedule and the specific in-person or clinical components included in your selected option." },
    { q: "What certification is provided after completing the OMFS fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion, subject to programme requirements. Confirm the issuing body and applicable recognition terms with Medical Global Academy before enrolling. The fellowship does not replace a recognized postgraduate degree or the registration, licensing and supervised training required for independent surgical practice." },
  ],
  "Fellowship in Breast Surgery  (Hybrid)": [
    { q: "What does the breast surgery fellowship course include?", a: "The breast surgery fellowship course includes hybrid learning, recorded classes, case-based learning, clinical attachment, expert faculty support, Q&A, a study library, and 1-year mentorship." },
    { q: "How long is the fellowship training in breast surgery?", a: "The fellowship training in breast surgery follows a 12-month course plan with structured learning and support throughout the program." },
    { q: "Does the breast surgery fellowship program offer clinical attachment?", a: "Yes. The breast surgery fellowship program includes clinical attachment along with case-based learning and expert faculty support." },
    { q: "Can doctors choose flexible learning options?", a: "Yes. The fellowship in breast surgery offers attending and non-attending options, hybrid learning, recorded classes, and flexible study support." },
    { q: "Does the breast surgical fellowship include mentorship?", a: "Yes. The breast surgical fellowship includes 1-year mentorship, along with Q&A support, expert faculty guidance, recorded classes, and access to a study library." },
  ],
  "Fellowship in Periodontology": [
    { q: "What are the eligibility criteria for the Fellowship in Periodontology?", a: "The Fellowship in Periodontology at Medical Global Academy is intended for eligible BDS and MDS dental professionals. BDS applicants must have relevant professional experience. Contact the academy to confirm the required experience, accepted qualifications and admission documents before applying." },
    { q: "What is the total fee for the Fellowship in Periodontology?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the applicable total programme fee and is not an additional charge. Contact Medical Global Academy for payment schedule details." },
    { q: "Is the Fellowship in Periodontology available online and in hybrid mode?", a: "Yes. Medical Global Academy offers online and hybrid learning options. The programme highlights flexible learning, clinical workshops featuring periodontal case studies and mentorship from practising faculty. Confirm the schedule, in-person attendance requirements and clinical training arrangements for your chosen format before enrolling." },
    { q: "How long is the Fellowship in Periodontology, and what does the curriculum cover?", a: "The Fellowship in Periodontology is a 12-month programme comprising 24 modules. Topics include periodontal diagnosis, risk assessment, non-surgical therapy, periodontal surgery, regenerative procedures, mucogingival care, implant-site development, peri-implant diseases and digital periodontology." },
    { q: "What certificate is awarded after completing the Fellowship in Periodontology?", a: "Medical Global Academy states that participants receive a certificate on completion, with CPD-aligned and ACTD-aligned certification. Contact the academy to confirm the exact certificate title, completion requirements and the scope of these alignments before enrolling." },
  ],
  "Fellowship in Geriatric Psychiatry ": [
    { q: "Who is eligible for the Fellowship in Geriatric Psychiatry?", a: "Applicants must hold an MBBS degree, have valid registration with the NMC or a State Medical Council, and have at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally." },
    { q: "How long is the geriatric psychiatry fellowship program, and what does it cover?", a: "The program runs for 12 months and includes 24 modules. The curriculum covers geriatric psychiatric assessment, dementia and other neurocognitive disorders, psychopharmacology, late-life mental health, psychotherapy, neuropsychiatry, ethics, rehabilitation and evidence-based practice." },
    { q: "What is the total fee for the Fellowship in Geriatric Psychiatry?", a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in each total program cost." },
    { q: "Can I choose between online and hybrid learning?", a: "Yes. The program offers online and hybrid formats, with flexible, self-paced learning. It also describes clinical workshops using older-adult case simulations. Contact Medical Global Academy to confirm the current delivery arrangements and what is included in each format." },
    { q: "What certification and mentorship are included, and how can I enquire about admission?", a: "The program includes mentorship from practising faculty and a certificate on completion, with CPD-aligned and ACTD-aligned certification. For admission steps, completion requirements and the applicable certification terms, contact Medical Global Academy directly.\"" },
  ],
  "Fellowship in Aesthetic Dentistry": [
    { q: "What is the Fellowship in Aesthetic Dentistry at Medical Global Academy?", a: "The Fellowship in Aesthetic Dentistry at Medical Global Academy is a 12-month professional program with 24 curriculum modules. Topics include smile design, aesthetic treatment planning, restorative techniques and digital dentistry. Learning resources include recorded lectures, live sessions, digital materials and assessments." },
    { q: "Who is eligible for the Fellowship in Aesthetic Dentistry?", a: "The program is intended for eligible BDS graduates and MD-qualified applicants who meet Medical Global Academy’s admission requirements. BDS applicants must have post-qualification clinical experience. Applicants should confirm the required experience duration, professional registration criteria and applicable eligibility conditions directly with MGA before applying." },
    { q: "What are the fees for the Fellowship in Aesthetic Dentistry?", a: "The total listed cost is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in the total cost, along with the payment schedule and any additional charges." },
    { q: "What is the difference between the online and hybrid Aesthetic Dentistry Fellowship programs?", a: "The online program costs ₹1,50,000, while the hybrid program costs ₹1,80,000. Before selecting a format, ask MGA to confirm the delivery method, in-person workshop requirements, schedule and practical training arrangements included in each option." },
    { q: "What certificate is awarded after completing the Aesthetic Dentistry Fellowship?", a: "Medical Global Academy describes the program as offering CPD-aligned and ACTD-aligned certification, with a certificate awarded upon completion, subject to program requirements. Applicants should verify the relevant aligning organizations, completion criteria and the certificate’s recognition for their intended professional use before enrolling." },
  ],
  "Fellowship in Pediatric Cardiac Surgery ": [
    { q: "I am a cardiothoracic surgeon. Is this pediatric cardiac surgery fellowship right for me?", a: "It is designed for you. MGA’s program is built for cardiothoracic surgeons who want specialized expertise in the surgical management of congenital and acquired heart diseases in infants and children." },
    { q: "Which procedures does the fellowship focus on?", a: "The program gives exposure to a wide range of complex procedures, including neonatal surgeries, valve repairs and the correction of congenital anomalies, under the guidance of leading pediatric cardiac surgeons." },
    { q: "Does the pediatric cardiac surgery fellowship cover perioperative care and research?", a: "Yes. Perioperative care, surgical precision and multidisciplinary collaboration are central to the curriculum, and the program has a strong focus on academic excellence, research and innovation." },
    { q: "What qualifications do I need to apply?", a: "You need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising in India and internationally can enquire. If you are outside India, check with MGA that your registration and documents are accepted before applying." },
    { q: "How long is the fellowship, and what does it cost?", a: "It runs for 12 months. The online option, with live evening and weekend classes (2–3 a month), recordings, e-books and one-year mentorship, costs ₹1,50,000. The hybrid option adds clinical training at partner hospitals and costs ₹1,80,000. The ₹50,000 registration fee is included in both." },
    { q: "What will my certificate say?", a: "After the final assessment and MCQ-based exam, you receive a verifiable MGA certificate with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Plastic Surgery": [
    { q: "Who can apply for the Plastic Surgery Fellowship?", a: "Doctors and surgeons who meet the program's stated eligibility requirements can apply. Applicants should review the official requirements before starting their application." },
    { q: "What are the eligibility requirements for the Plastic Surgery Fellowship?", a: "Applicants should check the program's eligibility criteria, required qualifications, and application conditions to confirm that they meet the requirements before applying." },
    { q: "How do I apply for the Plastic Surgery Fellowship?", a: "Applicants should review the official application process, required documents, eligibility criteria, and submission steps before sending their application." },
    { q: "What does the Plastic Surgery Fellowship program offer?", a: "The program offers focused training in plastic, reconstructive, and aesthetic surgery, with curriculum-based learning across relevant areas of plastic surgery." },
    { q: "Where can I find the Plastic Surgery Fellowship course details?", a: "Doctors can review the official course details, curriculum, eligibility requirements, application process, and other program information before deciding to apply." },
  ],
  "Fellowship in Cytopathology ": [
    { q: "Which doctors can join the Fellowship in Cytopathology?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "What does the Fellowship in Cytopathology teach about FNA and cervical cytology?", a: "The Fellowship in Cytopathology covers cervical and HPV-related cytology and fine-needle aspiration (FNA) specimens from the thyroid, breast, lymph nodes, salivary glands, pancreaticobiliary tract and other sites. It focuses on systematic cytomorphological evaluation, differential diagnosis, specimen adequacy and clinicoradiological correlation." },
    { q: "Does the Fellowship in Cytopathology include molecular and digital cytology?", a: "Yes. It covers ancillary techniques such as cell-block preparation, immunocytochemistry, flow cytometry, HPV testing, FISH, PCR and next-generation sequencing for selected specimens. It also covers liquid-based cytology, digital cytology, whole-slide imaging, telecytology and artificial intelligence-assisted interpretation." },
    { q: "How is the Fellowship in Cytopathology taught, and how long does it run?", a: "The Fellowship in Cytopathology runs for 12 months. Learning includes expert-led academic sessions, case-based learning, digital slide interpretation, FNA case discussions, cytology-histology correlation and tumor-board discussions. Live sessions and recorded classes come with e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends." },
    { q: "How much does the Fellowship in Cytopathology cost?", a: "The total fee is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The ₹50,000 registration fee is included in these totals." },
    { q: "What certificate do I get after the Fellowship in Cytopathology?", a: "You receive a certificate on completion and CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Preventive Medicine ": [
    { q: "What does a preventive medicine fellowship cover?", a: "MGA’s preventive medicine fellowship covers public health, disease prevention and health promotion strategies. It focuses on community-based interventions, epidemiological research and health policy development." },
    { q: "Who can apply for the preventive medicine fellowship?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "How does the preventive medicine fellowship use social determinants of health?", a: "The Fellowship in Social Preventive Medicine integrates social determinants of health into preventive care. This helps doctors plan community-based interventions and health promotion strategies around the factors that shape population health." },
    { q: "How long is the preventive medicine fellowship, and is it online?", a: "The preventive medicine fellowship runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the preventive medicine fellowship at MGA?", a: "The total fee is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The ₹50,000 registration fee is included in these totals." },
    { q: "Do I get a certificate after the preventive medicine fellowship?", a: "Yes. You receive a certificate on completion and CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Phacoemulsification ": [
    { q: "What does a phacoemulsification Fellowship involve for ophthalmologists?", a: "MGA’s phacoemulsification Fellowship is an advanced program for ophthalmologists who want to build their surgical skills in cataract management. It covers pre-operative evaluation, machine handling, fluidics management and intraoperative decision-making." },
    { q: "Can I apply for the Fellowship in Phacoemulsification with an MBBS degree?", a: "Yes, if you meet the eligibility. Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "Which phacoemulsification techniques does the Fellowship in Phacoemulsification cover?", a: "The Fellowship in Phacoemulsification covers modern phacoemulsification techniques, including pre-operative evaluation, machine handling, fluidics management and intraoperative decision-making. It places equal emphasis on technical excellence and patient safety in cataract surgery." },
    { q: "How long is the phacoemulsification Fellowship, and is it online?", a: "The phacoemulsification Fellowship runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the Fellowship in Phacoemulsification at MGA?", a: "The Fellowship in Phacoemulsification is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the phacoemulsification Fellowship?", a: "Yes. After you complete the 12-month phacoemulsification Fellowship, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],
  "Fellowship in Interventional Neurology ": [
    { q: "What does an interventional neurology fellowship cover?", a: "MGA’s interventional neurology fellowship covers the diagnosis and minimally invasive treatment of neurological disorders. It emphasizes neuroimaging, catheter-based techniques, stroke intervention and endovascular procedures." },
    { q: "Can I apply for an interventional neurology fellowship with an MBBS degree?", a: "Yes, if you meet the eligibility. Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "Which conditions does the Fellowship in Interventional Neurology focus on?", a: "The Fellowship in Interventional Neurology gives exposure to a wide spectrum of complex cerebrovascular conditions, including acute ischemic stroke, cerebral aneurysms and arteriovenous malformations. It also integrates case-based learning with current research." },
    { q: "How long is the interventional neurology fellowship, and is it online?", a: "The interventional neurology fellowship runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the interventional neurology fellowship at MGA?", a: "The interventional neurology fellowship is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the interventional neurology fellowship?", a: "Yes. After you complete the 12-month interventional neurology fellowship, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],
  "Fellowship in Toxicology": [
    { q: "What does a fellowship in toxicology cover?", a: "MGA’s fellowship in toxicology covers the prevention, recognition, diagnosis and management of poisoning and toxicological emergencies. It includes pharmaceutical overdoses, pesticides, toxic alcohols, metals, venomous bites and stings, environmental toxins and occupational exposures." },
    { q: "Can I apply for a fellowship in toxicology with an MBBS degree?", a: "Yes, if you meet the eligibility. Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "Does the fellowship in toxicology teach antidotes and critical-care management?", a: "Yes. The fellowship in toxicology covers toxidrome recognition, antidotal therapy, gastrointestinal decontamination, enhanced elimination, extracorporeal toxin removal and critical-care management of poisoning-related complications." },
    { q: "How long is the fellowship in toxicology, and is it online?", a: "The fellowship in toxicology runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the fellowship in toxicology at MGA?", a: "The fellowship in toxicology is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the fellowship in toxicology?", a: "Yes. After you complete the 12-month fellowship in toxicology, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],
  "Fellowship in Pediatric Orthodontics": [
    { q: "What does a fellowship in pediatric orthodontics cover?", a: "MGA’s fellowship in pediatric orthodontics covers craniofacial growth and development, developing dentition, malocclusion, space management, interceptive orthodontics, growth modification and functional appliances. It also covers cephalometric analysis, digital orthodontic records and the management of Class I, Class II and Class III malocclusions." },
    { q: "Can dentists apply for a fellowship in pediatric orthodontics?", a: "Yes, if you meet the eligibility. The Fellowship in Pediatric Orthodontics is designed for eligible doctors and dental professionals who hold a valid registration and at least one year of post-qualification clinical experience. Professionals practising in India and internationally may enquire about admission." },
    { q: "Does the fellowship in pediatric orthodontics include digital orthodontics and aligners?", a: "Yes. The fellowship in pediatric orthodontics covers digital orthodontic records, intraoral scanning, 3D imaging and aligner-based treatment concepts. It also covers fixed and removable appliances and mixed-dentition treatment." },
    { q: "How long is the fellowship in pediatric orthodontics, and is it online?", a: "The fellowship in pediatric orthodontics runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the fellowship in pediatric orthodontics at MGA?", a: "The fellowship in pediatric orthodontics is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the fellowship in pediatric orthodontics?", a: "Yes. After you complete the 12-month fellowship in pediatric orthodontics, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],

  /* Extra: from FAQ.txt sections that map to specific titles */
  "Fellowship in Hand Surgery": [
    { q: "I’m an orthopedic surgeon. Is the Fellowship in Hand Surgery right for me?", a: "It can be. MGA designed the Fellowship in Hand Surgery for orthopedic, plastic and general surgeons who want deeper expertise in hand and upper extremity conditions. If you already see trauma or nerve injuries of the hand in your work, this fellowship builds on that with structured learning." },
    { q: "Which hand and upper limb problems will I study?", a: "The fellowship deals with trauma, reconstructive microsurgery, congenital anomalies and peripheral nerve injuries. You study diagnosis, treatment and surgical management of each, using surgical simulations and case-based discussions." },
    { q: "What qualifications do I need to enrol?", a: "You need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising abroad can enquire too. If you are applying from outside India, check with MGA that your registration and documents are accepted before you apply." },
    { q: "Can I do the Fellowship in Hand Surgery while working full time?", a: "That is how it is built. The program runs for 12 months, with live sessions on evenings and weekends, 2–3 classes a month. Every live class is recorded, so a missed session can be watched later. You also get e-books and one-year mentorship." },
    { q: "What is the difference between the online and hybrid options, and what do they cost?", a: "Both run for 12 months. The online option costs ₹1,50,000. The hybrid option costs ₹1,80,000 and adds clinical training at partner hospitals. The ₹50,000 registration fee is already included in both totals." },
    { q: "What will my certificate say?", a: "After the final assessment and the MCQ-based exam, you receive a verifiable certificate from MGA. It comes with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Laryngology": [
    { q: "What will I learn in a Laryngology Fellowship?", a: "MGA’s Laryngology Fellowship focuses on disorders of the larynx, voice, airway, swallowing and upper aerodigestive tract. You study laryngeal anatomy and physiology, flexible and rigid laryngoscopy, voice and swallowing assessment, and benign and malignant laryngeal disorders." },
    { q: "Does the Fellowship in Laryngology cover voice problems like vocal-fold lesions and paralysis?", a: "It does. The program covers professional voice disorders, vocal-fold lesions, laryngeal paralysis and neurolaryngology. It also covers phonosurgery, stroboscopy and voice and swallowing rehabilitation, with input from speech-language and voice specialists." },
    { q: "Is airway surgery part of the course, including tracheostomy and stenosis?", a: "Yes. Airway management, tracheostomy, laryngotracheal stenosis, laryngeal trauma and pediatric laryngology are all in the curriculum. So are endoscopic and microlaryngeal surgery and transoral laser techniques." },
    { q: "Do I need to be an ENT specialist to join?", a: "Eligibility is an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising in India and internationally can enquire. If you are outside India, check with MGA that your registration and documents are accepted before applying." },
    { q: "How long does the Fellowship in Laryngology take, and how much does it cost?", a: "It runs for 12 months. Online learning (live evening and weekend classes, 2–3 a month, plus recordings, e-books and one-year mentorship) costs ₹1,50,000. The hybrid option, which adds clinical training at partner hospitals, costs ₹1,80,000. The ₹50,000 registration fee is included in both." },
    { q: "What do I receive when I finish?", a: "A verifiable MGA certificate, awarded after the final assessment and MCQ-based exam, with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Sleep Medicine": [
    { q: "What sleep disorders will I learn to diagnose in the Fellowship in Sleep Medicine?", a: "You study obstructive and central sleep apnea, insomnia, narcolepsy and other hypersomnolence disorders, restless legs syndrome, periodic limb movement disorders, parasomnias and circadian rhythm sleep-wake disorders. The program also covers pediatric and geriatric sleep medicine." },
    { q: "Will I learn to read polysomnography and other sleep studies?", a: "Yes. The curriculum covers polysomnography, home sleep apnea testing, MSLT and MWT, and advanced learning includes interpreting sleep studies and using the findings to plan treatment for each patient." },
    { q: "Does the course teach CPAP, non-invasive ventilation and CBT-I?", a: "It does. CPAP/PAP therapy, PAP troubleshooting and adherence and non-invasive ventilation are part of the program, along with oral appliance therapy and positional therapy. Behavioral sleep medicine and CBT-I are covered too." },
    { q: "I am a physician in cardiology or psychiatry. Is this fellowship relevant to me?", a: "The program includes sleep medicine in cardiovascular, respiratory, neurological and psychiatric conditions, so it applies across specialties. To enrol, you need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising abroad can enquire; check with MGA that your registration is accepted before applying." },
    { q: "How long is it, and what does it cost?", a: "The Fellowship in Sleep Medicine runs for 12 months. The online option, with live evening and weekend classes (2–3 a month), recordings, e-books and one-year mentorship, costs ₹1,50,000. The hybrid option adds clinical training at partner hospitals and costs ₹1,80,000. The ₹50,000 registration fee is included in both." },
    { q: "What certificate do I receive?", a: "You receive a verifiable certificate from MGA after the final assessment and MCQ-based exam, with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Bone Marrow Transplant": [
    { q: "What does a Bone Marrow Transplant Fellowship teach?", a: "MGA’s Bone Marrow Transplant Fellowship covers hematopoietic stem cell transplantation and advanced cellular therapies. You study transplant indications, donor selection and HLA matching, autologous and allogeneic transplantation, and stem cell collection and processing." },
    { q: "How does the fellowship deal with GVHD and transplant complications?", a: "Graft-versus-host disease (GVHD), transplant-related infections, immunosuppression and supportive care are all part of the program. It also covers conditioning regimens, management of complications and post-transplant monitoring." },
    { q: "Will this fellowship allow me to perform bone marrow transplants on my own?", a: "No. It is a professional skill-development program, and it does not replace recognized postgraduate qualifications, specialist training, or the licensing and supervised clinical experience required to independently perform bone marrow transplantation. What it does is strengthen your knowledge of transplant protocols and multidisciplinary patient care." },
    { q: "Who is eligible for the Fellowship in Bone Marrow Transplantation?", a: "Applicants need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising in India and internationally can enquire. If you are outside India, check with MGA that your registration and documents are accepted before applying." },
    { q: "What are the duration, format and fee of the Bone Marrow Transplant Fellowship?", a: "It runs for 12 months. The online option, with live evening and weekend classes (2–3 a month), recordings, e-books and one-year mentorship, costs ₹1,50,000. The hybrid option adds clinical training at partner hospitals and costs ₹1,80,000. The ₹50,000 registration fee is included in both." },
    { q: "What certificate will I get?", a: "After the final assessment and MCQ-based exam, you receive a verifiable certificate from MGA with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Minimal Invasive Proctology": [
    { q: "Which anorectal conditions does the Proctology Fellowship cover?", a: "MGA’s Proctology Fellowship focuses on the minimally invasive management of anorectal disorders such as hemorrhoids, fistulas, fissures and pilonidal sinus. It is designed for surgeons seeking advanced expertise in diagnosis and treatment." },
    { q: "Does the Fellowship in Minimal Invasive Proctology teach laser techniques?", a: "Yes. Laser proctology is part of the program, alongside endoscopic procedures and other minimally invasive surgical interventions. The emphasis is on evidence-based techniques and modern technologies." },
    { q: "How is the fellowship taught?", a: "Experienced faculty teach through didactic sessions, live demonstrations and case-based learning. Online learning also includes recorded classes, e-books and one-year mentorship." },
    { q: "I am a general surgeon. Can I apply?", a: "The program is designed for surgeons. To enrol you need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising in India and internationally can enquire. If you are outside India, check with MGA that your registration and documents are accepted before applying." },
    { q: "How long is the Proctology Fellowship, and what does it cost?", a: "It runs for 12 months, with live evening and weekend classes, 2–3 a month. The online option costs ₹1,50,000. The hybrid option adds clinical training at partner hospitals and costs ₹1,80,000. The ₹50,000 registration fee is included in both." },
    { q: "What certificate do I receive after the Proctology Fellowship?", a: "You receive a verifiable certificate from MGA after the final assessment and MCQ-based exam, with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Pediatric Nursing": [
    { q: "What does the Pediatric Nursing Course cover?", a: "MGA’s Pediatric Nursing Course focuses on comprehensive child health management. It covers pediatric assessment, growth and development monitoring, immunization practices, and the management of common and complex childhood illnesses." },
    { q: "Who is the Fellowship in Pediatric Nursing designed for?", a: "The fellowship is designed for registered nurses who want advanced knowledge in pediatric care and a structured understanding of child health management." },
    { q: "Which age groups does the Pediatric Nursing Course address?", a: "The course prepares nurses to provide evidence-based care to infants, children and adolescents across the stages of pediatric growth and development." },
    { q: "Does the course include immunization and growth monitoring?", a: "Yes. Immunization practices and growth and development monitoring are core parts of the Pediatric Nursing Course, alongside pediatric assessment." },
    { q: "How is the Fellowship in Pediatric Nursing taught?", a: "The fellowship combines structured theoretical instruction with case-based learning, so participants can apply pediatric nursing concepts to realistic child health scenarios." },
    { q: "Is family-centered care part of the program, and where does it apply?", a: "Yes. The Pediatric Nursing Course builds a foundation in family-centered care and ethical pediatric nursing practice. This knowledge is relevant in pediatric hospitals, community clinics and specialty practices." },
  ],
  "Fellowship in Restorative Reproductive Medicine": [
    { q: "What makes a fellowship in reproductive medicine “restorative”?", a: "MGA’s program focuses on diagnosing and treating the underlying causes of infertility, hormonal imbalances and reproductive disorders. It uses restorative techniques that support the body’s natural function, within natural and ethical approaches to reproductive health." },
    { q: "Which conditions does the Fellowship in Reproductive Medicine address?", a: "The fellowship addresses infertility, hormonal imbalances and reproductive disorders, with an emphasis on identifying their underlying causes rather than managing symptoms alone." },
    { q: "Will I learn charting systems and hormonal evaluation?", a: "Yes. Charting systems and hormonal evaluation are core areas of the program, alongside surgical restoration and lifestyle interventions, all taught within a patient-centered framework." },
    { q: "Can I apply if I am a gynecologist or a general physician?", a: "The fellowship is designed for healthcare professionals in reproductive health. To enrol, you need an MBBS degree, valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Doctors practising in India and internationally can enquire. If you are outside India, check with MGA that your registration and documents are accepted before applying." },
    { q: "How long does it run, and what are the fee options?", a: "The program runs for 12 months. The online option, with live evening and weekend classes (2–3 a month), recordings, e-books and one-year mentorship, costs ₹1,50,000. The hybrid option adds clinical training at partner hospitals and costs ₹1,80,000. The ₹50,000 registration fee is included in both." },
    { q: "What certification will I receive?", a: "After the final assessment and MCQ-based exam, you receive a verifiable MGA certificate with CPD- or ACTD-aligned certification." },
  ],
  "Fellowship in Fetal Medicine": [
    { q: "What are the eligibility requirements for MGA’s Fetal Medicine Fellowship?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. The program is open to doctors practising in India and internationally. Contact Medical Global Academy to confirm the documentation required for enrolment." },
    { q: "What is the duration and curriculum of the Fetal Medicine Fellowship?", a: "The fellowship is a 12-month program comprising 24 modules. The curriculum covers advanced obstetric ultrasound, prenatal screening, fetal anomaly assessment, fetal echocardiography, neurosonography, fetal MRI, fetal growth restriction, placental disorders, congenital infections, fetal therapy, and multidisciplinary perinatal care. It also includes modules on counselling, ethics, research, and clinical innovation." },
    { q: "Is MGA’s Fetal Medicine Fellowship available online and in hybrid mode?", a: "Yes. Medical Global Academy offers online and hybrid program options. Learning includes self-paced online modules, clinical workshops, real-world case discussions, structured assessments, and mentorship from practising faculty. Contact MGA to confirm the delivery schedule, workshop arrangements, and any in-person requirements for your chosen format." },
    { q: "What is the total fee for MGA’s Fetal Medicine Fellowship?", a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in each respective total program fee and is not an additional charge. Contact MGA’s admissions team for current payment options and enrolment terms." },
    { q: "What certification is offered after completing the Fetal Medicine Fellowship?", a: "The program lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Applicants should confirm the exact certificate awarded, the relevant certifying organisations, and the completion requirements directly with Medical Global Academy before enrolling." },
  ],
  "Fellowship in Cosmetology and Aesthetic Medicine": [
    { q: "Who is eligible for the Fellowship in Cosmetology and Aesthetic Medicine?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply, subject to the programme's admission requirements." },
    { q: "What is the duration of the fellowship, and which study modes are available?", a: "The programme runs for 12 months and offers online and hybrid formats. Contact Medical Global Academy to confirm the schedule, clinical workshop arrangements and practical training requirements for your chosen format." },
    { q: "What does the fellowship curriculum cover?", a: "The 24-module curriculum includes skin science, medical skincare, botulinum toxin, dermal fillers, chemical peels, laser and energy-based technologies, microneedling, regenerative aesthetics, hair and scalp aesthetics, facial harmonisation, body contouring, and aesthetic complications and emergency management." },
    { q: "What are the fees for the Fellowship in Medical Cosmetology?", a: "The total online programme fee is ₹1,50,000, and the total hybrid programme fee is ₹1,80,000. Both fees include the ₹50,000 registration fee. Contact Medical Global Academy to confirm the payment schedule and available payment options before enrolling." },
    { q: "What certification is offered after completing the fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Applicants should confirm the applicable certification terms directly with Medical Global Academy. This is a professional skill-development fellowship, not a government postgraduate medical degree or NEET-based PG residency." },
  ],
  "Fellowship in Anorectal Plus Laser Proctology": [
    { q: "Who is eligible for the Fellowship in Anorectal Plus Laser Proctology?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility and application requirements before applying." },
    { q: "What is the total fee for the laser proctology course?", a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The ₹50,000 registration fee is included in both total fees and is not an additional charge. Contact Medical Global Academy to confirm the payment schedule and applicable payment terms before enrolment." },
    { q: "What is the duration and learning format of this proctology fellowship?", a: "The Fellowship in Anorectal Plus Laser Proctology runs for 12 months. It offers self-paced online learning and online or hybrid program options. Clinical workshops based on surgical case studies and mentorship from practising faculty are listed among the program highlights. Contact MGA to confirm the schedule and clinical training arrangements for your chosen format." },
    { q: "What topics are covered in the fellowship curriculum?", a: "The 24-module curriculum covers anorectal assessment and imaging, hemorrhoidal disease, laser technology and safety, laser hemorrhoidoplasty, FiLaC, anal fissures, complex fistulas, pilonidal disease, prolapse, pelvic floor disorders, perioperative care, complication management, and evidence-based clinical outcomes. Refer to the official curriculum for the full module list and details of the learning activities." },
    { q: "What certification is offered after completing the fellowship?", a: "The program lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Before enrolling, ask Medical Global Academy to confirm the issuing bodies, assessment and completion requirements, and exact credentials awarded. Course completion should not be assumed to confer a separate specialist licence or statutory recognition." },
  ],
  "Fellowship in Robotic Gynaecological Oncology": [
    { q: "Who is eligible to apply for the Fellowship in Robotic Gynaecological Oncology?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally. Contact MGA Medical Global Academy to confirm eligibility and application requirements before enrolling." },
    { q: "What is the duration and format of the fellowship?", a: "The programme runs for 12 months and offers online and hybrid options. Both formats are presented as flexible learning pathways, with self-paced learning included among the programme highlights. Contact MGA to confirm the delivery format, schedule and any format-specific training arrangements." },
    { q: "What is the total fee for the Fellowship in Robotic Gynaecological Oncology?", a: "The total programme fee is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The ₹50,000 registration fee is included in these totals and is not an additional charge. Confirm the payment schedule with MGA Medical Global Academy before enrolling." },
    { q: "What does the robotic gynaecology fellowship curriculum cover?", a: "The curriculum includes robotic surgical techniques, complex gynaecological cancers, perioperative care, complications, evidence-based practice, surgical research and multidisciplinary cancer management. Listed modules also cover recurrent and metastatic cancers, rare tumours, imaging and high-risk patients. Confirm which modules are accessible and included in your chosen programme." },
    { q: "What certification is listed, and how can I enquire about admission?", a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Contact MGA Medical Global Academy to confirm certification requirements, completion criteria and the admission process before applying." },
  ],
  "Fellowship in Renal Pathology": [
    { q: "What will I study in the Renal Pathology Fellowship?", a: "The fellowship has 24 modules. You start with kidney anatomy, histology and pathobiology, then move to renal biopsy processing and diagnostic workflow, light microscopy and pattern-based diagnosis, and immunofluorescence. Later modules cover electron microscopy, glomerular and tubulointerstitial diseases, kidney transplant pathology with the Banff classification, and renal neoplasia. The course also teaches molecular, digital, AI-assisted and spatial renal pathology, and finishes with an Integrated Advanced Renal Pathology and Fellowship Capstone." },
    { q: "Am I eligible for the Renal Pathology Fellowship?", a: "You are eligible if you hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of clinical experience after qualifying. Doctors practicing in India and abroad can apply." },
    { q: "How much does the Renal Pathology Fellowship cost?", a: "The online fellowship is ₹1,50,000 and the hybrid fellowship is ₹1,80,000. The ₹50,000 registration fee is already included in both totals. The course page has a brochure with full details." },
    { q: "Can I do the Renal Pathology Fellowship online, and how long is it?", a: "Yes. It runs for 12 months and is offered online and in hybrid format. Hybrid is available in India only, so doctors outside India study fully online. The online format has live sessions, recorded classes, e-books and one year of mentorship, with 2–3 classes a month in the evenings and on weekends. The hybrid format adds clinical training with partner hospitals." },
    { q: "Is MGA’s Renal Pathology Fellowship accredited?", a: "Yes. MGA’s certification is accredited by CPD (UK) and ACTD (American Council of Training and Development). Both listings can be checked on the MGA accreditation page." },
    { q: "Does the Renal Pathology Fellowship give a government degree, and what do I receive at the end?", a: "No. It is a professional skill-development course, not a government postgraduate medical degree, NEET-based PG residency, or regular 2-year medical college seat. After the final assessment and the MCQ-based certification exam, you receive an MGA course certificate in Renal Pathology." },
  ],
  "Fellowship in Anesthesia": [
    { q: "Who is eligible for the Fellowship in Anesthesia at Medical Global Academy?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply, subject to verification of their qualifications and registration." },
    { q: "What is the duration and format of the anesthesia fellowship program?", a: "The Fellowship in Anesthesia is a 12-month program with online and hybrid options. Program highlights include flexible learning, mentorship from practising faculty, clinical workshops, and clinical training partnerships. Contact Medical Global Academy to confirm the schedule and the practical training available in your selected format." },
    { q: "What is the fee for the Fellowship in Anesthesia?", a: "The listed total cost is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000. Before paying, confirm with the admissions team whether the registration fee is included in the total program cost or payable separately, and request the current payment schedule." },
    { q: "What does the anesthesiology fellowship curriculum include?", a: "The 24-module curriculum covers advanced perioperative medicine, airway management, anesthetic pharmacology, intraoperative monitoring, regional anesthesia, acute pain management, critical care, and specialized anesthesia practice. Other learning areas include pediatric and obstetric anesthesia, neuroanesthesia, cardiovascular and thoracic anesthesia, trauma care, patient safety, simulation, and emerging technologies." },
    { q: "What certificate is provided after completing the Fellowship in Anesthesia?", a: "The program lists a certificate on completion and CPD-aligned and ACTD-aligned certification, subject to applicable program requirements. Before enrolling, ask Medical Global Academy to confirm the certificate issuer, completion criteria, and the professional recognition applicable to your intended practice. Do not assume that course completion automatically grants specialist registration or statutory recognition." },
  ],
  "Fellowship in Emergency Medicine": [
    { q: "What are the eligibility requirements for the Fellowship in Emergency Medicine?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme information states that it is open to doctors practising in India and internationally. International applicants should contact Medical Global Academy to confirm applicable registration and eligibility requirements before applying." },
    { q: "What does the Emergency Medicine Fellowship curriculum include?", a: "The programme lists 24 modules covering emergency assessment, resuscitation, airway management, cardiovascular emergencies, trauma, respiratory emergencies, pediatric and neonatal care, obstetric emergencies, toxicology, disaster medicine and patient safety. Some modules are shown as locked. Contact Medical Global Academy to confirm which modules and lessons are accessible under your chosen programme." },
    { q: "What are the online and hybrid programme options, and how long is the course?", a: "The Fellowship in Emergency Medicine is listed as a 12-month programme, with online and hybrid options. Before enrolling, confirm the teaching format, attendance requirements, practical or in-person components, batch schedule and learning access associated with each option." },
    { q: "What are the fees for the online and hybrid Fellowship in Emergency Medicine?", a: "The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. A registration fee of ₹50,000 is also listed. Contact Medical Global Academy to confirm whether the registration fee is included in the total cost, the payment schedule and any additional charges before making a payment." },
    { q: "What certification is offered with the Fellowship in Emergency Medicine?", a: "The programme information lists CPD-aligned and ACTD-aligned certification. Applicants should confirm the exact certificate title, issuing organisation, certification requirements and the meaning and scope of these alignments with Medical Global Academy before enrolling." },
  ],

  "Fellowship in Arthroplasty": [
    { q: "What are the eligibility criteria for the Fellowship in Arthroplasty?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is listed as open to eligible doctors in India and internationally. Contact Medical Global Academy to confirm the required documents and admission process." },
    { q: "What is the duration and curriculum of the Arthroplasty Fellowship?", a: "The Arthroplasty Fellowship is a 12-month programme with 24 modules. The curriculum covers primary and revision hip and knee arthroplasty, digital preoperative planning, robotic-assisted techniques, complex reconstruction, complications, rehabilitation and emerging technologies. Confirm the current module access and learning schedule with the academy." },
    { q: "Is the Fellowship in Arthroplasty available in online and hybrid formats?", a: "Online and hybrid options are listed. Programme highlights include expert-led learning, surgical workshops with joint replacement case simulations and clinical training through partner centres. The practical components available to each learner may depend on the selected format and schedule, so confirm these details before enrolling." },
    { q: "What are the fees for the Arthroplasty Fellowship?", a: "The listed programme cost is ₹1,50,000 for online learning and ₹1,80,000 for the hybrid programme. A separate registration fee of ₹50,000 is also listed. Contact Medical Global Academy to confirm whether this registration fee is additional or included, and request written confirmation of the total payable amount before admission." },
    { q: "Does the Joint Replacement Fellowship offer CPD- and ACTD-aligned certification?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolling, confirm the certificate issuer, applicable certification terms, assessment requirements and any conditions for receiving the certificate. Do not assume that aligned certification automatically grants a professional licence or specialist qualification." },
  ],

  "Fellowship in Pulmonology Medicine": [
    { q: "Who is eligible for the Fellowship in Pulmonology Medicine?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The program is open to doctors practising in India and internationally, subject to the academy’s admission requirements." },
    { q: "What is the duration of the Fellowship in Pulmonology Medicine?", a: "The program runs for 12 months. It includes a 14-module curriculum and self-paced learning options. Contact Medical Global Academy to confirm the current schedule and course access details." },
    { q: "What are the fees for the Pulmonology Fellowship?", a: "The listed total cost is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000. Contact MGA to confirm whether the registration fee is included in the total cost and to verify the current payment terms." },
    { q: "Does the Fellowship in Pulmonology Medicine include clinical training?", a: "Program highlights include clinical workshops with pulmonary case simulations and clinical training through partner centres and hospitals. The availability, location, and format of clinical training should be confirmed with Medical Global Academy before enrolment." },
    { q: "What certification is offered with the Fellowship in Pulmonology Medicine?", a: "The program lists CPD-aligned and ACTD-aligned certification. Contact Medical Global Academy to confirm the issuing organisation, certificate requirements, and applicable certification terms before enrolling." },
  ],

  "Fellowship in Neonatal Echocardiography": [
    { q: "Who is eligible for the Fellowship in Neonatal Echocardiography?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. The fellowship is open to eligible doctors practising in India and internationally." },
    { q: "What does the neonatal echocardiography course include?", a: "The 12-month programme includes a 28-module curriculum, flexible self-paced learning, and clinical workshops featuring real NICU case studies. Topics include neonatal cardiac anatomy and physiology, functional echocardiography in the NICU, and congenital heart disease in neonates. Clinical training opportunities are offered through partnerships with NICUs and pediatric cardiac centres. Applicants should confirm the arrangements available for their chosen programme format." },
    { q: "What are the fees for the Fellowship in Neonatal Echocardiography?", a: "The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. A ₹50,000 registration fee is also listed. Contact Medical Global Academy to confirm whether the registration fee is included in the total programme cost or payable separately." },
    { q: "Is the neonatal echo course available online or in a hybrid format?", a: "Yes. The programme offers online and hybrid learning options with flexible, self-paced learning. Contact Medical Global Academy to confirm the teaching schedule, any in-person requirements, and the clinical training arrangements available for each format." },
    { q: "What certification is offered with the neonatal echocardiography fellowship?", a: "The programme describes its certification as CPD-aligned and ACTD-aligned. Applicants should confirm the applicable certification terms, issuing details, and supporting documentation directly with Medical Global Academy before enrolling." },
  ],

  "Fellowship in Arthroscopy and Sports Medicine": [
    { q: "What are the eligibility criteria for the Fellowship in Arthroscopy and Sports Medicine?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally." },
    { q: "What does the Arthroscopy Fellowship curriculum include?", a: "The 12-month program comprises 24 modules covering sports injury assessment, clinical diagnosis, imaging, arthroscopy equipment, knee and shoulder procedures, ligament surgery, joint preservation, rehabilitation, injury prevention, sports emergencies and emerging technologies." },
    { q: "Does the Fellowship in Arthroscopy and Sports Medicine offer clinical training?", a: "The program highlights clinical workshops using real sports injury and arthroscopy case studies, along with clinical training through partner sports medicine centres and orthopaedic hospitals. Contact Medical Global Academy to confirm the practical components and training arrangements available in your chosen format." },
    { q: "What is the fee for the online and hybrid Arthroscopy Fellowship?", a: "The listed total program cost is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The registration fee is listed as ₹50,000. Contact Medical Global Academy to confirm whether this fee is included in the total cost or payable separately, along with the applicable payment schedule." },
    { q: "How can eligible doctors apply for the Fellowship in Arthroscopy and Sports Medicine?", a: "Eligible doctors can contact Medical Global Academy through its official course enquiry channel to request application instructions, confirm the admission requirements and review the program details before enrolling. The program lists CPD-aligned certification and ACTD-aligned certification; applicants should confirm the applicable certification terms before registration." },
  ],

  "Fellowship in Aesthetic Dermatology": [
    { q: "Who is eligible for the Fellowship in Aesthetic Dermatology?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally, subject to applicable admission and registration requirements." },
    { q: "What are the fees for the Aesthetic Dermatology Fellowship?", a: "The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in the total cost, along with the payment schedule and any additional charges." },
    { q: "How long is the programme, and which study options are available?", a: "The Fellowship in Aesthetic Dermatology runs for 12 months and offers online and hybrid study options. The programme highlights flexible learning, clinical workshops and dermatology case simulations. Confirm the timetable and practical-training arrangements for your chosen format before enrolling." },
    { q: "What does the cosmetic dermatology fellowship curriculum cover?", a: "The 24-module curriculum includes facial anatomy, aesthetic assessment, skin biology, treatment planning, cosmeceuticals, chemical peels, botulinum toxin, dermal fillers, laser procedures, regenerative aesthetics, hair and body treatments, and patient safety. Confirm which modules are accessible at enrolment and which procedures include supervised practical training." },
    { q: "What certification is offered, and how can doctors apply?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Eligible doctors can contact Medical Global Academy through the programme page to confirm the certificate issuer, certification terms, admission requirements and current application process before registering." },
  ],

  "Fellowship in Pediatric Ophthalmology": [
    { q: "Who is eligible for the Pediatric Ophthalmology Fellowship?", a: "Applicants must hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. The program is open to doctors practising in India and internationally." },
    { q: "What is the duration and curriculum of the Pediatric Ophthalmology & Strabismus Fellowship?", a: "The fellowship runs for 12 months and includes 24 modules covering pediatric eye examination, visual development, refraction, amblyopia, strabismus, pediatric cataract, congenital eye disorders, and other areas of pediatric ophthalmology. Refer to the official curriculum for the full module details." },
    { q: "What are the fees for the Pediatric Ophthalmology Fellowship?", a: "The listed total cost is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000. Contact Medical Global Academy to confirm whether the registration fee is included in the total cost or payable separately, and to verify current payment terms." },
    { q: "What clinical training and learning formats are available?", a: "The program offers online and hybrid learning options and highlights clinical training in collaboration with pediatric eye hospitals and child vision centers. Contact Medical Global Academy to confirm the practical training arrangements, in-person requirements, and components available under each format." },
    { q: "What certification is offered with the Pediatric Ophthalmology Fellowship?", a: "The program lists CPD-aligned and ACTD-aligned certification. Before enrolling, confirm the certificate issuer, completion requirements, and applicable recognition directly with Medical Global Academy. This alignment should not automatically be interpreted as government accreditation or a specialist medical qualification." },
  ],

  "Fellowship in Neurology": [
    { q: "What is the eligibility for the Fellowship in Neurology?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally, subject to the academy’s admission requirements. Contact admissions to confirm your eligibility before applying." },
    { q: "What is the duration of the Neurology Fellowship in India?", a: "The Fellowship in Neurology is listed as a 12-month programme. Confirm the current batch schedule, learning commitments, assessment process and completion requirements with Medical Global Academy before enrolling." },
    { q: "What are the fees for the Fellowship in Neurology?", a: "The registration fee is ₹50,000. The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. Contact Medical Global Academy to confirm the latest fees, payment terms and any additional charges before registration." },
    { q: "Is an online Fellowship in Neurology available?", a: "The programme lists online and hybrid learning options with flexible, self-paced study. Before choosing a format, confirm its availability, the delivery of clinical workshops, and whether any hospital-based or supervised clinical training is included." },
    { q: "What certification is provided after the Fellowship in Neurology?", a: "Medical Global Academy describes its certification as CPD-aligned and ACTD-aligned. Before enrolling, verify the exact certificate title, issuing body, accreditation scope, assessment criteria and completion requirements directly with the academy." },
  ],

  "Fellowship in Gastrointestinal Oncology": [
    { q: "Who is eligible for the Fellowship in Gastrointestinal Oncology?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally." },
    { q: "What is the duration and format of the GI oncology fellowship?", a: "The programme runs for 12 months and offers online and hybrid study options. Learning includes expert-led sessions and case-based workshops. Confirm the schedule, assessment requirements and details of any clinical training with Medical Global Academy." },
    { q: "What are the fees for the Fellowship in Gastrointestinal Oncology?", a: "The listed registration fee is ₹50,000. The total programme cost is ₹1,50,000 for online study and ₹1,80,000 for hybrid study. Contact MGA to confirm whether the registration fee is included in the total cost and to check the payment schedule." },
    { q: "What topics are covered in the GI oncology fellowship curriculum?", a: "The 24-module curriculum covers gastrointestinal cancer biology, molecular classification, oesophageal and gastric cancers, colorectal cancer, pancreatic and liver malignancies, precision oncology, targeted therapies, immunotherapy, surgical and radiation oncology, molecular diagnostics, liquid biopsy and AI in oncology. Confirm module availability and access arrangements with MGA." },
    { q: "What certification is offered after the Fellowship in Gastrointestinal Oncology?", a: "The programme lists CPD-aligned and ACTD-aligned certification. Before enrolling, applicants should confirm the certificate-issuing body, completion requirements and recognition relevant to their professional needs directly with Medical Global Academy." },
  ],

  "Fellowship in Spine Surgery": [
    { q: "What are the eligibility criteria for the Fellowship in Spine Surgery?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "What is the duration and curriculum of the Spine Surgery Fellowship?", a: "The Fellowship in Spine Surgery is a 12-month programme. Its curriculum covers spinal anatomy and biomechanics, spine pathology and preoperative management, minimally invasive spine surgery, spinal deformity and reconstruction, spine trauma, spinal tumours and infections, spinal fusion, complications, evidence-based practice and other spine-related topics." },
    { q: "Is the Spine Surgery Fellowship available online and in a hybrid format?", a: "MGA lists online and hybrid learning pathways. The programme information describes online modules, workshops, case discussions and mentorship. Hospital-based clinical exposure and supervised procedural participation depend on the selected pathway. Confirm the delivery format, clinical-training arrangements, location and any additional requirements with MGA before enrolment." },
    { q: "What are the fees for the Fellowship in Spine Surgery at MGA?", a: "The listed programme costs are ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. A registration fee of ₹50,000 is also listed. Contact MGA to confirm whether this registration fee is included in or charged separately from the programme cost, and to obtain the current payment schedule and refund terms before paying." },
    { q: "What certificate or accreditation is provided after completing the Spine Surgery Fellowship?", a: "MGA’s programme information mentions a certificate on completion and CPD- or ACTD-aligned certification. Before enrolling, confirm the exact certificate title, awarding organisation and applicable accreditation details with MGA. CPD/ACTD alignment should not be assumed to confer specialist registration, independent surgical privileges or automatic recognition by a medical regulator." },
  ],

  "Fellowship in Pediatrics Neonatology": [
    { q: "Who is eligible for the Pediatric Neonatology Fellowship?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience may be eligible. Doctors practising in India and internationally can contact Medical Global Academy (MGA) to confirm admission requirements." },
    { q: "Is an online Neonatology Fellowship available at MGA?", a: "Yes, Medical Global Academy offers online and hybrid formats for its 12-month fellowship. Applicants should contact MGA to confirm the learning format, schedule, and any practical learning requirements before enrolling." },
    { q: "What does the Fellowship in Pediatric Neonatology cover?", a: "The 24-module curriculum covers neonatal resuscitation, preterm and extremely low-birth-weight infant care, respiratory support, neonatal sepsis, nutrition, neurological disorders, cardiovascular medicine, neuroimaging, developmental care, patient safety, research, and emerging digital technologies." },
    { q: "What is the total fee for the Neonatology Fellowship?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in both totals. Contact MGA to confirm the payment schedule and applicable terms." },
    { q: "How can I apply for the Pediatric Neonatology Fellowship at MGA?", a: "Contact MGA’s admissions team to confirm the current intake dates, required documents, and application process. Review the eligibility criteria, select your preferred study format, and verify the admission requirements before applying." },
  ],

  "Fellowship in Pediatrics": [
    { q: "Who is eligible for the Fellowship in Pediatrics?", a: "The Fellowship in Pediatrics is intended for MBBS-qualified doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. Eligible doctors practising in India or internationally can contact Medical Global Academy to confirm admission requirements and any additional documentation needed." },
    { q: "Is the Fellowship in Pediatrics available online and in a hybrid format?", a: "Yes, the program offers online and hybrid study options. Learning activities may include live sessions, recorded lectures, digital resources and clinical case discussions. Hospital-based clinical training depends on the selected format, location and confirmed placement arrangements. Contact MGA to verify the schedule and practical training availability before enrolling." },
    { q: "What does the 12-month pediatric fellowship include?", a: "The program covers general pediatrics, neonatal care, pediatric emergencies, critical care principles, infectious diseases, growth and development, nutrition, adolescent health and other pediatric specialties. The curriculum lists 24 modules, which are included after enrolment according to the program information provided. Confirm the learning schedule and assessment requirements with MGA." },
    { q: "What are the fees for the Fellowship in Pediatrics?", a: "The listed total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program, including the ₹50,000 registration fee. Contact Medical Global Academy to confirm the current fee schedule, payment terms and any applicable additional charges before completing enrolment." },
    { q: "What certification is provided after completing the Fellowship in Pediatrics?", a: "The program information mentions CPD-aligned and ACTD-aligned certification. The exact certificate issuer, accreditation or alignment status, and completion requirements should be confirmed directly with Medical Global Academy before enrolment. Professional recognition may vary by employer, institution and relevant regulatory authority." },
  ],

  "Fellowship in Geriatric Medicine": [
    { q: "Who is eligible for the Fellowship in Geriatric Medicine?", a: "Applicants must hold an MBBS degree, have valid NMC or State Medical Council registration, and have at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm the required documents and current admission criteria before applying." },
    { q: "What is the fee for the Fellowship in Geriatric Medicine?", a: "The listed total programme cost is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The registration fee is ₹50,000. Contact Medical Global Academy to confirm the payment schedule, applicable taxes or additional charges, and whether the registration fee is included in the total programme cost." },
    { q: "Is the Geriatric Medicine Fellowship available online?", a: "Yes. Medical Global Academy offers the programme in online and hybrid formats. Doctors considering a geriatric medicine fellowship online should confirm the teaching schedule, attendance requirements, assessment format and any practical or in-person components applicable to their selected format before enrolling." },
    { q: "How long is the Fellowship in Geriatric Medicine, and what does it cover?", a: "The programme runs for 12 months and includes 24 curriculum modules. Training topics include comprehensive geriatric assessment, frailty, geriatric pharmacology, dementia, falls, chronic conditions, rehabilitation, integrated care and palliative medicine. Contact MGA for the current curriculum, assessment requirements and details of the learning format." },
    { q: "What certification is offered after completing the Fellowship in Geriatric Medicine?", a: "Medical Global Academy lists CPD- and ACTD-aligned certification for the programme. Before enrolling, applicants should confirm the certificate-issuing organisation, the exact accreditation or alignment status, the requirements for successful completion and the wording that will appear on the certificate. Do not assume that programme completion automatically confers a separate professional licence or specialist qualification." },
  ],

  "Fellowship in Gynae Endoscopy": [
    { q: "Who is eligible for the Fellowship in Gynae Endoscopy?", a: "Applicants need an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. The programme is open to doctors practising in India and internationally. International applicants should confirm the applicable registration and admission requirements with MGA Medical Global Academy." },
    { q: "What is the duration and format of the Gynae Endoscopy Fellowship?", a: "The programme runs for 12 months and offers online and hybrid options. Learning includes self-paced modules, surgical workshops and real endoscopy case studies. Contact MGA to confirm the schedule, clinical training arrangements and practical exposure available in your chosen format." },
    { q: "What is the total fee for the Fellowship in Gynae Endoscopy?", a: "The total online programme fee is ₹1,50,000, while the total hybrid programme fee is ₹1,80,000. Both fees include the ₹50,000 registration fee, which is not charged separately. Contact MGA for the payment schedule and confirmation of any applicable terms." },
    { q: "What certification is provided after completing the programme?", a: "The programme lists a certificate on completion, along with CPD-aligned and ACTD-aligned certification. Applicants should confirm the certificate issuer, completion criteria and applicable certification details with MGA Medical Global Academy before enrolment." },
    { q: "Does the programme include practical training in laparoscopy and hysteroscopy?", a: "The curriculum includes skills-lab simulation, basic procedures, advanced endoscopic techniques and surgical workshops featuring real endoscopy case studies. Clinical training is listed through partner hospitals and endoscopy centres. Confirm the availability and extent of supervised, hands-on training before enrolling." },
  ],

  "Fellowship in Rhinology": [
    { q: "Who is eligible for the Fellowship in Rhinology?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and other countries may enquire, subject to the academy’s admission requirements." },
    { q: "What is the fee for the Fellowship in Rhinology?", a: "The registration fee is ₹50,000. The listed total programme cost is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. Before paying, confirm the payment schedule and whether the registration fee is included in the total cost." },
    { q: "How long is the Fellowship in Rhinology, and which study options are available?", a: "The programme runs for 12 months and lists online and hybrid study options. Contact Medical Global Academy to confirm the learning format, programme requirements and whether supervised clinical exposure is included in your selected option." },
    { q: "What certification is offered with the Fellowship in Rhinology?", a: "The programme lists CPD UK-accredited and ACTD-aligned certification, with a certificate on completion. Before enrolling, confirm the certifying bodies, the exact accreditation or alignment status, and the requirements for receiving the certificate." },
    { q: "How can international doctors apply for the Fellowship in Rhinology?", a: "Doctors applying from outside India should contact Medical Global Academy to confirm international admission availability, qualification acceptance, required documents, payment arrangements and any country-specific conditions. Admission is subject to the academy’s applicable requirements." },
  ],

  "Fellowship in High Risk Pregnancy": [
    { q: "What are the eligibility criteria for the Fellowship in High-Risk Pregnancy?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience. Eligible doctors practising in India and internationally may apply, subject to the academy’s admission requirements." },
    { q: "How long is the High-Risk Pregnancy Fellowship program?", a: "The program runs for 12 months and includes 24 curriculum modules. Learning combines structured course materials, expert-led sessions and case-based discussions. The schedule for workshops, assessments and any practical training depends on the selected format and the academy’s arrangements." },
    { q: "What are the fees for the online and hybrid fellowship programs?", a: "The total program fee is ₹1,50,000 for the online option and ₹1,80,000 for the hybrid option. The stated registration fee is ₹50,000. Before enrolling, contact Medical Global Academy to confirm whether the registration fee is included in the total cost, along with the payment schedule and any additional charges." },
    { q: "What is the difference between the online and hybrid High-Risk Pregnancy Fellowship?", a: "The online program offers flexible, self-paced learning through online modules. The hybrid program combines online learning with additional practical or in-person components as specified by the academy. Confirm the workshop schedule, hospital-based training availability, attendance requirements and any location-related arrangements before choosing a format." },
    { q: "What does the High-Risk Pregnancy Fellowship curriculum include?", a: "The 24-module curriculum covers maternal risk assessment, hypertensive disorders, diabetes and metabolic conditions, cardiac disease, fetal growth and placental assessment, prenatal imaging, multiple pregnancies, preterm birth, obstetric emergencies, high-risk labour and delivery, postpartum care, digital obstetrics, AI and remote monitoring. It also includes multidisciplinary learning, research and case-based activities." },
  ],

  "Fellowship in Trichology": [
    { q: "Who is eligible for the Fellowship in Trichology?", a: "Applicants must hold an MBBS degree with valid NMC or State Medical Council registration and have at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally." },
    { q: "What is the duration of the Fellowship in Trichology?", a: "The Fellowship in Trichology is a 12-month programme with self-paced online and hybrid learning options. Contact MGA Medical Global Academy for details of the learning schedule and arrangements for your preferred format." },
    { q: "What are the fees for the online and hybrid Fellowship in Trichology?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. Both amounts include the ₹50,000 registration fee. Contact MGA Medical Global Academy for the applicable payment schedule and enrolment process." },
    { q: "What does the Fellowship in Trichology curriculum cover?", a: "The 19-module curriculum includes Introduction to Trichology, Dermatology and Hair Disorders, Hair Loss and Alopecia, Hair Restoration Techniques, Trichological Diagnostics, and additional topics covering clinical, therapeutic, and related aspects of hair and scalp disorders. The programme also lists workshops with hair and scalp case simulations and clinical training through partner clinics. Confirm module availability and practical training arrangements with the Academy." },
    { q: "What certification is provided after completing the Trichology Fellowship?", a: "The programme lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. Applicants should confirm the issuing bodies, certification requirements, and completion criteria with MGA Medical Global Academy before enrolling." },
  ],

  "Fellowship in Infertility Management": [
    { q: "Which doctors can join a fellowship in infertility Management?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "What does a fellowship in infertility management cover for male and female patients?", a: "MGA’s fellowship in infertility management covers reproductive endocrinology, ovarian reserve assessment, ovulatory disorders, polycystic ovary syndrome, endometriosis, tubal and uterine factors, recurrent implantation failure and recurrent pregnancy loss. For male patients it includes sperm assessment, advanced semen analysis and sperm DNA fragmentation." },
    { q: "Does the fellowship in infertility cover IVF, ICSI and fertility preservation?", a: "Yes. The fellowship in infertility management covers ovulation induction, controlled ovarian stimulation, IUI, IVF, ICSI, embryo culture, vitrification, frozen embryo transfer and preimplantation genetic testing. It also covers fertility preservation, including oocyte, embryo and ovarian tissue cryopreservation." },
    { q: "How long is the fellowship in infertility management, and is it online?", a: "The fellowship in infertility runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the fellowship in infertility management at MGA?", a: "fellowship in infertility management is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and the current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the fellowship in infertility management?", a: "Yes. After you complete the 12-month fellowship in infertility management, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds an international credential to your professional profile." },
  ],

  "Fellowship in Cosmetology": [
    { q: "What does the Fellowship in Cosmetology cover, from botulinum toxin to lasers?", a: "The Fellowship in Cosmetology covers skin and hair assessment, facial aesthetics, acne and pigmentation disorders, chemical peels, botulinum toxin, dermal fillers, microneedling, platelet-rich plasma, lasers, radiofrequency, body contouring and hair-loss management. It also covers patient selection, injection safety, informed consent and complication prevention." },
    { q: "Which doctors can apply for the Fellowship in Cosmetology?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "Is the Fellowship in Cosmetology a postgraduate degree?", a: "No. The Fellowship in Cosmetology is a professional skill-development fellowship. It is not a postgraduate medical degree, a NEET-based PG residency or a regular 2-year medical college seat." },
    { q: "How long is the Fellowship in Cosmetology, and can I do it online?", a: "The Fellowship in Cosmetology runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the Fellowship in Cosmetology at MGA?", a: "The Fellowship in Cosmetology is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the Fellowship in Cosmetology?", a: "Yes. After you complete the 12-month Fellowship in Cosmetology, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],

  "Fellowship in Neuroendoscopy": [
    { q: "What does a Neuroendoscopy Fellowship cover?", a: "MGA’s Neuroendoscopy Fellowship covers minimally invasive neurosurgical techniques used in the diagnosis and treatment of neurological disorders. It includes neuroendoscopic anatomy, endoscopic approaches to ventricular and skull-base lesions, hydrocephalus management and endoscopic third ventriculostomy." },
    { q: "Who can apply for the Neuroendoscopy Fellowship?", a: "Applicants must have an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience. Doctors practising in India and internationally may enquire about admission. International applicants should confirm the registration and documentation requirements applicable to their circumstances with MGA before applying." },
    { q: "Does the Neuroendoscopy Fellowship teach hydrocephalus and tumor management?", a: "Yes. The Neuroendoscopy Fellowship covers hydrocephalus management, endoscopic third ventriculostomy, intraventricular tumor evaluation and colloid cyst management. It also covers endoscopic techniques for selected spinal and cranial conditions." },
    { q: "How long is the Fellowship in Neuroendoscopy, and is it online?", a: "The Fellowship in Neuroendoscopy runs for 12 months in online and hybrid formats. Online learning includes live sessions with expert faculty, recorded classes, e-books and one-year mentorship, with 2–3 classes a month on evenings and weekends. The hybrid option adds clinical training at partner hospitals." },
    { q: "What is the fee for the Neuroendoscopy Fellowship at MGA?", a: "The Neuroendoscopy Fellowship is available in two options. The online option costs ₹1,50,000 and the hybrid option costs ₹1,80,000. The ₹50,000 registration fee is included in these totals, so there is no separate charge on top of the program cost. To get the full fee details and current batch dates, fill in the enquiry form on this page and our team will contact you." },
    { q: "Do I get a certificate after the Neuroendoscopy Fellowship?", a: "Yes. After you complete the 12-month Neuroendoscopy Fellowship, clear the final assessment and pass the MCQ-based exam, you receive a verifiable certificate from MGA. The certificate comes with CPD- or ACTD-aligned certification, which adds a credential to your professional profile." },
  ],

  "Fellowship in Gynaecologic Oncology": [
    { q: "Who can apply for a fellowship in gynecologic oncology?", a: "Applicants should hold an MBBS degree, have valid registration with the National Medical Commission (NMC) or a State Medical Council, and have at least one year of post-qualification clinical experience. Contact Medical Global Academy to confirm your eligibility before applying." },
    { q: "How long is the fellowship in gynaecologic oncology?", a: "The Fellowship in Oncogynecology has a duration of 12 months. Online and hybrid learning options are listed for the programme. Contact the admissions team to confirm the schedule, module access, mentorship arrangements and availability of clinical workshops and case simulations." },
    { q: "What is the fee for the Fellowship in Oncogynecology?", a: "The listed programme fees are ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. A registration fee of ₹50,000 is also listed. Confirm with Medical Global Academy whether the registration fee is included in the total programme fee, along with the payment schedule and any applicable additional charges." },
    { q: "What does the gynae oncology fellowship cover?", a: "The curriculum includes oncogynecology fundamentals, surgical techniques, chemotherapy and systemic therapies, radiation oncology, multidisciplinary care, clinical research, precision medicine and supportive care. Ask the admissions team to confirm which modules, workshops and case simulations are currently available in your selected learning format." },
    { q: "How can doctors apply for a gynae oncology fellowship in India?", a: "Doctors interested in a gynae oncology fellowship in India can contact Medical Global Academy to confirm eligibility, programme fees, online or hybrid options, certification terms and admission requirements. Before enrolling, review the curriculum and clarify any questions about payment terms and available learning support." },
  ],

  "Fellowship in GI Endoscopy": [
    { q: "Who is eligible for the Fellowship in GI Endoscopy?", a: "Applicants must have an MBBS degree with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience. The program is open to eligible doctors practising in India and internationally. Contact Medical Global Academy to confirm your eligibility before applying." },
    { q: "What is the duration and learning format of the GI Endoscopy fellowship?", a: "The fellowship runs for 12 months. Online and hybrid program options are listed. The availability of hands-on or supervised clinical training may depend on the selected option, so confirm the teaching format, practical requirements and schedule with the academy before enrolling." },
    { q: "What are the fees for the Fellowship in GI Endoscopy in India?", a: "The listed total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The registration fee is ₹50,000 and is stated as included in the total fee. Confirm the payment schedule and any additional charges with Medical Global Academy before making payment." },
    { q: "What topics are covered in the GI Endoscopy fellowship curriculum?", a: "The curriculum lists 15 modules covering modern GI endoscopy, endoscopic imaging, upper GI endoscopy, colonoscopy, capsule endoscopy, endoscopic haemostasis, advanced polypectomy, ERCP, endoscopic ultrasound and other therapeutic techniques. Confirm which modules are currently accessible and which practical training components are included in your selected program." },
    { q: "What certification is offered after completing the Fellowship in GI Endoscopy?", a: "The program lists CPD-aligned and ACTD-aligned certification, along with a certificate on completion. The certificate is subject to the program’s completion requirements. Before enrolling, ask Medical Global Academy to confirm the certificate issuer, the exact accreditation or alignment status, and the requirements for receiving the certificate." },
  ],

  "Fellowship in Oral Radiology": [
    { q: "What are the eligibility criteria for the Fellowship in Oral Radiology?", a: "Applicants must have an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of clinical experience after qualification. The program is listed for eligible doctors practising in India and internationally. Contact MGA to confirm your eligibility before applying." },
    { q: "What is the duration and fee of the Fellowship in Oral Radiology?", a: "The program duration is 12 months. The total fee is ₹1,50,000 for the online format and ₹1,80,000 for the hybrid format. The ₹50,000 registration fee is included in the total program fee, not charged separately. Contact MGA to confirm the payment schedule and any applicable terms." },
    { q: "What does the Oral Radiology Fellowship curriculum cover?", a: "The 24-module curriculum covers digital dental radiography, cone-beam computed tomography (CBCT), head and neck CT, MRI, radiographic anatomy, image interpretation, implant and craniofacial imaging, oral pathology, oncology, trauma, ultrasound and radiation protection. It also includes topics such as 3D visualization, AI and radiomics in oral radiology." },
    { q: "Is the Fellowship in Oral Radiology available online and in hybrid mode?", a: "Yes. MGA lists online and hybrid learning options. The program highlights self-paced learning, clinical workshops using dental imaging cases and mentorship from practising faculty. Practical training arrangements and format-specific requirements may differ, so confirm the details with MGA before choosing your preferred format." },
    { q: "What certification is offered after completing the Fellowship in Oral Radiology?", a: "MGA lists CPD-aligned and ACTD-aligned certifications, along with a certificate on completion. The exact issuing bodies, certification conditions and completion requirements should be confirmed with MGA before enrolment. Review these details to understand which credentials you will receive after successfully completing the program." },
  ],

  "Fellowship in Therapeutic Endoscopy in GI Surgery": [
    { q: "Who is eligible for the Fellowship in Therapeutic Endoscopy in GI Surgery?", a: "Applicants must hold an MBBS degree, have registration with the NMC or a State Medical Council, and have at least one year of post-qualification clinical experience. The programme is open to eligible doctors practising in India and internationally." },
    { q: "What is the duration of the therapeutic endoscopy fellowship?", a: "The programme duration is 12 months. The curriculum covers therapeutic gastrointestinal endoscopy principles, procedural preparation, selected endoscopic techniques, patient safety and post-procedure care." },
    { q: "Are online and hybrid options available for this surgical endoscopy fellowship?", a: "Yes. Medical Global Academy offers online and hybrid programme options. Doctors can review both formats and contact the academy to confirm the delivery details before enrolling." },
    { q: "Which topics are covered in the fellowship curriculum?", a: "The curriculum includes gastrointestinal bleeding management, polypectomy, selected mucosal resection, dilation, foreign body retrieval, and an introduction to biliary and pancreatic endoscopy, including ERCP. It also covers sedation considerations, patient safety, complication recognition, infection prevention and post-procedure care. Advanced techniques depend on the programme syllabus." },
    { q: "What are the fees for the fellowship, and what certification is offered?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the stated total, not charged in addition. The programme offers CPD-aligned and ACTD-aligned certifications, along with a certificate on completion. Contact Medical Global Academy to confirm enrolment and certification details." },
  ],

  "Fellowship in Aesthetic Dentistry Surgery": [
    { q: "Who is eligible for the Fellowship in Aesthetic Dentistry Surgery?", a: "The program is intended for eligible dental professionals with a BDS or MDS qualification. Applicants must also meet the applicable post-BDS clinical experience and registration requirements. Please confirm the minimum experience duration and accepted registration requirements with Medical Global Academy before applying." },
    { q: "What is the duration of the Aesthetic Dentistry Surgery Fellowship?", a: "The Fellowship in Aesthetic Dentistry Surgery is a 12-month program. Applicants can review the curriculum, learning format and program requirements with Medical Global Academy before enrolment." },
    { q: "What are the fees for the Fellowship in Aesthetic Dentistry Surgery?", a: "The total fee is ₹1,50,000 for the online program and ₹1,80,000 for the hybrid program. The stated ₹50,000 registration fee is included in the total fee, not added on top of it. Applicants should confirm the payment schedule and applicable terms with Medical Global Academy." },
    { q: "What topics are covered in the Aesthetic Dentistry Surgery Fellowship?", a: "The curriculum includes smile design, facial aesthetics, digital smile analysis, tooth whitening, shade selection, composite bonding, veneers, ceramic restorations, aesthetic crowns, gingival aesthetics, periodontal principles, dental materials and adhesive techniques. It also covers patient assessment, personalised treatment planning, complication prevention, long-term maintenance and clinical case discussions." },
    { q: "What certification and faculty mentorship does the fellowship offer?", a: "The program lists CPD-aligned and ACTD-aligned certification, mentorship from practising faculty and a certificate on completion. Applicants should verify the certification issuer, recognition, assessment requirements and completion criteria with Medical Global Academy before enrolment" },
  ],

  "Fellowship in Trauma Pain Management": [
    { q: "Who is eligible for the Fellowship in Trauma Pain Management?", a: "Doctors with an MBBS degree, valid NMC or State Medical Council registration, and at least one year of post-qualification clinical experience are eligible to apply. The programme is open to doctors practising in India and internationally." },
    { q: "What topics are covered in the Trauma Pain Management Fellowship course?", a: "The curriculum covers trauma assessment and initial stabilisation, pain physiology and clinical scoring, acute and chronic pain management, multimodal analgesia, pharmacological treatment principles, and an introduction to regional anaesthesia and nerve-block techniques. It also includes emergency and musculoskeletal pain, neuropathic and postoperative pain, rehabilitation, patient safety, and case discussions." },
    { q: "What is the duration of the Fellowship in Trauma Pain Management?", a: "The programme duration is 12 months. Applicants should review the official course details for the learning schedule and programme requirements before enrolling." },
    { q: "What are the online and hybrid fees for this fellowship?", a: "The listed total programme fee is ₹1,50,000 for online learning and ₹1,80,000 for the hybrid programme. A ₹50,000 registration fee is also listed. Confirm with Medical Global Academy whether the registration fee is included in or adjusted against the total programme fee before making payment." },
    { q: "What certification and faculty support does the programme offer?", a: "The programme includes mentorship from practising faculty, CPD-aligned and ACTD-aligned certification, and a certificate on completion. Applicants should confirm the applicable certification requirements and completion criteria with Medical Global Academy before enrolling." },
  ],

  "Fellowship in Breast Onco Surgery": [
    { q: "Who is eligible for the Fellowship in Breast Onco-Surgery?", a: "Doctors with an MBBS degree, valid registration with the National Medical Commission (NMC) or a State Medical Council, and at least one year of post-qualification clinical experience can apply, subject to the programme’s admission requirements." },
    { q: "What does the breast surgical oncology fellowship curriculum cover?", a: "The 24-module curriculum covers breast imaging, pathology, molecular classification, cancer staging, treatment planning, breast-conserving surgery, mastectomy, axillary procedures, oncoplastic surgery, reconstruction and multidisciplinary care." },
    { q: "What are the fees for the online and hybrid fellowship programmes?", a: "The total fee is ₹1,50,000 for the online programme and ₹1,80,000 for the hybrid programme. The ₹50,000 registration fee is included in the applicable total programme fee and is not an additional charge." },
    { q: "What learning formats are available for this fellowship?", a: "Medical Global Academy offers online and hybrid learning formats. Learning resources include recorded lectures, interactive sessions, case discussions, digital materials, assignments and MCQ assessments. Confirm the schedule and participation requirements for workshops under your chosen format before enrolling." },
    { q: "Does the Fellowship in Breast Onco-Surgery include clinical workshops?", a: "The programme highlights include surgical workshops with breast cancer case simulations, guidance from practising faculty and clinical training partnerships with cancer hospitals and oncology centres. Contact MGA to confirm the practical training arrangements and opportunities available in your selected format." },
  ],

  /* ---- Fellowship FAQs (from sheet) ---- */
  "fellowship-in-clinical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Clinical Oncology?",
      a: "MBBS doctors with at least one year of clinical experience after qualification can apply. Applicants practising in India must have valid NMC or State Medical Council registration. International applicants should contact MGA to confirm the accepted medical qualifications, registration requirements and admission process.",
    },
    {
      q: "What is the duration of the Clinical Oncology Fellowship?",
      a: "The Fellowship in Clinical Oncology is a 12-month programme. Applicants should contact MGA for details about the academic schedule, mentorship arrangements, assessment and completion requirements.",
    },
    {
      q: "What is the difference between Online and Hybrid learning modes?",
      a: "The programme offers two learning modes. Online mode provides the academic learning option without clinical training. Hybrid mode combines the academic programme with clinical training opportunities, depending on training-centre availability and confirmed arrangements. Contact MGA to understand the learning arrangements before enrolment.",
    },
    {
      q: "Does the Fellowship in Clinical Oncology include clinical training?",
      a: "Yes. Clinical training opportunities are available only in Hybrid mode. Online mode does not include clinical training. The training location, duration, schedule, supervision and practical activities depend on confirmed arrangements with the training centre. Applicants should also confirm whether the clinical component includes observation, case discussions or supervised practical exposure before enrolment.",
    },
    {
      q: "What are the fees for the Fellowship in Clinical Oncology?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is already included in both amounts, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-advanced-medical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Advanced Medical Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International applicants should contact Medical Global Academy to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Advanced Medical Oncology?",
      a: "The programme focuses on disease-specific systemic treatment, treatment sequencing and drug resistance. It also explores how doctors can relate clinical findings to treatment decisions, review available medical evidence and recognise when specialist oncology input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The Fellowship in Advanced Medical Oncology runs for 12 months. Doctors can choose between Online and Hybrid learning modes. The programme also includes mentorship from practising faculty. Contact MGA to confirm the current learning schedule, study resources and mentorship arrangements.",
    },
    {
      q: "Does the Fellowship in Advanced Medical Oncology include clinical training?",
      a: "Clinical training opportunities are available only in the Hybrid mode. The Online mode does not include clinical training. Before enrolment, contact MGA to confirm the training centre, duration, schedule, supervision and type of clinical exposure available.",
    },
    {
      q: "What are the fees for the Fellowship in Advanced Medical Oncology?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is already included in the total programme fee, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-systemic-cancer-therapy": [
    {
      q: "Who is eligible for the Fellowship in Systemic Cancer Therapy?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Systemic Cancer Therapy?",
      a: "The programme focuses on three key areas: systemic treatment selection, response assessment and toxicity monitoring. It also helps doctors understand how clinical findings relate to treatment decisions, review available medical evidence and recognise when specialist oncology input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The Fellowship in Systemic Cancer Therapy runs for 12 months. Doctors can choose between Online and Hybrid learning modes. The programme also includes mentorship from practising faculty. Clinical training opportunities are available only through the Hybrid mode, subject to centre availability and training arrangements.",
    },
    {
      q: "Does the Fellowship in Systemic Cancer Therapy include clinical training?",
      a: "Yes. Clinical training opportunities are available only in the Hybrid mode. The Online mode does not include clinical training. Before enrolment, contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure available.",
    },
    {
      q: "What are the fees for the Fellowship in Systemic Cancer Therapy?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is already included in both fees, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-chemotherapy-management": [
    {
      q: "Who is eligible for the Fellowship in Chemotherapy Management?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Chemotherapy Management Fellowship?",
      a: "The 24-module curriculum covers cancer biology, chemotherapy principles, anticancer drug classification, pharmacology, treatment planning and dose calculations. Doctors also study chemotherapy approaches for different cancers, targeted therapy, immunotherapy, hormonal therapy, treatment-related side effects, febrile neutropenia, oncological emergencies and supportive care.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The Fellowship in Chemotherapy Management Program runs for 12 months. Doctors can choose between Online and Hybrid modes. Online training covers chemotherapy protocols, patient assessment, treatment eligibility, dose calculations, drug safety and toxicity monitoring. The Hybrid mode also includes clinical training through chemotherapy case discussions.",
    },
    {
      q: "Does the Fellowship in Chemotherapy Management include clinical training?",
      a: "Yes. MGA offers clinical training only in the Hybrid mode through chemotherapy case discussions. The Online mode does not include clinical training. Before enrolment, contact MGA to confirm the training centre, schedule, duration, supervision and available clinical learning activities.",
    },
    {
      q: "What are the fees for the Fellowship in Chemotherapy Management?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. MGA includes the ₹50,000 registration fee in both fees, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-precision-oncology": [
    {
      q: "Who is eligible for the Fellowship in Precision Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What does the Precision Oncology Course cover?",
      a: "The 24-module curriculum covers cancer genomics, next-generation sequencing (NGS), molecular profiling, biomarker identification and molecular diagnostics. It also includes liquid biopsy, bioinformatics, targeted therapies, immunotherapy, pharmacogenomics and precision-based approaches to solid tumours and haematological malignancies.",
    },
    {
      q: "What are the Online and Hybrid learning options in this programme?",
      a: "The 12-month programme offers Online and Hybrid modes. Both include online learning on molecular profiling, genomic reports, biomarkers and personalised cancer treatment approaches. The Hybrid mode also offers clinical training through precision oncology case discussions, while the Online mode does not include clinical training.",
    },
    {
      q: "Does the International Fellowship in Precision Oncology accept doctors from outside India?",
      a: "The programme is open to eligible international applicants. Doctors applying from outside India should contact Medical Global Academy (MGA) to confirm country-specific medical registration, admission requirements and available learning arrangements before applying.",
    },
    {
      q: "What is the fee for the Precision Oncology Fellowship?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-geriatric-oncology": [
    {
      q: "Who is eligible for the Fellowship in Geriatric Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What areas of geriatric cancer care does the programme cover?",
      a: "The programme focuses on frailty assessment, age-related health needs, competing health risks and age-sensitive treatment planning. It helps doctors understand how existing medical conditions and overall health may affect cancer care decisions for older adults.",
    },
    {
      q: "Is an Online Fellowship in Geriatric Oncology available?",
      a: "Yes. MGA offers an Online learning mode for doctors who want to study geriatric oncology remotely. A Hybrid option is also available. Contact MGA to confirm the learning format, schedule and other arrangements for each mode.",
    },
    {
      q: "What is the duration and certification offered by this programme?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification.",
    },
    {
      q: "What are the fees for the Online and Hybrid programmes?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-adolescent-and-young-adult-oncology": [
    {
      q: "Who is eligible for the Fellowship in Adolescent and Young Adult Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What does the Adolescent and Young Adult Oncology Fellowship cover?",
      a: "The programme focuses on age-specific cancers, fertility considerations and survivorship needs among adolescents and young adults. It also introduces care considerations related to cancer treatment, age-related needs and follow-up.",
    },
    {
      q: "Is an Online Fellowship in Adolescent and Young Adult Oncology available?",
      a: "Yes. MGA offers an Online learning mode for doctors who want to study remotely. A Hybrid option is also available. The Hybrid mode includes clinical training, while the Online mode does not. Contact MGA to confirm the learning schedule and Hybrid training arrangements.",
    },
    {
      q: "What is the duration and certification offered by this programme?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification.",
    },
    {
      q: "What are the fees for the Online and Hybrid programmes?",
      a: "The total fee is ₹1,50,000 for Online mode anab d ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-cancer-therapeutics": [
    {
      q: "Who is eligible for the Fellowship in Cancer Therapeutics?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics does the Fellowship in Cancer Therapeutics cover?",
      a: "The programme focuses on cancer therapeutic mechanisms, treatment selection and the assessment of potential treatment benefits and risks. It also covers the role of clinical evidence in treatment planning and the importance of specialist input when needed. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "Is an Online Fellowship in Cancer Therapeutics available?",
      a: "Yes. MGA offers an Online learning mode for doctors who want to study remotely. A Hybrid mode is also available. The Online mode does not include clinical training. Doctors interested in the Hybrid mode should contact MGA to confirm its training arrangements, schedule and location.",
    },
    {
      q: "What is the duration and certification offered by this fellowship?",
      a: "The Fellowship in Cancer Therapeutics runs for 12 months and includes mentorship from practising faculty. Participants who meet the programme's completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification.",
    },
    {
      q: "What are the Cancer Therapeutics Fellowship fees?",
      a: "The total fee for the Online mode is ₹1,50,000, while the Hybrid mode costs ₹1,80,000. The ₹50,000 registration fee is included in both programme fees, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-clinical-radiation-oncology": [
    {
      q: "Who is eligible for the Fellowship in Clinical Radiation Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics does the Fellowship in Clinical Radiation Oncology cover?",
      a: "The programme focuses on radiation treatment indications, treatment planning and the effects of radiation on healthy tissues. It also covers key factors in radiation therapy decisions, treatment risks and the role of medical evidence in clinical practice. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "Is an Online Fellowship in Clinical Radiation Oncology available?",
      a: "Yes. MGA offers an Online mode for doctors who want to study remotely, along with a Hybrid mode. The Online mode does not include clinical training, while the Hybrid mode includes clinical training. Contact MGA to confirm the Hybrid training centre, schedule, duration and supervision arrangements.",
    },
    {
      q: "What is the duration and certification offered by this fellowship?",
      a: "The Fellowship in Clinical Radiation Oncology runs for 12 months and includes mentorship from practising faculty. Participants who meet the programme completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification.",
    },
    {
      q: "What are the fees for the Fellowship in Clinical Radiation Oncology?",
      a: "The Online and Hybrid programme fees may differ. Contact Medical Global Academy to confirm the current programme fees, registration charges and available payment options before applying.",
    },
  ],
  "fellowship-in-advanced-radiation-oncology": [
    {
      q: "Who is eligible for the Fellowship in Advanced Radiation Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics does the Fellowship in Advanced Radiation Oncology cover?",
      a: "The programme focuses on complex radiation treatment planning, image guidance and re-irradiation considerations. It also covers the role of clinical findings, medical evidence and treatment risks in radiation therapy decisions. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "What is the duration of the Fellowship in Advanced Radiation Oncology?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Contact Medical Global Academy to understand the programme structure, learning schedule and completion requirements.",
    },
    {
      q: "Does the Advanced Radiation Oncology course include faculty mentorship?",
      a: "Yes. The programme includes mentorship from practising faculty. Doctors can contact MGA to learn more about the mentorship structure, faculty interaction and academic support available during the programme.",
    },
    {
      q: "What certification do participants receive after completing this fellowship?",
      a: "Participants who meet the programme completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. Contact MGA to confirm the assessment process and certificate details before applying.",
    },
  ],
  "fellowship-in-image-guided-radiation-therapy-igrt": [
    {
      q: "Who is eligible for the Fellowship in Image-Guided Radiation Therapy (IGRT)?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics does the Fellowship in Image-Guided Radiation Therapy cover?",
      a: "The programme focuses on image registration, target localisation and setup verification. It also covers how doctors review medical images, identify treatment targets and use imaging findings when reviewing radiation treatment plans. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "What is the duration of the IGRT fellowship?",
      a: "The Fellowship in Image-Guided Radiation Therapy runs for 12 months. The programme also includes mentorship from practising faculty. Contact MGA to understand the learning structure and programme completion requirements.",
    },
    {
      q: "Does the Fellowship in Image-Guided Radiation Therapy include faculty mentorship?",
      a: "Yes. The programme includes mentorship from practising faculty. Contact MGA to learn more about the mentorship format, faculty interaction and academic support available during the programme.",
    },
    {
      q: "What certification do participants receive after completing the IGRT fellowship?",
      a: "Participants who meet the programme completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. Contact Medical Global Academy to confirm the assessment process and certificate details before applying.",
    },
  ],
  "fellowship-in-intensity-modulated-radiation-therapy-imrt": [
    {
      q: "Who is eligible for the Fellowship in Intensity-Modulated Radiation Therapy (IMRT)?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Intensity-Modulated Radiation Therapy?",
      a: "The programme focuses on three key areas: inverse planning, dose optimisation and treatment plan quality assessment. It helps doctors understand the planning principles used in intensity-modulated radiation therapy. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "What is the IMRT course fee for Online and Hybrid modes?",
      a: "The total IMRT course fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both total programme fees, so there is no additional registration charge. Contact MGA to confirm the available payment options.",
    },
    {
      q: "What is the duration of the IMRT fellowship?",
      a: "The Fellowship in Intensity-Modulated Radiation Therapy runs for 12 months. Participants also receive mentorship from practising faculty during the programme. Contact MGA to learn about the programme schedule and completion requirements.",
    },
    {
      q: "What certification do participants receive after completing the IMRT fellowship?",
      a: "Participants who meet the programme completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. Contact Medical Global Academy to confirm the assessment process and certificate details before applying.",
    },
  ],
  "fellowship-in-brachytherapy": [
    {
      q: "Who is eligible for the Fellowship in Brachytherapy?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Brachytherapy?",
      a: "The programme focuses on applicator selection, image-based planning and dose evaluation. It also explores how clinical findings and available medical evidence support treatment decisions and when specialist guidance may be needed. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "What is the duration and learning format of the brachytherapy fellowship?",
      a: "The Fellowship in Brachytherapy runs for 12 months and offers Online and Hybrid learning modes. Participants also receive mentorship from practising faculty. Clinical training is available only in Hybrid mode.",
    },
    {
      q: "Does the brachytherapy fellowship include clinical training?",
      a: "Yes. Clinical training is available only in Hybrid mode. The Online mode does not include clinical training. Contact MGA to confirm the Hybrid training centre, schedule, duration and supervision arrangements before enrolment.",
    },
    {
      q: "What is the brachytherapy course fee for Online and Hybrid modes?",
      a: "The total Online programme fee is ₹1,50,000, while the Hybrid programme fee is ₹1,80,000. The ₹50,000 registration fee is included in both total fees, so there is no additional registration charge. Contact MGA to confirm the available payment options.",
    },
  ],
  "fellowship-in-proton-beam-therapy": [
    {
      q: "Who is eligible for the Fellowship in Proton Beam Therapy?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Proton Beam Therapy?",
      a: "The 24-module curriculum covers four main areas: proton physics and radiobiology; patient selection and clinical indications; treatment planning and delivery techniques; and clinical applications across different cancer types. Key topics include the Bragg peak, radiation dosimetry, target delineation, dose optimisation, pencil beam scanning, passive scattering and image-guided proton therapy.",
    },
    {
      q: "What is the duration and learning format of the proton beam therapy fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Both modes include academic learning, while clinical training is available only in Hybrid mode. Participants also receive mentorship from practising faculty.",
    },
    {
      q: "Does the fellowship course in proton beam therapy include clinical training?",
      a: "Yes. Clinical training is available only in Hybrid mode. It includes patient evaluation, proton treatment-planning case discussions, dose optimisation and clinical applications in areas such as paediatric and CNS tumours. The Online mode does not include clinical training. Contact MGA to confirm the Hybrid training centre, schedule and supervision arrangements before applying.",
    },
    {
      q: "What is the fee for the Fellowship in Proton Beam Therapy?",
      a: "The total Online programme fee is ₹1,50,000, while the Hybrid programme fee is ₹1,80,000. The ₹50,000 registration fee is included in both total fees, so there is no additional registration charge. Contact MGA to confirm the available payment options before applying.",
    },
  ],
  "fellowship-in-radiation-treatment-planning": [
    {
      q: "Who is eligible for the Fellowship in Radiation Treatment Planning?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Radiation Treatment Planning?",
      a: "The programme focuses on simulation, target delineation and dose–volume evaluation. These topics help doctors understand important steps in radiation treatment planning and how treatment plans support clinical decisions.",
    },
    {
      q: "What is the duration and learning format of the radiation treatment planning course?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Both modes include academic learning and mentorship from practising faculty. Doctors can select the mode that suits their learning preferences.",
    },
    {
      q: "What is the difference between Online and Hybrid modes?",
      a: "The Online mode includes academic training but does not include clinical training. The Hybrid mode includes academic learning as well as clinical training. Contact MGA to confirm the Hybrid training centre, clinical activities, schedule and supervision arrangements before applying.",
    },
    {
      q: "What is the fee for the Fellowship in Radiation Treatment Planning?",
      a: "The total Online programme fee is ₹1,50,000, while the Hybrid programme fee is ₹1,80,000. The ₹50,000 registration fee is included in both amounts, so there is no additional registration charge. Contact MGA to confirm the latest payment options before applying",
    },
  ],
  "fellowship-in-multiple-myeloma": [
    {
      q: "Who is eligible for the Fellowship in Multiple Myeloma?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Multiple Myeloma?",
      a: "The programme covers diagnostic classification, assessment of treatment response and complications of plasma cell disorders. These topics help doctors build their understanding of multiple myeloma and related clinical findings. Contact MGA for the complete module list and detailed curriculum.",
    },
    {
      q: "What is the duration and learning format of the Multiple Myeloma Fellowship?",
      a: "The Fellowship in Multiple Myeloma runs for 12 months and offers Online and Hybrid learning modes. Both modes include academic learning and mentorship from practising faculty. Doctors can choose the mode that suits their learning needs and availability.",
    },
    {
      q: "Does the Fellowship in Multiple Myeloma include clinical training?",
      a: "Yes, clinical training is available in the Hybrid mode. The Online mode includes academic training but does not include clinical training. Contact MGA to confirm the Hybrid training centre, clinical activities, schedule and supervision arrangements before applying.",
    },
    {
      q: "What is the fee for the Fellowship in Multiple Myeloma?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both amounts, so you do not need to pay an additional registration fee. Contact MGA to confirm the latest payment options before admission.",
    },
  ],
  "fellowship-in-myelodysplastic-syndromes": [
    {
      q: "Who is eligible for the Fellowship in Myelodysplastic Syndromes?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Myelodysplastic Syndromes?",
      a: "The programme focuses on morphologic and molecular assessment, prognostic stratification and supportive care. These areas help doctors understand key aspects of myelodysplastic syndromes and review relevant clinical findings. Contact MGA for the complete module list and detailed curriculum.",
    },
    {
      q: "What is the duration and learning format of the Myelodysplastic Syndromes Fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Both modes include academic learning and mentorship from practising faculty. Doctors can choose the mode that suits their learning needs and availability.",
    },
    {
      q: "Does the Fellowship in Myelodysplastic Syndromes include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid mode. The Online mode includes academic learning but does not include clinical training. Contact MGA to confirm the Hybrid training centre, clinical activities, schedule and supervision arrangements before applying.",
    },
    {
      q: "What is the fee for the Fellowship in Myelodysplastic Syndromes?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both amounts, so there is no additional registration charge. Contact MGA to confirm the latest payment options before applying.",
    },
  ],
  "fellowship-in-myeloproliferative-neoplasms": [
    {
      q: "Who is eligible for the Fellowship in Myeloproliferative Neoplasms?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. Eligible doctors practising in India can enrol. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in this fellowship?",
      a: "The programme covers the classification of myeloid neoplasms, thrombotic risk and disease monitoring. These are the main academic areas of the fellowship. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of the fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Both modes include academic learning and mentorship from practising faculty. Doctors can choose the mode that fits their schedule and learning needs.",
    },
    {
      q: "Does the fellowship include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid mode. The Online mode includes academic learning but does not include clinical training. Contact MGA to confirm the Hybrid training centre, clinical activities, schedule and supervision arrangements before enrolment.",
    },
    {
      q: "What is the fee for the Fellowship in Myeloproliferative Neoplasms?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both amounts, so there is no additional registration charge. Contact MGA to confirm the latest fees and payment options before applying.",
    },
  ],
  "fellowship-in-paediatric-haemato-oncology": [
    {
      q: "Who is eligible for the Fellowship in Paediatric Haemato-Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. International applicants should contact MGA to confirm the applicable admission and medical registration requirements.",
    },
    {
      q: "What topics are covered in the fellowship?",
      a: "The programme focuses on childhood haematologic cancers, age-appropriate supportive care and survivorship. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of the programme?",
      a: "The fellowship runs for 12 months and offers Online and Hybrid learning modes. Both include academic learning and mentorship from practising faculty. Clinical training is available only in the Hybrid mode.",
    },
    {
      q: "Does the fellowship include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid mode. The Online mode includes academic learning but does not include clinical training. Contact MGA to confirm the Hybrid training centre, clinical activities, schedule and supervision arrangements before enrolment.",
    },
    {
      q: "What certificates and accreditations do participants receive?",
      a: "On successful completion, participants receive a course completion certificate with separate CPD and ACTD accreditations. Contact MGA for further details about the certificate and accreditation terms.",
    },
  ],
  "fellowship-in-cancer-immunotherapy": [
    {
      q: "Who is eligible for the Fellowship in Cancer Immunotherapy?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable admission and medical registration requirements.",
    },
    {
      q: "What topics are covered in the Cancer Immunotherapy Fellowship?",
      a: "The 24-module curriculum covers tumour immunology, tumour biology, immune checkpoint pathways such as PD-1, PD-L1 and CTLA-4, CAR-T cell therapy, TCR-based therapies, cancer vaccines and antibody-based treatments. It also includes immunotherapy biomarkers, treatment response, immune-related side effects and treatment resistance.",
    },
    {
      q: "What is the duration and learning format of the programme?",
      a: "The fellowship runs for 12 months and offers Online and Hybrid learning modes. Online mode focuses on academic learning about tumour immunology and immunotherapy approaches. Hybrid mode includes academic learning along with the programme's clinical training component.",
    },
    {
      q: "What does the clinical training in Hybrid mode include?",
      a: "The Hybrid mode includes case-based learning and clinical management discussions on immunotherapy selection, PD-L1 and other biomarker reports, treatment response, immune-related side effects and treatment resistance. Clinical training is available only in Hybrid mode. The Online mode does not include clinical training. Contact MGA to confirm the training centre, activities, schedule and supervision arrangements before enrolment.",
    },
    {
      q: "What are the programme fees and accreditations?",
      a: "The total fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both amounts, so there is no additional registration charge. On successful completion, participants receive a course completion certificate with separate CPD and ACTD accreditations. Contact MGA to confirm the latest fees and payment options.",
    },
  ],
  "fellowship-in-immune-checkpoint-inhibitors": [
    {
      q: "Who is eligible for the Fellowship in Immune Checkpoint Inhibitors?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the admission and medical registration requirements that apply to them.",
    },
    {
      q: "What topics does the Fellowship in Immune Checkpoint Inhibitors cover?",
      a: "The programme focuses on predictive biomarkers, treatment response patterns and immune-related adverse events. It also covers the role of biomarker findings in treatment assessment, the review of response patterns and the importance of recognising cases that may need specialist input. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration of the programme, and can I choose an online learning mode?",
      a: "The fellowship runs for 12 months and offers Online and Hybrid learning modes. Doctors can choose the Online mode for academic learning or the Hybrid mode, which also includes clinical training. Contact MGA to confirm the learning schedule and delivery details for each option.",
    },
    {
      q: "Does the Online Immune Checkpoint Inhibitors Course include clinical training?",
      a: "No. Clinical training is available only in the Hybrid mode. The Online mode does not include clinical training. Before enrolment, contact MGA to confirm the Hybrid training centre, activities, schedule, duration and supervision arrangements.",
    },
    {
      q: "What are the fees and certifications offered by the programme?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both amounts, so there is no extra registration charge. On successful completion, participants receive a course completion certificate with separate CPD-aligned and ACTD-aligned certifications. Contact MGA to confirm the latest fees and payment options.",
    },
  ],
  "fellowship-in-car-t-cell-therapy": [
    {
      q: "Who is eligible for the Fellowship in CAR-T Cell Therapy?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the admission and medical registration requirements that apply to them.",
    },
    {
      q: "What topics does the CAR-T Cell Therapy Fellowship cover?",
      a: "The programme focuses on cell therapy referral, CAR-T treatment pathways and the recognition of immune-related complications. It also covers the role of clinical assessment, the importance of specialist input and the limits of available evidence. Contact MGA to request the complete curriculum and module details.",
    },
    {
      q: "What is the duration of the CAR-T Cell Therapy Course, and is an online option available?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Doctors can choose the Online CAR-T cell therapy course for academic learning or the Hybrid mode, which also includes clinical training. Contact MGA to confirm the learning schedule and delivery details for each option.",
    },
    {
      q: "Does the Online CAR-T Cell Therapy Course include clinical training?",
      a: "No. Clinical training is available only in the Hybrid mode. The Online mode does not include clinical training. Before enrolment, contact MGA to confirm the Hybrid training centre, activities, schedule, duration and supervision arrangements.",
    },
    {
      q: "What are the programme fees and certifications?",
      a: "The total programme fee is ₹1,50,000 for Online mode and ₹1,80,000 for Hybrid mode. The ₹50,000 registration fee is included in both amounts, so there is no additional registration charge. On successful completion, participants receive a course completion certificate with separate CPD-aligned and ACTD-aligned certifications. Contact MGA to confirm the latest fees and payment options.",
    },
  ],
  "fellowship-in-targeted-cancer-therapy": [
    {
      q: "Who is eligible for the Fellowship in Targeted Cancer Therapy?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Targeted Cancer Therapy?",
      a: "The 24-module curriculum covers cancer biology, molecular genetics, cancer biomarkers, molecular profiling and precision oncology. It also explores targeted drugs such as tyrosine kinase inhibitors, monoclonal antibodies, immune checkpoint inhibitors, PARP inhibitors and antibody-drug conjugates. Doctors also study targeted treatment approaches across different cancer types, treatment resistance and toxicity management.",
    },
    {
      q: "What is the duration and learning format of the programme?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. Both modes include recorded lectures, live discussions, clinical case studies, assessments and digital study materials. Participants also receive mentorship from practising faculty. Clinical training is available only in the Hybrid Mode.",
    },
    {
      q: "What clinical learning activities are included in the Hybrid Mode?",
      a: "The Hybrid Mode includes discussions of molecular reports, case-based evaluation of targeted treatment approaches, treatment sequencing and treatment-related toxicity. These activities help doctors explore precision oncology through clinical cases. Clinical training is not included in the Online Mode. Contact MGA to confirm the training centre, schedule, supervision and practical learning arrangements before admission.",
    },
    {
      q: "What are the fees for the Targeted Cancer Therapy Course?",
      a: "The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-biological-cancer-therapy": [
    {
      q: "Who is eligible for the Fellowship in Biological Cancer Therapy?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Biological Cancer Therapy Fellowship?",
      a: "The programme focuses on biological approaches to cancer treatment, including biologic treatment mechanisms, patient selection, clinical evidence and safety monitoring. It also explains the importance of recognising treatment-related concerns and knowing when specialist input is needed. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Fellowship in Biological Cancer Therapy runs for 12 months and offers Online and Hybrid learning modes. The Online Mode supports remote learning, while the Hybrid Mode also includes clinical training. Participants receive mentorship from practising faculty. Contact MGA to confirm the learning schedule and activities included in each mode.",
    },
    {
      q: "Does the Fellowship in Biological Cancer Therapy include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Before applying, contact MGA to confirm the Hybrid training centre, schedule, duration, supervision and practical learning arrangements.",
    },
    {
      q: "What are the fees for the Online and Hybrid Biological Cancer Therapy Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-precision-cancer-medicine": [
    {
      q: "Who is eligible for the Fellowship in Precision Cancer Medicine?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Precision Cancer Medicine Fellowship?",
      a: "The programme focuses on antibody-based cancer treatments, including monoclonal antibodies and antibody-drug conjugates. It also covers infusion-related toxicity, clinical evidence and treatment safety. Doctors develop an understanding of these treatment approaches and the importance of specialist input in cancer care. Contact MGA for the detailed curriculum and module list.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Precision Cancer Medicine Fellowship runs for 12 months and offers Online and Hybrid learning modes. The Online Mode supports remote learning, while the Hybrid Mode also includes clinical training. Participants receive mentorship from practising faculty. Contact MGA to confirm the learning schedule and activities included in each mode.",
    },
    {
      q: "Does the Online Fellowship in Precision Cancer Medicine include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and practical learning arrangements before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Precision Cancer Medicine Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-tumour-immunology": [
    {
      q: "Who is eligible for the Fellowship in Tumour Immunology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must also have valid NMC or State Medical Council registration. International applicants can apply subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Tumour Immunology Fellowship?",
      a: "The programme focuses on tumour microenvironments, immune escape and antitumour immunity. Doctors study how tumours interact with the immune system, how cancer cells avoid immune responses and the role of antitumour immunity in cancer care. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Fellowship in Tumour Immunology runs for 12 months and offers Online and Hybrid learning modes. The Online Mode allows doctors to study remotely, while the Hybrid Mode also includes clinical training. Participants receive mentorship from practising faculty during the programme. Contact MGA to confirm the learning schedule and activities included in each mode.",
    },
    {
      q: "Does the Online Tumour Immunology Fellowship include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, duration, schedule, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Tumour Immunology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Participants who meet the completion requirements receive separate CPD-aligned and ACTD-aligned certifications.",
    },
  ],
  "fellowship-in-molecularly-targeted-therapy": [
    {
      q: "Who is eligible for the Fellowship in Molecularly Targeted Therapy?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International applicants can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Molecular Targeted Therapy Fellowship?",
      a: "The Molecular Targeted Therapy Fellowship covers molecular targets, pathway-directed therapies and treatment resistance mechanisms. Doctors explore how targeted therapies act on specific pathways and how resistance can affect treatment response. The programme also introduces the role of clinical evidence in treatment decisions. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Fellowship in Molecularly Targeted Therapy runs for 12 months and offers Online and Hybrid learning modes. The Online Mode allows doctors to study remotely, while the Hybrid Mode also includes clinical training. Both modes include mentorship from practising faculty. Contact MGA to confirm the learning schedule and programme activities.",
    },
    {
      q: "Does the Online Fellowship in Molecularly Targeted Therapy include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, duration, schedule, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Molecularly Targeted Therapy Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-breast-medical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Breast Medical Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International applicants can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Breast Medical Oncology Fellowship?",
      a: "The programme covers breast cancer subtypes, systemic treatment selection and response evaluation. Doctors explore how these areas relate to treatment decisions and the assessment of treatment response. The programme also introduces the role and limitations of clinical evidence in breast cancer care. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Fellowship in Breast Medical Oncology runs for 12 months and offers Online and Hybrid learning modes. The Online Mode supports remote learning, while the Hybrid Mode includes clinical training. Participants also receive mentorship from practising faculty. Contact MGA to confirm the learning schedule and activities included in each mode.",
    },
    {
      q: "Does the Online Fellowship in Breast Medical Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, duration, schedule, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Breast Medical Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-lung-medical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Lung Medical Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Lung Medical Oncology Fellowship?",
      a: "The programme focuses on three key areas: lung cancer staging, molecular testing and systemic treatment planning. It also covers how clinical evidence supports treatment decisions, its limitations and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Fellowship in Lung Medical Oncology runs for 12 months. Doctors can choose between Online and Hybrid learning modes. The Online Mode supports remote learning, while the Hybrid Mode includes clinical training. Participants also receive mentorship from practising faculty.",
    },
    {
      q: "Does the Online Fellowship in Lung Medical Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Lung Medical Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-genitourinary-medical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Genitourinary Medical Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Genitourinary Medical Oncology Fellowship?",
      a: "The programme focuses on prostate, bladder and kidney cancer evaluation and systemic management. It also covers the role of clinical evidence in treatment decisions, the limitations of available evidence and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this fellowship?",
      a: "The Fellowship in Genitourinary Medical Oncology runs for 12 months and offers Online and Hybrid learning modes. Both options include mentorship from practising faculty. The Online Mode supports remote learning, while the Hybrid Mode also includes clinical training. Contact MGA to confirm the programme schedule and learning arrangements.",
    },
    {
      q: "Does the Online Fellowship in Genitourinary Medical Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Genitourinary Medical Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-endocrine-oncology": [
    {
      q: "Who is eligible for the Fellowship in Endocrine Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the relevant registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Endocrine Oncology Fellowship?",
      a: "The programme covers endocrine tumour classification, hormone-related manifestations and treatment planning. It also addresses the role and limitations of clinical evidence in medical decisions and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "Is an Online Fellowship in Endocrine Oncology available?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study remotely. A Hybrid Mode is also available for doctors who want a programme that includes clinical training. Contact MGA to confirm the learning schedule and available arrangements.",
    },
    {
      q: "Does the Online Fellowship in Endocrine Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Endocrine Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-skin-cancer-medical-oncology": [
    {
      q: "Who is eligible for the Fellowship in Skin Cancer Medical Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the relevant registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Skin Cancer Medical Oncology?",
      a: "The programme focuses on cutaneous malignancy staging, systemic therapy selection and patient follow-up. It also covers the role and limitations of clinical evidence in medical decisions and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this skin cancer fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. The Online Mode supports remote learning, while the Hybrid Mode includes clinical training. Participants also receive mentorship from practising faculty.",
    },
    {
      q: "Does the Online Fellowship in Skin Cancer Medical Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Skin Cancer Medical Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-ocular-oncology": [
    {
      q: "Who is eligible for the Fellowship in Ocular Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the relevant registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Ocular Oncology?",
      a: "The programme focuses on ocular tumour recognition, staging and coordination of specialist care. It also addresses the role and limitations of clinical evidence in medical decisions and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "What is the duration and learning format of this ocular oncology fellowship?",
      a: "The programme runs for 12 months and offers Online and Hybrid learning modes. The Online Mode supports remote learning, while the Hybrid Mode includes clinical training. Participants also receive mentorship from practising faculty.",
    },
    {
      q: "Does the Online Fellowship in Ocular Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors interested in the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Ocular Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-palliative-oncology": [
    {
      q: "Who is eligible for the Fellowship in Palliative Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Palliative Oncology?",
      a: "The programme covers goals-of-care discussions, symptom assessment and coordination of palliative services. It also explores the role and limitations of clinical evidence in medical decisions and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "Is an online course in palliative oncology available?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study remotely. A Hybrid Mode is also available for participants seeking a programme that includes clinical training. Mentorship from practising faculty is also provided. Contact MGA to confirm the learning schedule and programme arrangements.",
    },
    {
      q: "Does the Online Fellowship in Palliative Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors considering the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Palliative Oncology Fellowship?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-supportive-oncology": [
    {
      q: "Who is eligible for the Fellowship in Supportive Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Supportive Oncology?",
      a: "The programme focuses on treatment-related complications, supportive interventions and the care needs of patients during and after cancer treatment. It also explores the use and limitations of clinical evidence in medical decisions and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "Is an online fellowship in supportive oncology available?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study remotely. A Hybrid Mode is also available and includes clinical training. Participants also receive mentorship from practising faculty. Contact MGA to confirm the learning schedule and programme arrangements.",
    },
    {
      q: "Does the Online Fellowship in Supportive Oncology include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors considering the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Supportive Oncology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-cancer-prevention": [
    {
      q: "Who is eligible for the Fellowship in Cancer Prevention?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Prevention?",
      a: "The programme focuses on modifiable cancer risk factors, cancer prevention strategies and patient counselling. It also explores how clinical findings and available evidence support prevention-related decisions, the limitations of that evidence and when specialist input may be needed. Contact MGA for the complete curriculum and module details.",
    },
    {
      q: "Is an online Fellowship in Cancer Prevention available?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study remotely. A Hybrid Mode is also available for participants seeking a programme that includes clinical training. The programme also offers mentorship from practising faculty. Contact MGA to confirm the learning schedule and mentorship arrangements.",
    },
    {
      q: "Does the Online Fellowship in Cancer Prevention include clinical training?",
      a: "No. Clinical training is available only in the Hybrid Mode. The Online Mode does not include clinical training. Doctors considering the Hybrid Mode should contact MGA to confirm the training centre, schedule, duration, supervision and type of clinical exposure before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Cancer Prevention?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is already included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-cancer-epidemiology": [
    {
      q: "Who is eligible for the Fellowship in Cancer Epidemiology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Epidemiology?",
      a: "The programme covers cancer incidence, prevalence, mortality, genetic and environmental risk factors, molecular epidemiology and cancer biomarkers. It also includes epidemiological study designs, research methods, biostatistics, survival analysis, cancer screening, prevention and cancer registry analysis.",
    },
    {
      q: "Is an Online Fellowship in Cancer Epidemiology available at MGA?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study cancer epidemiology remotely. The online programme covers cancer burden, risk factors, molecular epidemiology, research methods, cancer screening and prevention. Contact MGA to confirm the learning schedule and programme arrangements.",
    },
    {
      q: "What training is included in the Hybrid Fellowship in Cancer Epidemiology?",
      a: "The Hybrid Mode includes training in cancer registry and population-based data analysis, cancer risk assessment, screening programme evaluation, research study design and data analysis. It also covers evidence-based cancer control through public health case discussions. Doctors should contact MGA to confirm the training centre, schedule, duration, supervision and practical training arrangements before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Cancer Epidemiology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options",
    },
  ],
  "fellowship-in-clinical-cancer-screening": [
    {
      q: "Who is eligible for the Fellowship in Clinical Cancer Screening?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Clinical Cancer Screening?",
      a: "The programme covers cancer screening guidelines, cancer screening eligibility, risk assessment and high-risk population identification. It includes breast, cervical, colorectal, lung and prostate cancer screening. Other topics include HPV testing, Pap smear interpretation principles, PSA testing, screening test accuracy, abnormal findings and diagnostic follow-up.",
    },
    {
      q: "Is an Online Fellowship in Clinical Cancer Screening available at MGA?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study cancer screening remotely. It covers screening principles, guidelines, eligibility, risk assessment, screening methods and early detection strategies. The Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "What clinical training is included in the Hybrid Fellowship in Clinical Cancer Screening?",
      a: "The Hybrid Mode includes clinical case discussions on patient risk assessment, screening eligibility, selection of appropriate tests, interpretation of abnormal findings, diagnostic workup, referral and follow-up planning. These discussions focus on clinical decision-making and cancer screening practices. Clinical training and case discussions are available only in Hybrid Mode, not Online Mode. Contact MGA to confirm the training centre, schedule, duration, supervision and practical training arrangements before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Clinical Cancer Screening?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-hereditary-cancer-syndromes": [
    {
      q: "Who is eligible for the Fellowship in Hereditary Cancer Syndromes?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Hereditary Cancer Syndromes?",
      a: "The programme covers cancer genetics, inherited cancer risk, BRCA1 and BRCA2-related cancers, hereditary breast and ovarian cancer syndromes, Lynch syndrome, Li-Fraumeni syndrome and familial polyposis. It also includes germline testing, multigene panels, next-generation sequencing, genetic counselling, VUS report interpretation and high-risk cancer surveillance.",
    },
    {
      q: "Is an Online Fellowship in Hereditary Cancer Syndromes available at MGA?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study hereditary cancer syndromes remotely. It covers cancer genetics, inherited cancer risk, hereditary risk assessment, genetic counselling, germline testing and genetic report interpretation. The Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "What clinical training is included in the Hybrid Fellowship in Hereditary Cancer Syndromes?",
      a: "The Hybrid Mode includes clinical case discussions on family history evaluation, hereditary risk identification, genetic testing indications, patient counselling and germline test results. It also covers VUS report discussions, high-risk cancer surveillance, risk-reduction planning, cascade testing and multidisciplinary hereditary cancer management. These activities focus on case-based learning and clinical understanding. Clinical training and case discussions are available only in Hybrid Mode, not Online Mode. Contact MGA to confirm the training centre, schedule, duration, supervision and practical training arrangements before admission.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Hereditary Cancer Syndromes?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the latest fees and available payment options.",
    },
  ],
  "fellowship-in-genetic-counselling-in-oncology": [
    {
      q: "Who is eligible for the Fellowship in Genetic Counselling in Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to the applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Oncology Genetic Counselling Fellowship?",
      a: "The programme covers cancer genetics, inheritance patterns, hereditary cancer risk, family history assessment and pedigree analysis. It also includes BRCA-related hereditary breast and ovarian cancer syndromes, Lynch syndrome, genetic testing, multigene panels, next-generation sequencing, pathogenic variants, VUS findings, genetic report interpretation and pre-test and post-test counselling.",
    },
    {
      q: "Is the Fellowship in Genetic Counselling in Oncology available online?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study cancer genetics and genetic counselling remotely. It covers hereditary cancer risk, family history assessment, genetic testing, NGS, genetic report interpretation, informed consent and personalised screening. The Online Mode does not include clinical case discussions or clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "What case-based clinical learning is included in the Hybrid Fellowship in Genetic Counselling in Oncology?",
      a: "The Hybrid Mode includes clinical case discussions on hereditary cancer risk assessment, genetic testing eligibility and counselling scenarios. Doctors also explore genetic report interpretation, including VUS findings, risk-based screening, preventive management, family counselling, cascade testing and multidisciplinary case discussions. These activities support case-based learning and clinical understanding; they do not imply independent genetic testing or direct patient care. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What are the duration, certification and fees for this fellowship?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate. The programme offers CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm the certificate details and available payment options",
    },
  ],
  "fellowship-in-cancer-risk-assessment": [
    {
      q: "Who is eligible for the Fellowship in Cancer Risk Assessment?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Cancer Risk Assessment Fellowship?",
      a: "The programme covers hereditary, familial and sporadic cancer risks, genetic, lifestyle, environmental and clinical risk factors, and cancer risk stratification. Doctors study breast, ovarian and colorectal cancer risk evaluation, family history assessment, pedigree analysis and predictive assessment models. The curriculum also includes genetic testing, multigene panels, molecular diagnostics, report interpretation, variants of uncertain significance (VUS), risk-based screening and cancer prevention.",
    },
    {
      q: "Is an Online Course in Cancer Risk Assessment available at MGA?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study cancer risk assessment and preventive oncology remotely. It covers cancer risk factors, hereditary cancer syndromes, genetic testing, molecular diagnostics, screening, surveillance and cancer prevention. The Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "What clinical training is included in the Hybrid Fellowship in Cancer Risk Assessment?",
      a: "The Hybrid Mode includes case-based clinical evaluation of high-risk individuals, family history analysis and hereditary cancer risk identification. Doctors also explore genetic testing scenarios, report interpretation, screening recommendations, preventive management and multidisciplinary case discussions. Clinical training is available only in Hybrid Mode; Online Mode does not include clinical training. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What is the duration, fee and certification of the Fellowship in Cancer Risk Assessment?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options",
    },
  ],
  "fellowship-in-preventive-oncology": [
    {
      q: "Who is eligible for the Fellowship in Preventive Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Preventive Oncology Fellowship?",
      a: "The programme covers cancer biology, carcinogenesis, epidemiology and modifiable and non-modifiable cancer risk factors. Doctors study cancer risk assessment, high-risk patient identification and evidence-based primary, secondary and tertiary prevention. The curriculum also includes breast, cervical and colorectal cancer screening, prevention approaches for lung, oral, prostate and liver cancers, hereditary cancer syndromes, genetic testing and genetic counselling.",
    },
    {
      q: "Is an Online Preventive Oncology Course available at MGA?",
      a: "Yes. Doctors looking for an online preventive oncology fellowship can choose MGA's Online Mode. It covers cancer biology, cancer risk assessment, risk stratification, screening guidelines, surveillance, lifestyle changes, vaccination, hereditary cancer syndromes and genetic counselling. The Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "What clinical case discussions are included in the Hybrid Fellowship in Preventive Oncology?",
      a: "The Hybrid Mode includes clinical case discussions on individual cancer risk assessment, high-risk patient evaluation and patient-specific screening and prevention planning. Doctors also explore breast, cervical and colorectal cancer screening cases, lifestyle counselling, vaccination, risk reduction and multidisciplinary care. Clinical training is available only in Hybrid Mode; Online Mode does not include it. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What is the duration, fee and certification of this fellowship?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate. The programme offers CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-theranostics": [
    {
      q: "Who is eligible for the Fellowship in Theranostics?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What does the Theranostics Course cover?",
      a: "The theranostics course covers precision medicine, molecular imaging, nuclear medicine and radiopharmaceutical sciences. Doctors study diagnostic and therapeutic radionuclides, PET/CT and SPECT/CT imaging, targeted radionuclide therapy, dosimetry and treatment planning. The curriculum also includes PSMA-based imaging and therapy for prostate cancer, along with somatostatin receptor imaging and PRRT for neuroendocrine tumours.",
    },
    {
      q: "Can I enrol in an Online Course in Theranostics at MGA?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study theranostics remotely. The curriculum covers molecular imaging, radiopharmaceuticals, PET/CT, SPECT/CT, targeted radionuclide therapy and precision oncology. Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "Does the Hybrid Fellowship in Theranostics include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. It includes case discussions on patient selection, eligibility assessment, theranostic imaging, PSMA-based therapy, PRRT, treatment planning, dosimetry, toxicity and response assessment. The Online Mode does not include clinical training. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What is the duration, fee and certification of the Fellowship in Theranostics?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate. The programme offers CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-nuclear-medicine-oncology": [
    {
      q: "Who is eligible for the Fellowship in Nuclear Medicine Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What does the course in Nuclear Medicine Oncology cover?",
      a: "The course in nuclear medicine oncology covers nuclear medicine physics, radioactivity, radiopharmaceutical sciences and nuclear imaging. Doctors study PET/CT, SPECT/CT, gamma camera imaging and FDG PET for tumour metabolic evaluation. The curriculum also includes cancer diagnosis, staging, metastatic evaluation, restaging and recurrence assessment. Other topics include imaging in solid tumours and haematological malignancies, PSMA imaging, targeted radionuclide therapy and somatostatin receptor imaging.",
    },
    {
      q: "Is a Nuclear Medicine Oncology Online Course available at MGA?",
      a: "Yes. MGA offers a nuclear medicine oncology online course through its Online Mode for doctors who want to study remotely. The curriculum covers nuclear medicine physics, radiopharmaceuticals, PET/CT, SPECT/CT, FDG PET, PSMA imaging, somatostatin receptor imaging, radiation dosimetry and treatment response assessment. Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "Does the Hybrid Fellowship in Nuclear Medicine Oncology include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. It includes case discussions on PET/CT interpretation, cancer staging, imaging in solid tumours and haematological malignancies, PSMA-based imaging, prostate cancer evaluation and neuroendocrine tumour imaging. Doctors also explore theranostic treatment planning, treatment response, follow-up and multidisciplinary cancer imaging discussions. Online Mode does not include clinical training. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What is the duration, fee and certification of the Fellowship in Nuclear Medicine Oncology?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-pet-ct-imaging": [
    {
      q: "Who is eligible for the Fellowship in PET-CT Imaging?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International applicants can also apply, subject to applicable medical registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What does the PET-CT Course cover?",
      a: "The PET-CT course covers nuclear medicine physics, positron emission principles, PET image reconstruction, radiopharmaceuticals and PET tracers. Doctors study FDG uptake, tracer biodistribution, patient preparation, image acquisition protocols and image quality optimisation. The curriculum also includes normal physiological tracer distribution, cancer detection, staging, metastatic evaluation, restaging, recurrence assessment and treatment response. Other topics include lymphoma imaging and PET-CT applications in haematological malignancies.",
    },
    {
      q: "Can I enrol in an Online PET-CT Course at MGA?",
      a: "Yes. MGA offers an online PET-CT course for doctors who want to study PET-CT imaging remotely. Doctors looking for a PET-CT imaging online fellowship can choose this learning mode. Online training covers PET-CT principles, nuclear medicine physics, radiopharmaceuticals, FDG uptake, image reconstruction, acquisition protocols, PSMA PET and SSTR imaging. Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and programme details.",
    },
    {
      q: "Does the Hybrid Fellowship in PET-CT Imaging include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. It includes clinical case discussions on FDG PET-CT image interpretation, physiological tracer uptake, cancer staging, metastatic evaluation and lymphoma imaging. Doctors also discuss PSMA PET-CT, neuroendocrine imaging, advanced PET tracer applications, diagnostic pitfalls, SUV assessment, structured reporting and treatment response evaluation. Online Mode does not include clinical training. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What is the duration, fee and certification of the Fellowship in PET-CT Imaging?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-molecular-imaging-in-oncology": [
    {
      q: "Who is eligible for the Fellowship in Molecular Imaging in Oncology?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International applicants can also apply, subject to applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Molecular Imaging in Oncology?",
      a: "The programme covers molecular imaging physics, tumour biology, imaging biomarkers, radiopharmaceuticals and molecular tracers. Doctors study PET, SPECT, PET-CT, SPECT-CT, FDG imaging, tumour metabolic assessment and receptor-based imaging. It also explores cancer diagnosis, staging, restaging, recurrence detection, treatment response assessment and theranostics. Doctors comparing a clinical course in molecular imaging in oncology can review these curriculum topics when considering the programme.",
    },
    {
      q: "Can I pursue the Fellowship in Molecular Imaging in Oncology online?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study molecular imaging remotely. It is an option for doctors looking for an onco imaging fellowship online. Online training covers molecular imaging principles, radiopharmaceuticals, imaging biomarkers, targeted tracers, PET-CT, SPECT-CT, FDG imaging and theranostics. Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and admission details.",
    },
    {
      q: "What clinical training does the Hybrid Mode include?",
      a: "Clinical training is available only in the Hybrid Mode. It includes oncology case discussions covering PET-CT and SPECT-CT image interpretation, tumour characterisation, solid tumours, haematological malignancies, receptor-based imaging and molecular biomarker evaluation. Discussions also cover quantitative imaging, treatment response, disease monitoring and multidisciplinary cancer management. Contact MGA to confirm the training centre, schedule, duration, supervision and practical arrangements before admission.",
    },
    {
      q: "What is the duration, fee and certification of the programme?",
      a: "The Fellowship in Molecular Imaging in Oncology runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-cancer-genomics": [
    {
      q: "Who is eligible for the Fellowship in Cancer Genomics?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Genomics?",
      a: "The curriculum covers cancer genetics, molecular biology, oncogenic pathways, somatic and germline mutations, hereditary cancer syndromes and genomic alterations. Doctors also study next-generation sequencing (NGS), targeted gene panels, molecular profiling, biomarker identification and genomic variant interpretation. Other topics include genomic reporting, liquid biopsy, circulating tumour DNA (ctDNA), bioinformatics and precision oncology.",
    },
    {
      q: "Is a cancer genomics online course available for MBBS doctors?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study cancer genomics remotely. It covers molecular genetics, NGS, genomic profiling, biomarker identification, variant interpretation and precision oncology. The Online Mode does not include clinical case discussions or clinical training. Doctors interested in these additional learning activities can enquire about the Hybrid Mode.",
    },
    {
      q: "What is the difference between the Online and Hybrid Fellowship in Cancer Genomics?",
      a: "The Online Mode provides remote learning through the programme curriculum. The Hybrid Mode includes additional clinical case discussions and molecular interpretation sessions covering genomic test selection, NGS report interpretation, mutation analysis, biomarker assessment and precision oncology. Contact MGA to confirm the Hybrid training centre, schedule, duration, supervision and practical arrangements before enrolment.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Cancer Genomics?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-cancer-biomarker-testing": [
    {
      q: "Who is eligible for the Fellowship in Cancer Biomarker Testing?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Biomarker Testing?",
      a: "The curriculum covers diagnostic, prognostic, predictive and monitoring biomarkers, immunohistochemistry (IHC), marker selection, scoring systems and molecular diagnostics. Doctors also study next-generation sequencing (NGS), targeted gene panels, molecular profiling and biomarker testing in breast, lung, colorectal, gastrointestinal and haematological cancers. Other topics include ER, PR, HER2, PD-L1, MSI, MMR, TMB, liquid biopsy and biomarker interpretation for targeted therapy and immunotherapy.",
    },
    {
      q: "Is an Online Fellowship in Cancer Biomarker Testing available?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study cancer biomarker testing remotely. The curriculum includes IHC, molecular testing, NGS, genomic profiling, cancer-specific biomarkers and molecular report interpretation. The Online Mode does not include clinical training. Doctors interested in clinical case discussions can enquire about the Hybrid Mode.",
    },
    {
      q: "What is the difference between the Online and Hybrid Fellowship in Cancer Biomarker Testing?",
      a: "The Online Mode provides remote learning through the programme curriculum but does not include clinical training. The Hybrid Mode includes clinical training through case discussions covering biomarker selection, testing strategies, IHC results, molecular reports, genomic alterations, predictive biomarkers and treatment response monitoring. Contact MGA to confirm the Hybrid training centre, schedule, duration, supervision and practical activities before enrolment.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Cancer Biomarker Testing?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-cancer-research": [
    {
      q: "Who is eligible for the Fellowship in Cancer Research?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Research?",
      a: "The curriculum covers cancer biology, molecular mechanisms, tumour research, research methodology, hypothesis formulation, study design and protocol development. Doctors also study cancer epidemiology, biostatistics, oncology clinical trial design, research ethics, literature review, critical appraisal, systematic reviews, meta-analysis, scientific writing, publication strategies, translational oncology, cancer genomics, biomarkers and precision oncology.",
    },
    {
      q: "Is an Online Fellowship in Cancer Research available for MBBS doctors?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study cancer research remotely. The curriculum includes cancer biology, research methodology, study design, biostatistics, clinical trials, research ethics, literature review, scientific writing and research data analysis. The Online Mode does not include clinical training.",
    },
    {
      q: "What is the difference between the Online and Hybrid Fellowship in Cancer Research?",
      a: "The Online Mode provides remote learning through the programme curriculum. The Hybrid Mode includes clinical training through oncology research case discussions covering research question development, hypothesis formulation, study planning, trial protocols, endpoint selection, data interpretation, statistical analysis and evidence appraisal. Contact MGA to confirm the Hybrid training centre, schedule, duration, supervision and practical activities included before enrolment.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Cancer Research?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-immunohistochemistry": [
    {
      q: "Who is eligible for the Fellowship in Immunohistochemistry?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Immunohistochemistry?",
      a: "The curriculum covers IHC principles, antigen–antibody interactions, tissue preparation, fixation, processing, antigen retrieval, antibody selection and staining protocols. Doctors also study IHC workflows, detection systems, positive and negative controls, assay optimisation, validation, quality assurance, microscopic evaluation and staining interpretation. Cancer-related applications include ER, PR, HER2 and Ki-67 in breast cancer, along with PD-L1, MMR and IHC applications in lung, gastrointestinal, colorectal, ovarian and prostate cancers, and haematolymphoid malignancies.",
    },
    {
      q: "Is an Online Immunohistochemistry Fellowship available for MBBS doctors?",
      a: "Yes. MGA offers an online immunohistochemistry fellowship for eligible MBBS doctors who want to study IHC remotely. This immunohistochemistry online course covers tissue preparation, antigen retrieval, antibody selection, staining protocols, detection systems, quality assurance and biomarker interpretation. The Online Mode does not include clinical training.",
    },
    {
      q: "Does the Hybrid Fellowship in Immunohistochemistry include clinical training?",
      a: "Yes. The Hybrid Mode includes clinical training through IHC slide interpretation and histopathology case discussions. These cover microscopic evaluation, staining patterns, HER2 scoring, hormone receptor assessment, IHC panels in solid tumours and haematolymphoid malignancies, marker selection, differential diagnosis and clinicopathological correlation. Contact MGA to confirm the training centre, schedule, duration, supervision and practical activities included before enrolment. The Online Mode does not include clinical training.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Immunohistochemistry?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-clinical-trials-in-oncology": [
    {
      q: "Who is eligible for the Fellowship in Clinical Trials in Oncology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Clinical Trials in Oncology?",
      a: "The curriculum covers oncology clinical research, cancer research methodology and Phase I, II, III and IV clinical trials. Doctors study clinical trial design, protocols, research objectives, patient selection, eligibility criteria, randomisation, blinding and control groups. It also includes cancer drug development, investigational therapies, informed consent, ethical patient communication, research ethics and regulatory responsibilities. Doctors also learn how clinical trials assess treatment efficacy and safety.",
    },
    {
      q: "Is an Online Oncology Clinical Trial Course available for MBBS doctors?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study oncology clinical trials remotely. The programme covers clinical trial development, trial phases, protocols, randomisation, patient eligibility, informed consent, research ethics and cancer drug development. The Online Mode does not include clinical training.",
    },
    {
      q: "Does the Hybrid Fellowship in Clinical Trials in Oncology include clinical training?",
      a: "Yes. The Hybrid Mode includes clinical training, while the Online Mode does not. Before enrolment, applicants should contact MGA to confirm the training centre, schedule, duration, supervision and specific clinical activities included in the programme. This helps doctors understand the practical training arrangements before choosing a learning mode.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Clinical Trials in Oncology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-cancer-pharmacology": [
    {
      q: "Who is eligible for the Fellowship in Cancer Pharmacology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable medical registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Pharmacology?",
      a: "The curriculum covers anticancer drug mechanisms, cytotoxic chemotherapy, targeted therapies, immunotherapy and hormonal treatments. Doctors also study biomarker-guided treatment, pharmacokinetics, pharmacodynamics, drug interactions, adverse drug reactions, toxicity assessment, supportive care medications and pharmacovigilance. The Hybrid curriculum also includes cancer drug case studies and pharmacotherapy discussions.",
    },
    {
      q: "Is the Fellowship in Cancer Pharmacology available online?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study cancer pharmacology remotely. This cancer pharmacology course covers anticancer drug mechanisms, chemotherapy, targeted therapy, immunotherapy, hormonal treatments, pharmacokinetics, pharmacodynamics and drug interactions. The Online Mode does not include clinical training.",
    },
    {
      q: "Does the Hybrid Fellowship in Cancer Pharmacology include clinical training?",
      a: "Yes. The Hybrid Mode includes clinical training through cancer drug case studies, toxicity assessment and pharmacotherapy discussions. Topics include commonly used anticancer drugs and their indications, cancer treatment regimens, adverse event scenarios, drug interactions, supportive care, medication safety and personalised cancer treatment approaches. Contact MGA to confirm the training centre, schedule, duration, supervision and specific activities before enrolment. The Online Mode does not include clinical training.",
    },
    {
      q: "What are the fees for the Online and Hybrid Fellowship in Cancer Pharmacology?",
      a: "The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm the latest fee details and available payment options.",
    },
  ],
  "fellowship-in-cancer-genetics": [
    {
      q: "Who is eligible for the Fellowship in Cancer Genetics?",
      a: "Applicants interested in the Fellowship in Cancer Genetics should contact Medical Global Academy (MGA) to confirm the admission requirements. The accepted medical qualifications, registration requirements and minimum clinical experience should be verified with the admissions team before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Cancer Genetics?",
      a: "The programme covers cancer genetics, oncogenes, tumour suppressor genes and hereditary cancer syndromes. Doctors study BRCA-associated cancers, Lynch syndrome, germline and somatic genetic alterations, genetic testing, gene panels and next-generation sequencing. The curriculum also includes genetic variant classification and interpretation, molecular profiling, genetic counselling and cancer risk assessment.",
    },
    {
      q: "Is the Fellowship in Cancer Genetics available online?",
      a: "Yes. MGA offers an Online Mode for doctors who want to study cancer genetics remotely. This cancer genetics online course covers cancer genomics, hereditary cancer syndromes, genetic testing, gene panels, next-generation sequencing, genetic variant interpretation and precision oncology. Doctors looking for a cancer genetics course online can choose this learning mode. Online learning does not include clinical training.",
    },
    {
      q: "Does the Hybrid Fellowship in Cancer Genetics include clinical training?",
      a: "Yes. The Hybrid Mode includes clinical training through hereditary cancer case studies and genomic interpretation discussions. Activities cover family history assessment, BRCA-associated cancers, Lynch syndrome, genetic testing reports and molecular profiling. Discussions also explore the implications of genomic findings for cancer risk, surveillance and preventive approaches. Contact MGA to confirm the training centre, schedule, duration, supervision and specific activities before enrolment. The Online Mode does not include clinical training.",
    },
    {
      q: "What are the duration and fees for the Fellowship in Cancer Genetics?",
      a: "The Fellowship in Cancer Genetics runs for 12 months. The total programme fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. The programme also includes mentorship from practising faculty. Contact MGA to confirm the latest fee details, payment options and completion requirements.",
    },
  ],
  "fellowship-in-precision-diagnostic-oncology": [
    {
      q: "Who is eligible for the Fellowship in Precision Diagnostic Oncology?",
      a: "MBBS-qualified doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. Doctors practising in India and internationally are eligible, subject to applicable medical registration requirements.",
    },
    {
      q: "What is the duration and learning mode of the Fellowship in Precision Diagnostic Oncology?",
      a: "The fellowship is a 12-month program with online and hybrid learning options. Both modes include online training, while the hybrid mode also includes clinical training.",
    },
    {
      q: "Does the online fellowship in Precision Diagnostic Oncology include clinical training?",
      a: "No. Clinical training is available only in the hybrid mode. The online mode focuses on online learning covering molecular diagnostics, cancer biomarkers, genomic profiling and related subjects.",
    },
    {
      q: "What is the total fee for the Precision Diagnostic Oncology course?",
      a: "The total online program fee is ₹1,50,000, while the total hybrid program fee is ₹1,80,000. The ₹50,000 registration fee is included in both total program fees and is not an additional charge.",
    },
    {
      q: "What clinical learning is included in the hybrid Diagnostic Oncology Fellowship?",
      a: "The hybrid mode includes molecular diagnostic case studies and precision oncology discussions. Doctors review molecular diagnostic reports, cancer biomarker results, genomic findings and actionable therapeutic targets through case-based learning.",
    },
  ],

  /* ---- Cardiology fellowships FAQs (from sheet) ---- */
  "fellowship-in-artificial-intelligence-in-cardiology": [
    {
      q: "Who is eligible for the Fellowship in Artificial Intelligence in Cardiology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Artificial Intelligence in Cardiology Fellowship?",
      a: "The programme focuses on three key areas: AI model performance, model validation and bias in cardiovascular applications. Doctors explore how model performance is assessed, why validation matters and how bias can affect the reliability of AI-based findings. They also learn to recognise the limitations of available evidence when evaluating these findings. Contact MGA for the detailed curriculum and module-wise learning outcomes.",
    },
    {
      q: "Is an Online AI in Cardiology course available for MBBS doctors?",
      a: "Yes. MGA offers an Online Fellowship in Artificial Intelligence in Cardiology for eligible MBBS doctors who want to study remotely. The programme covers AI model performance, validation and bias in cardiovascular applications. The Online Mode does not include clinical training. Doctors who prefer a programme with clinical training can enquire about the Hybrid Mode.",
    },
    {
      q: "What is the difference between the Online and Hybrid Fellowship in Artificial Intelligence in Cardiology?",
      a: "The Online Mode allows doctors to study remotely without clinical training, while the Hybrid Mode includes clinical training. Before enrolling in the Hybrid Mode, contact MGA to confirm the training centre, schedule, duration, supervision and practical activities included in the programme.",
    },
    {
      q: "What are the duration, fees and certification details of the Fellowship in Artificial Intelligence in Cardiology?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate, and the programme offers CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-telecardiology": [
    {
      q: "Who is eligible for the Fellowship in Telecardiology?",
      a: "MBBS doctors with valid NMC or State Medical Council registration and at least one year of post-qualification clinical experience can apply. The programme is open to eligible doctors practising in India and internationally. International applicants should contact MGA to confirm the applicable registration and admission requirements.",
    },
    {
      q: "What topics are covered in the Telecardiology Fellowship?",
      a: "The programme focuses on three key areas: remote consultation, patient triage and continuity of cardiovascular care. These areas help doctors understand remote cardiovascular assessment, care decisions and follow-up processes. The programme also covers the limitations of remote assessment and when specialist input may be needed. Contact MGA for the detailed curriculum and module-wise learning outcomes.",
    },
    {
      q: "Is an Online Fellowship in Telecardiology available for MBBS doctors?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study telecardiology remotely. This mode does not include clinical training. Doctors who prefer a programme with clinical training can enquire about the Hybrid Mode.",
    },
    {
      q: "What is the difference between the Online and Hybrid Fellowship in Telecardiology?",
      a: "The Online Mode allows doctors to study remotely without clinical training, while the Hybrid Mode includes clinical training. Before enrolling in the Hybrid Mode, contact MGA to confirm the training centre, schedule, duration, supervision and practical activities included in the programme.",
    },
    {
      q: "What are the duration, fees and certification details of the Fellowship in Telecardiology?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate, and the programme offers CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both fees include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-remote-cardiac-monitoring": [
    {
      q: "Who is eligible for the Fellowship in Remote Cardiac Monitoring?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Applicants practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Remote Cardiac Monitoring Fellowship?",
      a: "The programme focuses on three main learning areas: monitoring sensor selection, alert interpretation and follow-up workflows. Doctors explore how to review monitoring information, understand follow-up processes and use available findings to support clinical assessment. The programme also highlights the importance of recognising when specialist input may be needed. Contact MGA for the detailed curriculum and module-wise learning outcomes.",
    },
    {
      q: "Is an online Remote Cardiac Monitoring Fellowship available for MBBS doctors?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors seeking structured learning in remote cardiac monitoring. This option allows doctors to study remotely but does not include clinical training. Doctors who want a programme with clinical training can enquire about the Hybrid Mode.",
    },
    {
      q: "Does the Hybrid Fellowship in Remote Cardiac Monitoring include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. Before enrolling, contact MGA to confirm the training centre, schedule, duration, supervision and practical activities included in the programme. The Online Mode does not include clinical training.",
    },
    {
      q: "What are the duration, fees and certification details of the Fellowship in Remote Cardiac Monitoring?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. Both totals include the ₹50,000 registration fee, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-cardiovascular-imaging": [
    {
      q: "Who is eligible for the Fellowship in Cardiovascular Imaging?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Applicants practising in India must have valid NMC or State Medical Council registration. International doctors can also apply, subject to applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What imaging techniques are covered in the Fellowship in Cardiovascular Imaging?",
      a: "The programme covers four key areas: echocardiography, cardiac CT, cardiac MRI and nuclear imaging. These imaging methods are introduced in the context of cardiovascular assessment and clinical decision-making. Contact MGA for the detailed curriculum and module information.",
    },
    {
      q: "Is an online Fellowship in Cardiovascular Imaging available?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors who want to study cardiovascular imaging remotely. This mode provides remote learning without the Hybrid clinical training component. Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and admission details.",
    },
    {
      q: "Does the Hybrid Fellowship in Cardiovascular Imaging include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. Doctors considering this option should contact MGA to confirm the training centre, schedule, duration, supervision and practical activities included in the programme. The Online Mode does not include clinical training.",
    },
    {
      q: "What is the duration, fee and certification of the Fellowship in Cardiovascular Imaging?",
      a: "The programme runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
  "fellowship-in-precision-cardiovascular-medicine": [
    {
      q: "Who is eligible for the Fellowship in Precision Cardiovascular Medicine?",
      a: "MBBS doctors with at least one year of post-qualification clinical experience can apply. Doctors practising in India must have valid NMC or State Medical Council registration. International applicants can also apply, subject to applicable registration and admission requirements. Contact MGA to confirm your eligibility before applying.",
    },
    {
      q: "What topics are covered in the Fellowship in Precision Cardiovascular Medicine?",
      a: "The programme focuses on patient phenotyping, cardiovascular biomarker interpretation, precision cardiology and individualised cardiovascular care. It introduces how patient-specific characteristics and biomarker findings can support cardiovascular assessment and clinical decision-making. Contact MGA for the detailed curriculum and module information.",
    },
    {
      q: "Can MBBS doctors pursue the Fellowship in Precision Cardiovascular Medicine online?",
      a: "Yes. MGA offers an Online Mode for eligible MBBS doctors seeking an online precision cardiovascular medicine fellowship. It provides a remote learning option for doctors who meet the admission requirements. Online Mode does not include clinical training. Contact MGA to confirm the learning schedule and admission details.",
    },
    {
      q: "Does the Hybrid Fellowship in Precision Cardiovascular Medicine include clinical training?",
      a: "Yes. Clinical training is available only in the Hybrid Mode. Doctors considering this option should contact MGA to confirm the training centre, schedule, duration, supervision and practical activities included in the programme. The Online Mode does not include clinical training.",
    },
    {
      q: "What is the duration, fee and certification of the fellowship?",
      a: "The Fellowship in Precision Cardiovascular Medicine runs for 12 months and includes mentorship from practising faculty. Participants who meet the completion requirements receive a certificate with CPD-aligned and ACTD-aligned certification. The total fee is ₹1,50,000 for Online Mode and ₹1,80,000 for Hybrid Mode. The ₹50,000 registration fee is included in both totals, so there is no additional registration charge. Contact MGA to confirm certificate details and available payment options.",
    },
  ],
};

/* ==================================================================
   MATCHING HELPERS
================================================================== */
const normaliseKey = (s) =>
  (s || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");

const FAQ_LOOKUP = Object.keys(COURSE_FAQS).reduce((acc, key) => {
  acc[normaliseKey(key)] = COURSE_FAQS[key];
  return acc;
}, {});

const COURSE_ALIASES = {
  "fellowshipinorthopedic": "Fellowship in Orthopedics",
  "fellowshipinorthopedics": "Fellowship in Orthopedics",
  "fellowshipinanesthesia": "Fellowship in Anesthesia / Anesthesiology",
  "fellowshipinanaesthesia": "Fellowship in Anesthesia / Anesthesiology",
  "fellowshipinanesthesiology": "Fellowship in Anesthesia / Anesthesiology",
  "fellowshipinpaediatricendocrinology": "Fellowship in Pediatric Endocrinology",
  "fellowshipinpediatricendocrinology": "Fellowship in Pediatric Endocrinology",
  "fellowshipinpediatricgeneticsandmetabolism": "Pediatric Genetics Fellowship",
  "fellowshipinpedodontist": "Fellowship in Pediatric Dentistry",
  "fellowshipinnutritionanddietetics": "Fellowship in Clinical Nutrition",
  "fellowshipinanorectalpluslaserproctology": "Fellowship in Laser Proctology",
  "fellowshipinanorectalandlaserproctology": "Fellowship in Laser Proctology",
  "fellowshipinlaparoscopicsurgery": "Fellowship in Laparoscopic Surgery (FALS)",
  "fellowshipinthoracicsurgery": "Thoracic Surgery Fellowship",
  "fellowshipinendourology": "Endourology Fellowship",
  "fellowshipincardiacsurgery": "Fellowship in Cardiac Surgery",
  "fellowshipinclinicalcardiology": "Fellowship in Clinical Cardiology",
  "fellowshipinoraloncology": "Fellowship in Oral Oncology",
  "fellowshipinoncopathology": "Fellowship in Oncopathology",
  "fellowshipininterventionalpainmanagement": "Interventional Pain Management Fellowship",
  "fellowshipininterventionalradiology": "Interventional Radiology Fellowship",
  "fellowshipinheadnecksurgery": "Fellowship in Head & Neck Surgery",
  "fellowshipinheadandnecksurgery": "Fellowship in Head & Neck Surgery",
  "fellowshipinlaparoscopicherniasurgery": "Fellowship in Laparoscopic Hernia Surgery",
  "fellowshipincosmeticsurgery": "Cosmetic Surgery Fellowship",
  "fellowshipinneurosurgery": "Fellowship in Neurosurgery",
  "fellowshipinurology": "Fellowship in Urology",
  "fellowshipinclinicalgenetics": "Fellowship in Clinical Genetics",
  "fellowshipincriticalcare": "Fellowship in Critical Care Medicine",
  "fellowshipintranscatheteraorticvalveimplantationtavi": "TAVI Fellowship",
  "fellowshipingastrointestinalgisurgery": "Fellowship in GI Surgery",
  "fellowshipinminimallyinvasivecardiacsurgery": "Minimally Invasive Cardiac Surgery Fellowship (MICS)",
  "fellowshipinentotorhinolaryngology": "Fellowship in ENT",
  "fellowshipinoralandmaxillofacialsurgery": "Fellowship in Oral and Maxillofacial Surgery (OMFS)",
  "fellowshipinbreastsurgery": "Breast Surgery Fellowship (Breast Surgical Oncology)",
  "fellowshipinroboticgynecologicsurgery": "Robotic Gynaecology Fellowship",
  "fellowshipinpediatriccriticalcare": "Pediatric Critical Care Fellowship",
  "fellowshipintherapeuticendoingisurgery": "Fellowship in Therapeutic Endoscopy in GI Surgery",
};

/* ==================================================================
   PG DIPLOMA URL ALIASES
   (Jo URL mein thoda chhota hai, use exact key se match karne ke liye)
================================================================== */
const PG_ALIASES = {
  "pg-diploma-in-psychiatric-medicine": "pg-diploma-in-psychiatry-medicine",
  "pg-diploma-in-obstetrics-gynecology": "pg-diploma-in-obstetrics-and-gynaecology",
  "pg-diploma-in-cosmetology-aesthetic-medicine": "pg-diploma-in-cosmetology-and-aesthetic-medicine",
  "pg-diploma-cosmetology-aesthetic-medicine": "pg-diploma-in-cosmetology-and-aesthetic-medicine",
  "pg-diploma-in-reproductive-and-child-health": "pg-diploma-in-reproductive-child-health",
  // Add any other short URL slugs here
};

/* ==================================================================
   Shared helper — page aur schema dono ke liye same FAQs
================================================================== */
export function getFaqsForSlug(slug, courseName) {
  // 1) Check PG Aliases first
  const actualSlug = (slug && PG_ALIASES[slug]) || slug;

  // 2) Direct PG match (exact slug, perfect for PG Diploma)
  if (actualSlug && PG_FAQS[actualSlug]) {
    return PG_FAQS[actualSlug];
  }

  // 3) Fellowship / Normalized match
  const candidates = [slug, courseName].filter(Boolean);
  for (const candidate of candidates) {
    const norm = normaliseKey(candidate);
    if (FAQ_LOOKUP[norm]) return FAQ_LOOKUP[norm];
    const aliasedKey = COURSE_ALIASES[norm];
    if (aliasedKey && COURSE_FAQS[aliasedKey]) return COURSE_FAQS[aliasedKey];
  }

  return [];
}

/* ==================================================================
   FAQ LIST (shared rendering)
================================================================== */
function FaqList({ faqs }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q || i}>
            <button
              className="faq-question"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span className="faq-icon">
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>
            {isOpen && <p className="faq-answer muted">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

/* ==================================================================
   FAQ COMPONENT
================================================================== */
export default function Faq({ courseName, slug, items }) {
  if (Array.isArray(items) && items.length > 0) {
    return <FaqList faqs={items} />;
  }

  const faqs = getFaqsForSlug(slug, courseName);
  if (faqs.length > 0) {
    return <FaqList faqs={faqs} />;
  }

  return <FaqList faqs={COMMON_FAQS} />;
}