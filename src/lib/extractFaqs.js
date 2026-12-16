
const FAQ_HEADING = /^(faqs?|frequently asked questions)$/i;

const cleanText = (text = "") =>
  text
    .replace(/\s+/g, " ")
    .replace(/\u00a0/g, " ")
    .trim();

const isQuestion = (text = "") => {
  const value = cleanText(text);
  return value.length > 3 && value.length < 300;
};

export function extractFaqsFromHtml(html = "") {
  if (
    !html ||
    typeof html !== "string" ||
    typeof DOMParser === "undefined"
  ) {
    return [];
  }

  const doc = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  const faqs = [];
  const elements = Array.from(
    doc.body.querySelectorAll("*")
  );

  let inFaq = false;
  let current = null;

  const saveCurrent = () => {
    if (!current) return;

    const question = cleanText(current.question);
    const answer = cleanText(current.parts.join(" "));

    if (question && answer) {
      const alreadyExists = faqs.some(
        (faq) =>
          faq.question.toLowerCase() ===
          question.toLowerCase()
      );

      if (!alreadyExists) {
        faqs.push({ question, answer });
      }
    }

    current = null;
  };

  for (const element of elements) {
    const tag = element.tagName;

    // FAQ section start/end
    if (tag === "H1" || tag === "H2") {
      const heading = cleanText(element.textContent);

      if (!inFaq) {
        if (FAQ_HEADING.test(heading)) {
          inFaq = true;
        }
        continue;
      }

      // FAQ ke baad next main heading aa gaya
      saveCurrent();
      break;
    }

    if (!inFaq) continue;

    // FAQ question
    if (tag === "H3" || tag === "H4") {
      saveCurrent();

      const question = cleanText(element.textContent);

      if (isQuestion(question)) {
        current = {
          question,
          parts: [],
        };
      }

      continue;
    }

    if (!current) continue;

    // Answer elements
    const answerTags = [
      "P",
      "UL",
      "OL",
      "BLOCKQUOTE",
    ];

    if (!answerTags.includes(tag)) continue;

    // Nested answer elements ko dobara collect nahi karna
    const parentAnswer = element.parentElement?.closest(
      "p, ul, ol, blockquote"
    );

    if (parentAnswer) continue;

    const clone = element.cloneNode(true);

    clone
      .querySelectorAll(
        "script, style, noscript, iframe, svg"
      )
      .forEach((node) => node.remove());

    const answerText = cleanText(
      clone.textContent || ""
    );

    if (answerText) {
      current.parts.push(answerText);
    }
  }

  saveCurrent();

  return faqs;
}
