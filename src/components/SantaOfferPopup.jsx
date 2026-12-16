"use client";

import { useEffect, useRef, useState } from "react";
import LeadForm from "./LeadForm";

// ===== Offer ki details yahan badlein =====
const OFFER = {
  active: true,
  id: "offer-oct-2026",          // naya offer aaye to id badlo, popup sabko dobara dikhega
  expiresOn: "2026-12-25",       // countdown aur auto-expiry isi se chalta hai
  topbarText: "Special admission offer live now — limited seats!",
  imageUrl:
    "https://medicalglobalacademy.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-14-at-2.11.39-PM.jpeg",

  badge: "Limited-Time Offer",
  headline: "Exclusive offer on our programs",
  subtext: "Enquire today and our counsellors will help you claim it.",
  ctaLabel: "Claim this offer",
  secondaryLabel: "Maybe later",

  // "everyPage" | "oncePerSession" | "oncePerDay"
  showOn: "everyPage",
};

const isOfferLive = () =>
  OFFER.active && new Date() <= new Date(OFFER.expiresOn + "T23:59:59");

const OPEN_AT = 4650;     // ms: box ka dhakkan khulta hai
const FLYER_AFTER = 800;  // ms: khulne ke baad flyer

const seenKey = () => `${OFFER.id}-seen`;

function alreadySeen() {
  try {
    if (OFFER.showOn === "oncePerSession") return !!sessionStorage.getItem(seenKey());
    if (OFFER.showOn === "oncePerDay")
      return localStorage.getItem(seenKey()) === new Date().toDateString();
  } catch {}
  return false;
}

function markSeen() {
  try {
    if (OFFER.showOn === "oncePerSession") sessionStorage.setItem(seenKey(), "1");
    if (OFFER.showOn === "oncePerDay") localStorage.setItem(seenKey(), new Date().toDateString());
  } catch {}
}

function timeLeft() {
  const ms = Math.max(0, new Date(OFFER.expiresOn + "T23:59:59") - new Date());
  return {
    ms,
    parts: [
      ["Days", Math.floor(ms / 86400000)],
      ["Hrs", Math.floor(ms / 3600000) % 24],
      ["Min", Math.floor(ms / 60000) % 60],
      ["Sec", Math.floor(ms / 1000) % 60],
    ],
  };
}

export default function SantaOfferPopup() {
  const [phase, setPhase] = useState("hidden"); // hidden | intro | open | flyer | form | closed
  const [left, setLeft] = useState(timeLeft);
  const [imgOk, setImgOk] = useState(true);
  const closeRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => () => clearTimeout(doneRef.current), []);

  useEffect(() => {
    if (!isOfferLive()) return;
    if (alreadySeen()) {
      setPhase("closed"); // sirf chhota gift button dikhega
      return;
    }
    new Image().src = OFFER.imageUrl; // flyer pehle se load ho jaye
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase(calm ? "flyer" : "intro");
  }, []);

  useEffect(() => {
    if (phase === "intro") {
      const t = setTimeout(() => setPhase("open"), OPEN_AT);
      return () => clearTimeout(t);
    }
    if (phase === "open") {
      const t = setTimeout(() => setPhase("flyer"), FLYER_AFTER);
      return () => clearTimeout(t);
    }
    if (phase === "flyer") {
      markSeen();
      closeRef.current?.focus({ preventScroll: true });
      const tick = () => {
        const next = timeLeft();
        setLeft(next);
        if (!next.ms) setPhase("hidden");
      };
      tick();
      const i = setInterval(tick, 1000);
      return () => clearInterval(i);
    }
  }, [phase]);

  const modal = ["intro", "open", "flyer", "form"].includes(phase);

  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setPhase("closed");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  if (phase === "hidden") return null;

  if (phase === "closed") {
    return (
      <>
        <style>{css}</style>
        <button className="so-mini" onClick={() => setPhase("flyer")} aria-label="Offer dekhein">
          <span>🎁</span> Offer
        </button>
      </>
    );
  }

  const close = () => setPhase("closed");
  const claim = () => setPhase("form"); // lead form khulega
  const onLeadSuccess = () => {
    // form submit hone ke baad kuch der success message dikhe, phir popup band
    doneRef.current = setTimeout(() => setPhase("closed"), 3500);
  };
  const inForm = phase === "form";

  return (
    <div className="so-overlay" role="dialog" aria-modal="true" aria-label={OFFER.headline}>
      <style>{css}</style>
      <Snow />
      <Lights />

      {!(phase === "flyer" || inForm) ? (
        <div className={`so-stage ${phase === "open" ? "is-open" : ""}`}>
          <div className="so-bubble">Ho ho ho! Merry Christmas! 🎄</div>
          <div className="so-ground" />
          <SantaSleigh />
          <Gift />
          {phase === "open" && <Confetti />}
        </div>
      ) : (
        <>
          {!inForm && <Confetti />}
          <div className={`so-card ${inForm ? "is-form" : ""}`}>
            <button ref={closeRef} className="so-close" onClick={close} aria-label="Close">×</button>
            <div className={`so-scroll ${imgOk ? "" : "no-img"}`}>
              {imgOk && (
                <button className="so-imgbtn" onClick={claim} aria-label={OFFER.ctaLabel}>
                  <img
                    className="so-img"
                    src={OFFER.imageUrl}
                    alt={OFFER.headline}
                    onError={() => setImgOk(false)}
                  />
                </button>
              )}

              {inForm ? (
                <div className="so-body so-formwrap">
                  <span className="so-badge">🎁 {OFFER.badge}</span>
                  <h2>{OFFER.ctaLabel}</h2>
                  <p>Fill in your details and our counsellors will contact you.</p>
                  <LeadForm idPrefix="offer-popup" onSuccess={onLeadSuccess} />
                  <button className="so-later" onClick={() => setPhase("flyer")}>← Back to offer</button>
                </div>
              ) : (
                <div className="so-body">
                  <span className="so-badge">🎁 {OFFER.badge}</span>
                  <h2>{OFFER.headline}</h2>
                  <p>{OFFER.subtext}</p>
                  <div className="so-timer">
                    {left.parts.map(([label, value]) => (
                      <div key={label}>
                        <b>{String(value).padStart(2, "0")}</b>
                        <small>{label}</small>
                      </div>
                    ))}
                  </div>
                  <button className="so-cta" onClick={claim}>{OFFER.ctaLabel} →</button>
                  <button className="so-later" onClick={close}>{OFFER.secondaryLabel}</button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Snow() {
  return (
    <div className="so-snow" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `-${(i * 0.7) % 9}s`,
            animationDuration: `${5 + (i % 5)}s`,
            fontSize: `${8 + (i % 5) * 4}px`,
          }}
        >
          ❄
        </i>
      ))}
    </div>
  );
}

const COLORS = ["#ff4d5a", "#ffc83d", "#3ddc84", "#4db8ff", "#fff"];

function Lights() {
  return (
    <div className="so-lights" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <i key={i} style={{ color: COLORS[i % 4], animationDelay: `${(i % 3) * 0.3}s` }} />
      ))}
    </div>
  );
}

function Confetti() {
  return (
    <div className="so-confetti" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => {
        const angle = (i / 60) * Math.PI * 2;
        const dist = 110 + ((i * 53) % 190);
        return (
          <i
            key={i}
            style={{
              background: COLORS[i % COLORS.length],
              "--x": `${Math.cos(angle) * dist}px`,
              "--y": `${Math.sin(angle) * dist - 80}px`,
              animationDelay: `${(i % 6) * 0.03}s`,
            }}
          />
        );
      })}
    </div>
  );
}

function SantaSleigh() {
  return (
    <div className="so-sleigh" aria-hidden="true">
      <svg viewBox="0 0 350 170">
        <defs>
          <linearGradient id="soCoat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f2404c" />
            <stop offset="1" stopColor="#a80d1c" />
          </linearGradient>
          <linearGradient id="soWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e8353f" />
            <stop offset="1" stopColor="#9c0d1b" />
          </linearGradient>
          <radialGradient id="soNose">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".35" stopColor="#ff3b3b" />
            <stop offset="1" stopColor="rgba(255,59,59,0)" />
          </radialGradient>
        </defs>

        {/* rene (reindeer) */}
        <g className="so-deer">
          <g className="so-dleg so-dleg-b"><rect x="256" y="112" width="8" height="34" rx="4" fill="#6f4520" /><rect x="254" y="142" width="12" height="7" rx="3" fill="#2a2320" /></g>
          <g className="so-dleg"><rect x="266" y="112" width="8" height="34" rx="4" fill="#8b5a2b" /><rect x="264" y="142" width="12" height="7" rx="3" fill="#2a2320" /></g>
          <ellipse cx="272" cy="104" rx="38" ry="19" fill="#8b5a2b" />
          <ellipse cx="274" cy="112" rx="28" ry="9" fill="#c99a62" />
          <ellipse cx="238" cy="98" rx="7" ry="10" fill="#f1e3c8" transform="rotate(-25 238 98)" />
          <path d="M298 96 L318 66" stroke="#8b5a2b" strokeWidth="17" strokeLinecap="round" />
          <path d="M290 92 Q306 98 312 88" stroke="#c0141f" strokeWidth="5" fill="none" />
          <ellipse cx="324" cy="60" rx="15" ry="11" fill="#8b5a2b" transform="rotate(12 324 60)" />
          <ellipse cx="335" cy="64" rx="8" ry="6.5" fill="#c99a62" />
          <circle cx="340" cy="63" r="12" fill="url(#soNose)" className="so-nose" />
          <circle cx="340" cy="63" r="4.5" fill="#ff2d2d" />
          <circle cx="325" cy="56" r="2.6" fill="#2a2320" />
          <ellipse cx="311" cy="49" rx="4" ry="9" fill="#6f4520" transform="rotate(-30 311 49)" />
          <path d="M318 50 L312 28 M312 28 L302 22 M312 38 L323 25 M326 48 L335 28 M335 28 L327 19 M335 36 L346 27" stroke="#dcb988" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <g className="so-dleg so-dleg-b"><rect x="298" y="112" width="8" height="34" rx="4" fill="#6f4520" /><rect x="296" y="142" width="12" height="7" rx="3" fill="#2a2320" /></g>
          <g className="so-dleg"><rect x="308" y="108" width="8" height="38" rx="4" fill="#8b5a2b" /><rect x="306" y="142" width="12" height="7" rx="3" fill="#2a2320" /></g>
        </g>

        {/* lagaam */}
        <path d="M204 92 Q228 100 252 96" stroke="#3a2a1a" strokeWidth="2.5" fill="none" />

        {/* Santa (baitha hua) */}
        <ellipse cx="122" cy="92" rx="26" ry="30" fill="url(#soCoat)" />
        <rect x="116" y="68" width="12" height="44" fill="#fff" />
        <rect x="96" y="96" width="52" height="9" rx="4" fill="#2a2320" />
        <rect x="115" y="94" width="14" height="13" rx="3" fill="none" stroke="#ffc83d" strokeWidth="3" />

        <g transform="translate(126 52) scale(.62) translate(-104 -76)">
          <circle cx="73" cy="80" r="9" fill="#f4bd99" />
          <circle cx="104" cy="76" r="32" fill="#ffd4b5" />
          <path d="M84 65 q9 -9 18 -2 M112 63 q9 -7 17 2" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <g className="so-eyes">
            <circle cx="94" cy="73" r="4.5" fill="#2a2320" />
            <circle cx="119" cy="73" r="4.5" fill="#2a2320" />
            <circle cx="95.5" cy="71.5" r="1.5" fill="#fff" />
            <circle cx="120.5" cy="71.5" r="1.5" fill="#fff" />
          </g>
          <circle cx="86" cy="86" r="7" fill="#ff8f86" opacity=".55" />
          <circle cx="129" cy="86" r="7" fill="#ff8f86" opacity=".55" />
          <path d="M72 80 Q62 98 76 108 Q70 126 90 127 Q94 143 110 136 Q128 144 132 128 Q150 124 141 108 Q150 94 136 80 Q130 100 108 93 Q84 100 72 80Z" fill="#fff" />
          <path d="M98 106 q11 10 22 0z" fill="#8d1f28" />
          <path d="M109 94 C96 84 82 92 78 104 C92 110 104 106 109 97 C114 106 128 110 140 102 C134 90 120 84 109 94Z" fill="#f4f7fb" />
          <circle cx="108" cy="88" r="8.5" fill="#f2877e" />
          <path d="M72 56 Q84 2 128 16 Q154 24 164 66 Q142 42 136 56Z" fill="url(#soCoat)" />
          <path d="M68 58 Q104 36 141 56" fill="none" stroke="#fff" strokeWidth="17" strokeLinecap="round" />
          <circle cx="164" cy="70" r="13" fill="#fff" />
        </g>

        {/* lagaam pakda haath */}
        <path d="M130 82 Q168 98 204 92" fill="none" stroke="#c01222" strokeWidth="14" strokeLinecap="round" />
        <circle cx="206" cy="92" r="8" fill="#1f7a3a" />

        {/* haath hilata hua */}
        <g className="so-wave">
          <path d="M118 80 Q136 62 150 40" fill="none" stroke="#c01222" strokeWidth="14" strokeLinecap="round" />
          <circle cx="152" cy="35" r="9" fill="#1f7a3a" />
        </g>

        {/* sleigh ki body */}
        <path d="M14 78 C6 126 36 140 66 140 L178 140 C208 140 212 108 204 86 C194 108 180 112 164 112 L60 112 C42 112 32 100 30 78 Z"
          fill="url(#soWood)" stroke="#ffc83d" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M44 124 Q110 134 190 124" fill="none" stroke="#ffc83d" strokeWidth="3" strokeLinecap="round" opacity=".8" />
        <path d="M60 140 V152 M150 140 V152" stroke="#c99a2e" strokeWidth="5" />
        <path d="M8 154 H196 Q222 154 218 126" fill="none" stroke="#e0aa3a" strokeWidth="7" strokeLinecap="round" />
        <path d="M8 154 Q-6 152 -2 134" fill="none" stroke="#e0aa3a" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function Gift() {
  return (
    <div className="so-gift" aria-hidden="true">
      <div className="so-shake">
        <div className="so-glow" />
        <div className="so-lid">
          <span className="so-bow">🎀</span>
        </div>
        <div className="so-box" />
      </div>
    </div>
  );
}

const css = `
.so-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;
  padding:16px;background:radial-gradient(circle at 50% 40%,rgba(30,58,110,.92),rgba(5,10,28,.95));
  overflow:hidden;animation:so-fade .3s both}
@keyframes so-fade{from{opacity:0}}
.so-snow,.so-confetti{position:absolute;inset:0;pointer-events:none}
.so-snow i{position:absolute;top:-30px;color:#fff;opacity:.6;font-style:normal;animation:so-fall linear infinite}
@keyframes so-fall{to{transform:translate(30px,110vh) rotate(360deg)}}
.so-lights{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-around;
  border-top:2px solid #2f6b45;pointer-events:none}
.so-lights i{width:9px;height:14px;margin-top:2px;border-radius:50%;background:currentColor;
  box-shadow:0 0 12px 3px currentColor;animation:so-blink .9s ease-in-out infinite alternate}
.so-lights i:nth-child(even){margin-top:9px}
@keyframes so-blink{to{opacity:.25}}

.so-stage{position:relative;width:min(360px,100%);height:400px;flex:none}
.so-ground{position:absolute;left:0;right:0;bottom:30px;height:22px;border-radius:50%;
  background:radial-gradient(ellipse,#fff 0,rgba(255,255,255,.55) 45%,transparent 70%)}
.so-bubble{position:absolute;top:24px;left:50%;margin-left:-125px;background:#fff;color:#b3121f;font-weight:700;
  font-size:15px;padding:10px 16px;border-radius:18px;white-space:nowrap;
  animation:so-bubble .35s 1.5s cubic-bezier(.2,1.6,.4,1) both,so-hide .2s 2.8s forwards}
.so-bubble::after{content:"";position:absolute;left:96px;bottom:-9px;border:10px solid transparent;
  border-top-color:#fff;border-bottom:0}
@keyframes so-bubble{from{opacity:0;transform:scale(.3)}}
@keyframes so-hide{to{opacity:0}}

.so-sleigh{position:absolute;z-index:3;left:calc(50% - 170px);bottom:150px;width:340px;
  animation:so-fly 4.4s ease-in-out both;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3))}
.so-sleigh svg{width:100%;overflow:visible;display:block}
@keyframes so-fly{
  0%{transform:translateX(-115vw)}
  31.8%,63.6%{transform:none}
  100%{transform:translate(115vw,-45vh) rotate(-14deg)}}
.so-dleg{transform-box:fill-box;transform-origin:top center;
  animation:so-gallop .22s ease-in-out 6 alternate,so-gallop .22s 2.8s ease-in-out 7 alternate}
.so-dleg-b{animation-direction:alternate-reverse}
@keyframes so-gallop{from{transform:rotate(26deg)}to{transform:rotate(-26deg)}}
.so-nose{animation:so-blink .6s ease-in-out infinite alternate}
.so-wave{transform-box:view-box;transform-origin:118px 80px;opacity:0;
  animation:so-show .01s 1.6s forwards,so-wave .3s 1.6s ease-in-out 8 alternate}
@keyframes so-show{to{opacity:1}}
@keyframes so-wave{from{transform:rotate(-12deg)}to{transform:rotate(18deg)}}
.so-eyes{transform-box:fill-box;transform-origin:center;animation:so-wink .3s 2s 2}
@keyframes so-wink{50%{transform:scaleY(.1)}}

.so-gift{position:absolute;z-index:4;bottom:40px;left:calc(50% - 165px);width:130px;height:130px;
  animation:so-drop 2.9s ease-in-out both,so-center .7s 3s ease-in-out both}
@keyframes so-drop{
  0%{transform:translate(-115vw,-134px) scale(.5)}
  48%,65.5%{transform:translate(0,-134px) scale(.5)}
  65.5%{animation-timing-function:cubic-bezier(.5,0,1,.6)}
  83%{transform:none}
  90%{transform:translateY(-26px)}
  96.5%{transform:none}
  98.5%{transform:translateY(-6px)}
  100%{transform:none}}
@keyframes so-center{to{translate:100px 0}}
.so-shake{position:relative;width:100%;height:100%;transform-origin:bottom center;
  animation:so-shake .25s ease-in-out 3.9s 3}
@keyframes so-shake{25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}
.so-box,.so-lid{position:absolute;background:
  linear-gradient(90deg,transparent 42%,#ffc83d 42% 58%,transparent 58%),linear-gradient(#e32636,#b3121f)}
.so-box{left:8px;right:8px;bottom:0;height:88px;border-radius:0 0 10px 10px}
.so-lid{left:0;right:0;bottom:86px;height:28px;border-radius:6px;box-shadow:0 3px 6px rgba(0,0,0,.3);z-index:2;
  transition:transform .7s cubic-bezier(.2,.8,.3,1),opacity .7s}
.so-bow{position:absolute;left:50%;top:-34px;transform:translateX(-50%);font-size:38px}
.so-glow{position:absolute;left:50%;bottom:66px;width:40px;height:40px;margin-left:-20px;border-radius:50%;
  background:radial-gradient(circle,#fff 0,#ffe27a 40%,transparent 70%);opacity:0}
.is-open .so-lid{transform:translate(60px,-160px) rotate(55deg);opacity:0}
.is-open .so-glow{animation:so-burst .7s ease-in forwards}
@keyframes so-burst{from{opacity:1;transform:scale(1)}to{opacity:1;transform:scale(15)}}

.so-confetti{z-index:4}
.so-confetti i{position:absolute;left:50%;top:55%;width:8px;height:13px;border-radius:2px;opacity:0;
  animation:so-confetti 1.6s cubic-bezier(.1,.7,.4,1) forwards}
@keyframes so-confetti{
  0%{opacity:1;transform:none}
  70%{opacity:1;transform:translate(var(--x),var(--y)) rotate(420deg)}
  100%{opacity:0;transform:translate(var(--x),calc(var(--y) + 140px)) rotate(600deg)}}

.so-card{position:relative;width:min(420px,100%);animation:so-pop .7s cubic-bezier(.2,1.3,.4,1) both}
@keyframes so-pop{from{transform:translateY(140px) scale(.1) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
.so-scroll{max-height:88vh;max-height:88dvh;overflow-y:auto;background:#fff;color:#14213d;border-radius:20px;
  border:3px solid #ffc83d;box-shadow:0 0 60px rgba(255,200,61,.45)}
.so-imgbtn{display:block;width:100%;padding:0;border:0;background:#f3f4f8;cursor:pointer}
.so-img{display:block;width:100%;max-height:50vh;object-fit:contain}
.so-body{padding:16px 20px 18px;text-align:center;align-self:center}
.so-body h2{margin:10px 0 6px;font-size:22px;line-height:1.25;color:#14213d}
.so-body p{margin:0 0 14px;font-size:14px;color:#55607a}
.so-badge{display:inline-block;background:#fdecee;color:#b3121f;font-weight:700;font-size:12px;
  padding:5px 12px;border-radius:99px}
.so-timer{display:flex;justify-content:center;gap:8px;margin-bottom:14px}
.so-timer div{width:58px;padding:7px 0;border-radius:10px;background:#14213d;color:#fff;
  font-variant-numeric:tabular-nums}
.so-timer b{display:block;font-size:20px;line-height:1.2}
.so-timer small{font-size:10px;text-transform:uppercase;opacity:.7}
.so-cta{width:100%;padding:14px;border:0;border-radius:12px;color:#fff;font-weight:700;font-size:16px;cursor:pointer;
  background:linear-gradient(110deg,#d71c2b 40%,#ff6a5c 50%,#d71c2b 60%) 0 0/250% 100%;
  animation:so-shine 2.4s linear infinite}
@keyframes so-shine{from{background-position:100% 0}to{background-position:-50% 0}}
.so-later{margin-top:10px;background:none;border:0;color:#667;cursor:pointer;font-size:13px}
.so-close{position:absolute;top:-10px;right:-8px;z-index:5;width:38px;height:38px;border:2px solid #fff;
  border-radius:50%;background:#14213d;color:#fff;font-size:22px;line-height:1;cursor:pointer}

.so-formwrap{text-align:left;align-self:start}
.so-formwrap h2,.so-formwrap p,.so-formwrap .so-badge{text-align:center}
.so-formwrap .so-badge{display:table;margin:0 auto}
.so-formwrap .so-later{display:block;margin:12px auto 0}
.so-formwrap label,.so-formwrap input{color:#14213d}
@media (max-width:759px){.so-card.is-form .so-imgbtn{display:none}}

.so-mini{position:fixed;left:16px;bottom:90px;z-index:9998;display:flex;align-items:center;gap:6px;
  padding:10px 16px;border:2px solid #ffc83d;border-radius:99px;background:#d71c2b;color:#fff;
  font-weight:700;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.so-mini span{font-size:20px;display:inline-block;animation:so-shake .5s ease-in-out infinite alternate}

@media (min-width:760px){
  .so-card{width:min(860px,100%)}
  .so-scroll{display:grid;grid-template-columns:1.1fr 1fr}
  .so-scroll.no-img{display:block}
  .so-imgbtn{display:flex;align-items:center}
  .so-img{max-height:84vh}
  .so-body{padding:28px}
}
@media (prefers-reduced-motion:reduce){
  .so-overlay *,.so-mini span{animation:none!important}
  .so-snow,.so-confetti{display:none}
}
`;