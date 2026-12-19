/* ---------- API configuration ---------- */

// MGA backend API
const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "/api"
).replace(/\/+$/, "");

// Website faculty API (separate host from API_BASE)
const FACULTY_API_URL =
  import.meta.env.VITE_FACULTY_API_URL ||
  "https://24x7.medicalglobalacademy.com/api/website-faculty-list";

// WordPress root
const WP_ROOT = import.meta.env.DEV
  ? "/wp-json"
  : "https://medicalglobalacademy.com/wp-json";

// WordPress REST API
const WP_API = (
  import.meta.env.VITE_WP_API_URL ||
  `${WP_ROOT}/wp/v2`
).replace(/\/+$/, "");

// Google Sheets lead URL
export const LEAD_SHEET_URL =
  import.meta.env.VITE_LEAD_SHEET_URL || "";

/* ---------- Backward compatibility ---------- */

export const BASE_URL = `${WP_ROOT}/mga/v1`;

export const WP_BASE = WP_API;

export const hasWordPress = Boolean(WP_API);

/* ---------- Common request function ---------- */

async function request(url, { withMeta = false } = {}) {
  const res = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    const err = new Error(
      `Request failed (${res.status}): ${url}`
    );

    err.status = res.status;
    throw err;
  }

  const data = await res.json();

  if (!withMeta) {
    return data;
  }

  return {
    data,
    totalPages: Number(
      res.headers.get("X-WP-TotalPages") || 1
    ),
    total: Number(
      res.headers.get("X-WP-Total") || 0
    ),
  };
}

/* ---------- MGA backend: Courses ---------- */

export function fetchCourseList() {
  return request(`${API_BASE}/course-list`);
}

export function fetchCourseDetails(slug) {
  return request(
    `${API_BASE}/course-details/${encodeURIComponent(slug)}`
  );
}

/* ---------- Faculty (website endpoint) ---------- */

export async function fetchFacultyList() {
  const json = await request(FACULTY_API_URL);

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error("Faculty list abhi available nahi hai");
  }

  // API mein id nahi hai, isliye index + name se unique key banate hain
  return json.data.map((f, i) => ({
    id: `${i}-${f.name}`,
    name: f.name,
    qualification: f.qualification || "",
    department: f.department?.trim() || "General",
    photo: f.image_url || null,
  }));
}

/* ---------- WordPress Blogs ---------- */

// Fetch blog listing
export function fetchPosts({
  page = 1,
  perPage = 9,
  search = "",
} = {}) {
  const params = new URLSearchParams({
    _embed: "1",
    per_page: String(perPage),
    page: String(page),
  });

  if (search) {
    params.set("search", search);
  }

  return request(
    `${WP_API}/posts?${params.toString()}`,
    { withMeta: true }
  );
}

// Fetch individual blog by slug
export async function fetchPostBySlug(slug) {
  if (!slug) {
    throw new Error("Blog slug is required");
  }

  const params = new URLSearchParams({
    slug: String(slug),
    _embed: "1",
  });

  const result = await request(
    `${WP_API}/posts?${params.toString()}`,
    { withMeta: true }
  );

  return result.data[0] || null;
}