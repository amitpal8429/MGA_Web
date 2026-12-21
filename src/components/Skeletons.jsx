
export function CourseCardSkeleton() {
  return (
    <div className="course-card course-card-skel" aria-hidden="true">
      <div
        className="skel course-card-img"
        style={{ aspectRatio: "1200 / 675" }}
      />

      <div className="course-card-body">
        <div className="course-card-badges">
          <div
            className="skel"
            style={{
              width: 90,
              height: 22,
              borderRadius: 999,
            }}
          />
          <div
            className="skel"
            style={{
              width: 65,
              height: 22,
              borderRadius: 999,
            }}
          />
        </div>

        <div
          className="skel"
          style={{
            width: "85%",
            height: 20,
            marginTop: 14,
            marginBottom: 10,
          }}
        />

        <div
          className="skel"
          style={{
            width: "100%",
            height: 14,
            marginBottom: 6,
          }}
        />

        <div
          className="skel"
          style={{
            width: "70%",
            height: 14,
          }}
        />

        <div
          className="skel"
          style={{
            width: 110,
            height: 18,
            marginTop: 20,
          }}
        />
      </div>
    </div>
  );
}

export function CourseGridSkeleton({ count = 6 }) {
  const safeCount = Math.min(
    12,
    Math.max(1, Number(count) || 6)
  );

  return (
    <div className="course-grid" aria-hidden="true">
      {Array.from({ length: safeCount }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="wrap detail-skel" aria-hidden="true">
      <div
        className="skel"
        style={{
          width: 140,
          height: 14,
          marginBottom: 18,
        }}
      />

      <div
        className="skel"
        style={{
          width: "60%",
          height: 44,
          marginBottom: 14,
        }}
      />

      <div
        className="skel"
        style={{
          width: "40%",
          height: 16,
          marginBottom: 36,
        }}
      />

      <div
        className="skel"
        style={{
          width: "100%",
          aspectRatio: "16 / 9",
          borderRadius: 20,
        }}
      />
    </div>
  );
}
