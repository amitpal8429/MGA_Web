export const OFFER = {
  active: true,
  id: "offer-oct-2026", // naya offer aaye to id badlo, tabhi popup dobara dikhega
  expiresOn: "2026-12-25",
  topbarText: "Special admission offer live now — limited seats!",
  imageUrl:
    "https://medicalglobalacademy.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-14-at-2.11.39-PM.jpeg",

  badge: "Limited-Time Offer",
  headline: "Exclusive offer on our programs",
  subtext: "Enquire today and our counsellors will help you claim it.",
  ctaLabel: "Claim this offer",
  secondaryLabel: "Maybe later",

  // Enquiry form popup ka note (Navbar isko use karta hai)
  formNote: "Share your details and our counsellors will help you claim this offer.",

  // "once" | "oncePerSession" | "oncePerDay" | "everyPage"
  showOn: "once",
};

export const isOfferLive = () =>
  OFFER.active && new Date() <= new Date(OFFER.expiresOn + "T23:59:59");