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

export async function loadCourseData(slug) {
  const [meta, seo, overview] = await Promise.all([
    load("meta", slug),
    load("seo", slug),
    load("overview", slug),
  ]);

  /* Purana getCourseMeta() ka behaviour: title se brand hata do */
  const cleanedMeta = meta
    ? { ...meta, title: cleanTitle(meta.title) || meta.title }
    : null;

  return { meta: cleanedMeta, seo, overview };
}