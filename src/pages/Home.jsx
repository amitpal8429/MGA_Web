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

// Page styles now live in a stylesheet instead of an inline <style> block.
import "./home.css";

const SITE_URL = "https://medicalglobalacademy.com";

const HOME_TITLE =
  "Online Medical Courses: Fellowship, PG Diploma & Certificate";

const HOME_DESCRIPTION =
  "Certificate, PG Diploma and fellowship programs for doctors across medicine and surgery. UK CPD accredited, live online classes, 1-year mentorship.";

const PG_TYPE_RE = /\bpg\b|post[\s-]?graduate|diploma/i;
const CERT_TYPE_RE = /certificate/i;

const FACULTY_SKELETON_COUNT = 6;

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

/* -------------------------------------------------------
   Instagram script loader
   ------------------------------------------------------- */

let instagramScriptPromise = null;

function loadInstagramScript() {
  if (window.instgrm) {
    return Promise.resolve();
  }

  if (instagramScriptPromise) {
    return instagramScriptPromise;
  }

  instagramScriptPromise = new Promise((resolve, reject) => {
    let script = document.getElementById("instagram-embed-script");

    if (script) {
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener("error", reject, { once: true });
      return;
    }

    script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;

    script.onload = resolve;
    script.onerror = reject;

    document.body.appendChild(script);
  });

  return instagramScriptPromise;
}

/* -------------------------------------------------------
   Individual lazy Instagram review
   ------------------------------------------------------- */

function ReviewEmbed({ url }) {
  const cardRef = useRef(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = cardRef.current;

    if (!element) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px 0px",
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    let cancelled = false;

    loadInstagramScript()
      .then(() => {
        if (cancelled) return;

        window.instgrm?.Embeds?.process();
      })
      .catch(() => {
        // Placeholder link stays visible if the embed script fails.
      });

    return () => {
      cancelled = true;
    };
  }, [visible]);

  return (
    <div className="review-card-inner" ref={cardRef}>
      {visible ? (
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
          data-instgrm-version="14"
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            View this review on Instagram
          </a>
        </blockquote>
      ) : (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="review-placeholder"
        >
          View student review on Instagram
        </a>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   Home component
   ------------------------------------------------------- */

export default function Home() {
  const [courses, setCourses] = useState(null);
  const [courseError, setCourseError] = useState(null);

  const [faculty, setFaculty] = useState(null);

  const [blogs, setBlogs] = useState(null);
  const [blogError, setBlogError] = useState(null);

  const [tick, setTick] = useState(0);

  const sliderRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  /* ---------------- Courses API ---------------- */

  useEffect(() => {
    let cancelled = false;

    setCourseError(null);

    fetchCourseList()
      .then((data) => {
        if (!cancelled) {
          setCourses(Array.isArray(data) ? data : []);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setCourseError(error.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [tick]);

  /* ---------------- Faculty API ---------------- */

  useEffect(() => {
    let cancelled = false;

    fetchFacultyList()
      .then((data) => {
        if (!cancelled) {
          setFaculty(Array.isArray(data) ? data : []);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFaculty([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /* ---------------- WordPress Blogs ---------------- */

  useEffect(() => {
    if (!hasWordPress) return undefined;

    let cancelled = false;

    fetchPosts({ perPage: 3 })
      .then(({ data }) => {
        if (!cancelled) {
          setBlogs(Array.isArray(data) ? data : []);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setBlogError(error.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /* ---------------- Slider controls ---------------- */

  const updateScrollButtons = () => {
    const element = sliderRef.current;

    if (!element) return;

    const { scrollLeft, scrollWidth, clientWidth } = element;

    setCanScrollLeft(scrollLeft > 4);

    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  };

  useEffect(() => {
    const element = sliderRef.current;

    if (!element) return undefined;

    updateScrollButtons();

    const observer = new ResizeObserver(() => {
      updateScrollButtons();
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const scrollSlider = (direction) => {
    const element = sliderRef.current;

    if (!element) return;

    element.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  /* ---------------- Featured courses ---------------- */

  const featured = useMemo(() => {
    if (!courses) return [];

    const top = courses.filter(
      (course) =>
        course.top_courses === 1 || course.top_courses === "1"
    );

    if (top.length >= 6) {
      return top.slice(0, 6);
    }

    const topIds = new Set(top.map((course) => course.id));

    const others = courses.filter(
      (course) => !topIds.has(course.id)
    );

    return [...top, ...others].slice(0, 6);
  }, [courses]);

  /* ---------------- Course statistics ---------------- */

  const stats = useMemo(() => {
    if (!courses) return null;

    const typeOf = (course) => String(course.type || "");

    return {
      total: courses.length,

      fellowships: courses.filter((course) =>
        /fellowship/i.test(typeOf(course))
      ).length,

      pgDiplomas: courses.filter((course) =>
        PG_TYPE_RE.test(typeOf(course))
      ).length,

      certificates: courses.filter(
        (course) =>
          CERT_TYPE_RE.test(typeOf(course)) &&
          !PG_TYPE_RE.test(typeOf(course))
      ).length,
    };
  }, [courses]);

  const statValue = (value) =>
    stats && value != null ? `${value}+` : "–";

  return (
    <>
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

      {/* ================= HERO ================= */}

      <section className="hero home-hero-optimized">
        <div className="hero-blob" aria-hidden="true" />

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              Start Your Professional Medical Learning Journey
            </p>

            <h1 className="hero-title">
              Online Medical Courses for Doctors – Fellowship,
              PG Diploma &amp; Certificate Programs
            </h1>

            <p className="hero-lede">
              Online certificate, PG Diploma and fellowship
              programs for doctors across medicine, surgery,
              radiology and obstetrics — combining advanced
              medical education with live clinical mentorship.
            </p>

            <div className="hero-actions">
              <Link
                to="/courses"
                className="btn btn-primary home-btn-brand"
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
              <p className="hero-form-eyebrow">
                ⚡ PRIORITY 2026 BATCH APPLICATION
              </p>

              <h2>
                Advance Your Medical Career with Clinical
                Fellowship Programs
              </h2>

              <p className="hero-form-sub">
                Get full clinical curriculum &amp; hospital slots
                on WhatsApp
              </p>
            </div>

            <div className="hero-form-body">
              <h3>Fast-Track Your Medical Career</h3>

              <p className="hero-form-desc">
                Advance your clinical expertise with
                CPD-accredited Fellowship, PG Diploma, and
                Certification programs.
              </p>

              <LeadForm idPrefix="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= ACCREDITATION ================= */}

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">
              <ShieldCheck
                size={18}
                style={{ marginRight: 8, verticalAlign: "-3px" }}
              />
              Accreditation
            </p>

            <h2>CPD &amp; ACTD-Aligned Medical Certification Programs</h2>
          </div>

          <div className="accred-single-row">
            {ACCREDITATIONS.map((item) => (
              <div className="accred-item" key={`logo-${item.id}`}>
                <a
                  className="accred-box"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.alt} - verify accreditation (opens in new tab)`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={300}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </a>
              </div>
            ))}

            {ACCREDITATIONS.map((item) => (
              <div className="accred-item" key={`cert-${item.id}`}>
                <figure
                  className="accred-box"
                  onContextMenu={(event) => event.preventDefault()}
                >
                  <img
                    src={item.certificate.src}
                    alt={item.certificate.alt}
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

      {/* ================= PROGRAMS ================= */}

      <section className="section">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">Our programs</p>

            <h2>
              Explore Medical Fellowship, PG Diploma &amp;
              Certificate Courses for Doctors
            </h2>
          </div>

          <div className="course-box">
            {courseError ? (
              <ErrorState
                message={courseError}
                onRetry={() => setTick((value) => value + 1)}
              />
            ) : courses === null ? (
              <CourseGridSkeleton count={6} />
            ) : (
              <div className="course-grid">
                {featured.map((course, index) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    priority={index < 3}
                  />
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

      {/* ================= FEATURES ================= */}

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">What to expect</p>

            <h2>A Complete Learning Experience for Practising Doctors</h2>

            <p className="muted section-sub">
              Expert guidance, flexible learning and clinical
              training, all built around your existing practice.
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <div className="feature-card" key={feature.title}>
                <span className="feature-icon">
                  <feature.icon size={22} />
                </span>

                <h3 className="feature-title">{feature.title}</h3>

                <p className="muted">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FACULTY ================= */}
      {/* The section stays mounted so the page below does not jump
          when the faculty request finishes. The strip has a reserved
          min-height (see home.css). */}

      <section className="section">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">Our faculty</p>

            <h2>Learn from Experienced Practising Medical Specialists</h2>
          </div>

          <div className="faculty-strip">
            {faculty === null
              ? Array.from({ length: FACULTY_SKELETON_COUNT }).map(
                  (_, index) => (
                    <div
                      key={index}
                      className="skel"
                      aria-hidden="true"
                      style={{ height: 78, borderRadius: 16 }}
                    />
                  )
                )
              : faculty.slice(0, 6).map((member) => (
                  <div className="faculty-chip" key={member.id}>
                    <span className="avatar">{initials(member.name)}</span>

                    <span className="faculty-chip-text">
                      <strong>{member.name}</strong>
                      <span className="muted">{member.department}</span>
                    </span>
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}

      <section className="section reviews-section">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">Student reviews</p>

            <h2>What Doctors Say About Their Learning Experience</h2>
          </div>

          <div className="review-slider-wrap">
            <div
              className="review-slider"
              ref={sliderRef}
              onScroll={updateScrollButtons}
            >
              {REVIEW_REELS.map((url) => (
                <div className="review-card" key={url}>
                  <ReviewEmbed url={url} />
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
                <ArrowRight
                  size={18}
                  style={{ transform: "rotate(180deg)" }}
                />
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

      {/* ================= BLOGS ================= */}

      {hasWordPress && (
        <section className="section">
          <div className="wrap">
            <div className="section-head section-head-center">
              <p className="eyebrow eyebrow-sm">Latest Insights</p>

              <h2>Medical Blogs and Clinical Learning Resources</h2>
            </div>

            {!blogs && !blogError && (
              <div className="blog-grid">
                {[1, 2, 3].map((number) => (
                  <div
                    key={number}
                    className="blog-card blog-card-skel"
                    aria-hidden="true"
                  >
                    <div className="blog-img-wrap" />

                    <div className="blog-content">
                      <div
                        className="blog-card-skel-line"
                        style={{ height: 12, width: "40%" }}
                      />

                      <div
                        className="blog-card-skel-line"
                        style={{ height: 20, width: "90%", marginTop: 12 }}
                      />

                      <div
                        className="blog-card-skel-line"
                        style={{ height: 14, width: "100%", marginTop: 12 }}
                      />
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
                {blogs.map((post) => {
                  const imageUrl =
                    post._embedded?.["wp:featuredmedia"]?.[0]
                      ?.source_url || "/images/blog-placeholder.jpg";

                  const date = new Date(post.date).toLocaleDateString(
                    "en-IN",
                    { day: "numeric", month: "short", year: "numeric" }
                  );

                  const cleanExcerpt = (
                    post.excerpt?.rendered || ""
                  ).replace(/<[^>]+>/g, "");

                  return (
                    <div className="blog-card" key={post.id}>
                      <Link to={`/blog/${post.slug}`}>
                        <div className="blog-img-wrap">
                          <img
                            src={imageUrl}
                            alt={post.title?.rendered || "Medical blog"}
                            width={1200}
                            height={675}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </Link>

                      <div className="blog-content">
                        <span className="blog-date">{date}</span>

                        <h3 className="blog-title">
                          <Link
                            to={`/blog/${post.slug}`}
                            dangerouslySetInnerHTML={{
                              __html: post.title?.rendered || "",
                            }}
                          />
                        </h3>

                        <p className="blog-excerpt">{cleanExcerpt}</p>

                        <Link
                          to={`/blog/${post.slug}`}
                          className="blog-read-more"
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
                rel="noopener noreferrer"
                className="blog-view-all-btn"
              >
                View all blogs <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ================= FAQ ================= */}

      <section className="section section-alt" id="faq">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-sm">
              Frequently asked questions
            </p>
          </div>

          <Faq />
        </div>
      </section>
    </>
  );
}