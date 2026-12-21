import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { fetchCourseList, fetchPosts } from "../lib/api";
import { getBlogMeta } from "../lib/blogMeta";
import { cleanText } from "../lib/format";
import "./Sitemap.css";

const SITE_URL = "https://medicalglobalacademy.com";



const MAIN_PAGES = [
  { title: "Home", to: "/" },
  { title: "About Us", to: "/about" },
  { title: "All Courses", to: "/courses" },
  { title: "Faculty", to: "/faculty" },
  { title: "Blog", to: "/blog" },
  { title: "Mobile App", to: "/app" },
  { title: "Terms of Service", to: "/terms" },
  { title: "Refund Policy", to: "/refund" },
  { title: "Privacy Policy", to: "/privacy-policy" },
  { title: "Sitemap", to: "/sitemap" },
];

const TAG_PAGES = [
 
];

const TYPE_ORDER = ["Certificate", "Fellowship", "PG Diploma"];

// Course-style slugs that exist as WordPress posts under /blog/.
// They redirect to the real course pages, so keep them out of the
// "Blog Articles" list on the HTML sitemap.
const EXCLUDED_BLOG_SLUGS = new Set([
  "certificate-in-oncology",
  "certificate-in-family-medicine",
  "certificate-in-emergency-medicine",
  "certificate-in-diabetology",
  "certificate-in-dermatology",
  "certificate-in-aesthetic-medicine",
  "certificate-in-critical-care",
  "certificate-in-diabetic-foot-care",
  "certificate-in-pediatric-abdominal-ultrasound",
  "certificate-in-pain-management",
  "certificate-in-clinical-nutrition-and-dietetics",
  "certificate-in-maternal-and-child-health",
  "certificate-in-obstetrics-and-gynaecology",
  "certificate-in-neurology",
  "certificate-in-essential-cardiology",
  "certificate-in-addiction-medicine",
  "certificate-in-gastroenterology",
  "certificate-in-internal-medicine",
  "certificate-in-infection-control-and-prevention",
  "certificate-in-histopathology",
  "pg-diploma-in-urology",
  "pg-diploma-in-anesthesiology",
  "pg-diploma-in-clinical-cardiology",
  "pg-diploma-in-clinical-neurology",
  "pg-diploma-in-cosmetology-and-aesthetic-medicine",
  "pg-diploma-in-diabetology",
  "pg-diploma-in-geriatric-medicine",
  "pg-diploma-in-endocrinology",
  "pg-diploma-in-echocardiography",
  "pg-diploma-in-emergency-medicine",
  "pg-diploma-in-family-medicine",
  "pg-diploma-in-internal-medicine",
  "pg-diploma-in-intensive-care",
  "pg-diploma-in-infertility-management",
  "pg-diploma-in-orthodontics",
  "pg-diploma-in-obstetrics-and-gynaecology",
  "pg-diploma-in-psychiatry-medicine",
  "pg-diploma-in-pediatrics",
  "pg-diploma-in-pathology",
  "pg-diploma-in-orthopedics",
  "pg-diploma-in-rheumatology",
  "fellowship-in-arthroscopy-and-sports-medicine",
  "fellowship-in-clinical-cardiology",
  "fellowship-in-gastrointestinal-oncology",
  "fellowship-in-head-neck-surgery",
  "fellowship-in-neurology",
  "fellowship-in-clinical-genetics",
  "fellowship-in-aesthetic-dentistry",
  "fetal-medicine-fellowship",
  "fellowship-in-diabetology",
  "fellowship-in-critical-care",
  "fellowship-in-neonatology",
  "fellowship-in-arthroplasty",
  "fellowship-in-dermatology",
  "fellowship-in-cosmetic-gynecology",
  "fellowship-in-cardiothoracic-surgery",
  "fellowship-in-breast-surgical-oncology",
  "fellowship-in-echocardiography",
  "fellowship-in-dermatopathology",
  "fellowship-in-oncogynecology",
  "fellowship-in-emergency-medicine",
  "fellowship-in-laparoscopic-surgery",
  "fellowship-in-gastroenterology",
  "fellowship-in-cosmetology-and-aesthetic-medicine",
  "fellowship-in-endoscopy",
  "fellowship-in-family-medicine",
  "fellowship-in-maxillofacial-surgery",
  "fellowship-in-laparoscopy",
  "fellowship-in-internal-medicine",
  "fellowship-in-hematology",
  "fellowship-in-hospital-management",
  "fellowship-in-oral-and-maxillofacial-radiology",
  "fellowship-in-neonatal-echocardiography",
  "fellowship-in-minimally-invasive-surgery",
  "fellowship-in-minimal-access-surgery",
  "fellowship-in-ophthalmology",
  "fellowship-in-oncology",
  "fellowship-in-neuroradiology",
  "fellowship-in-neuro-oncology",
  "fellowship-in-pediatric-echocardiography",
  "fellowship-in-pediatrics-dermatology",
  "fellowship-in-pediatric-critical-care",
  "fellowship-in-pediatric-cardiology",
  "fellowship-in-otology",
  "fellowship-in-orthopedic",
  "fellowship-in-orthopedic-oncology",
  "fellowship-in-pediatric-robotic-surgery",
  "fellowship-in-pulmonology-medicine",
  "fellowship-in-pediatric-ophthalmology-strabismus",
  "fellowship-in-pediatric-orthopedic",
  "fellowship-in-pediatrics-neonatology",
  "fellowship-in-pediatric-neurology",
  "fellowship-in-robotic-surgery",
  "fellowship-in-rheumatology",
  "fellowship-in-reproductive-medicine",
  "fellowship-in-radiology",
  "fellowship-in-preventive-cardiology",
  "fellowship-in-pediatrics",
  "fellowship-in-trauma-pain-management",
  "fellowship-in-thoracic-oncology",
  "fellowship-in-spine-surgery",
  "fellowship-in-palliative-medicine",
  "fellowship-in-pulmonary-medicine",
  "fellowship-in-pain-management",
  "fellowship-in-obstetrics-gynaecology",
  "fellowship-in-urology",
  "fellowship-in-musculoskeletal-ultrasound",
  "fellowship-in-addiction-medicine",
  "fellowship-in-interventional-pain-management",
  "fellowship-in-embryology",
  "fellowship-in-interventional-radiology",
  "fellowship-in-neurosurgery",
  "fellowship-in-oral-surgery",
  "fellowship-in-pediatric-genetics-and-metabolism",
  "fellowship-in-endourology",
  "fellowship-in-neonatal-surgery",
  "fellowship-in-oncopathology",
  "fellowship-in-thoracic-surgery",
  "fellowship-in-cardiac-intervention",
  "fellowship-in-anorectal-and-laser-proctology",
  "fellowship-in-cosmetic-surgery",
  "fellowship-in-laparoscopy-and-hysteroscopy",
  "fellowship-in-laparoscopic-hernia-surgery",
  "fellowship-in-head-and-neck-surgicl-oncology",
  "fellowship-in-endocrinology",
  "fellowship-in-nutrition-and-dietetics",
  "fellowship-in-cardiac-surgery",
  "fellowship-in-anesthesia",
  "fellowship-in-therapeutic-endo-in-gi-surgery",
  "certificate-in-pediatrics",
  "certificate-in-rheumatology",
  "certificate-in-vascular-color-doppler",
  "fellowship-in-pedodontist",
  "pg-diploma-in-reproductive-medicine",
  "pg-diploma-in-ultrasonography",
  "pg-diploma-in-critical-care",
  "pg-diploma-in-dermatology",
  "pg-diploma-in-maternal-and-child-health",
  "pg-diploma-in-child-health",
  "pg-diploma-in-embryology",
  "pg-diploma-in-pulmonary-medicine",
  "pg-diploma-in-general-medicine",
  "fellowship-in-paediatric-endocrinology",
  "fellowship-in-pathology",
  "certificate-in-vaccine-administration",
  "certificate-in-research-methodology",
  "pg-diploma-in-reproductive-child-health",
  "pg-diploma-in-tuberculosis",
  "fellowship-in-orthodontics",
  "pg-diploma-in-nephrology",
  "certificate-in-clinical-cardiology",
  "fellowship-in-robotic-gynaecological-oncology",
  "fellowship-in-gastrointestinal-gi-surgery",
  "fellowship-in-oral-oncology",
  "pg-diploma-in-otorhinolaryngology",
]);



function decodeEntities(html) {
  if (!html) return "";
  const el = document.createElement("textarea");
  el.innerHTML = html;
  return el.value;
}

function normalizeType(type) {
  if (!type) return "Other";
  return /^pg\s*diploma$/i.test(type.trim()) ? "PG Diploma" : type.trim();
}

const toId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

async function loadAllPosts(onBatch) {
  const seen = new Set();

  for (let page = 1; page <= 50; page += 1) {
    let batch;

    try {
      const res = await fetchPosts({ page, perPage: 50 });
      batch = res?.data || [];
    } catch (e) {
   
      break;
    }

    if (!batch.length) break;

    const fresh = batch.filter((p) => {
      if (!p?.slug || seen.has(p.slug)) return false;
      if (EXCLUDED_BLOG_SLUGS.has(p.slug.toLowerCase())) return false;
      seen.add(p.slug);
      return true;
    });

    if (fresh.length) onBatch(fresh);
  }
}

function SitemapSection({ id, title, items }) {
  if (!items.length) return null;

  return (
    <section className="sitemap-section" id={id}>
      <h2 className="sitemap-section-title">
        {title}
        <span className="sitemap-count">{items.length}</span>
      </h2>

      <ul className="sitemap-list">
        {items.map((item) => (
          <li key={item.to}>
           
            {item.external ? (
              <a
                href={item.to}
                target={item.newTab ? "_blank" : undefined}
                rel={item.newTab ? "noopener noreferrer" : undefined}
              >
                {item.title}
              </a>
            ) : (
              <Link to={item.to}>{item.title}</Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}


export default function Sitemap() {
  const [courses, setCourses] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let cancelled = false;

    fetchCourseList()
      .then((list) => {
        if (!cancelled) setCourses(list || []);
      })
      .catch(() => {});

    loadAllPosts((fresh) => {
      if (!cancelled) setPosts((prev) => [...prev, ...fresh]);
    }).catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const courseGroups = useMemo(() => {
    const groups = new Map();

    courses
      .filter((c) => c?.slug)
      .forEach((c) => {
        const type = normalizeType(c.type);
        if (!groups.has(type)) groups.set(type, []);
        groups.get(type).push({
          title: cleanText(c.name) || c.name,
          to: `/${c.slug}`,
        });
      });

    return [...groups.entries()]
      .sort(([a], [b]) => {
        const ia = TYPE_ORDER.indexOf(a);
        const ib = TYPE_ORDER.indexOf(b);
        if (ia !== -1 || ib !== -1) {
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        }
        return a.localeCompare(b);
      })
      .map(([type, items]) => ({
        type,
        items: items.sort((x, y) => x.title.localeCompare(y.title)),
      }));
  }, [courses]);

  const blogItems = useMemo(
    () =>
      posts.map((post) => {
        const manualMeta = getBlogMeta(post.slug);
        return {
          title:
            manualMeta?.h1 || decodeEntities(post.title?.rendered) || post.slug,
          to: `/blog/${post.slug}`,
        };
      }),
    [posts]
  );


  const mainPages = useMemo(
    () => [
      ...MAIN_PAGES,
      {
        title: "XML Sitemap (sitemap.xml)",
        to: `${SITE_URL}/sitemap.xml`,
        external: true,
        newTab: true,
      },
    ],
    []
  );

  const totalPages =
    mainPages.length +
    TAG_PAGES.length +
    courseGroups.reduce((n, g) => n + g.items.length, 0) +
    blogItems.length;

  return (
    <div className="sitemap-page">
      <Helmet>
        <title>Sitemap: All Courses, Programs and Blog Articles</title>
        <meta
          name="description"
          content="Browse every page on Medical Global Academy: certificate, fellowship and PG diploma programs for doctors, blog articles and key information pages."
        />
        <link rel="canonical" href={`${SITE_URL}/sitemap`} />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="sitemap-wrap">
        <header className="sitemap-header">
          <h1>Website Sitemap</h1>
          <p>
            Every program and article on Medical Global Academy, in one place.{" "}
            <strong>{totalPages}</strong> pages listed.
          </p>
        </header>

        <nav className="sitemap-jump" aria-label="Jump to section">
          <a href="#main-pages">Main pages</a>
          {courseGroups.map((g) => (
            <a key={g.type} href={`#type-${toId(g.type)}`}>
              {g.type} programs
            </a>
          ))}
          {blogItems.length > 0 && <a href="#blog-articles">Blog articles</a>}
          <a href="#tag-pages">Tag pages</a>
        </nav>

        <SitemapSection
          id="main-pages"
          title="Main Pages"
          items={mainPages}
        />

        {courseGroups.map((g) => (
          <SitemapSection
            key={g.type}
            id={`type-${toId(g.type)}`}
            title={`${g.type} Programs`}
            items={g.items}
          />
        ))}

        <SitemapSection
          id="blog-articles"
          title="Blog Articles"
          items={blogItems}
        />

        <SitemapSection id="tag-pages" title="Tag Pages" items={TAG_PAGES} />
      </div>
    </div>
  );
}