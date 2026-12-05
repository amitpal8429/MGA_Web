const REDIRECTS = {
  /* ===== Existing: course slug redirects ===== */
  "fetal-medicine-fellowship": "fellowship-in-fetal-medicine",
  "fellowship-in-obstetrics-gynaecology": "fellowship-in-obstetrics-and-gynaecology",
  "fellowship-in-anorectal-and-laser-proctology": "fellowship-in-anorectal-plus-laser-proctology",
  "fellowship-in-general-laparoscopic-surgery": "fellowship-in-laparoscopic-surgery",
  "certificate-in-infection-and-prevention-control": "certificate-in-infection-control-and-prevention",

  "fellowship-in-pediatric-dermatology": "fellowship-in-pediatrics-dermatology",
  "fellowship-in-pediatric-neonatology": "fellowship-in-pediatrics-neonatology",
  "fellowship-in-cardiac-intervention": "fellowship-in-interventional-cardiology",
  "fellowship-in-pediatrics-endocrinology": "fellowship-in-paediatric-endocrinology",
  "fellowship-in-oral-and-maxillofacial-radiology": "fellowship-in-oral-radiology",
  "fellowship-in-maxillofacial-radiology": "fellowship-in-oral-radiology",
  "fellowship-in-arthroscopy-sports-medicine": "fellowship-in-arthroscopy-and-sports-medicine",
  "fellowship-in-head-and-neck-surgical-oncology": "fellowship-in-head-and-neck-oncosurgery",
  "fellowship-in-head-and-neck-surgicl-oncology": "fellowship-in-head-and-neck-oncosurgery",
  "fellowship-in-clinical-neurology": "fellowship-in-neurology",
  "fellowship-in-orthopedics": "fellowship-in-orthopedic",
  "fellowship-in-pediatrics-neurology": "fellowship-in-pediatric-neurology",
  "fellowship-in-clinical-embryology": "fellowship-in-embryology",
  "fellowship-in-pediatric-ophthalmology-strabismus": "fellowship-in-pediatric-ophthalmology",
  "fellowship-in-pulmonology-medicine-course": "fellowship-in-pulmonary-medicine", // verify live slug
  "fellowship-in-pulmonology": "fellowship-in-pulmonology-medicine",
  "certificate-in-diabetic-footcare": "certificate-in-diabetic-foot-care",
  "fellowship-in-anesthesiology": "fellowship-in-anesthesia",
  "fellowship-in-laparoscopy-hysteroscopy": "fellowship-in-laparoscopy-and-hysteroscopy",
  "certificate-in-obstetrics-gynaecology": "certificate-in-obstetrics-and-gynaecology",
  "fellowship-in-pediatric-genetics-and-metabolic": "fellowship-in-pediatric-genetics-and-metabolism",
  "fellowship-in-orthopaedic": "fellowship-in-orthopedic",
  "fellowship-in-spinal-cord-surgery": "fellowship-in-spine-surgery",
  "fellowship-in-gastrology": "fellowship-in-gastroenterology",
  "pg-diploma-in-reproductive-and-child-health": "pg-diploma-in-reproductive-child-health",
  "fellowship-in-pediatric-dentistry": "fellowship-in-pedodontist",
  "fellowship-in-paediatric": "fellowship-in-pediatrics",
  "fellowship-in-cosmetology-and-aesthetic-medicine": "fellowship-in-cosmetology-aesthetic-medicine",
  "fellowship-in-breast-surgical-oncology": "fellowship-in-breast-onco-surgery",
  "fellowship-in-gynecologic-oncology": "fellowship-in-gynaecologic-oncology",
  "fellowship-in-hematology-oncology": "fellowship-in-hemato-oncology",

  /* ===== NEW (3-12-2026): /courses/<slug> -> /<slug> course detail pages ===== */
  "courses/fellowship-in-dermatosurgery": "fellowship-in-dermatosurgery",
  "courses/fellowship-in-heart-failure-management": "fellowship-in-heart-failure-management",
  "courses/fellowship-in-cardiac-rehabilitation": "fellowship-in-cardiac-rehabilitation",
  "all-courses": "courses",
  "courses/fellowship-in-stereotactic-radiosurgery": "fellowship-in-stereotactic-radiosurgery",
  "courses/fellowship-in-cardiometabolic-medicine": "fellowship-in-cardiometabolic-medicine",
  "courses/fellowship-in-aesthetic-dentistry-surgery": "fellowship-in-aesthetic-dentistry-surgery",
  "courses/fellowship-in-minimally-invasive-cardiac-surgery": "fellowship-in-minimally-invasive-cardiac-surgery",
  "courses/fellowship-in-cardiogenic-shock-management": "fellowship-in-cardiogenic-shock-management",
  "courses/fellowship-in-functional-endoscopic-sinus-surgery-fess": "fellowship-in-functional-endoscopic-sinus-surgery-fess",
  "courses/fellowship-in-endoscopy": "fellowship-in-endoscopy",
  "courses/fellowship-in-trauma-surgery": "fellowship-in-trauma-surgery",
  "courses/fellowship-in-autoimmune-cardiovascular-diseases": "fellowship-in-autoimmune-cardiovascular-diseases",
  "courses/fellowship-in-geriatric-cardiology": "fellowship-in-geriatric-cardiology",
  "courses/fellowship-in-lifestyle-cardiology": "fellowship-in-lifestyle-cardiology",
  "courses/fellowship-in-pulmonary-hypertension": "fellowship-in-pulmonary-hypertension",
  "courses/fellowship-in-digital-cardiology": "fellowship-in-digital-cardiology",
  "courses/fellowship-in-pediatric-surgery": "fellowship-in-pediatric-surgery",
  "courses/fellowship-in-coronary-imaging": "fellowship-in-coronary-imaging",
  "courses/fellowship-in-laparoscopy": "fellowship-in-laparoscopy",
  "courses/fellowship-in-cardio-diabetology": "fellowship-in-cardio-diabetology",
  "courses/fellowship-in-telecardiology": "fellowship-in-telecardiology",
  "courses/fellowship-in-pathology": "fellowship-in-pathology",
  "courses/fellowship-in-neonatal-cardiology": "fellowship-in-neonatal-cardiology",
  "courses/fellowship-in-tavi-tavr": "fellowship-in-tavi-tavr",
  "courses/fellowship-in-cardiovascular-genetics": "fellowship-in-cardiovascular-genetics",
  "courses/fellowship-in-cardiac-ct": "fellowship-in-cardiac-ct",
  "courses/fellowship-in-ambulatory-cardiology": "fellowship-in-ambulatory-cardiology",
  "courses/fellowship-in-spine-surgery": "fellowship-in-spine-surgery",
  "courses/fellowship-in-oral-and-maxillofacial-surgery": "fellowship-in-oral-and-maxillofacial-surgery",
  "courses/fellowship-in-cardiothoracic-surgery": "fellowship-in-cardiothoracic-surgery",
  "courses/fellowship-in-cardiac-surgery": "fellowship-in-cardiac-surgery",

  /* ===== NEW: sheet se (purane / galat URL -> sahi URL) ===== */

  /* Course pages */
  "pg-diploma-in-maternal-child-health": "pg-diploma-in-maternal-and-child-health",
  "pg-diploma-in-obstetrics-gynecology": "pg-diploma-in-obstetrics-and-gynaecology",

  /* Type pages (naye type route par) */
  "fellowship": "courses/fellowship",
  "pg-diploma-courses": "courses/pg-diploma",

  /* Certificate pages (NEW) */
  "certificate": "courses/certificate",
  "category/certificate": "courses/certificate",

  /* Category PG diploma (NEW) */
  "category/pg-diploma": "courses/pg-diploma",

  /* Static pages */
  "about1": "about",
  "blogs": "blog",
  "terms-condition": "terms",
  /* /refund-policy ko /refund par bhejna band kiya (loop se bachne ke liye), ab ulta hai */
  "refund": "refund-policy",

  /* NEW: doctor page -> faculty */
  "doctor": "faculty",

  /* NEW: feed URL -> course page */
  "fellowship-in-neonatal-echocardiography/feed": "fellowship-in-neonatal-echocardiography",

  /* Junk / extra URLs -> home */
  "google": "",
  "page": "",
  
  "49226-2": "",

  /* ===== Existing: blog redirects ===== */
  "what-to-do-after-mbbs-in-india": "blog/what-to-do-after-mbbs",
  "blog/what-to-do-after-mbbs-in-india": "blog/what-to-do-after-mbbs",



    /* NEW: oral oncology blog -> otorhinolaryngology course */
  "blog/fellowship-in-oral-oncology": "blog/otorhinolaryngology-course",

  /* NEW: hand surgery privacy policy -> hand surgery course page */
  "fellowship-in-hand-surgery/privacy-policy": "fellowship-in-hand-surgery",
  "types-of-genetic-testing": "blog/genetic-testing",
  "blog/types-of-genetic-testing": "blog/genetic-testing",
  "congenital-heart-disease": "blog/congenital-heart-disease-types",
  "blog/congenital-heart-disease": "blog/congenital-heart-disease-types",
  "cancer-screening-guidelines-india": "blog/cancer-screening-guidelines",
  "how-to-become-an-orthopedic-surgeon-after-mbbs": "blog/orthopedic-surgeon-after-mbbs",
  "medical-writing-career-after-mbbs": "blog/medical-writing-career-after-mbbs",
  "clinical-research-pharma-careers-after-mbbs": "blog/clinical-research-pharma-careers-after-mbbs",
  "hospital-administration-career-after-mbbs": "blog/hospital-administration-career-after-mbbs",
  "precision-oncology-fellowship": "blog/precision-oncology-fellowship",
  "dermatologist-salary-in-india": "blog/dermatologist-salary-in-india",
  "cosmetic-vs-clinical-dermatology-career": "blog/cosmetic-vs-clinical-dermatology-career",
  "medical-vs-surgical-vs-radiation-oncology-fellowship": "blog/medical-vs-surgical-vs-radiation-oncology-fellowship",
  "fellowship-in-oncology-vs-dm-medical-oncology": "blog/fellowship-in-oncology-vs-dm-medical-oncology",
  "easiest-medical-specialization-to-get-india": "blog/easiest-medical-specialization-to-get-india",
  "dermoscopy-for-general-physicians": "blog/dermoscopy-for-general-physicians-clinical-benefits",
  "heart-failure-and-cardiomyopathies": "blog/heart-failure-and-cardiomyopathies-diagnosis-management",
  "dermoscopy-training-general-physicians": "blog/dermoscopy-training-for-general-physicians",
  "doctor-specialization-salary-comparison": "blog/doctor-specialization-salary-comparison",
  "medical-vs-surgical-specialization": "blog/medical-vs-surgical-specialization",
  "future-scope-medical-specialization-india": "blog/future-scope-medical-specialization-india",
  "rmo-vs-duty-doctor-vs-junior-resident": "blog/rmo-vs-duty-doctor-vs-junior-resident",
  "trichology-vs-dermatology-hair-loss-india": "blog/trichology-vs-dermatology-hair-loss-india",
  "medical-officer-vs-junior-resident-after-mbbs": "blog/medical-officer-vs-junior-resident-after-mbbs",
  "pigmentation-disorders-indian-skin": "blog/pigmentation-disorders-indian-skin",
  "medical-specialization-work-life-balance": "blog/medical-specialization-work-life-balance",
  "md-vs-ms-vs-dnb-complete-guide": "blog/md-vs-ms-vs-dnb-complete-guide",
  "eczema-vs-psoriasis-vs-fungal-rash-diagnosis-2": "blog/eczema-vs-psoriasis-vs-fungal-rash-diagnosis-2",
  "steroid-modified-tinea-india": "blog/steroid-modified-tinea-india",
  "cpd-accreditation-for-doctors-india": "blog/cpd-accreditation-for-doctors-india",
  "recurrent-fungal-infection-treatment-india": "blog/recurrent-fungal-infection-treatment-india",
  "acne-management-general-physicians-india": "blog/acne-management-general-physicians-india",
  "best-specialization-for-female-doctors": "blog/best-specialization-for-female-doctors",
  "infertility-evaluation-structured-workup-general-practice": "blog/infertility-evaluation-structured-workup-general-practice",
  "fellowship-in-infertility-management-curriculum-eligibility": "blog/fellowship-in-infertility-management-curriculum-eligibility",
  "first-trimester-screening-timing-protocol-counselling": "blog/first-trimester-screening-timing-protocol-counselling",
  "fetal-medicine-fellowship-curriculum-eligibility-competencies": "blog/fetal-medicine-fellowship-curriculum-eligibility-competencies",
  "ecg-interpretation-mistakes-systematic-reading": "blog/ecg-interpretation-mistakes-systematic-reading",
  "certificate-ecg-interpretation-vs-echocardiography": "blog/certificate-ecg-interpretation-vs-echocardiography",
  "fellowship-molecular-pathology-vs-cytopathology": "blog/fellowship-molecular-pathology-vs-cytopathology",
  "digital-pathology-ai-diagnostics-india": "blog/digital-pathology-ai-diagnostics-india",
  "point-of-care-ultrasound-pocus-clinical-decisions": "blog/point-of-care-ultrasound-pocus-clinical-decisions",
  "pg-diploma-ultrasonography-vs-certificate-advanced-ultrasound": "blog/pg-diploma-ultrasonography-vs-certificate-advanced-ultrasound",
  "diagnostic-vs-therapeutic-endoscopy": "blog/diagnostic-vs-therapeutic-endoscopy",
  "fellowship-in-gi-endoscopy-eligibility-curriculum-scope": "blog/fellowship-in-gi-endoscopy-eligibility-curriculum-scope",
  "high-salary-medical-career-without-neet": "blog/high-salary-medical-career-without-neet",
  "top-medical-pg-branches-in-india": "blog/top-medical-pg-branches-in-india",
  "most-in-demand-medical-courses-after-mbbs": "blog/most-in-demand-medical-courses-after-mbbs",
  "highest-paying-medical-courses-after-mbbs": "blog/highest-paying-medical-courses-after-mbbs",
  "best-pg-diploma-courses-after-mbbs": "blog/best-pg-diploma-courses-after-mbbs",
  "online-fellowship-courses-after-mbbs": "blog/online-fellowship-courses-after-mbbs",
  "higher-studies-after-mbbs": "blog/higher-studies-after-mbbs",
  "best-medical-courses-after-mbbs-2026": "blog/best-medical-courses-after-mbbs-2026",
  "higher-studies-after-mbbs-2": "blog/higher-studies-after-mbbs-2",
  "pg-diploma-in-ultrasonography-after-mbbs-guide": "blog/pg-diploma-in-ultrasonography-after-mbbs-guide",
  "private-doctor-salary-in-india": "blog/private-doctor-salary-in-india",
  "cardiology-courses-after-mbbs-india-types-duration": "blog/cardiology-courses-after-mbbs-india-types-duration",
  "fellowship-in-cardiology-in-india": "blog/fellowship-in-cardiology-in-india",
  "government-doctor-salary-in-india": "blog/government-doctor-salary-in-india",
  "mbbs-doctor-salary-in-india": "blog/mbbs-doctor-salary-in-india",
  "medical-officer-jobs-after-mbbs": "blog/medical-officer-jobs-after-mbbs",
  "non-clinical-jobs-after-mbbs": "blog/non-clinical-jobs-after-mbbs",
  "clinical-career-after-mbbs": "blog/clinical-career-after-mbbs",
  "government-jobs-after-mbbs": "blog/government-jobs-after-mbbs",
  "doctor-salary-india": "blog/doctor-salary-india",
  "best-jobs-after-mbbs": "blog/best-jobs-after-mbbs",
  "most-in-demand-medical-specialties": "blog/most-in-demand-medical-specialties",
  "highest-paying-medical-specializations": "blog/highest-paying-medical-specializations",
  "how-to-choose-medical-specialization": "blog/how-to-choose-medical-specialization",
  "which-medical-specialization-is-best-after-mbbs": "blog/which-medical-specialization-is-best-after-mbbs",
  "best-specialization-after-mbbs": "blog/best-specialization-after-mbbs",
  "best-gynecology-courses-after-mbbs": "blog/best-gynecology-courses-after-mbbs",
  "courses-after-mbbs-without-neet-pg": "blog/courses-after-mbbs-without-neet-pg",
  "how-to-become-a-cardiologist-india": "blog/how-to-become-a-cardiologist-india",
  "cardiology-courses-after-mbbs": "blog/cardiology-courses-after-mbbs",
  "post-mbbs-fellowship-vs-pg-diploma": "blog/post-mbbs-fellowship-vs-pg-diploma",
  "jobs-after-mbbs": "blog/jobs-after-mbbs",
  "career-after-mbbs": "blog/career-after-mbbs",
  "fellowship-courses-after-mbbs-in-india": "blog/fellowship-courses-after-mbbs-in-india",
  "courses-after-mbbs-in-india": "blog/courses-after-mbbs-in-india",
  "what-to-do-after-mbbs": "blog/what-to-do-after-mbbs",
  "fellowship-in-dermatology-skills": "blog/fellowship-in-dermatology-skills",
  "key-benefits-of-fellowship-in-oncology-for-doctors": "blog/key-benefits-of-fellowship-in-oncology-for-doctors",
  "online-medical-courses-in-india": "blog/online-medical-courses-in-india",
  "online-medical-course-with-certificate": "blog/online-medical-course-with-certificate",
  "online-medical-course-options": "blog/online-medical-course-options",
  "online-medical-courses-for-doctors": "blog/online-medical-course-options",
  "blog/online-medical-courses-for-doctors": "blog/online-medical-course-options",
  "what-are-the-top-requirements-for-a-fellowship-in-paediatric-medicine": "blog/what-are-the-top-requirements-for-a-fellowship-in-paediatric-medicine",
  "how-is-ai-changing-the-curriculum-of-a-dermatology-fellowship": "blog/how-is-ai-changing-the-curriculum-of-a-dermatology-fellowship",
  "best-career-paths-after-a-fellowship-in-emergency-medicine": "blog/best-career-paths-after-a-fellowship-in-emergency-medicine",
  "how-general-laparoscopic-surgery-change-the-patient-experience": "blog/how-general-laparoscopic-surgery-change-the-patient-experience",
  "best-dermatology-courses-for-medical-students-in-2026": "blog/dermatology-courses",
  "blog/best-dermatology-courses-for-medical-students-in-2026": "blog/dermatology-courses",
  "fellowship-in-pediatric-dermatology-help-you-start-your-own-clinic": "blog/fellowship-in-pediatric-dermatology-help-you-start-your-own-clinic",
  "pg-diploma-in-dermatology-after-mbbs": "blog/pg-diploma-in-dermatology-after-mbbs",
  "career-options-after-a-fellowship-in-reproductive-medicine": "blog/career-options-after-a-fellowship-in-reproductive-medicine",
  "echocardiography-worth-it-for-career-advancement": "blog/echocardiography-worth-it-for-career-advancement",
  "scope-of-ultrasonography-in-2026": "blog/scope-of-ultrasonography-in-2026",
  "fellowship-in-laparoscopy-skills-every-surgeon-should-master": "blog/fellowship-in-laparoscopy-skills-every-surgeon-should-master",
  "career-scope-after-fellowship-in-oncopathology-in-2026": "blog/career-scope-after-fellowship-in-oncopathology-in-2026",
  "fellowship-in-dermatology-a-career-guide": "blog/fellowship-in-dermatology-a-career-guide",
  "fellowship-in-critical-care-complete-guide-for-medical-graduates": "blog/fellowship-in-critical-care-complete-guide-for-medical-graduates",
  "best-city-for-doing-fellowship-in-clinical-genetics": "blog/best-city-for-doing-fellowship-in-clinical-genetics",
  "top-benefits-of-doing-a-fellowship-in-cosmetic-gynecology": "blog/top-benefits-of-doing-a-fellowship-in-cosmetic-gynecology",
  "pg-diploma-in-general-medicine-india": "blog/pg-diploma-in-general-medicine-india",
  "facial-aesthetic-cosmetology-in-2026": "blog/facial-aesthetic-cosmetology-in-2026",
  "interventional-radiology-in-india": "blog/interventional-radiology-in-india",
  "diabetology-after-mbbs-eligibility": "blog/diabetology-after-mbbs-eligibility",
  "diploma-in-dermatology-after-mbbs": "blog/diploma-in-dermatology-after-mbbs",
  "interventional-radiology-after-md-radiology": "blog/interventional-radiology-after-md-radiology",
  "artificial-intelligence-reproductive-medicine-2026": "blog/artificial-intelligence-reproductive-medicine-2026",
  "medical-fellowship-courses-booming-in-india-2026": "blog/medical-fellowship-courses-booming-in-india-2026",
  "medical-career-in-pathology-skills-you-need-to-succeed": "blog/medical-career-in-pathology-skills-you-need-to-succeed",
  "surgical-oncology-education-training-and-career-path": "blog/surgical-oncology-education-training-and-career-path",
  "dermatology-course-career-scope-salary-and-opportunities": "blog/dermatology-course-career-scope-salary-and-opportunities",
  "how-fellowship-in-laparoscopy-hysteroscopy-can-boost-your-medical-career": "blog/how-fellowship-in-laparoscopy-hysteroscopy-can-boost-your-medical-career",
  "certificate-in-family-medicine-complete-guide-2026": "blog/certificate-in-family-medicine-complete-guide-2026",
  "salary-comparison-in-india-and-usa-after-md": "blog/salary-comparison-in-india-and-usa-after-md",
  "why-you-should-consider-a-fellowship-in-fetal-medicine": "blog/why-you-should-consider-a-fellowship-in-fetal-medicine",
  "fellowship-in-internal-medicine-guide-for-mbbs-graduates": "blog/fellowship-in-internal-medicine-guide-for-mbbs-graduates",
  "fellowship-in-dermatology-scope-for-international-practice": "blog/fellowship-in-dermatology-scope-for-international-practice",
  "highest-paying-doctors-in-india": "blog/highest-paying-doctors-in-india",
  "fellowship-in-pediatric-opportunities-in-government-private-sector": "blog/fellowship-in-pediatric-opportunities-in-government-private-sector",
  "the-importance-of-fellowship-in-interventional-cardiology": "blog/the-importance-of-fellowship-in-interventional-cardiology",

  /* NEW: laser proctology blog redirect */
  "blog/laser-proctology-procedures": "blog/laser-proctology-procedures-a-complete-guide-for-doctors",
  "laser-proctology-procedures": "blog/laser-proctology-procedures-a-complete-guide-for-doctors",

  /* NEW: cancer care capacity blog redirect */
  "blog/cancer-care-capacity-in-india": "blog/cancer-care-capacity-india-infrastructure-gaps",
  "cancer-care-capacity-in-india": "blog/cancer-care-capacity-india-infrastructure-gaps",

  /* Blog ke purane / galat URL (sheet se) */
  "blog/cancer-screening-guidelines-india": "blog/cancer-screening-guidelines",
  "blog/ai-in-healthcare-fellowship": "blog/ai-in-healthcare",
  "blog/fellowship-in-gi-endoscopyfellowship-in-gi-endoscopy-eligibility-curriculum-scope":
    "blog/fellowship-in-gi-endoscopy-eligibility-curriculum-scope",

  /* Blog URLs with the blog/ prefix (added so the full URLs redirect) */
  "blog/dermoscopy-for-general-physicians": "blog/dermoscopy-for-general-physicians-clinical-benefits",
  "blog/heart-failure-and-cardiomyopathies": "blog/heart-failure-and-cardiomyopathies-diagnosis-management",
  "blog/how-to-become-an-orthopedic-surgeon-after-mbbs": "blog/orthopedic-surgeon-after-mbbs",

  /* Dermoscopy training: purana URL naye URL par (single hop) */
  "blog/dermoscopy-training-general-physicians": "blog/dermoscopy-training-for-general-physicians",

  /* Pediatric skin conditions: purana URL naye URL par (single hop) */
  "pediatric-skin-conditions-physician-guide":
    "blog/pediatric-skin-conditions-a-physicians-guide-to-diagnosis-and-care",
  "blog/pediatric-skin-conditions-physician-guide":
    "blog/pediatric-skin-conditions-a-physicians-guide-to-diagnosis-and-care",
};

export const ALIASES = {};


function lookup(input) {
  if (input == null) return null;

  let s = String(input);
  try {
    s = decodeURIComponent(s);
  } catch (_) {
    // malformed encoding: raw string use karein
  }

  const normalized = s
    .split("?")[0]
    .split("#")[0]
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/^\/+|\/+$/g, "");

  return Object.prototype.hasOwnProperty.call(REDIRECTS, normalized)
    ? REDIRECTS[normalized]
    : null;
}

export function getRedirectSlug(slug) {
  return lookup(slug);
}

export function getAliasSlug(slug) {
  if (!slug) return null;
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return ALIASES[normalized] || null;
}

export default REDIRECTS;