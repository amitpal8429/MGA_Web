
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { X, Clock } from "lucide-react";

import { OFFER, isOfferLive } from "../config/offer";
import "./SantaOfferPopup.css";

const pad = (number) => String(number).padStart(2, "0");

const storageKey = `mga_offer_${OFFER.id}`;

const isBot = () => {
  if (typeof navigator === "undefined") return true;

  return (
    navigator.webdriver ||
    /bot|crawl|spider|googlebot|lighthouse|headless|facebookexternalhit|whatsapp/i.test(
      navigator.userAgent
    )
  );
};

function getTimeLeft() {
  const expiry = new Date(
    `${OFFER.expiresOn}T23:59:59`
  ).getTime();

  const diff = expiry - Date.now();

  if (diff <= 0) return null;

  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function alreadyShown() {
  try {
    switch (OFFER.showOn) {
      case "once":
        return localStorage.getItem(storageKey) === "1";

      case "oncePerSession":
        return sessionStorage.getItem(storageKey) === "1";

      case "oncePerDay":
        return (
          localStorage.getItem(storageKey) ===
          new Date().toDateString()
        );

      default:
        return false;
    }
  } catch {
    return false;
  }
}

function markShown() {
  try {
    switch (OFFER.showOn) {
      case "once":
        localStorage.setItem(storageKey, "1");
        break;

      case "oncePerSession":
        sessionStorage.setItem(storageKey, "1");
        break;

      case "oncePerDay":
        localStorage.setItem(
          storageKey,
          new Date().toDateString()
        );
        break;

      default:
        break;
    }
  } catch {
    // Storage unavailable: popup still works.
  }
}

export default function SantaOfferPopup({ onClaim }) {
  const { pathname } = useLocation();

  const [show, setShow] = useState(false);
  const [left, setLeft] = useState(getTimeLeft());

  // Show popup after genuine user interaction.
  useEffect(() => {
    if (!isOfferLive() || alreadyShown() || isBot()) {
      return undefined;
    }

    let timeoutId;

    const events = [
      "scroll",
      "click",
      "touchstart",
      "keydown",
    ];

    const cleanup = () => {
      events.forEach((event) => {
        window.removeEventListener(event, trigger);
      });
    };

    function trigger() {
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
      window.clearTimeout(timeoutId);
    };
  }, [pathname]);

  // Countdown and scroll lock.
  useEffect(() => {
    if (!show) return undefined;

    const timer = window.setInterval(() => {
      setLeft(getTimeLeft());
    }, 1000);

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShow(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearInterval(timer);

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = previousOverflow;
    };
  }, [show]);

  const close = () => setShow(false);

  const claim = () => {
    setShow(false);
    onClaim?.();
  };

  if (!show || !isOfferLive()) return null;

  return (
    <div
      className="of-overlay"
      onClick={close}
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
          aria-label="Close offer"
        >
          <X size={18} />
        </button>

        <div className="of-head">
          <span className="of-badge">
            {OFFER.badge}
          </span>

          <h3 className="of-title">
            {OFFER.headline}
          </h3>
        </div>

        <div className="of-flyer-wrap">
          <img
            src={OFFER.imageUrl}
            alt="Medical Global Academy special admission offer"
            className="of-flyer"
            width="800"
            height="1000"
            decoding="async"
          />
        </div>

        {left && (
          <div
            className="of-timer"
            aria-label="Offer ends in"
          >
            <Clock size={15} />

            <span className="of-timer-label">
              Ends in
            </span>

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

        <p className="of-sub">
          {OFFER.subtext}
        </p>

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
