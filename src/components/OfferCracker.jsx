
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { X, Clock } from "lucide-react";
import { OFFER, isOfferLive } from "../config/offer";

const pad = (n) => String(n).padStart(2, "0");

const isBot = () =>
  typeof navigator !== "undefined" &&
  (navigator.webdriver ||
    /bot|crawl|spider|google|preview|facebookexternalhit|whatsapp|headless|lighthouse/i.test(
      navigator.userAgent
    ));

function getTimeLeft() {
  const expiry = new Date(`${OFFER.expiresOn}T23:59:59`);
  const diff = expiry.getTime() - Date.now();

  if (diff <= 0) return null;

  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

const storageKey = () => `mga_offer_${OFFER.id}`;

function alreadyShown() {
  try {
    const key = storageKey();

    switch (OFFER.showOn) {
      case "once":
        return !!localStorage.getItem(key);

      case "oncePerSession":
        return !!sessionStorage.getItem(key);

      case "oncePerDay":
        return localStorage.getItem(key) === new Date().toDateString();

      default:
        return false;
    }
  } catch {
    return false;
  }
}

function markShown() {
  try {
    const key = storageKey();

    switch (OFFER.showOn) {
      case "once":
        localStorage.setItem(key, "1");
        break;

      case "oncePerSession":
        sessionStorage.setItem(key, "1");
        break;

      case "oncePerDay":
        localStorage.setItem(key, new Date().toDateString());
        break;

      default:
        break;
    }
  } catch {
    // Storage unavailable: popup still works.
  }
}

export default function OfferCracker({ onClaim }) {
  const { pathname } = useLocation();

  const [show, setShow] = useState(false);
  const [left, setLeft] = useState(getTimeLeft());

  // Show popup after real user interaction.
  useEffect(() => {
    if (!isOfferLive() || alreadyShown() || isBot()) return;

    let timeoutId = null;
    let triggered = false;

    const events = ["scroll", "click", "touchstart", "keydown"];

    const cleanup = () => {
      events.forEach((event) => {
        window.removeEventListener(event, trigger);
      });
    };

    function trigger() {
      if (triggered) return;
      triggered = true;

      cleanup();

      timeoutId = window.setTimeout(() => {
        if (!isOfferLive()) return;

        setLeft(getTimeLeft());
        setShow(true);
        markShown();
      }, 1200);
    }

    events.forEach((event) => {
      window.addEventListener(event, trigger, {
        once: true,
        passive: true,
      });
    });

    return () => {
      cleanup();

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [pathname]);

  // Countdown and body scroll lock.
  useEffect(() => {
    if (!show) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const tick = () => {
      const remaining = getTimeLeft();

      setLeft(remaining);

      if (!remaining) {
        setShow(false);
      }
    };

    const intervalId = window.setInterval(tick, 1000);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setShow(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearInterval(intervalId);

      window.removeEventListener("keydown", onKeyDown);

      document.body.style.overflow = previousOverflow;
    };
  }, [show]);

  const close = () => setShow(false);

  const claim = () => {
    setShow(false);
    onClaim?.();
  };

  if (!show) return null;

  return (
    <div
      className="of-overlay"
      onClick={close}
      role="presentation"
    >
      <div
        className="of-card"
        role="dialog"
        aria-modal="true"
        aria-label={OFFER.headline}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="of-close"
          onClick={close}
          aria-label="Close offer popup"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="of-head">
          <span className="of-badge">{OFFER.badge}</span>

          <h3 className="of-title">{OFFER.headline}</h3>
        </div>

        <div className="of-flyer-wrap">
          <img
            src={OFFER.imageUrl}
            alt="Medical Global Academy special admission offer"
            className="of-flyer"
            decoding="async"
          />

          <span className="of-sheen" aria-hidden="true" />
        </div>

        {left && (
          <div className="of-timer" aria-label="Offer ends in">
            <Clock size={15} aria-hidden="true" />

            <span className="of-timer-label">Ends in</span>

            {[
              [left.d, "Days"],
              [left.h, "Hrs"],
              [left.m, "Min"],
              [left.s, "Sec"],
            ].map(([value, label]) => (
              <div className="of-unit" key={label}>
                <b>{pad(value)}</b>
                <small>{label}</small>
              </div>
            ))}
          </div>
        )}

        <p className="of-sub">{OFFER.subtext}</p>

        <div className="of-actions">
          <button
            type="button"
            className="btn btn-primary of-cta"
            onClick={claim}
          >
            {OFFER.ctaLabel}
          </button>

          <button
            type="button"
            className="of-later"
            onClick={close}
          >
            {OFFER.secondaryLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
