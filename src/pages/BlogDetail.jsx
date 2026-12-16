
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import { fetchPostBySlug } from "../lib/api";
import { getBlogMeta, cleanTitle } from "../lib/blogMeta";
import { extractFaqsFromHtml } from "../lib/extractFaqs";

import BlogPostSchema from "../components/BlogPostSchema";
import BreadcrumbSchema from "../components/BreadcrumbSchema";
import ImageObjectSchema from "../components/ImageObjectSchema";
import MetaDescription from "../components/MetaDescription";
import BlogFaqSchema from "../components/BlogFaqSchema";

const SITE_URL = "https://medicalglobalacademy.com";
const SKEL_BG = "#e9edf2";

const isAbsolute = (value) => /^https?:\/\//i.test(value || "");

function decodeEntities(html) {
  if (!html) return "";

  const element = document.createElement("textarea");
  element.innerHTML = html;

  return element.value;
}

function stripHtml(html) {
  if (!html) return "";

  const doc = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  return (doc.body.textContent || "").trim();
}

function safeTitle(text) {
  if (!text) return "";

  return text
    .replace(
      /[\|\-–—:•]\s*(MGA|Medical\s*Global\s*Academy)\s*$/i,
      ""
    )
    .replace(
      /^\s*(MGA|Medical\s*Global\s*Academy)\s*[\|\-–—:•]\s*/i,
      ""
    )
    .replace(
      /\b(MGA|Medical\s*Global\s*Academy)\b/gi,
      ""
    )
    .replace(/\s{2,}/g, " ")
    .replace(/^[\|\-–—:•\s]+|[\|\-–—:•\s]+$/g, "")
    .trim();
}

function formatPostDate(dateStr) {
  if (!dateStr) return "";

  const date = new Date(dateStr);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* Optimize article images and iframes */
function optimizeContentImages(html) {
  if (!html) return "";

  const doc = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  doc.body.querySelectorAll("img").forEach((img, index) => {
    if (index > 0) {
      img.setAttribute("loading", "lazy");
    }

    img.setAttribute("decoding", "async");
    img.style.maxWidth = "100%";
    img.style.height = "auto";
  });

  doc.body.querySelectorAll("iframe").forEach((frame) => {
    if (!frame.getAttribute("loading")) {
      frame.setAttribute("loading", "lazy");
    }
  });

  return doc.body.innerHTML;
}

/* Article loading skeleton */
function ArticleSkeleton() {
  return (
    <article
      className="detail-article"
      aria-busy="true"
      aria-label="Loading article"
      data-prerender-ready="false"
    >
      <div className="container">
        <div
          style={{
            height: 16,
            width: 120,
            background: SKEL_BG,
            borderRadius: 6,
          }}
        />

        <div
          style={{
            height: 40,
            width: "85%",
            marginTop: 20,
            background: SKEL_BG,
            borderRadius: 8,
          }}
        />

        <div
          style={{
            height: 16,
            width: 200,
            marginTop: 14,
            background: SKEL_BG,
            borderRadius: 6,
          }}
        />

        <div
          style={{
            aspectRatio: "16 / 9",
            marginTop: 20,
            background: SKEL_BG,
            borderRadius: 12,
          }}
        />
      </div>
    </article>
  );
}

export default function BlogDetail() {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  /* Fetch WordPress blog post */
  useEffect(() => {
    let cancelled = false;

    setPost(null);
    setError(null);

    const loadPost = async () => {
      try {
        const data = await fetchPostBySlug(slug);

        if (cancelled) return;

        if (!data) {
          setError("notfound");
          return;
        }

        setPost(data);
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || "Unable to load article");
        }
      }
    };

    loadPost();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  /*
   * Original WordPress content.
   * FAQ extraction and image optimization both use this content.
   */
  const rawContent = post?.content?.rendered || "";

  /* Automatically extract FAQs */
  const faqs = useMemo(() => {
    return extractFaqsFromHtml(rawContent);
  }, [rawContent]);

  /* Optimize article HTML */
  const contentHtml = useMemo(() => {
    return optimizeContentImages(rawContent);
  }, [rawContent]);

  /* Error states */
  if (error === "notfound") {
    return (
      <article
        className="detail-article"
        data-prerender-ready="true"
      >
        <p className="detail-status">
          Article not found.{" "}
          <Link to="/blog">Back to blog</Link>
        </p>
      </article>
    );
  }

  if (error) {
    return (
      <article
        className="detail-article"
        data-prerender-ready="true"
      >
        <p className="detail-status">
          Could not load article: {error}
        </p>
      </article>
    );
  }

  /* Loading state */
  if (!post) {
    return <ArticleSkeleton />;
  }

  /* SEO metadata */
  const manualMeta = getBlogMeta(slug);

  const wpImage =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const wpTitle = decodeEntities(
    post.title?.rendered || ""
  );

  const h1 = manualMeta?.h1 || wpTitle;
  const image = manualMeta?.image || wpImage;

  const metaTitle = safeTitle(
    manualMeta?.title ||
      cleanTitle(wpTitle) ||
      wpTitle
  );

  const metaDescription =
    manualMeta?.description ||
    stripHtml(post.excerpt?.rendered || "").slice(0, 155);

  const canonicalSlug = manualMeta?.canonical || slug;

  const canonicalUrl =
    `${SITE_URL}/blog/${canonicalSlug}`;

  const keywords = manualMeta?.keywords || "";

  const tags = manualMeta?.tags?.length
    ? manualMeta.tags
    : [];

  const publishedDate = formatPostDate(post.date);

  const publishedISO = post.date_gmt
    ? `${post.date_gmt}Z`
    : post.date;

  const modifiedISO = post.modified_gmt
    ? `${post.modified_gmt}Z`
    : post.modified;

  return (
    <article
      className="detail-article"
      aria-busy="false"
      data-prerender-ready="true"
    >
      {/* SEO and Open Graph metadata */}
      <Helmet>
        <title>{metaTitle}</title>

        {keywords && (
          <meta
            name="keywords"
            content={keywords}
          />
        )}

        <link
          rel="canonical"
          href={canonicalUrl}
        />

        <meta
          name="robots"
          content="index, follow"
        />

        {/* Hero image preload */}
        {isAbsolute(image) && (
          <link
            rel="preconnect"
            href={new URL(image).origin}
            crossOrigin="anonymous"
          />
        )}

        {isAbsolute(image) && (
          <link
            rel="preload"
            as="image"
            href={image}
            fetchPriority="high"
          />
        )}

        {/* Open Graph */}
        <meta
          property="og:type"
          content="article"
        />

        {publishedISO && (
          <meta
            property="article:published_time"
            content={publishedISO}
          />
        )}

        {modifiedISO && (
          <meta
            property="article:modified_time"
            content={modifiedISO}
          />
        )}

        <meta
          property="og:title"
          content={metaTitle}
        />

        <meta
          property="og:description"
          content={metaDescription}
        />

        <meta
          property="og:url"
          content={canonicalUrl}
        />

        {image && (
          <meta
            property="og:image"
            content={image}
          />
        )}

        {/* Twitter metadata */}
        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={metaTitle}
        />

        <meta
          name="twitter:description"
          content={metaDescription}
        />

        {image && (
          <meta
            name="twitter:image"
            content={image}
          />
        )}
      </Helmet>

      <MetaDescription content={metaDescription} />

      {/* Blog posting schema */}
      <BlogPostSchema
        title={h1}
        description={metaDescription}
        url={canonicalUrl}
        image={image}
        datePublished={publishedISO}
        dateModified={modifiedISO}
        keywords={keywords}
      />

      {/* Breadcrumb schema */}
      <BreadcrumbSchema
        pageTitle={h1}
        pageUrl={canonicalUrl}
        parentLabel="Blog"
        parentUrl={`${SITE_URL}/blog`}
      />

      {/* Featured image schema */}
      <ImageObjectSchema
        imageUrl={image}
        caption={h1}
        pageUrl={canonicalUrl}
      />

      {/* Automatically generated FAQ schema */}
      <BlogFaqSchema faqs={faqs} />

      <div className="container">
        <Link to="/blog">
          ← Back to blog
        </Link>

        <h1>{h1}</h1>

        {publishedDate && (
          <p className="blog-date">
            Published on{" "}
            <time dateTime={post.date}>
              {publishedDate}
            </time>
          </p>
        )}

        {/* Featured image */}
        {image && (
          <div
            style={{
              aspectRatio: "16 / 9",
              width: "100%",
              background: SKEL_BG,
              borderRadius: 12,
              overflow: "hidden",
              margin: "16px 0 24px",
            }}
          >
            <img
              src={image}
              alt={h1}
              width={1200}
              height={675}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        )}

        {/* Original WordPress article content */}
        <div
          className="content"
          dangerouslySetInnerHTML={{
            __html: contentHtml,
          }}
        />

        {/* Blog tags */}
        {tags.length > 0 && (
          <div
            className="blog-tags"
            style={{ marginTop: 24 }}
          >
            {tags.map((tag) => (
              <span
                key={tag}
                className="blog-tag"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
