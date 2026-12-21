
import { Link } from "react-router-dom";
import { Clock3, ArrowRight } from "lucide-react";
import CourseImage from "./CourseImage";
import { formatDuration, typeClass, cleanText } from "../lib/format";

export default function CourseCard({ course, priority = false }) {
  const duration = formatDuration(course?.duration);
  const title = course?.name || "Medical Program";
  const excerpt = cleanText(course?.description || "").slice(0, 118);
  const image = course?.image || "";

  return (
    <Link
      to={`/${course.slug}`}
      className="course-card"
      aria-label={`View ${title} program`}
    >
      <div className="course-card-media">
        <CourseImage
          src={image}
          alt={`${title} course`}
          className="course-card-img"
          width={1200}
          height={675}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />

        {course?.type && (
          <span className={`course-card-type ${typeClass(course.type)}`}>
            {course.type}
          </span>
        )}
      </div>

      <div className="course-card-body">
        <div className="course-card-badges">
          {duration && (
            <span className="badge">
              <Clock3 size={13} aria-hidden="true" />
              {duration}
            </span>
          )}
          <span className="badge badge-muted">All levels</span>
        </div>

        <h3 className="course-card-title">{title}</h3>

        {excerpt && (
          <p className="course-card-excerpt muted">
            {excerpt}
            {course?.description && cleanText(course.description).length > 118
              ? "…"
              : ""}
          </p>
        )}

        <span className="course-card-cta">
          View program
          <ArrowRight size={15} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
