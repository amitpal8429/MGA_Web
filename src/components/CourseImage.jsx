
import { useMemo, useState } from "react";

const ORIGIN = "https://24x7.medicalglobalacademy.com";

const isAbsolute = (src) => /^https?:\/\//i.test(src || "");

function candidatesFor(src) {
  if (!src) return [];

  const value = String(src).trim();

  if (!value) return [];
  if (isAbsolute(value)) return [value];

  const filename = value.replace(/^\/+/, "");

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

  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }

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

  const [imageState, setImageState] = useState({
    src,
    idx: 0,
  });

  // New source par retry index automatically zero ho jayega.
  const idx = imageState.src === src ? imageState.idx : 0;

  const safeWidth = Number(width) > 0 ? Number(width) : 1200;
  const safeHeight = Number(height) > 0 ? Number(height) : 675;

  const box = {
    aspectRatio: `${safeWidth} / ${safeHeight}`,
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
          background: `linear-gradient(
            135deg,
            hsl(${hue} 28% 20%),
            hsl(${(hue + 30) % 360} 24% 30%)
          )`,
        }}
        role="img"
        aria-label={alt || "Course image unavailable"}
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
      width={safeWidth}
      height={safeHeight}
      style={box}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => {
        setImageState((current) => ({
          src,
          idx:
            current.src === src
              ? current.idx + 1
              : 1,
        }));
      }}
    />
  );
}
