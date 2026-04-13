"use client";

import { useEffect, useRef, useCallback } from "react";

// ─── Easings — exact copies from Hero.jsx & Service.jsx ──────────────────────
const lerp          = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
const eOut          = (t, p = 3) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), p);
const easeOutQuart  = (t) => 1 - Math.pow(1 - t, 4);
const easeOutCubic  = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOutBack   = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

// style setter — from Hero.jsx
const st = (el, p) => { if (el) Object.assign(el.style, p); };

// ─── rAF letter animator — exact from Service.jsx ────────────────────────────
function animEl(el, delay, dur, fromY, ease, done) {
  let start = null;
  const frame = (ts) => {
    if (!start) start = ts;
    const raw = Math.min((ts - start) / dur, 1);
    const p   = ease(raw);
    el.style.opacity   = String(Math.min(raw * 2.5, 1));
    el.style.transform = `translateY(${fromY * (1 - p)}px) rotateX(${-45 * (1 - p)}deg)`;
    if (raw < 1) requestAnimationFrame(frame);
    else if (done) done();
  };
  setTimeout(() => requestAnimationFrame(frame), delay);
}

// ─── Heading letter builder — white gradient on dark bg ───────────────────────
function buildHeadingLetters(container, text) {
  container.innerHTML = "";
  return Array.from(text).map((ch) => {
    const span = document.createElement("span");
    if (ch === " ") {
      span.style.cssText = `display:inline-block;width:0.32em;font-size:clamp(1.8rem,4.5vw,4rem);opacity:0;`;
      span.textContent = "\u00A0";
    } else {
      span.style.cssText = `
        display:inline-block;
        font-family:'Syne',sans-serif;
        font-size:clamp(1.8rem,4.5vw,4rem);
        font-weight:800;letter-spacing:-0.04em;line-height:1.1;
        opacity:0;
        transform:translateY(70px) rotateX(-45deg);
        will-change:transform,opacity;
        background:linear-gradient(180deg,#ffffff 0%,rgba(255,255,255,0.38) 100%);
        -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
      `;
      span.textContent = ch;
    }
    container.appendChild(span);
    return span;
  });
}

// ─── Sub-letter builder — exact Service.jsx pattern, dark bg palette ──────────
function buildSubLetters(container, text) {
  container.innerHTML = "";
  const animated = [];
  Array.from(text).forEach((ch) => {
    if (ch === " ") {
      const gap = document.createElement("span");
      gap.style.cssText = "display:inline-block;width:0.28em;";
      container.appendChild(gap);
      animated.push(null);
      return;
    }
    const wrap  = document.createElement("span");
    wrap.style.cssText = "position:relative;display:inline-block;";
    const ghost = document.createElement("span");
    ghost.style.cssText = "position:absolute;inset:0;opacity:0.12;color:rgba(255,255,255,0.5);";
    ghost.textContent = ch;
    const live = document.createElement("span");
    live.style.cssText = `
      display:inline-block;opacity:0;
      transform:translateY(18px) rotateX(-30deg);
      will-change:transform,opacity;
      color:rgba(255,255,255,0.4);
    `;
    live.textContent = ch;
    wrap.appendChild(ghost);
    wrap.appendChild(live);
    container.appendChild(wrap);
    animated.push(live);
  });
  return animated.filter(Boolean);
}

// ─── Counter rAF — same lerp engine as Hero.jsx ring counter ─────────────────
function animCounter(el, target, fmt, delay) {
  let start = null;
  const dur = 1600;
  const run  = (ts) => {
    if (!start) start = ts;
    const raw = Math.min((ts - start) / dur, 1);
    const val = Math.round(lerp(0, target, easeOutQuart(raw)));
    el.textContent = fmt ? fmt(val) : String(val);
    if (raw < 1) requestAnimationFrame(run);
  };
  setTimeout(() => requestAnimationFrame(run), delay);
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function About({
  heading      = "About Us",
  subText      = "Modern grooming, perfected by professionals.",
  description  = "At Felbo, we believe grooming is more than a routine—it’s an experience. Our expert stylists bring together precision, creativity, and care to create looks that reflect your style while ensuring comfort and consistency in every visit.",
  ctaLabel     = "Book a Session",
}) {
  // ── Refs — same pattern as Hero.jsx ──────────────────────────────────────
  const outerRef      = useRef(null);
  const sectionRef    = useRef(null);
  const headingRef    = useRef(null);
  const subRef        = useRef(null);
  const subTextRef    = useRef(null);
  const dividerRef    = useRef(null);
  const cardRef       = useRef(null);
  const cardInnerRef  = useRef(null);   // sheen --mx/--my
  const badge1Ref     = useRef(null);   // ch-badge top-left
  const badge2Ref     = useRef(null);   // ch-badge bottom-right
  const statsRowRef   = useRef(null);
  const statNumRefs   = useRef([]);
  const descBlockRef  = useRef(null);
  const ctaRef        = useRef(null);
  const hasAnimated   = useRef(false);

  // ── Mouse sheen — exact Hero.jsx pattern ─────────────────────────────────
  useEffect(() => {
    const ids = { s: 0 };
    const onM = (e) => {
      cancelAnimationFrame(ids.s);
      ids.s = requestAnimationFrame(() => {
        if (!cardInnerRef.current) return;
        const r = cardInnerRef.current.getBoundingClientRect();
        cardInnerRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        cardInnerRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("mousemove", onM);
    return () => { window.removeEventListener("mousemove", onM); cancelAnimationFrame(ids.s); };
  }, []);

  // ── Set initial hidden states ─────────────────────────────────────────────
  useEffect(() => {
    st(cardRef.current,     { visibility: "hidden", opacity: "0" });
    st(badge1Ref.current,   { opacity: "0", transform: "translateY(60px) scale(0.7) rotateZ(-8deg)" });
    st(badge2Ref.current,   { opacity: "0", transform: "translateY(60px) scale(0.7) rotateZ(8deg)" });
    st(statsRowRef.current, { opacity: "0", transform: "translateY(36px)" });
    st(descBlockRef.current,{ opacity: "0", transform: "translateY(28px)" });
    st(ctaRef.current,      { opacity: "0", transform: "translateY(22px)" });
    st(dividerRef.current,  { opacity: "0", transform: "scaleX(0)" });
    if (subRef.current) subRef.current.style.opacity = "0";
  }, []);

  // ── Reveal card + everything inside — mirrors Hero P3–P7 ─────────────────
  const revealCard = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    st(card, { visibility: "visible", opacity: "0", transform: "translateY(90px) scale(0.91)" });

    // Card rises — eOut(4) like Hero P3
    let cs = null;
    const cf = (ts) => {
      if (!cs) cs = ts;
      const raw = Math.min((ts - cs) / 950, 1);
      const p   = eOut(raw, 4);
      card.style.opacity   = String(Math.min(raw * 2.2, 1));
      card.style.transform = `translateY(${lerp(90, 0, p)}px) scale(${lerp(0.91, 1, p)})`;
      if (raw < 1) {
        requestAnimationFrame(cf);
      } else {
        card.style.transform = "translateY(0) scale(1)";

        // Badge 1 — same as Hero P6 badge1
        const animate1 = (ref, rz1, rz2, delay) => {
          if (!ref.current) return;
          let bs = null;
          const bf = (ts) => {
            if (!bs) bs = ts;
            const r = Math.min((ts - bs) / 720, 1);
            const p = easeOutBack(r);
            ref.current.style.opacity   = String(Math.min(r * 2.8, 1));
            ref.current.style.transform = `translateY(${lerp(60, 0, p)}px) scale(${lerp(0.7, 1, p)}) rotateZ(${lerp(rz1, rz2, easeOutCubic(r))}deg)`;
            if (r < 1) requestAnimationFrame(bf);
          };
          setTimeout(() => requestAnimationFrame(bf), delay);
        };
        animate1(badge1Ref, -8, 0, 100);
        animate1(badge2Ref,  8, 0, 260);

        // Stats slide up
        const statsEl = statsRowRef.current;
        if (statsEl) {
          let ss = null;
          const sf = (ts) => {
            if (!ss) ss = ts;
            const r = Math.min((ts - ss) / 680, 1);
            const p = easeOutCubic(r);
            statsEl.style.opacity   = String(Math.min(r * 1.9, 1));
            statsEl.style.transform = `translateY(${lerp(36, 0, p)}px)`;
            if (r < 1) requestAnimationFrame(sf);
          };
          setTimeout(() => requestAnimationFrame(sf), 360);
        }

        // Description
        const desc = descBlockRef.current;
        if (desc) {
          let ds = null;
          const df = (ts) => {
            if (!ds) ds = ts;
            const r = Math.min((ts - ds) / 700, 1);
            const p = easeOutCubic(r);
            desc.style.opacity   = String(Math.min(r * 1.7, 1));
            desc.style.transform = `translateY(${lerp(28, 0, p)}px)`;
            if (r < 1) requestAnimationFrame(df);
          };
          setTimeout(() => requestAnimationFrame(df), 500);
        }

        // CTA
        const cta = ctaRef.current;
        if (cta) {
          let cts = null;
          const ctf = (ts) => {
            if (!cts) cts = ts;
            const r = Math.min((ts - cts) / 640, 1);
            const p = easeOutCubic(r);
            cta.style.opacity   = String(Math.min(r * 1.9, 1));
            cta.style.transform = `translateY(${lerp(22, 0, p)}px)`;
            if (r < 1) requestAnimationFrame(ctf);
          };
          setTimeout(() => requestAnimationFrame(ctf), 680);
        }

      }
    };
    setTimeout(() => requestAnimationFrame(cf), 80);
  }, []);

  // ── Sub-text reveal → revealCard — exact Service.jsx revealSub ───────────
  const revealSub = useCallback(() => {
    const subEl     = subRef.current;
    const subTextEl = subTextRef.current;
    if (!subEl || !subTextEl) return;

    // Divider scales in
    const div = dividerRef.current;
    if (div) {
      let ds = null;
      const df = (ts) => {
        if (!ds) ds = ts;
        const r = Math.min((ts - ds) / 520, 1);
        div.style.opacity   = String(r);
        div.style.transform = `scaleX(${r})`;
        if (r < 1) requestAnimationFrame(df);
      };
      setTimeout(() => requestAnimationFrame(df), 60);
    }

    // Sub container fades
    let cs = null;
    const cf = (ts) => {
      if (!cs) cs = ts;
      const r = Math.min((ts - cs) / 400, 1);
      subEl.style.opacity   = String(r);
      subEl.style.transform = `translateY(${22 * (1 - r)}px)`;
      if (r < 1) requestAnimationFrame(cf);
    };
    setTimeout(() => requestAnimationFrame(cf), 80);

    // Letter-by-letter — exact Service.jsx chain
    const letters = buildSubLetters(subTextEl, subText);
    letters.forEach((el, i) =>
      animEl(el, 200 + i * 32, 380, 18, easeInOutQuad,
        i === letters.length - 1 ? revealCard : undefined)
    );
  }, [subText, revealCard]);

  // ── runAnimation — exact Service.jsx runAnimation ────────────────────────
  const runAnimation = useCallback(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    let s = null;
    const sf = (ts) => {
      if (!s) s = ts;
      const raw = Math.min((ts - s) / 700, 1);
      const p   = easeOutCubic(raw);
      section.style.transform = `translateY(${80 * (1 - p)}px)`;
      section.style.opacity   = String(Math.min(raw * 1.6, 1));
      if (raw < 1) {
        requestAnimationFrame(sf);
      } else {
        const letters = buildHeadingLetters(heading, heading.dataset.text || heading.textContent);
        letters.forEach((el, i) =>
          animEl(el, 200 + i * 68, 520, 70, easeOutBack,
            i === letters.length - 1 ? revealCard : undefined)
        );
      }
    };
    requestAnimationFrame(sf);
  }, [revealSub]);

  // ── IntersectionObserver — exact Service.jsx ─────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.style.opacity   = "0";
    section.style.transform = "translateY(80px)";

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          runAnimation();
          obs.disconnect();
        }
      });
    }, { threshold: 0.22 });
    obs.observe(section);
    return () => obs.disconnect();
  }, [runAnimation]);

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div
      ref={outerRef}
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "linear-gradient(160deg, #083F3F 0%, #000000 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(60px,10vh,80px) clamp(1rem,5vw,1.5rem)",
        fontFamily: "'Syne', sans-serif",
        boxSizing: "border-box",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@300;400;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        /* ── film grain — exact .ch-grain from Hero.jsx ── */
        .ab-grain {
          position:absolute;inset:0;pointer-events:none;z-index:60;
          opacity:0.045;mix-blend-mode:overlay;
          background:url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%25" height="100%25" filter="url(%23n)"/></svg>');
        }

        /* ── dot grid — exact .ch-grid from Hero.jsx ── */
        .ab-grid {
          position:absolute;inset:0;pointer-events:none;z-index:0;
          background-size:60px 60px;
          background-image:
            linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px);
          mask-image:radial-gradient(ellipse at center, black 0%, transparent 70%);
          -webkit-mask-image:radial-gradient(ellipse at center, black 0%, transparent 70%);
        }

        /* ── Corner brackets ── */
        .ab-corner { position:absolute;width:72px;height:72px;border-color:rgba(255,255,255,0.22);border-style:solid; }
        .ab-c-tl   { top:28px;left:28px;   border-width:1px 0 0 1px; }
        .ab-c-tr   { top:28px;right:28px;  border-width:1px 1px 0 0; }
        .ab-c-bl   { bottom:28px;left:28px; border-width:0 0 1px 1px; }
        .ab-c-br   { bottom:28px;right:28px;border-width:0 1px 1px 0; }

        /* ── Main card — exact .ch-card from Hero.jsx ── */
        .ab-card {
          background:linear-gradient(145deg,rgba(255,255,255,0.09) 0%,rgba(4,28,28,0.55) 100%);
          box-shadow:
            0 40px 100px -20px rgba(0,0,0,0.6),
            0 20px 40px -20px rgba(0,0,0,0.45),
            inset 0 1px 2px rgba(255,255,255,0.18),
            inset 0 -2px 4px rgba(0,0,0,0.35);
          border:1px solid rgba(255,255,255,0.1);
          border-radius:40px;
          position:relative;
          overflow:hidden;
          width:100%;
          max-width:1060px;
        }

        /* ── Mouse sheen — exact .ch-sheen from Hero.jsx ── */
        .ab-sheen {
          position:absolute;inset:0;border-radius:inherit;
          pointer-events:none;z-index:2;
          background:radial-gradient(700px circle at var(--mx,50%) var(--my,50%),
            rgba(255,255,255,0.055) 0%,transparent 40%);
          mix-blend-mode:screen;
        }

        /* ── Glass badge — exact .ch-badge from Hero.jsx ── */
        .ab-badge {
          background:linear-gradient(135deg,rgba(255,255,255,0.085) 0%,rgba(255,255,255,0.01) 100%);
          backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.1),
            0 22px 44px -10px rgba(0,0,0,0.82),
            inset 0 1px 1px rgba(255,255,255,0.18),
            inset 0 -1px 1px rgba(0,0,0,0.5);
          border-radius:16px;
        }

        /* ── Service tag pill — exact .ss-tag from Service.jsx ── */
        .ab-tag {
          font-family:'DM Sans',sans-serif;
          font-size:10px;letter-spacing:0.16em;text-transform:uppercase;
          padding:5px 14px;border-radius:99px;
          border:1px solid rgba(78,205,196,0.35);
          background:rgba(8,63,63,0.6);
          color:#4ECDC4;
          display:inline-block;
        }

        /* ── Primary button — exact .ch-btn-g from Hero.jsx ── */
        .ab-btn-p {
          font-family:'DM Sans',sans-serif;
          display:inline-flex;align-items:center;gap:10px;
          padding:14px 28px;border-radius:20px;
          cursor:pointer;border:none;
          background:linear-gradient(180deg,#041f1f 0%,#021212 100%);
          color:#fff;font-size:0.92rem;font-weight:600;letter-spacing:0.02em;
          box-shadow:0 0 0 1px rgba(255,255,255,0.12),0 2px 4px rgba(0,0,0,0.5),
            0 12px 24px -4px rgba(0,0,0,0.6),
            inset 0 1px 1px rgba(255,255,255,0.15),inset 0 -3px 6px rgba(0,0,0,0.5);
          transition:all 0.4s cubic-bezier(0.25,1,0.5,1);
        }
        .ab-btn-p:hover { transform:translateY(-3px);background:linear-gradient(180deg,#0a5050 0%,#062e2e 100%); }
        .ab-btn-p:active { transform:translateY(1px);background:#021212; }

        /* ── Secondary button — glass variant ── */
        .ab-btn-s {
          font-family:'DM Sans',sans-serif;
          display:inline-flex;align-items:center;gap:10px;
          padding:14px 28px;border-radius:20px;
          cursor:pointer;
          background:linear-gradient(180deg,rgba(255,255,255,0.07) 0%,rgba(255,255,255,0.02) 100%);
          border:1px solid rgba(255,255,255,0.07);
          color:rgba(255,255,255,0.5);font-size:0.92rem;font-weight:400;
          box-shadow:inset 0 1px 1px rgba(255,255,255,0.07);
          transition:all 0.4s cubic-bezier(0.25,1,0.5,1);
        }
        .ab-btn-s:hover {
          transform:translateY(-3px);
          border-color:rgba(255,255,255,0.25);
          color:rgba(255,255,255,0.78);
          box-shadow:0 12px 28px -8px rgba(0,0,0,0.7),inset 0 1px 1px rgba(255,255,255,0.07);
        }
        .ab-btn-s:active { transform:translateY(1px); }

        /* ── Stat number — Syne white gradient ── */
        .ab-stat-num {
          font-family:'Syne',sans-serif;
          font-size:clamp(1.7rem,3.5vw,2.6rem);
          font-weight:800;letter-spacing:-0.04em;line-height:1;
          background:linear-gradient(180deg,#fff 0%,rgba(255,255,255,0.4) 100%);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }

        /* ── Ghost number — exact .ss-num from Service.jsx ── */
        .ab-ghost-num {
          font-family:'Syne',sans-serif;
          font-size:clamp(80px,14vw,180px);
          font-weight:900;line-height:1;
          color:#fff;opacity:0.03;
          letter-spacing:-0.05em;
          user-select:none;pointer-events:none;
          position:absolute;bottom:-16px;right:16px;
        }

        /* ── Heading block ── */
        .ab-heading-block {
          display:flex;flex-direction:column;align-items:center;
          width:100%;transform-origin:top center;
        }

        /* ── Sub text line — mirrors Service.jsx sub paragraph ── */
        .ab-sub-text {
          display:flex;flex-wrap:wrap;justify-content:center;
          margin:0;padding:0.5rem;
          font-size:clamp(1rem,2.2vw,1.35rem);
          font-family:'DM Sans',sans-serif;
          font-weight:400;line-height:1.7;
        }

        /* ── Card inner grid responsive ── */
        @media (max-width:640px) {
          .ab-card-grid {
            grid-template-columns:1fr !important;
            gap:0.75rem !important;
            padding:32px 24px !important;
          }
          .ab-corner    { width:40px;height:40px; }
          .ab-card      { border-radius:28px; margin-top:1.8rem !important; }
          .ab-stat-num  { font-size:clamp(1.4rem,7vw,2rem); }
          .ab-mobile-divider { display:block !important; margin:0 auto; }
        }
      `}</style>

      {/* ── Decorative bg layers ── */}
      <div className="ab-grain" aria-hidden />
      <div className="ab-grid"  aria-hidden />
      <div className="ab-corner ab-c-tl" aria-hidden />
      <div className="ab-corner ab-c-tr" aria-hidden />
      <div className="ab-corner ab-c-bl" aria-hidden />
      <div className="ab-corner ab-c-br" aria-hidden />

      {/* ── Heading block — same DOM shape as Service.jsx ── */}
      <div ref={sectionRef} className="ab-heading-block" style={{ position: "relative", zIndex: 20 }}>

        {/* Main heading — letter-by-letter rAF */}
        <h1
          ref={headingRef}
          data-text={heading}
          style={{
            display: "flex", flexWrap: "wrap", justifyContent: "center",
            margin: 0, padding: 0, marginBottom: "1.4rem",
            letterSpacing: "-0.04em",
            fontSize: "clamp(1.8rem,4.5vw,4rem)",
            fontWeight: 800, lineHeight: 1.1,
          }}
        />

        {/* Sub text — hidden as per design */}
        <div
          ref={subRef}
          style={{
            display: "none",
            width: "100%", maxWidth: "52rem", textAlign: "center",
            opacity: 0, transform: "translateY(22px)",
          }}
        >
          <p ref={subTextRef} className="ab-sub-text" />
        </div>

        {/* Divider — scales in after sub reveal */}
        <div
          ref={dividerRef}
          style={{
            width: 64, height: 1,
            background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)",
            margin: "2rem auto 0",
            transformOrigin: "center",
          }}
        />
      </div>

      {/* ── Main info card — ch-card equivalent ── */}
      <div
        ref={cardRef}
        className="ab-card"
        style={{ marginTop: "2.8rem", zIndex: 10 }}
      >
        {/* Mouse sheen overlay */}
        <div ref={cardInnerRef} className="ab-sheen" aria-hidden />

        {/* Card inner — 2-col grid like Hero card grid */}
        <div
          className="ab-card-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(1.5rem,4vw,4rem)",
            padding: "clamp(44px,6vw,88px)",
            position: "relative", zIndex: 1,
            alignItems: "center",
          }}
        >

          {/* ── LEFT: Stats block ── */}
          <div ref={statsRowRef}>

            {/* Heading line — mirrors Hero leftRef card heading */}
            <p style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: "clamp(1.65rem,5.5vw,2.2rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.29,
              margin: "0 0 8px",
            }}>
              Modern grooming, perfected by professionals.
            </p>
            
          </div>

          {/* ── RIGHT: Description + CTA ── */}
          <div ref={descBlockRef} style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <div style={{
              width: "48px",
              height: "1px",
              background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)",
              display: "none",
            }} className="ab-mobile-divider" />
            <p style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "clamp(0.88rem,5.2vw,0.98rem)",
              fontWeight: 900,
              lineHeight: 1.85,
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              textAlign: "center",
            }}>
              {description}
            </p>
          </div>

        </div>
        {/* end card inner */}
      </div>
      {/* end card */}

    </div>
  );
}