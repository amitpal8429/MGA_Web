const FAQ_HEADING = /^(faqs?|frequently asked questions)$/i;

// WordPress content HTML se FAQ section ke Q&A nikaalta hai.
// FAQ heading (H2) ke baad har H3/H4 = question.
// Us question ke baad ka saara text = answer. Agla H1/H2 aane par section khatam.
export function extractFaqsFromHtml(html = "") {
  if (!html || typeof DOMParser === "undefined") return [];

  const doc = new DOMParser().parseFromString(html, "text/html");
  const walker = doc.createTreeWalker(
    doc.body,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
  );

  const faqs = [];
  let inFaq = false;
  let current = null;

  while (walker.nextNode()) {
    const node = walker.currentNode;

    if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName;

      if (tag === "H1" || tag === "H2") {
        if (inFaq) break; // agla main section shuru
        if (FAQ_HEADING.test(node.textContent.trim())) inFaq = true;
        continue;
      }

      if (inFaq && (tag === "H3" || tag === "H4")) {
        if (current) faqs.push(current);
        current = { question: node.textContent.trim(), parts: [] };
      }
      continue;
    }

    // Text node: sirf FAQ ke andar, question ke baad, aur heading ke bahar
    if (!inFaq || !current) continue;
    if (node.parentElement?.closest("h3, h4")) continue;

    const text = node.textContent.trim();
    if (text) current.parts.push(text);
  }

  if (current) faqs.push(current);

  return faqs
    .map((f) => ({ question: f.question, answer: f.parts.join(" ") }))
    .filter((f) => f.question && f.answer);
}