import { useMemo, useState } from "react";

const ORIGIN = "https://24x7.medicalglobalacademy.com";
const isAbsolute = (s) => /^https?:\/\//i.test(s || "");

function candidatesFor(src) {
  if (!src) return [];

  // Full URL aaye to wahi use karo, koi guessing nahi
  if (isAbsolute(src)) return [src];

  const filename = String(src).replace(/^\/+/, "");
  return [
    `${ORIGIN}/storage/uploads/course/${filename}`,
    `${ORIGIN}/storage/${filename}`,
    `${ORIGIN}/storage/courses/${filename}`,
    `${ORIGIN}/uploads/${filename}`,
    `${ORIGIN}/images/${filename}`,
  ];
}

function hueFrom(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % 360;
}

export default function CourseImage({
  src,
  alt = "",
  className = "",
  width = 1200,
  height = 675,
  loading = "lazy",
  fetchPriority,
}) {
  const candidates = useMemo(() => candidatesFor(src), [src]);
  const [idx, setIdx] = useState(0);

  // Image aur fallback dono ka same aspect ratio, taaki switch par layout na hile
  const box = {
    aspectRatio: `${width} / ${height}`,
    width: "100%",
    height: "auto",
  };

  if (idx >= candidates.length) {
    const hue = hueFrom(alt || src || "mga");
    return (
      <div
        className={`img-fallback ${className}`}
        style={{
          ...box,
          background: `linear-gradient(135deg, hsl(${hue} 28% 20%), hsl(${(hue + 30) % 360} 24% 30%))`,
        }}
        role="img"
        aria-label={alt}
      >
        <span>{(alt || "MGA").slice(0, 2).toUpperCase()}</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={candidates[idx]}
      alt={alt}
      width={width}
      height={height}
      style={box}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setIdx((i) => i + 1)}
    />
  );
}