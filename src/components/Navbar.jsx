import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import LeadForm from "./LeadForm";
import OfferCracker from "./OfferCracker";
import SiteSchema from "./SiteSchema";
import InstallButton from "./InstallButton";
import { OFFER, isOfferLive } from "../config/offer";

// Enquiry popup ek browser mein sirf ek baar auto-open hoga.
// Naya campaign ho to key name badal dena (e.g. "_v2").
const ENQUIRY_SEEN_KEY = "mga_enquiry_popup_seen";
const LEAD_SUBMITTED_KEY = "mga_lead_submitted";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const offerLive = isOfferLive();
  const { count } = useCart();

  const headerRef = useRef(null);
  const [headerH, setHeaderH] = useState(0);

  // Measure header height so the spacer keeps page content from hiding under it
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderH(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Enquiry popup: sirf ek baar, 10 sec baad auto-open
  useEffect(() => {
    if (localStorage.getItem(LEAD_SUBMITTED_KEY)) return;
    if (localStorage.getItem(ENQUIRY_SEEN_KEY)) return;

    const t = setTimeout(() => setAuthOpen(true), 10000);
    return () => clearTimeout(t);
  }, []);

  const openSignup = () => {
    setOpen(false);
    setAuthOpen(true);
  };

  // Band karte hi yaad rakho ki popup dikha tha, taki dobara na aaye
  const closeAuth = () => {
    setAuthOpen(false);
    try {
      localStorage.setItem(ENQUIRY_SEEN_KEY, "1");
    } catch {}
  };

  return (
    <>
      <style>{`
        /* Fixed header: topbar + nav stay pinned while scrolling */
        .nav-wrap {
          position: fixed !important;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
        }

        .nav-cart { position: relative; display: inline-flex; align-items: center; justify-content: center; padding: 6px; color: inherit; }
        .nav-cart-badge {
          position: absolute; top: -4px; right: -6px; min-width: 18px; height: 18px; padding: 0 5px;
          display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box;
          background: #ef4444; color: #fff; font-size: 11px; font-weight: 700; line-height: 1; border-radius: 999px;
        }
      `}</style>

      <header className="nav-wrap" ref={headerRef}>
        <div className="topbar"></div>

        <div className="nav">
          <div className="wrap nav-row">
            <Link to="/" className="brand" onClick={() => setOpen(false)}>
              <img
                src="https://medicalglobalacademy.com/wp-content/uploads/2026/08/logo_new.png"
                alt="Medical Global Academy"
                className="brand-logo"
              />
              <span className="brand-name">MGA</span>
            </Link>

            {/* Mobile Overlay Menu */}
            <nav className={`nav-links ${open ? "is-open" : ""}`}>
              <button
                type="button"
                className="nav-close-mobile"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>

              <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
              <NavLink to="/courses" onClick={() => setOpen(false)}>Programs</NavLink>
              <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
              <NavLink to="/faculty" onClick={() => setOpen(false)}>Faculty</NavLink>
              <NavLink to="/accreditation" onClick={() => setOpen(false)}>Accreditation</NavLink>
              <NavLink to="/hospitals" onClick={() => setOpen(false)}>Hospitals</NavLink>
              <Link to="/blog" onClick={() => setOpen(false)}>Blog</Link>

              <span className="nav-divider" />

              <Link
                to="/cart"
                className="nav-cart"
                aria-label={`Cart${count ? ` (${count} item${count > 1 ? "s" : ""})` : ""}`}
                onClick={() => setOpen(false)}
              >
                <ShoppingCart size={22} />
                {count > 0 && <span className="nav-cart-badge">{count}</span>}
              </Link>

              <button type="button" className="nav-login" onClick={openSignup}>
                Enquire Now
              </button>

              <InstallButton />
            </nav>

            {/* Hamburger */}
            <button
              type="button"
              className={`nav-toggle ${open ? "is-active" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Reserves space for the fixed header */}
      <div style={{ height: headerH }} aria-hidden="true" />

      {/* Sitewide schema: Organization, WebSite, Offer */}
      <SiteSchema />

      {/* Offer popup (flyer + countdown) */}
      <OfferCracker onClaim={openSignup} />

      {/* Simple enquiry form popup (no flyer) */}
      {authOpen && (
        <div className="mga-auth-overlay" onClick={closeAuth}>
          <div className="mga-auth-popup" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mga-auth-close"
              onClick={closeAuth}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="mga-auth-logo">
              <img
                src="https://medicalglobalacademy.com/wp-content/uploads/2026/08/logo_new.png"
                alt="MGA"
              />
            </div>

            <div className="mga-auth-heading">
              <div className="mga-auth-label">ENQUIRE NOW</div>
              <div className="mga-auth-title" role="presentation">Get in touch</div>
              <p>
                {offerLive
                  ? OFFER.formNote
                  : "Share your details and our team will help you pick the right program."}
              </p>
            </div>

            <LeadForm idPrefix="popup" />
          </div>
        </div>
      )}
    </>
  );
}