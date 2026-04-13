import React, { useEffect, useRef, useState } from "react";
import Photo1 from "../../../assets/screen2.png";
import Photo2 from "../../../assets/screen4.png";
import Photo3 from "../../../assets/screen3.png";

/* ─────────────────────────────────────────
   Fixed Header
───────────────────────────────────────── */
export const Header = () => {
  const [active, setActive] = useState("Home");

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { label: "Home",     id: "home"     },
    { label: "Feature",  id: "feature"  },
    { label: "Contact",  id: "contact"  },
    { label: "Download", id: "download" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap');
        .fh-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 9999;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; height: 72px;
          background: rgba(0,0,0,0.72);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-bottom: 1px solid rgba(8,63,63,0.18);
        }
        .fh-logo {
          width: 44px; height: 44px;
          background: rgba(8,63,63,0.25); border: 1px solid rgba(8,63,63,0.45);
          border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .fh-logo svg { width: 22px; height: 22px; }
        .fh-nav {
          display: flex; align-items: center;
          background: rgba(8,63,63,0.14); border: 1px solid rgba(8,63,63,0.35);
          border-radius: 999px; padding: 5px 6px; gap: 2px;
        }
        .fh-nav-btn {
          font-family: 'Jost', sans-serif; font-size: 13.5px; font-weight: 400;
          letter-spacing: 0.01em; color: rgba(200,230,225,0.62);
          background: none; border: none; padding: 7px 22px; border-radius: 999px;
          cursor: pointer; transition: color 0.22s ease, background 0.22s ease;
        }
        .fh-nav-btn:hover { color: rgba(220,245,240,0.85); }
        .fh-nav-btn.fh-active {
          background: rgba(8,63,63,0.55); color: #e8f5f2; font-weight: 500;
          box-shadow: inset 0 0 0 1px rgba(15,107,107,0.35);
        }
        .fh-cta {
          font-family: 'Jost', sans-serif; font-size: 13.5px; font-weight: 500;
          letter-spacing: 0.01em; color: rgba(220,245,240,0.88);
          background: rgba(8,63,63,0.2); border: 1px solid rgba(15,107,107,0.4);
          border-radius: 999px; padding: 9px 24px; cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          transition: background 0.25s ease, box-shadow 0.25s ease; white-space: nowrap;
        }
        .fh-cta:hover { background: rgba(8,63,63,0.38); box-shadow: 0 0 20px rgba(8,63,63,0.4); }
        .fh-cta-icon { font-size: 15px; }
        @media (max-width: 640px) { .fh-nav { display: none; } .fh-root { padding: 0 20px; } }
      `}</style>
      <header className="fh-root">
        <div className="fh-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="rgba(15,107,107,0.9)" strokeWidth="1.6">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </div>
        <nav className="fh-nav">
          {navItems.map(({ label, id }) => (
            <button key={label} className={`fh-nav-btn ${active === label ? "fh-active" : ""}`}
              onClick={() => { setActive(label); scrollTo(id); }}>
              {label}
            </button>
          ))}
        </nav>
        <button className="fh-cta" onClick={() => { setActive("Download"); scrollTo("download"); }}>
          <span className="fh-cta-icon">☎</span>
          Get the App
        </button>
      </header>
    </>
  );
};

/* ─────────────────────────────────────────
   Download Section
───────────────────────────────────────── */
const Download = () => {
  const sectionRef  = useRef(null);
  const [inView, setInView]     = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouse = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width)  * 100,
        y: ((e.clientY - rect.top)  / rect.height) * 100,
      });
    };
    const el = sectionRef.current;
    if (el) el.addEventListener("mousemove", handleMouse);
    return () => el && el.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&family=Syne:wght@700;800;900&display=swap');

        :root {
          --teal: #083F3F;
          --teal-mid: #0d5454;
          --teal-bright: #0f6b6b;
          --black: #000000;
        }

        /* ════════════════════════════════
           SECTION — exactly one viewport
        ════════════════════════════════ */
        .ad-section {
          font-family: 'Jost', sans-serif;
          background: var(--black);
          position: relative;
          overflow: hidden;
          width: 100%;
          height: 100vh;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          scroll-margin-top: 72px;
        }

        /* Background layers */
        .ad-bg-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(8,63,63,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,63,63,0.07) 1px, transparent 1px);
          background-size: 64px 64px; pointer-events: none;
        }
        .ad-bg-radial {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 70% 60% at 70% 50%, rgba(8,63,63,0.28) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 10% 80%, rgba(8,63,63,0.18) 0%, transparent 60%);
          pointer-events: none;
        }
        .ad-mouse-glow {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(8,63,63,0.14) 0%, transparent 65%);
          pointer-events: none;
          transition: left 0.9s cubic-bezier(0.25,0.46,0.45,0.94), top 0.9s cubic-bezier(0.25,0.46,0.45,0.94);
          transform: translate(-50%,-50%);
        }
        .ad-grain {
          position: absolute; inset: 0; opacity: 0.35;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.05'/%3E%3C/svg%3E");
          background-size: 200px; pointer-events: none; z-index: 1;
        }
        .ad-bottom-line {
          position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(8,63,63,0.5) 30%, rgba(8,63,63,0.5) 70%, transparent);
        }

        /* Container */
        .ad-container {
          width: 100%; max-width: 1440px;
          padding: 0 60px;
          position: relative; z-index: 2;
        }

        /* Two-column grid */
        .ad-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 48px;
          align-items: center;
        }

        /* Left column */
        .copy-col {
          display: flex; flex-direction: column;
          align-items: flex-start; justify-content: center; gap: 0;
          height: 100%;
        }

        .ad-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(3rem, 4.3vw, 5.5rem);
          font-weight: 800; line-height: 1.0; letter-spacing: -0.03em;
          margin: 0 0 24px;
          background: linear-gradient(180deg,
            rgba(255,255,255,0.96) 0%,
            rgba(200,215,210,0.86) 35%,
            rgba(140,165,160,0.76) 65%,
            rgba(90,120,115,0.66) 100%
          );
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 4px 24px rgba(0,0,0,0.5));
        }

        .ad-sub {
          font-family: 'Jost', sans-serif; font-size: 1.2rem; line-height: 1.85;
          color: rgba(155,192,187,0.72); max-width: 420px; font-weight: 500;
          letter-spacing: 0.015em; margin: 0 0 40px; text-align: left;
        }

        .dl-buttons {
          display: flex; flex-wrap: wrap; gap: 1rem;
          justify-content: flex-start; pointer-events: auto;
        }

        /* Appear animations */
        .appear {
          opacity: 0; transform: translateY(28px);
          transition: opacity 0.85s cubic-bezier(0.25,0.46,0.45,0.94),
                      transform 0.85s cubic-bezier(0.25,0.46,0.45,0.94);
        }
        .appear.in { opacity: 1; transform: translateY(0); }
        .d1 { transition-delay: 100ms; }
        .d2 { transition-delay: 220ms; }
        .d3 { transition-delay: 340ms; }

        /* ════════════════════════════════
           RIGHT — Phone cluster
        ════════════════════════════════ */
        .phones-col {
          position: relative;
          height: 560px;
          display: flex; align-items: center; justify-content: center;
        }

        .phones-halo {
          position: absolute; width: 480px; height: 480px; border-radius: 50%;
          top: 50%; left: 50%; transform: translate(-50%,-50%);
          background: radial-gradient(circle, rgba(8,63,63,0.25) 0%, transparent 68%);
          pointer-events: none;
        }
        .phones-ring {
          position: absolute; width: 380px; height: 380px;
          border-radius: 50%; border: 1px solid rgba(8,63,63,0.22);
          top: 50%; left: 50%; transform: translate(-50%,-50%);
          animation: ring-pulse 4s ease-in-out infinite; pointer-events: none;
        }
        @keyframes ring-pulse {
          0%,100% { transform: translate(-50%,-50%) scale(1); opacity: 0.55; }
          50%      { transform: translate(-50%,-50%) scale(1.08); opacity: 0.18; }
        }

        /* Phone card */
        .phone-card {
          position: absolute;
          width: 180px;
          border-radius: 3rem; overflow: visible;
          transition: transform 0.5s cubic-bezier(0.34,1.4,0.64,1), box-shadow 0.4s ease;
        }


        /* Hero-style bezel */
        .phone-bezel {
          width: 100%;
          border-radius: 3rem;
          background-color: #111;
          box-shadow:
            inset 0 0 0 2px #52525b,
            inset 0 0 0 7px #000,
            0 40px 80px -15px rgba(0,0,0,0.92),
            0 15px 25px -5px rgba(0,0,0,0.72),
            0 0 60px rgba(8,63,63,0.22);
          position: relative;
          aspect-ratio: 280 / 580;
        }

        /* Dynamic Island */
        .phone-island {
          position: absolute;
          top: calc(7px + 5px);
          left: 50%; transform: translateX(-50%);
          width: 100px; height: 28px;
          background: #000; border-radius: 999px;
          z-index: 50;
          display: flex; align-items: center; justify-content: flex-end;
          padding-right: 12px;
          box-shadow: inset 0 -1px 2px rgba(255,255,255,0.08);
        }
        .phone-island::after {
          content: '';
          width: 6px; height: 6px; border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px rgba(34,197,94,0.8);
        }

        /* Screen — inset 7px like Hero */
        .phone-screen {
          position: absolute; inset: 7px;
          border-radius: 2.5rem; overflow: hidden;
          background: #020f0f;
          box-shadow: inset 0 0 15px rgba(0,0,0,1);
        }

        /* Glare overlay */
        .phone-screen::after {
          content: '';
          position: absolute; inset: 0; z-index: 40; pointer-events: none;
          background: linear-gradient(110deg, rgba(255,255,255,0.075) 0%, transparent 45%);
          border-radius: 2.5rem;
        }

        /* Hardware buttons — left (Hero ch-hw style) */
        .phone-btn-l1 {
          position: absolute; left: -3px; top: 120px;
          width: 3px; height: 25px; border-radius: 2px 0 0 2px;
          background: linear-gradient(90deg, #404040 0%, #171717 100%);
          box-shadow: -2px 0 5px rgba(0,0,0,0.8),
            inset -1px 0 1px rgba(255,255,255,0.14),
            inset 1px 0 2px rgba(0,0,0,0.8);
        }
        .phone-btn-l2 {
          position: absolute; left: -3px; top: 160px;
          width: 3px; height: 45px; border-radius: 2px 0 0 2px;
          background: linear-gradient(90deg, #404040 0%, #171717 100%);
          box-shadow: -2px 0 5px rgba(0,0,0,0.8),
            inset -1px 0 1px rgba(255,255,255,0.14),
            inset 1px 0 2px rgba(0,0,0,0.8);
        }
        .phone-btn-l3 {
          position: absolute; left: -3px; top: 220px;
          width: 3px; height: 45px; border-radius: 2px 0 0 2px;
          background: linear-gradient(90deg, #404040 0%, #171717 100%);
          box-shadow: -2px 0 5px rgba(0,0,0,0.8),
            inset -1px 0 1px rgba(255,255,255,0.14),
            inset 1px 0 2px rgba(0,0,0,0.8);
        }
        /* Right power button — Hero ch-hw-r style */
        .phone-btn-r {
          position: absolute; right: -3px; top: 170px;
          width: 3px; height: 70px; border-radius: 0 2px 2px 0;
          background: linear-gradient(270deg, #404040 0%, #171717 100%);
          box-shadow: 2px 0 5px rgba(0,0,0,0.8),
            inset 1px 0 1px rgba(255,255,255,0.14),
            inset -1px 0 2px rgba(0,0,0,0.8);
        }

        /* Screen image */
        .mv-photo {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; object-position: top; z-index: 0;
          display: block;
        }
        .mv-overlay { display: none; }
        .mv-orb     { display: none; }
        .mv-teal-edge { display: none; }

        /* Phone positions + animations */
        .ph-appear {
          opacity: 0;
          transition: opacity 1s ease, transform 1s cubic-bezier(0.34,1.4,0.64,1);
        }
        .ph-appear.in { opacity: 1; }

        /* LEFT — anchored top, gentle vertical bob only */
        @keyframes fl-left {
          0%,100% { transform: rotate(-10deg) translateX(-170px) translateY(36px); }
          50%      { transform: rotate(-10deg) translateX(-170px) translateY(24px); }
        }
        /* CENTER — full float */
        @keyframes fl-center {
          0%,100% { transform: rotate(0deg) translateY(-32px); }
          50%      { transform: rotate(0deg) translateY(-48px); }
        }
        /* RIGHT — anchored top, gentle vertical bob only */
        @keyframes fl-right {
          0%,100% { transform: rotate(10deg) translateX(170px) translateY(30px); }
          50%      { transform: rotate(10deg) translateX(170px) translateY(18px); }
        }

        .ph-left  { transform: rotate(-10deg) translateX(-170px) translateY(36px); transition-delay: 200ms; }
        .ph-center{ transform: rotate(0deg)   translateY(-32px);                   transition-delay: 350ms; width: 220px; }
        .ph-right { transform: rotate(10deg)  translateX(170px)  translateY(30px); transition-delay: 500ms; }

        .ph-left.ph-appear.in  { animation: fl-left   5.5s ease-in-out 0.2s infinite; z-index: 3; }
        .ph-center.ph-appear.in{ animation: fl-center  6.5s ease-in-out 0.8s infinite; z-index: 5; width: 220px; }
        .ph-right.ph-appear.in { animation: fl-right   5s   ease-in-out 0.5s infinite; z-index: 3; }

        /* Divider */
        .ad-divider {
          position: absolute; left: 50%; top: 10%; height: 80%; width: 1px;
          background: linear-gradient(to bottom, transparent, rgba(8,63,63,0.35) 30%, rgba(8,63,63,0.35) 70%, transparent);
          display: none;
        }
        @media (min-width: 901px) { .ad-divider { display: block; } }

        /* Mobile */
        @media (max-width: 900px) {
          .ad-section { height: auto; min-height: 100vh; }
          .ad-container { padding: 80px 28px; }
          .ad-grid { grid-template-columns: 1fr; gap: 56px; }
          .phones-col { order: -1; height: 440px; }
          .phones-halo { width: 300px; height: 300px; }
          .phones-ring { width: 240px; height: 240px; }
          .phone-card { width: 120px; border-radius: 2rem; }
          .phone-bezel { border-radius: 2rem; }
          .phone-screen { border-radius: 1.6rem; }
          .phone-island { width: 60px; height: 20px; top: calc(5px + 3px); }

          .copy-col {
            align-items: center;
          }
          .ad-heading {
            text-align: center;
          }
          .ad-sub {
            text-align: center;
          }
          .dl-buttons {
            justify-content: center;
          }

          @keyframes fl-left {
            0%,100% { transform: rotate(-10deg) translateX(-112px) translateY(26px); }
            50%      { transform: rotate(-10deg) translateX(-112px) translateY(16px); }
          }
          @keyframes fl-center {
            0%,100% { transform: rotate(0deg) translateY(-18px); }
            50%      { transform: rotate(0deg) translateY(-30px); }
          }
          @keyframes fl-right {
            0%,100% { transform: rotate(10deg) translateX(112px) translateY(22px); }
            50%      { transform: rotate(10deg) translateX(112px) translateY(12px); }
          }
          .ph-left  { transform: rotate(-10deg) translateX(-112px) translateY(26px); }
          .ph-center{ transform: rotate(0deg) translateY(-18px); width: 148px; }
          .ph-right { transform: rotate(10deg)  translateX(112px)  translateY(22px); }
          .ph-center.ph-appear.in { width: 148px; }
        }
      `}</style>

      <section id="download" ref={sectionRef} className="ad-section">
        <div className="ad-bg-grid" />
        <div className="ad-bg-radial" />
        <div className="ad-grain" />
        <div className="ad-mouse-glow" style={{ left:`${mousePos.x}%`, top:`${mousePos.y}%` }} />
        <div className="ad-bottom-line" />

        <div className="ad-container">
          <div className="ad-divider" />

          <div className="ad-grid">

            {/* ── LEFT: Copy ── */}
            <div className="copy-col">
              <div className={`appear d1 ${inView ? 'in' : ''}`}>
                <h2 className="ad-heading">Great Style<br />Shouldn't Wait.</h2>
              </div>

              <div className={`appear d2 ${inView ? 'in' : ''}`}>
                <p className="ad-sub">
                  Step into a new era of grooming with Felbo—where exclusive offers, elite stylists, and effortless booking come together for a truly elevated experience.
                </p>
              </div>

              <div className={`appear d3 ${inView ? 'in' : ''}`}>
                <div className="dl-buttons">
                  <button className="ch-btn-a">
                    <svg width="28" height="28" fill="currentColor" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                    <div style={{textAlign:"left"}}>
                      <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(15,23,42,0.5)",lineHeight:1,marginBottom:3}}>Download on the</div>
                      <div style={{fontSize:"1.15rem",fontWeight:700,lineHeight:1,letterSpacing:"-0.02em"}}>App Store</div>
                    </div>
                  </button>
                  <button className="ch-btn-g">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 512 512"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/></svg>
                    <div style={{textAlign:"left"}}>
                      <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(200,210,255,0.45)",lineHeight:1,marginBottom:3}}>Get it on</div>
                      <div style={{fontSize:"1.15rem",fontWeight:700,lineHeight:1,letterSpacing:"-0.02em"}}>Google Play</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Phone Mockups ── */}
            <div className="phones-col">
              <div className="phones-halo" />
              <div className="phones-ring" />

              {/* Phone 1 – LEFT */}
              <div className={`phone-card ph-appear ph-left ${inView ? 'in' : ''}`}>
                <div className="phone-bezel">
                  <div className="phone-btn-l1" aria-hidden />
                  <div className="phone-btn-l2" aria-hidden />
                  <div className="phone-btn-l3" aria-hidden />
                  <div className="phone-btn-r"  aria-hidden />
                  <div className="phone-island" />
                  <div className="phone-screen">
                    <div className="mv-orb" />
                    <img src={Photo1} alt="" className="mv-photo" />
                    <div className="mv-overlay" />
                    <div className="mv-teal-edge mv-teal-edge-left" />
                  </div>
                </div>
              </div>

              {/* Phone 2 – CENTER */}
              <div className={`phone-card ph-appear ph-center ${inView ? 'in' : ''}`}>
                <div className="phone-bezel">
                  <div className="phone-btn-l1" aria-hidden />
                  <div className="phone-btn-l2" aria-hidden />
                  <div className="phone-btn-l3" aria-hidden />
                  <div className="phone-btn-r"  aria-hidden />
                  <div className="phone-island" />
                  <div className="phone-screen">
                    <div className="mv-orb" />
                    <img src={Photo2} alt="" className="mv-photo" />
                    <div className="mv-overlay" />
                    <div className="mv-teal-edge mv-teal-edge-center" />
                  </div>
                </div>
              </div>

              {/* Phone 3 – RIGHT */}
              <div className={`phone-card ph-appear ph-right ${inView ? 'in' : ''}`}>
                <div className="phone-bezel">
                  <div className="phone-btn-l1" aria-hidden />
                  <div className="phone-btn-l2" aria-hidden />
                  <div className="phone-btn-l3" aria-hidden />
                  <div className="phone-btn-r"  aria-hidden />
                  <div className="phone-island" />
                  <div className="phone-screen">
                    <div className="mv-orb" />
                    <img src={Photo3} alt="" className="mv-photo" />
                    <div className="mv-overlay" />
                    <div className="mv-teal-edge mv-teal-edge-right" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Download;