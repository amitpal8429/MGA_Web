import { cleanTitle } from "./courseHelpers";

/* Build time par Vite har course ka JSON alag chunk bana deta hai.
   Path is file (src/lib/courseData.js) ke hisaab se relative hai. */
const modules = import.meta.glob("../data/course-data/*/*.json", {
  import: "default",
});

const load = (kind, slug) => {
  const loader = modules[`../data/course-data/${kind}/${slug}.json`];
  return loader ? loader() : Promise.resolve(null);
};

/* JSON nahi mile to courseSeo.js se SEO data lo (lazy load) */
const loadFallbackSeo = async (slug) => {
  const { COURSE_SEO } = await import("./courseSeo.js");
  return COURSE_SEO[slug] || null;
};

export async function loadCourseData(slug) {
  const [meta, seoJson, overview] = await Promise.all([
    load("meta", slug),
    load("seo", slug),
    load("overview", slug),
  ]);

  const seo = seoJson || (await loadFallbackSeo(slug));

  /* Purana getCourseMeta() ka behaviour: title se brand hata do */
  const cleanedMeta = meta
    ? { ...meta, title: cleanTitle(meta.title) || meta.title }
    : null;

  return { meta: cleanedMeta, seo, overview };
}