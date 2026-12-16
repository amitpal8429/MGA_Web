import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  GraduationCap,
  Users,
  BadgeCheck,
  HeartHandshake,
  Headset,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  fetchCourseList,
  fetchFacultyList,
  fetchPosts,
  hasWordPress,
} from "../lib/api";
import { ACCREDITATION_IMAGES } from "../lib/assets";
import CourseCard from "../components/CourseCard";
import { CourseGridSkeleton } from "../components/Skeletons";
import ErrorState from "../components/ErrorState";
import Faq from "../components/Faq";
import { initials } from "../lib/format";
import LeadForm from "../components/LeadForm";

const SITE_URL = "https://medicalglobalacademy.com";
const HOME_TITLE = "Online Medical Courses: Fellowship, PG Diploma & Certificate";
const HOME_DESCRIPTION =
  "Certificate, PG Diploma and fellowship programs for doctors across medicine and surgery. UK CPD accredited, live online classes, 1-year mentorship.";

const PG_TYPE_RE = /\bpg\b|post[\s-]?graduate|diploma/i;
const CERT_TYPE_RE = /certificate/i;

const FEATURES = [
  {
    icon: GraduationCap,
    title: "Learn from Experienced Medical Faculty",
    text: "Train under specialist doctors and healthcare leaders with real clinical expertise.",
  },
  {
    icon: Sparkles,
    title: "Flexible Learning with Practical Exposure",
    text: "Case-based, video-driven learning designed for working doctors — learn anytime, anywhere.",
  },
  {
    icon: BadgeCheck,
    title: "Structured Certification Programs",
    text: "Industry-aligned certificates that add real, verifiable value to your medical career.",
  },
  {
    icon: HeartHandshake,
    title: "Career Guidance and Academic Support",
    text: "Mentorship and career direction tailored to your goals and clinical interests.",
  },
  {
    icon: Headset,
    title: "Dedicated Student Support",
    text: "Fast help with technical, course, and enrolment questions whenever you need it.",
  },
  {
    icon: Users,
    title: "Future-Ready Medical Curriculum",
    text: "Modules stay current with modern protocols, global guidelines and emerging specialities.",
  },
];

// Accreditation images WordPress media se (assets.js). Logo aur certificate dono.
const ACCREDITATIONS = [
  {
    id: 1,
    src: ACCREDITATION_IMAGES.cpdLogo,
    alt: "CPD Accreditation",
    href: "https://directory.cpdstandards.com/providers/medical-global-academy/",
    certificate: {
      src: ACCREDITATION_IMAGES.cpdCertificate,
      alt: "CPD accreditation certificate – Medical Global Academy",
    },
  },
  {
    id: 2,
    src: ACCREDITATION_IMAGES.actdLogo,
    alt: "ACTD Accreditation",
    href: "https://www.actd.us/medicalglobalacademy/",
    certificate: {
      src: ACCREDITATION_IMAGES.actdCertificate,
      alt: "ACTD accreditation certificate – Medical Global Academy",
    },
  },
];

const REVIEW_REELS = [
  "https://www.instagram.com/p/DcJeMk5h_RQ/",
  "https://www.instagram.com/p/Db2exf_BHJl/",
  "https://www.instagram.com/p/DbbBANvB1Ye/",
  "https://www.instagram.com/p/DbYp-lJhlqQ/",
  "https://www.instagram.com/p/DaShgNPBg0I/",
  "https://www.instagram.com/p/Da0EfJiBum0/",
  "https://www.instagram.com/p/Dak1cKHhkki/",
  "https://www.instagram.com/p/DaP6a2YBl2I/",
  "https://www.instagram.com/p/DaNZKcuoLFc/",
  "https://www.instagram.com/p/DaDCd99Bjyu/",
  "https://www.instagram.com/p/DaC7od3BTd5/",
  "https://www.instagram.com/p/DZrpp8BBo_t/",
];

const HOME_CSS = `
  .hero-grid { align-items: start; }

  .hero-form-card {
    max-width: 370px;
    width: 100%;
    justify-self: end;
    align-self: start;
  }
  .hero-form-card .hero-form-head,
  .hero-form-card .hero-form-body { padding: 14px 16px; }
  .hero-form-card h2 { font-size: 17px; margin: 4px 0; color: #ffffff; }
  .hero-form-card h3 { font-size: 15px; margin: 0 0 4px; }
  .hero-form-card .hero-form-desc { margin: 0 0 8px; font-size: 12px; line-height: 1.4; }
  .hero-form-card input,
  .hero-form-card select,
  .hero-form-card textarea {
    padding-top: 7px !important;
    padding-bottom: 7px !important;
    font-size: 13px !important;
  }
  .hero-form-card label { margin-bottom: 3px !important; font-size: 12px !important; }
  .hero-form-card form > * + *,
  .hero-form-card form .field,
  .hero-form-card form .form-group { margin-top: 6px; }
  .hero-form-card button[type="submit"],
  .hero-form-card .btn { padding-top: 9px !important; padding-bottom: 9px !important; }

  .hero-stat-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin-top: 28px;
    max-width: 680px;
  }
  .hero-stat-card {
    background: #ffffff;
    border: 1px solid #dce4ea;
    border-radius: 16px;
    padding: 20px;
    min-height: 110px;
    box-shadow: 0 6px 18px rgba(15, 39, 68, 0.06);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .hero-stat-card strong {
    display: block;
    font-size: 32px;
    font-weight: 700;
    color: #1e3a5f;
    line-height: 1.1;
  }
  .hero-stat-card span {
    display: block;
    margin-top: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
    line-height: 1.3;
  }

  .section-head.section-head-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .section-head.section-head-center .eyebrow-sm {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #1e3a5f;
    margin: 0 0 6px;
  }
  .section-head.section-head-center h2 {
    font-size: 15px;
    font-weight: 700;
    color: #0f2744;
    margin: 0;
    line-height: 1.4;
  }

  .accred-single-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    max-width: 1200px;
    margin: 0 auto;
    align-items: stretch;
  }
  .accred-item { min-width: 0; width: 100%; }
  .accred-box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 220px;
    box-sizing: border-box;
    padding: 16px;
    margin: 0;
    border-radius: 14px;
    border: 1px solid #dce4ea;
    background: #ffffff;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
  }
  a.accred-box { cursor: pointer; }
  .accred-box img {
    display: block;
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
  }

  .course-box {
    background: #ffffff;
    border: 1px solid #dce4ea;
    border-radius: 22px;
    padding: 28px;
    box-shadow: 0 10px 30px rgba(15, 39, 68, 0.07);
    box-sizing: border-box;
  }

  .reviews-section { background: #f7fafc; overflow: hidden; }
  .review-slider-wrap { position: relative; }
  .review-slider {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    padding: 8px 4px 20px;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .review-slider::-webkit-scrollbar { display: none; }
  .review-card {
    flex: 0 0 320px;
    max-width: 320px;
    scroll-snap-align: start;
    background: #ffffff;
    border: 1px solid #dce4ea;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 6px 18px rgba(15, 39, 68, 0.06);
    display: flex;
    flex-direction: column;
  }
  .review-card-inner {
    width: 100%;
    height: 520px;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 16px;
    position: relative;
  }
  .review-card-inner .instagram-media {
    margin: 0 auto !important;
    min-width: 100% !important;
    width: 100% !important;
    max-width: 100% !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    border: none !important;
    transform: scale(1.35);
    transform-origin: top center;
  }
  .review-card-inner iframe {
    width: 100% !important;
    min-width: 100% !important;
    height: 650px !important;
    border: none !important;
  }
  .review-nav {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 4px;
  }
  .review-nav button {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid #dce4ea;
    background: #ffffff;
    color: #0c3a6b;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease;
  }
  .review-nav button:hover {
    background: #066daf;
    border-color: #066daf;
    color: #ffffff;
    transform: translateY(-1px);
  }
  .review-nav button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
  }

  .blog-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
  .blog-card {
    background: #ffffff;
    border: 1px solid #dce4ea;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .blog-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(15, 39, 68, 0.08);
  }
  .blog-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #f1f5f9;
  }
  .blog-img-wrap img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .blog-content {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .blog-date {
    font-size: 12px;
    font-weight: 600;
    color: #066daf;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 8px;
  }
  .blog-title {
    font-size: 17px;
    font-weight: 700;
    color: #0f2744;
    margin: 0 0 12px;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .blog-title a { color: inherit; text-decoration: none; }
  .blog-title a:hover { color: #066daf; }
  .blog-excerpt {
    font-size: 14px;
    color: #64748b;
    line-height: 1.5;
    margin: 0 0 16px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1;
  }
  .blog-card-skel .blog-img-wrap { background: #e9edf2; }
  .blog-card-skel-line { background: #e9edf2; border-radius: 6px; }

  .blog-footer {
    display: flex;
    justify-content: center;
    margin-top: 32px;
  }
  .blog-view-all-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 10px 22px;
    border-radius: 999px;
    border: 1.5px solid #066daf;
    background: #ffffff;
    color: #066daf;
    font-weight: 600;
    font-size: 14px;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;
  }
  .blog-view-all-btn:hover { background: #066daf; color: #ffffff; }

  @media (max-width: 1024px) {
    .accred-single-row {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-width: 760px;
    }
    .blog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 760px) {
    .hero-stat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .accred-single-row {
      grid-template-columns: 1fr;
      max-width: 420px;
    }
    .blog-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 560px) {
    .course-box { padding: 16px; border-radius: 16px; }
    .accred-box { height: 200px; }
    .hero-stat-card strong { font-size: 26px; }
    .hero-stat-card { min-height: 96px; padding: 14px; }
    .section-head.section-head-center .eyebrow-sm { font-size: 17px; }
    .review-card { flex: 0 0 85%; max-width: 85%; }
    .review-card-inner { height: 480px; }
  }
`;

export default function Home() {
  const [courses, setCourses] = useState(null);
  const [courseError, setCourseError] = useState(null);
  const [faculty, setFaculty] = useState(null);
  const [blogs, setBlogs] = useState(null);
  const [blogError, setBlogError] = useState(null);
  const [tick, setTick] = useState(0);

  const [sliderRef, setSliderRef] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const reviewsRef = useRef(null);
  const [reviewsVisible, setReviewsVisible] = useState(false);

  // Courses: alag fetch. Fail hone par sirf programs section mein error dikhega.
  useEffect(() => {
    let cancelled = false;
    setCourseError(null);
    setCourses(null);

    fetchCourseList()
      .then((c) => {
        if (!cancelled) setCourses(Array.isArray(c) ? c : []);
      })
      .catch((e) => {
        if (!cancelled) setCourseError(e.message);
      });

    return () => {
      cancelled = true;
    };
  }, [tick]);

  // Faculty: fail hone par section chhup jayega
  useEffect(() => {
    let cancelled = false;
    setFaculty(null);

    fetchFacultyList()
      .then((f) => {
        if (!cancelled) setFaculty(Array.isArray(f) ? f : []);
      })
      .catch(() => {
        if (!cancelled) setFaculty([]);
      });

    return () => {
      cancelled = true;
    };
  }, [tick]);

  // Blogs: sirf tab jab WordPress configured ho
  useEffect(() => {
    if (!hasWordPress) return undefined;
    let cancelled = false;

    fetchPosts({ perPage: 3 })
      .then(({ data }) => {
        if (!cancelled) setBlogs(data);
      })
      .catch((err) => {
        if (!cancelled) setBlogError(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Reviews: viewport ke paas aane par hi Instagram embeds load hon
  useEffect(() => {
    if (reviewsVisible) return undefined;
    const el = reviewsRef.current;

    if (!el || typeof IntersectionObserver === "undefined") {
      setReviewsVisible(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReviewsVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reviewsVisible]);

  // Instagram embed script
  useEffect(() => {
    if (!reviewsVisible) return;

    if (window.instgrm) {
      window.instgrm.Embeds.process();
      return;
    }
    const existing = document.getElementById("instagram-embed-script");
    if (existing) {
      existing.addEventListener("load", () => window.instgrm?.Embeds.process());
      return;
    }
    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => window.instgrm?.Embeds.process();
    document.body.appendChild(script);
  }, [reviewsVisible]);

  useEffect(() => {
    if (window.instgrm && sliderRef) {
      const t = setTimeout(() => window.instgrm.Embeds.process(), 300);
      return () => clearTimeout(t);
    }
  }, [sliderRef]);

  const updateScrollButtons = () => {
    if (!sliderRef) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollButtons();
  }, [sliderRef]);

  const scrollSlider = (dir) => {
    if (!sliderRef) return;
    const amount = sliderRef.clientWidth * 0.8;
    sliderRef.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  const featured = useMemo(() => {
    if (!courses) return [];
    const top = courses.filter((c) => c.top_courses === 1);
    if (top.length >= 6) return top.slice(0, 6);
    const topIds = new Set(top.map((c) => c.id));
    const others = courses.filter((c) => !topIds.has(c.id));
    return [...top, ...others].slice(0, 6);
  }, [courses]);

  const stats = useMemo(() => {
    if (!courses) return null;
    const typeOf = (c) => String(c.type || "");
    return {
      total: courses.length,
      fellowships: courses.filter((c) => /fellowship/i.test(typeOf(c))).length,
      pgDiplomas: courses.filter((c) => PG_TYPE_RE.test(typeOf(c))).length,
      certificates: courses.filter(
        (c) => CERT_TYPE_RE.test(typeOf(c)) && !PG_TYPE_RE.test(typeOf(c))
      ).length,
    };
  }, [courses]);

  const statValue = (n) => (stats && n != null ? `${n}+` : "–");

  return (
    <>
      <style>{HOME_CSS}</style>

      <Helmet>
        <title>{HOME_TITLE}</title>
        <meta name="description" content={HOME_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={HOME_TITLE} />
        <meta property="og:description" content={HOME_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HOME_TITLE} />
        <meta name="twitter:description" content={HOME_DESCRIPTION} />
      </Helmet>

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-blob" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Start Your Professional Medical Learning Journey</p>
            <h1 className="hero-title">
              Online Medical Courses for Doctors – Fellowship, PG Diploma & Certificate Programs
            </h1>
            <p className="hero-lede">
              Online certificate, PG Diploma and fellowship programs for doctors across medicine, surgery,
              radiology and obstetrics — combining advanced medical education with live clinical mentorship.
            </p>
            <div className="hero-actions">
              <Link
                to="/courses"
                className="btn btn-primary"
                style={{ backgroundColor: "#066daf", borderColor: "#066daf", color: "#ffffff" }}
              >
                Explore programs <ArrowRight size={16} />
              </Link>
              <a
                href="https://api.whatsapp.com/send?phone=919310027474&text=Hi%2C%20I%20would%20like%20to%20download%20the%20course%20brochure"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Need expert help?
              </a>
            </div>

            <div className="hero-stat-grid">
              <div className="hero-stat-card">
                <strong>{statValue(stats?.total)}</strong>
                <span>Active programs</span>
              </div>
              <div className="hero-stat-card">
                <strong>{statValue(stats?.fellowships)}</strong>
                <span>Fellowships</span>
              </div>
              <div className="hero-stat-card">
                <strong>{statValue(stats?.certificates)}</strong>
                <span>Certificates</span>
              </div>
              <div className="hero-stat-card">
                <strong>{statValue(stats?.pgDiplomas)}</strong>
                <span>PG diplomas</span>
              </div>
            </div>
          </div>

          <div className="hero-form-card">
            <div className="hero-form-head">
              <p className="hero-form-eyebrow">⚡ PRIORITY 2026 BATCH APPLICATION</p>
              <h2>Advance Your Medical Career with Clinical Fellowship Programs</h2>
              <p className="hero-form-sub">Get full clinical curriculum & hospital slots on WhatsApp</p>
            </div>
            <div className="hero-form-body">
              <h3>Fast-Track Your Medical Career</h3>
              <p className="hero-form-desc">
                Advance your clinical expertise with CPD-accredited Fellowship, PG Diploma, and Certification programs.
              </p>
              <LeadForm idPrefix="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ACCREDITATION ---------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">
              <ShieldCheck size={18} style={{ marginRight: 8, verticalAlign: "-3px" }} />
              Accreditation
            </p>
            <h2>CPD & ACTD-Aligned Medical Certification Programs</h2>
          </div>

          <div className="accred-single-row">
            {ACCREDITATIONS.map((a) => (
              <div className="accred-item" key={`logo-${a.id}`}>
                <a
                  className="accred-box"
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${a.alt} - verify accreditation (opens in new tab)`}
                >
                  <img
                    src={a.src}
                    alt={a.alt}
                    width={300}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </a>
              </div>
            ))}

            {ACCREDITATIONS.map((a) => (
              <div className="accred-item" key={`cert-${a.id}`}>
                <figure className="accred-box" onContextMenu={(e) => e.preventDefault()}>
                  <img
                    src={a.certificate.src}
                    alt={a.certificate.alt}
                    width={600}
                    height={424}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROGRAMS ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">Our programs</p>
            <h2>Explore Medical Fellowship, PG Diploma & Certificate Courses for Doctors</h2>
          </div>

          <div className="course-box">
            {courseError ? (
              <ErrorState message={courseError} onRetry={() => setTick((t) => t + 1)} />
            ) : courses === null ? (
              <CourseGridSkeleton count={6} />
            ) : (
              <div className="course-grid">
                {featured.map((c, i) => (
                  <CourseCard key={c.id} course={c} priority={i < 3} />
                ))}
              </div>
            )}
          </div>

          <div className="blog-footer">
            <Link to="/courses" className="blog-view-all-btn">
              View all courses <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- WHAT TO EXPECT ---------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">What to expect</p>
            <h2>A Complete Learning Experience for Practising Doctors</h2>
            <p className="muted section-sub">
              Expert guidance, flexible learning and clinical training, all built around your existing practice.
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-icon">
                  <f.icon size={22} />
                </span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FACULTY (error par chhup jayega) ---------- */}
      {(faculty === null || faculty.length > 0) && (
        <section className="section">
          <div className="wrap">
            <div className="section-head section-head-center">
              <p className="eyebrow eyebrow-sm">Our faculty</p>
              <h2>Learn from Experienced Practising Medical Specialists</h2>
            </div>

            {faculty === null ? (
              <div className="faculty-strip">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="skel" style={{ height: 78, borderRadius: 16 }} />
                ))}
              </div>
            ) : (
              <div className="faculty-strip">
                {faculty.slice(0, 6).map((f) => (
                  <div className="faculty-chip" key={f.id}>
                    <span className="avatar">{initials(f.name)}</span>
                    <span className="faculty-chip-text">
                      <strong>{f.name}</strong>
                      <span className="muted">{f.department}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- REVIEWS ---------- */}
      <section className="section reviews-section" ref={reviewsRef}>
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">Student reviews</p>
            <h2>What Doctors Say About Their Learning Experience</h2>
          </div>

          <div className="review-slider-wrap">
            <div className="review-slider" ref={setSliderRef} onScroll={updateScrollButtons}>
              {REVIEW_REELS.map((url) => (
                <div className="review-card" key={url}>
                  <div className="review-card-inner">
                    {reviewsVisible && (
                      <blockquote
                        className="instagram-media"
                        data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
                        data-instgrm-version="14"
                      >
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          View this reel on Instagram
                        </a>
                      </blockquote>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="review-nav">
              <button
                type="button"
                onClick={() => scrollSlider(-1)}
                disabled={!canScrollLeft}
                aria-label="Previous reviews"
              >
                <ArrowRight size={18} style={{ transform: "rotate(180deg)" }} />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider(1)}
                disabled={!canScrollRight}
                aria-label="Next reviews"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BLOGS (sirf tab jab VITE_WP_API_URL set ho) ---------- */}
      {hasWordPress && (
        <section className="section">
          <div className="wrap">
            <div className="section-head section-head-center">
              <p className="eyebrow eyebrow-sm">Latest Insights</p>
              <h2>Medical Blogs and Clinical Learning Resources</h2>
            </div>

            {!blogs && !blogError && (
              <div className="blog-grid">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="blog-card blog-card-skel" aria-hidden="true">
                    <div className="blog-img-wrap" />
                    <div className="blog-content">
                      <div className="blog-card-skel-line" style={{ height: 12, width: "40%" }} />
                      <div className="blog-card-skel-line" style={{ height: 20, width: "90%", marginTop: 12 }} />
                      <div className="blog-card-skel-line" style={{ height: 14, width: "100%", marginTop: 12 }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {blogError && (
              <p className="muted" style={{ textAlign: "center" }}>
                Could not load blogs at the moment.
              </p>
            )}

            {blogs && (
              <div className="blog-grid">
                {blogs.map((post, i) => {
                  const imageUrl =
                    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
                    "/images/blog-placeholder.jpg";
                  const date = new Date(post.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  });
                  const cleanExcerpt = (post.excerpt?.rendered || "").replace(/<[^>]+>/g, "");

                  return (
                    <div className="blog-card" key={post.id}>
                      <Link to={`/blog/${post.slug}`}>
                        <div className="blog-img-wrap">
                          <img
                            src={imageUrl}
                            alt={post.title?.rendered || ""}
                            width={1200}
                            height={675}
                            loading={i < 3 ? "eager" : "lazy"}
                            decoding="async"
                            fetchPriority={i === 0 ? "high" : undefined}
                          />
                        </div>
                      </Link>
                      <div className="blog-content">
                        <span className="blog-date">{date}</span>
                        <h3 className="blog-title">
                          <Link
                            to={`/blog/${post.slug}`}
                            dangerouslySetInnerHTML={{ __html: post.title?.rendered || "" }}
                          />
                        </h3>
                        <p className="blog-excerpt">{cleanExcerpt}</p>
                        <Link
                          to={`/blog/${post.slug}`}
                          style={{
                            color: "#066daf",
                            fontWeight: 600,
                            fontSize: 14,
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          Read Article <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

       <div className="blog-footer">
  <a
    href="https://medicalglobalacademy.com/blog/"
    target="_blank"
    rel="noreferrer"
    className="blog-view-all-btn"
  >
    View all blogs <ArrowRight size={15} />
  </a>
</div>
          </div>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section className="section section-alt" id="faq">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">Frequently asked questions</p>
          </div>
          <Faq />
        </div>
      </section>
    </>
  );
}