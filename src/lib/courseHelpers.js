export function cleanTitle(title) {
  if (!title) return title;

  const BRAND = "(?:MGA|Medical\\s*Global\\s*Academy)";

  return title
    // "| MGA", "- MGA", "– MGA", "— MGA", ": MGA", "• MGA" at end
    .replace(new RegExp(`[\\|\\-–—:•]\\s*${BRAND}\\s*$`, "gi"), "")
    // "MGA |", "MGA -", "MGA –", "MGA —", "MGA :", "MGA •" at start
    .replace(new RegExp(`^\\s*${BRAND}\\s*[\\|\\-–—:•]\\s*`, "gi"), "")
    // brand in middle surrounded by separators on both sides
    .replace(
      new RegExp(`\\s*[\\|\\-–—:•]\\s*${BRAND}\\s*[\\|\\-–—:•]\\s*`, "gi"),
      " | "
    )
    // leftover standalone brand word
    .replace(new RegExp(BRAND, "gi"), "")
    // tidy up
    .replace(/\s{2,}/g, " ")
    .replace(/^[\|\-–—:•\s]+|[\|\-–—:•\s]+$/g, "")
    .trim();
}