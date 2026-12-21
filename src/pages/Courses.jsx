import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Search } from "lucide-react";
import { fetchCourseList } from "../lib/api";
import { toSlug } from "../lib/programs";
import CourseCard from "../components/CourseCard";
import { CourseGridSkeleton } from "../components/Skeletons";
import ErrorState from "../components/ErrorState";

const SITE_URL = "https://medicalglobalacademy.com";

const SKEL_BG = "#e9edf2";

/* Filter controls data aane se pehle bhi same jagah reserve rahe,
   taaki pills/select aane par course grid neeche na khisake (CLS). */
const PILL_PLACEHOLDER_COUNT = 5;
const pillPlaceholderStyle = {
  display: "inline-block",
  width: 96,
  height: 34,
  borderRadius: 999,
  background: SKEL_BG,
};

const keywordOf = (text) => {
  const t = String(text || "").trim();
  return t ? toSlug(t).replace(/-/g, " ") : "";
};

export default function Courses() {
  const { type: typeSlug = "" } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  const urlQuery = params.get("q") || "";
  const legacyType = params.get("type") || ""; // purana ?type=Certificate
  const legacyCategory = params.get("category") || ""; // purana ?category=Nephrology

  const [searchText, setSearchText] = useState(urlQuery);
  const syncedRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);

    fetchCourseList()
      .then((data) => {
        if (!cancelled) setCourses(Array.isArray(data) ? data : []);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      });

    return () => {
      cancelled = true;
    };
  }, [tick]);

  const types = useMemo(() => {
    if (!courses) return [];
    return [...new Set(courses.map((c) => c.type).filter(Boolean))].sort();
  }, [courses]);

  const categories = useMemo(() => {
    if (!courses) return [];
    const set = new Set(courses.map((c) => c.category?.name).filter(Boolean));
    return Array.from(set).sort();
  }, [courses]);

  /* URL ka slug -> asli type name. Jaise "pg-diploma" -> "Pg Diploma" */
  const activeType = useMemo(() => {
    if (!typeSlug) return "";
    const wanted = toSlug(typeSlug);
    return types.find((t) => toSlug(t) === wanted) || "";
  }, [types, typeSlug]);

  const activeCategory = useMemo(() => {
    if (!typeSlug || activeType) return "";
    const wanted = toSlug(typeSlug);
    return categories.find((c) => toSlug(c) === wanted) || "";
  }, [categories, typeSlug, activeType]);

  const isKeywordPath =
    Boolean(typeSlug) && courses !== null && !activeType && !activeCategory;

  /* Jo search text abhi "route" se aana chahiye */
  const routeQuery = isKeywordPath ? typeSlug.replace(/-/g, " ") : urlQuery;

  const isSearch = !activeType && !activeCategory && routeQuery !== "";

  useEffect(() => {
    if (routeQuery === syncedRef.current) return;
    syncedRef.current = routeQuery;
    setSearchText(routeQuery);
  }, [routeQuery]);

  useEffect(() => {
    if (courses === null) return undefined;

    const t = setTimeout(() => {
      if (activeType || activeCategory) {
        if (searchText.trim() === urlQuery.trim()) return;

        setParams(
          (prev) => {
            const next = new URLSearchParams(prev);
            const q = searchText.trim();
            if (q) next.set("q", q);
            else next.delete("q");
            return next;
          },
          { replace: true }
        );
        return;
      }

      const current = typeSlug ? typeSlug.replace(/-/g, " ") : "";
      const target = keywordOf(searchText);
      if (target === current) return;

      navigate(target ? `/courses/${toSlug(target)}` : "/courses", {
        replace: true,
      });
    }, 250);

    return () => clearTimeout(t);
  }, [
    searchText,
    courses,
    activeType,
    activeCategory,
    typeSlug,
    urlQuery,
    navigate,
    setParams,
  ]);

  /* Search keyword ko URL ke saath rakhna (type/category links ke liye) */
  const searchQuery = () => {
    const q = searchText.trim();
    return q ? `?q=${encodeURIComponent(q)}` : "";
  };

  /* "All types" ka link: search ho to /courses/<keyword>, warna /courses */
  const keywordPath = () => {
    const k = keywordOf(searchText);
    return k ? `/courses/${toSlug(k)}` : "/courses";
  };

  const typeHref = (typeName) =>
    typeName ? `/courses/${toSlug(typeName)}${searchQuery()}` : keywordPath();

  function updateCategory(value) {
    if (!value) {
      navigate(keywordPath(), { replace: true });
      return;
    }
    navigate(`/courses/${toSlug(value)}${searchQuery()}`, { replace: true });
  }

  const filtered = useMemo(() => {
    if (!courses) return [];
    const q = (isSearch ? routeQuery : searchText).trim().toLowerCase();

    return courses.filter((c) => {
      if (activeType && (c.type || "").toLowerCase() !== activeType.toLowerCase()) {
        return false;
      }

      if (activeCategory && (c.category?.name || "") !== activeCategory) {
        return false;
      }

      if (q && !(c.name || "").toLowerCase().includes(q)) return false;

      return true;
    });
  }, [courses, searchText, routeQuery, isSearch, activeType, activeCategory]);

  /* Purana link: /courses?type=Certificate -> /courses/certificate */
  if (legacyType && !typeSlug) {
    const next = new URLSearchParams(params);
    next.delete("type");
    const s = next.toString();
    return (
      <Navigate
        replace
        to={{ pathname: `/courses/${toSlug(legacyType)}`, search: s ? `?${s}` : "" }}
      />
    );
  }

  /* Purana link: /courses?category=Nephrology -> /courses/nephrology */
  if (legacyCategory && !typeSlug) {
    const next = new URLSearchParams(params);
    next.delete("category");
    const s = next.toString();
    return (
      <Navigate
        replace
        to={{ pathname: `/courses/${toSlug(legacyCategory)}`, search: s ? `?${s}` : "" }}
      />
    );
  }

  const canonical = activeType
    ? `${SITE_URL}/courses/${toSlug(activeType)}`
    : activeCategory
    ? `${SITE_URL}/courses/${toSlug(activeCategory)}`
    : `${SITE_URL}/courses`;

  const title = activeType
    ? `${activeType} Programs | Medical Global Academy`
    : activeCategory
    ? `${activeCategory} Programs | Medical Global Academy`
    : isSearch
    ? `Search: ${routeQuery} | Medical Global Academy`
    : "All Programs | Medical Global Academy";

  const heading = activeType
    ? `${activeType} Programs`
    : activeCategory
    ? `${activeCategory} Programs`
    : isSearch
    ? `Programs matching "${routeQuery}"`
    : "All programs";

  const isLoading = courses === null && !error;

  return (
    <section className="section catalog">
      <Helmet>
        <title>{title}</title>
        <link rel="canonical" href={canonical} />
        {/* Search result pages thin content hote hain, isliye index nahi */}
        <meta name="robots" content={isSearch ? "noindex, follow" : "index, follow"} />
      </Helmet>

      <div className="wrap">
        <div className="catalog-head">
          <p className="eyebrow eyebrow-sm">Full catalog</p>
          <h1>{heading}</h1>
          <p className="muted">
            {courses
              ? `${filtered.length} of ${courses.length} programs`
              : "Loading the catalog…"}
          </p>
        </div>

        <div className="catalog-controls">
          <div className="catalog-search-wrap">
            <Search size={17} className="catalog-search-icon" />
            <input
              type="search"
              placeholder="Search by program name"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="catalog-search"
              aria-label="Search programs"
            />
          </div>

          <nav className="pill-row" aria-label="Program types">
            {isLoading ? (
              Array.from({ length: PILL_PLACEHOLDER_COUNT }).map((_, i) => (
                <span
                  key={i}
                  className="pill"
                  aria-hidden="true"
                  style={pillPlaceholderStyle}
                />
              ))
            ) : (
              <>
                <Link
                  to={typeHref("")}
                  className={`pill ${!activeType && !activeCategory ? "is-active" : ""}`}
                  aria-current={!activeType && !activeCategory ? "page" : undefined}
                >
                  All types
                </Link>

                {types.map((t) => {
                  const active = t === activeType;
                  return (
                    <Link
                      key={t}
                      to={typeHref(t)}
                      className={`pill ${active ? "is-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {t}
                    </Link>
                  );
                })}
              </>
            )}
          </nav>

          {/* Select ab loading ke time bhi render hota hai (disabled), taaki layout na badle */}
          {(isLoading || categories.length > 0) && (
            <select
              className="catalog-select"
              value={activeCategory}
              onChange={(e) => updateCategory(e.target.value)}
              aria-label="Filter by speciality"
              disabled={isLoading}
            >
              <option value="">
                {isLoading ? "Loading specialities…" : "All specialities"}
              </option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
        </div>

        {error && <ErrorState message={error} onRetry={() => setTick((t) => t + 1)} />}

        {!error && courses === null && <CourseGridSkeleton count={9} />}

        {!error && courses !== null && filtered.length === 0 && (
          <ErrorState
            title="No programs match that search"
            message="Try a different keyword or clear the filters."
          />
        )}

        {!error && courses !== null && filtered.length > 0 && (
          <div className="course-grid">
            {filtered.map((c, i) => (
              // Pehli 3 cards (mobile par above the fold) eager load hongi
              <CourseCard key={c.id} course={c} priority={i < 3} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}