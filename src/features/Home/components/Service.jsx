"use client";

import { useEffect, useRef, useCallback } from "react";

// ─── Card Data ────────────────────────────────────────────────────────────────
const CARDS = [
  {
    title: "Haircut",
    tag: "Hair",
    description: "Expert hair stylists who can create the perfect look for you.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80",
    icon: "✂",
    num: "01",
  },
  {
    title: "Beard Grooming",
    tag: "Beard",
    description: "Precision beard trimming and styling to match your personality.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
    icon: "◈",
    num: "02",
  },
  {
    title: "Precision Shave",
    tag: "Shave",
    description: "Enjoy a classic, smooth shave with our expert barbers.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80",
    icon: "◉",
    num: "03",
  },
  {
    title: "Beautycare",
    tag: "Beauty",
    description: "Rejuvenate your skin with our premium beauty and facial treatments.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
    icon: "◍",
    num: "04",
  },
  {
    title: "Expert Colouring",
    tag: "Colour",
    description: "Transform your look with professional hair colouring services.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    icon: "◬",
    num: "05",
  },
  {
    title: "Express Booking",
    tag: "Booking",
    description: "Fast, secure, and easy booking process within seconds.",
    image: "https://images.unsplash.com/photo-1484981138541-3d074aa97716?w=800&q=80",
    icon: "◎",
    num: "06",
  },
];

// ─── Stack constants ──────────────────────────────────────────────────────────
const STACK_OFFSET  = 22;
const STACK_SCALE   = 0.052;
const MAX_VISIBLE   = 4;
const CARD_INTERVAL = 1800;
const ENTER_DUR     = 480;
// Height of the sticky navbar — used so heading truly centers in the visible area
const NAVBAR_H      = 64;

// ─── Easings ─────────────────────────────────────────────────────────────────
const easeOutQuart  = (t) => 1 - Math.pow(1 - t, 4);
const easeOutCubic  = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOutBack   = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

// ─── rAF letter animator ──────────────────────────────────────────────────────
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

// ─── Main component ───────────────────────────────────────────────────────────
export default function Service() {
  const outerRef    = useRef(null);
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const subRef      = useRef(null);
  const subTextRef  = useRef(null);
  const hasAnimated = useRef(false);

  const stageRef   = useRef(null);
  const cardRefs   = useRef([]);
  const stackRef   = useRef([]);
  const nextIdxRef = useRef(0);
  const isAnim     = useRef(false);
  const intervalRef = useRef(null);

  // ── Land next card onto stack ─────────────────────────────────────────────
  const landNext = useCallback(() => {
    if (isAnim.current) return;
    isAnim.current = true;

    const incoming = nextIdxRef.current;
    nextIdxRef.current = (incoming + 1) % CARDS.length;

    const el = cardRefs.current[incoming];
    if (!el) { isAnim.current = false; return; }

    el.style.display    = "flex";
    el.style.opacity    = "0";
    el.style.transform  = "translate3d(0, 100%, 0) scale(0.9)";
    el.style.transition = "none";
    el.style.zIndex     = String(MAX_VISIBLE + 10);

    const newStack = [incoming, ...stackRef.current];
    if (newStack.length > MAX_VISIBLE) {
      const removed   = newStack.pop();
      const removedEl = cardRefs.current[removed];
      if (removedEl) {
        removedEl.style.transition = "opacity 0.22s ease";
        removedEl.style.opacity    = "0";
        setTimeout(() => { if (removedEl) removedEl.style.display = "none"; }, 240);
      }
    }
    stackRef.current = newStack;

    newStack.slice(1).forEach((cardIdx, i) => {
      const depth = i + 1;
      const card  = cardRefs.current[cardIdx];
      if (!card) return;
      const ty = -(depth * STACK_OFFSET);
      const sc = 1 - depth * STACK_SCALE;
      const op = Math.max(0.3, 1 - depth * 0.2);
      card.style.transition = `transform 0.42s cubic-bezier(0.16,1,0.3,1), opacity 0.32s ease`;
      card.style.transform  = `translate3d(0, ${ty}px, 0) scale(${sc})`;
      card.style.opacity    = String(op);
      card.style.zIndex     = String(MAX_VISIBLE + 1 - depth);
    });

    let rafStart = null;
    const fly = (ts) => {
      if (!rafStart) rafStart = ts;
      const raw = Math.min((ts - rafStart) / ENTER_DUR, 1);
      const py  = easeOutQuart(raw);
      const ps  = easeOutCubic(raw);
      const ty  = 100 * (1 - py);
      const sc  = 0.9 + 0.1 * ps;
      const op  = Math.min(raw * 4, 1);

      el.style.transform = `translate3d(0, ${ty}%, 0) scale(${sc})`;
      el.style.opacity   = String(op);

      if (raw < 1) {
        requestAnimationFrame(fly);
      } else {
        el.style.transform  = "translate3d(0, 0%, 0) scale(1)";
        el.style.opacity    = "1";
        el.style.transition = `transform 0.42s cubic-bezier(0.16,1,0.3,1), opacity 0.32s ease`;
        isAnim.current = false;
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(fly));
  }, []);

  // ── Start auto loop ───────────────────────────────────────────────────────
  const startStack = useCallback(() => {
    landNext();
    intervalRef.current = setInterval(landNext, CARD_INTERVAL);
  }, [landNext]);

  useEffect(() => () => clearInterval(intervalRef.current), []);

  // ── Heading letter builder — LARGE intro size, About.jsx color ─────────
  const buildHeadingLetters = (container, text) => {
    container.innerHTML = "";
    container.style.perspective = "800px";
    container.style.perspectiveOrigin = "50% 50%";
    // "Our Services" = 12 chars. At 5vw each char ≈ 60px on 1200px screen.
    // Use white-space:nowrap on container to guarantee one line, size by vw.
    container.style.whiteSpace = "nowrap";
    return Array.from(text).map((ch) => {
      const span = document.createElement("span");
      if (ch === " ") {
        span.style.cssText = `display:inline-block;width:0.3em;opacity:0;font-size:clamp(2rem,5vw,4.5rem);`;
        span.textContent   = "\u00A0";
      } else {
        span.style.cssText = `
          display:inline-block;
          font-family:'Syne',sans-serif;
          font-size:clamp(2rem,5vw,4.5rem);
          font-weight:800;letter-spacing:-0.04em;line-height:1.1;
          opacity:0;
          transform:translateY(70px) rotateX(-45deg);
          will-change:transform,opacity;
          backface-visibility:hidden;
          background:linear-gradient(180deg,#ffffff 0%,rgba(255,255,255,0.38) 100%);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        `;
        span.textContent = ch;
      }
      container.appendChild(span);
      return span;
    });
  };

  // ── Sub letter builder ────────────────────────────────────────────────────
  const buildSubLetters = (container, text) => {
    container.innerHTML = "";
    container.style.perspective = "500px";
    container.style.perspectiveOrigin = "50% 50%";
    const animated = [];
    Array.from(text).forEach((ch) => {
      if (ch === " ") {
        const gap = document.createElement("span");
        gap.style.cssText = "display:inline-block;width:0.38em;flex-shrink:0;";
        container.appendChild(gap);
        animated.push(null);
        return;
      }
      const wrap  = document.createElement("span");
      wrap.style.cssText = "position:relative;display:inline-block;";
      const ghost = document.createElement("span");
      ghost.style.cssText = "position:absolute;inset:0;opacity:0.14;color:rgba(78,205,196,0.5);";
      ghost.textContent   = ch;
      const live  = document.createElement("span");
      live.style.cssText  = `
        display:inline-block;opacity:0;
        transform:translateY(16px) rotateX(-30deg);
        will-change:transform,opacity;color:rgba(255,255,255,0.62);
        font-size:clamp(1rem,2vw,1.4rem);
        font-family:'Syne',sans-serif;
        backface-visibility:hidden;
      `;
      live.textContent = ch;
      wrap.appendChild(ghost);
      wrap.appendChild(live);
      container.appendChild(wrap);
      animated.push(live);
    });
    return animated.filter(Boolean);
  };

  // ── Phase 3: shrink heading, slide to top, reveal card stage ───────────
  const slideToTop = useCallback(() => {
    const outer   = outerRef.current;
    const section = sectionRef.current;
    const stage   = stageRef.current;
    if (!outer || !section || !stage) return;

    const isMobile  = window.innerWidth <= 640;
    const isTablet  = window.innerWidth <= 900 && window.innerWidth > 640;
    const headingEl = headingRef.current;

    // Step A: shrink heading spans to final small size (matches About.jsx)
    if (headingEl) {
      headingEl.style.whiteSpace = "normal"; // allow wrap once small
      const smallSize = isMobile ? "clamp(1.6rem,6.5vw,2.4rem)"
                      : isTablet ? "clamp(1.6rem,4vw,2.8rem)"
                      :            "clamp(1.8rem,4.5vw,4rem)";
      Array.from(headingEl.children).forEach((span) => {
        span.style.transition = "font-size 0.6s cubic-bezier(0.16,1,0.3,1), letter-spacing 0.6s cubic-bezier(0.16,1,0.3,1)";
        span.style.fontSize      = smallSize;
        span.style.letterSpacing = "-0.04em";
      });
    }

    // Step B: wait for font shrink, then slide up
    setTimeout(() => {
      const outerRect          = outer.getBoundingClientRect();
      const sectionRect        = section.getBoundingClientRect();
      const currentTopInOuter  = sectionRect.top - outerRect.top;
      const topGap             = isMobile ? 16 : 28;
      const targetTopInOuter   = NAVBAR_H + topGap;
      const delta              = currentTopInOuter - targetTopInOuter;

      section.style.transformOrigin = "top center";

      let start = null;
      const frame = (ts) => {
        if (!start) start = ts;
        const raw = Math.min((ts - start) / 780, 1);
        const p   = easeInOutQuad(raw);
        section.style.transform = `translateY(${-(delta * p)}px)`;
        if (raw < 1) {
          requestAnimationFrame(frame);
        } else {
          const sectionH  = section.getBoundingClientRect().height;
          const cardGap   = isMobile ? 36 : isTablet ? 32 : 48;

          // Lock heading to top — but NEVER shrink the outer container
          outer.style.justifyContent = "flex-start";
          outer.style.paddingTop     = `${targetTopInOuter}px`;
          outer.style.alignItems     = "center";
          outer.style.textAlign      = "center";
          // Keep minHeight at 100vh so the component never collapses
          outer.style.minHeight      = "100vh";
          section.style.transform    = "none";
          section.style.marginTop    = "0";

          // Gap between heading block and card stage
          stage.style.marginTop = `${cardGap}px`;

          // Reveal card
          stage.style.transition = "opacity 0.42s ease, transform 0.42s cubic-bezier(0.16,1,0.3,1)";
          stage.style.opacity    = "1";
          stage.style.transform  = "translateY(0)";
          setTimeout(startStack, 220);
        }
      };
      requestAnimationFrame(frame);
    }, 280);
  }, [startStack]);

  // ── Phase 2: subheading letters — faster stagger & duration ─────────────
  const revealSub = useCallback(() => {
    const subEl     = subRef.current;
    const subTextEl = subTextRef.current;
    if (!subEl || !subTextEl) return;

    // Fast wrapper fade-in: 280ms (was 400ms)
    let cs = null;
    const cf = (ts) => {
      if (!cs) cs = ts;
      const r = Math.min((ts - cs) / 280, 1);
      subEl.style.opacity   = String(r);
      subEl.style.transform = `translateY(${20 * (1 - r)}px)`;
      if (r < 1) requestAnimationFrame(cf);
    };
    setTimeout(() => requestAnimationFrame(cf), 50);

    // Letter stagger 10ms, duration 220ms — snappy without feeling rushed
    const letters = buildSubLetters(
      subTextEl,
      "Your Standards are High, So are Ours. Meet the team that turns your vision into reality."
    );
    letters.forEach((el, i) =>
      animEl(
        el,
        60 + i * 10,
        220,
        16,
        easeInOutQuad,
        i === letters.length - 1 ? slideToTop : undefined
      )
    );
  }, [slideToTop]);

  // ── Phase 1: section rises from below into exact visual center ───────────
  const runAnimation = useCallback(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    // Nudge section down by half the navbar height so flex justify-center
    // centers it in the *visible* area (below the sticky nav), not the full vh
    section.style.marginTop = `${NAVBAR_H / 2}px`;

    let s = null;
    const sf = (ts) => {
      if (!s) s = ts;
      const raw = Math.min((ts - s) / 500, 1);  // was 700ms → 500ms
      const p   = easeOutCubic(raw);
      section.style.transform = `translateY(${70 * (1 - p)}px)`;
      section.style.opacity   = String(Math.min(raw * 1.8, 1));
      if (raw < 1) {
        requestAnimationFrame(sf);
      } else {
        section.style.transform = "translateY(0)";
        section.style.opacity   = "1";
        // Letter stagger 28ms, duration 360ms
        const letters = buildHeadingLetters(heading, "Our Services");
        letters.forEach((el, i) =>
          animEl(
            el,
            60 + i * 28,
            360,
            60,
            easeOutBack,
            i === letters.length - 1 ? revealSub : undefined
          )
        );
      }
    };
    requestAnimationFrame(sf);
  }, [revealSub]);

  // ── IntersectionObserver ──────────────────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.style.opacity   = "0";
    section.style.transform = "translateY(70px)";

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            runAnimation();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, [runAnimation]);

  return (
    <div
     
      ref={outerRef}
      className="svc-outer"
      style={{
        width: "100%",
        minHeight: "100vh",
        // ── Pure black — matches Download.jsx's background: var(--black) / #000000 ──
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",   // JS flips this to flex-start after slide
        padding: "clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 3rem) clamp(2rem, 4vw, 3rem)",
        fontFamily: "'Syne', sans-serif",
        boxSizing: "border-box",
        overflow: "hidden",
        position: "relative",
        textAlign: "center",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;600&display=swap');

        /* ── Teal grid — mirrors Download.jsx .ad-bg-grid ─────────── */
        .svc-outer::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(8,63,63,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,63,63,0.07) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
          z-index: 0;
          font-family: 'Syne', sans-serif;
        }

        /* ── Radial glow — mirrors Download.jsx .ad-bg-radial ──────── */
        .svc-outer::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 55% at 50% 28%, rgba(8,63,63,0.22) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 15% 85%, rgba(8,63,63,0.14) 0%, transparent 60%);
          pointer-events: none;
          z-index: 0;
        }

        /* ── Film grain — mirrors Download.jsx .ad-grain ───────────── */
        .svc-grain {
          position: absolute;
          inset: 0;
          opacity: 0.30;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.05'/%3E%3C/svg%3E");
          background-size: 200px;
          pointer-events: none;
          z-index: 1;
        }

        /* ── Heading block ─────────────────────────────────────────── */
        .svc-heading-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
          transform-origin: top center;
          position: relative;
          z-index: 2;
          font-family: 'Syne', sans-serif;
          text-align: center;
          perspective: 800px;
          perspective-origin: 50% 50%;
          margin-bottom: 50px;
        }

        /* ── Card stage ────────────────────────────────────────────── */
        .ss-stage {
          position: relative;
          width: 100%;
          max-width: min(900px, calc(100vw - 3rem));
          height: 290px;
          margin-top: 0;
          margin-bottom: 0;
          margin-left: auto;
          margin-right: auto;
          opacity: 0;
          transform: translateY(40px);
          z-index: 2;
          box-sizing: border-box;
        }

        /* ── Card shell ────────────────────────────────────────────── */
        .ss-card {
          position: absolute;
          inset: 0;
          border-radius: 28px;
          overflow: hidden;
          background: linear-gradient(135deg, #071e1e 0%, #030f0f 42%, #000000 100%);
          border: 1px solid rgba(78,205,196,0.10);
          box-shadow:
            0 0 0 1px rgba(78,205,196,0.05),
            0 28px 72px rgba(0,0,0,0.80),
            0 8px 24px rgba(0,0,0,0.55),
            inset 0 1px 0 rgba(78,205,196,0.07);
          transform-origin: top center;
          backface-visibility: hidden;
          will-change: transform, opacity;
          display: none;
          flex-direction: row;
        }

        /* Left content */
        .ss-card-content {
          flex: 1 1 0;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 20px;
          padding: clamp(18px, 3.5vw, 44px);
          position: relative;
          z-index: 1;
        }

        /* Title+desc wrapper — centered block */
        .ss-card-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        /* Right photo */
        .ss-card-photo {
          flex: 0 0 42%;
          position: relative;
          overflow: hidden;
        }
        .ss-card-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: brightness(0.92) saturate(0.85);
        }
        .ss-card-photo::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, #000000 0%, rgba(0,0,0,0.32) 36%, transparent 100%);
          z-index: 1;
          pointer-events: none;
        }

        /* Tag pill */
        .ss-tag {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 99px;
          border: 1px solid rgba(78,205,196,0.26);
          background: rgba(4,18,18,0.70);
          color: #4ECDC4;
          align-self: flex-start;
          backdrop-filter: blur(4px);
        }

        /* Ghost number */
        .ss-num {
          position: absolute;
          right: 44%;
          bottom: -12px;
          font-size: clamp(70px, 11vw, 136px);
          font-weight: 800;
          font-family: 'Syne', sans-serif;
          line-height: 1;
          color: #4ECDC4;
          opacity: 0.04;
          letter-spacing: -0.05em;
          user-select: none;
          pointer-events: none;
        }

        /* Title */
        .ss-title {
          font-size: clamp(1.3rem, 2.8vw, 2.4rem);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -0.025em;
          margin: 0;
        }

        /* Description */
        .ss-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(0.75rem, 1.1vw, 0.9rem);
          font-weight: 300;
          line-height: 1.75;
          color: rgba(255,255,255,0.40);
          margin: 0;
          max-width: 30ch;
        }

        /* Dots */
        .ss-dots { display: flex; gap: 6px; align-items: center; }
        .ss-dot {
          height: 4px;
          border-radius: 3px;
          background: rgba(78,205,196,0.17);
          transition: width 0.3s ease, background 0.3s ease;
          width: 4px;
        }
        .ss-dot.active {
          background: #4ECDC4;
          width: 20px;
          box-shadow: 0 0 7px rgba(78,205,196,0.42);
        }

        /* Icon */
        .ss-icon {
          font-size: 19px;
          color: #4ECDC4;
          line-height: 1;
          filter: drop-shadow(0 0 5px rgba(78,205,196,0.32));
        }

        /* ─── Large desktop (1200px+) ──────────────────────────────── */
        @media (min-width: 1200px) {
          .ss-stage        { max-width: 980px; height: 330px; }
          .ss-card-content { padding: 48px 52px; }
          .ss-title        { font-size: 2.6rem; }
          .ss-desc         { font-size: 0.95rem; max-width: 32ch; }
        }

        /* ─── Standard desktop (901px–1199px) ────────────────────── */
        @media (max-width: 1199px) and (min-width: 901px) {
          .ss-stage        { height: 275px; max-width: calc(100vw - 4rem); }
          .ss-card-photo   { flex: 0 0 40%; }
          .ss-card-content { padding: clamp(20px, 3.5vw, 40px); }
          .ss-title        { font-size: clamp(1.3rem, 2.6vw, 2.1rem); }
          .ss-desc         { font-size: clamp(0.75rem, 1.1vw, 0.88rem); max-width: 28ch; }
        }

        /* ─── Tablet portrait (641px–900px) ───────────────────────── */
        @media (max-width: 900px) and (min-width: 641px) {
          .ss-stage        { height: 265px; max-width: calc(100vw - 3rem); }
          .ss-card-photo   { flex: 0 0 38%; }
          .ss-card-content { padding: clamp(18px, 3vw, 32px); gap: 14px; }
          .ss-title        { font-size: clamp(1.1rem, 2.8vw, 1.85rem); }
          .ss-desc         { font-size: clamp(0.72rem, 1.3vw, 0.84rem); max-width: 26ch; }
        }

        /* ─── Mobile (≤640px) ─────────────────────────────────────── */
        @media (max-width: 640px) {
          .svc-heading-block p {
            white-space: normal !important;
            flex-wrap: wrap !important;
            font-size: clamp(0.78rem, 3.2vw, 0.92rem) !important;
            letter-spacing: 0.01em !important;
            text-align: center !important;
            padding: 0 1rem !important;
            line-height: 1.65 !important;
          }
          .ss-stage {
            height: 370px;
            max-width: calc(100vw - 2rem);
          }
          .ss-card {
            flex-direction: column;
            border-radius: 22px;
          }
          .ss-card-photo {
            flex: 0 0 50%;
            order: -1;
            width: 100%;
            border-radius: 0;
          }
          .ss-card-photo img {
            filter: brightness(0.90) saturate(0.82);
          }
          .ss-card-photo::before {
            background: linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.06) 50%, rgba(0,0,0,0.58) 100%);
          }
          .ss-card-content {
            flex: 1 1 0;
            padding: 14px 18px 16px;
            gap: 8px;
            justify-content: space-between;
          }
          .ss-card-body { gap: 6px; }
          .ss-title {
            font-size: clamp(1.05rem, 4.2vw, 1.4rem);
            letter-spacing: -0.015em;
          }
          .ss-desc {
            font-size: 0.78rem;
            max-width: 100%;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            color: rgba(255,255,255,0.52);
            line-height: 1.6;
          }
          .ss-tag   { font-size: 9px; padding: 4px 11px; }
          .ss-icon  { font-size: 15px; }
          .ss-num   { right: auto; left: 50%; transform: translateX(-50%); bottom: -6px; font-size: 60px; }
          .ss-dots  { gap: 5px; }
        }

        /* ─── Small mobile (≤420px) ───────────────────────────────── */
        @media (max-width: 420px) {
          .ss-stage        { height: 340px; max-width: calc(100vw - 1.5rem); }
          .ss-card-photo   { flex: 0 0 52%; }
          .ss-card-content { padding: 10px 14px 13px; gap: 6px; }
          .ss-title        { font-size: clamp(1rem, 4.8vw, 1.3rem); }
          .ss-num          { font-size: 48px; }
        }

        /* ─── Very small (≤340px) ─────────────────────────────────── */
        @media (max-width: 340px) {
          .ss-stage      { height: 305px; }
          .ss-card-photo { flex: 0 0 48%; }
          .ss-title      { font-size: 1rem; }
        }

        /* ─── Scrollbar ───────────────────────────────────────────── */
        ::-webkit-scrollbar       { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #083F3F; border-radius: 2px; }
      `}</style>

      {/* Film grain layer */}
      <div className="svc-grain" />

      {/* ── Heading + subheading — starts centered, slides to top ── */}
      <div ref={sectionRef} className="svc-heading-block">
        <h1
          ref={headingRef}
          style={{
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            justifyContent: "center",
            width: "100%",
            textAlign: "center",
            margin: "0 auto",
            padding: 0,
            marginBottom: "1rem",
            letterSpacing: "-0.04em",
            fontSize: "clamp(2rem,5vw,4.5rem)",
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            lineHeight: 1.1,
          }}
        />
        <div
          ref={subRef}
          style={{
            width: "100%",
            maxWidth: "52rem",
            textAlign: "center",
            opacity: 0,
            transform: "translateY(20px)",
            margin: "0 auto",
          }}
        >
          <p
            ref={subTextRef}
            style={{
              display: "flex",
              flexWrap: "wrap",
              whiteSpace: "normal",
              justifyContent: "center",
              margin: 0,
              padding: "0 0.5rem",
              fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)",
              fontWeight: 400,
              lineHeight: 1.65,
              letterSpacing: "0.02em",
              textAlign: "center",
              color: "rgba(255,255,255,0.55)",
            }}
          />
        </div>
      </div>

      {/* ── Card stack stage ── */}
      <div ref={stageRef} className="ss-stage">
        {CARDS.map((card, i) => (
          <div
            key={card.title}
            ref={(el) => (cardRefs.current[i] = el)}
            className="ss-card"
          >
            {/* Left: text */}
            <div className="ss-card-content">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="ss-icon">{card.icon}</span>
                <span className="ss-tag">{card.tag}</span>
              </div>
              <div className="ss-card-body">
                <h2 className="ss-title">{card.title}</h2>
                <p className="ss-desc">{card.description}</p>
              </div>
              <div className="ss-dots">
                {CARDS.map((_, di) => (
                  <div key={di} className={`ss-dot${di === i ? " active" : ""}`} />
                ))}
              </div>
            </div>

            {/* Ghost number */}
            <span className="ss-num">{card.num}</span>

            {/* Right: photo */}
            <div className="ss-card-photo">
              <img src={card.image} alt={card.title} loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}