import { useState, useEffect, useCallback } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";

import { useCart } from "../context/CartContext";
import LeadForm from "./LeadForm";
import OfferCracker from "./OfferCracker";
import SiteSchema from "./SiteSchema";
import InstallButton from "./InstallButton";
import { OFFER, isOfferLive } from "../config/offer";

const ENQUIRY_SEEN_KEY = "mga_enquiry_popup_seen";
const LEAD_SUBMITTED_KEY = "mga_lead_submitted";
const MOBILE_BREAKPOINT = 1024;

const LOGO_URL =
  "https://medicalglobalacademy.com/wp-content/uploads/2026/08/logo_new.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { count } = useCart();
  const offerLive = isOfferLive();

  // Safely access localStorage
  const hasStorageValue = useCallback((key) => {
    try {
      return Boolean(localStorage.getItem(key));
    } catch {
      return false;
    }
  }, []);

  // Open enquiry popup after 10 seconds
  useEffect(() => {
    if (hasStorageValue(LEAD_SUBMITTED_KEY)) return;
    if (hasStorageValue(ENQUIRY_SEEN_KEY)) return;

    const timer = window.setTimeout(() => {
      setAuthOpen(true);
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [hasStorageValue]);

  // Close mobile menu
  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  // Open enquiry popup
  const openSignup = useCallback(() => {
    setOpen(false);
    setAuthOpen(true);
  }, []);

  // Close enquiry popup
  const closeAuth = useCallback(() => {
    setAuthOpen(false);

    try {
      localStorage.setItem(ENQUIRY_SEEN_KEY, "1");
    } catch {
      // Continue even if browser storage is unavailable
    }
  }, []);

  // Lock background scrolling when popup is open
  useEffect(() => {
    if (!authOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [authOpen]);

  // Escape key handling
  useEffect(() => {
    if (!open && !authOpen) return;

    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      if (authOpen) {
        closeAuth();
      } else {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, authOpen, closeAuth, closeMenu]);

  // Track viewport size: update mobile state, and close the menu on desktop.
  // Stored in state so aria-hidden updates when the window is resized.
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= MOBILE_BREAKPOINT;
      setIsMobile(mobile);

      if (!mobile) {
        setOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <header className="nav-wrap">
        <div className="topbar" />

        <div className="nav">
          <div className="wrap nav-row">
            {/* Brand */}
            <Link
              to="/"
              className="brand"
              onClick={closeMenu}
              aria-label="Medical Global Academy home"
            >
              <img
                src={LOGO_URL}
                alt="Medical Global Academy"
                className="brand-logo"
                width="180"
                height="60"
                decoding="async"
              />
            </Link>

            {/* Navigation */}
            <nav
              id="main-navigation"
              className={`nav-links ${open ? "is-open" : ""}`}
              aria-label="Main navigation"
              aria-hidden={!open && isMobile}
            >
              <button
                type="button"
                className="nav-close-mobile"
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={24} />
              </button>

              <NavLink to="/" end onClick={closeMenu}>
                Home
              </NavLink>

              <NavLink to="/courses" onClick={closeMenu}>
                Programs
              </NavLink>

              <NavLink to="/about" onClick={closeMenu}>
                About
              </NavLink>

              <NavLink to="/faculty" onClick={closeMenu}>
                Faculty
              </NavLink>

              <NavLink to="/accreditation" onClick={closeMenu}>
                Accreditation
              </NavLink>

              <NavLink to="/hospitals" onClick={closeMenu}>
                Hospitals
              </NavLink>

              <NavLink to="/blog" onClick={closeMenu}>
                Blog
              </NavLink>

              <span className="nav-divider" />

              {/* Cart */}
              <Link
                to="/cart"
                className="nav-cart"
                aria-label={`Cart${
                  count
                    ? ` (${count} item${count > 1 ? "s" : ""})`
                    : ""
                }`}
                onClick={closeMenu}
              >
                <ShoppingCart size={22} />

                {count > 0 && (
                  <span className="nav-cart-badge">
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </Link>

              {/* Enquiry */}
              <button
                type="button"
                className="nav-login"
                onClick={openSignup}
              >
                Enquire Now
              </button>

              <InstallButton />
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              className={`nav-toggle ${open ? "is-active" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="main-navigation"
              onClick={() => setOpen((previous) => !previous)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed header layout spacer */}
      <div className="nav-spacer" aria-hidden="true" />

      {/* Website structured data */}
      <SiteSchema />

      {/* Offer popup */}
      <OfferCracker onClaim={openSignup} />

      {/* Enquiry popup */}
      {authOpen && (
        <div
          className="mga-auth-overlay"
          onClick={closeAuth}
          role="presentation"
        >
          <div
            className="mga-auth-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mga-auth-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="mga-auth-close"
              onClick={closeAuth}
              aria-label="Close enquiry popup"
            >
              <X size={20} />
            </button>

            <div className="mga-auth-logo">
              <img
                src={LOGO_URL}
                alt="Medical Global Academy"
                width="150"
                height="50"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="mga-auth-heading">
              <div className="mga-auth-label">
                ENQUIRE NOW
              </div>

              <div
                className="mga-auth-title"
                id="mga-auth-title"
              >
                Get in touch
              </div>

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