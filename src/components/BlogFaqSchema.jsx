
import { Helmet } from "react-helmet-async";

export default function BlogFaqSchema({ faqs = [] }) {
  const validFaqs = faqs.filter(
    (faq) =>
      faq &&
      typeof faq.question === "string" &&
      typeof faq.answer === "string" &&
      faq.question.trim().length > 0 &&
      faq.answer.trim().length > 0
  );

  if (validFaqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer.trim(),
      },
    })),
  };

  return (
    <Helmet>
      <script
        type="application/ld+json"
        id="blog-faq-schema"
      >
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
