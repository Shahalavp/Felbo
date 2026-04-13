"use client";
import Logo from '../../../assets/logo.png'
import screen1 from '../../../assets/screen1.png'

import { useEffect, useRef, useState } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@300;400;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .ch-root { font-family: 'DM Sans', sans-serif; -webkit-font-smoothing: antialiased; }

  /* film grain */
  .ch-grain {
    position: absolute; inset: 0; pointer-events: none; z-index: 60;
    opacity: 0.045; mix-blend-mode: overlay;
    background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%25" height="100%25" filter="url(%23n)"/></svg>');
  }

  /* dot grid bg */
  .ch-grid {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-size: 60px 60px;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px);
    mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  /* tagline 1 */
  .ch-tag1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.5rem, 6.5vw, 6.5rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.05;
    color: #fff;
    text-shadow: 0 10px 40px rgba(255,255,255,0.15), 0 2px 4px rgba(255,255,255,0.08);
  }

  /* tagline 2 */
  .ch-tag2 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.5rem, 6.5vw, 6.5rem);
    font-weight: 800;
    letter-spacing: -0.045em;
    line-height: 1.05;
    background: linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.35) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; transform: translateZ(0);
  }

  /* brand on card */
  .ch-brand {
    font-family: 'Syne', sans-serif;
    font-weight: 900; text-transform: uppercase;
    letter-spacing: -0.04em; line-height: 1;
    font-size: clamp(3rem, 7vw, 7.5rem);
    background: linear-gradient(180deg, #ffffff 0%, #71717a 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; transform: translateZ(0);
    filter: drop-shadow(0 14px 28px rgba(0,0,0,0.9)) drop-shadow(0 4px 8px rgba(0,0,0,0.7));
  }

  /* cta heading */
  .ch-cta-h {
    font-family: 'Syne', sans-serif;
    font-weight: 750; letter-spacing: -0.02em;
    font-size: clamp(4rem, 4vw, 5rem);
    background: linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.35) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; transform: translateZ(0);
    margin-bottom: 1.25rem;
  }

  /* deep blue card */
  .ch-card {
    background: linear-gradient(145deg, #083F3F 0%, #000000 100%);
    box-shadow:
      0 40px 100px -20px rgba(0,0,0,0.92),
      0 20px 40px -20px rgba(0,0,0,0.82),
      inset 0 1px 2px rgba(255,255,255,0.18),
      inset 0 -2px 4px rgba(0,0,0,0.8);
    border: 1px solid rgba(255,255,255,0.04);
  }

  /* mouse sheen */
  .ch-sheen {
    position: absolute; inset: 0; border-radius: inherit;
    pointer-events: none; z-index: 2;
    background: radial-gradient(700px circle at var(--mx,50%) var(--my,50%),
      rgba(255,255,255,0.055) 0%, transparent 40%);
    mix-blend-mode: screen;
  }

  /* iphone bezel */
  .ch-bezel {
    background-color: #111;
    box-shadow:
      inset 0 0 0 2px #52525b,
      inset 0 0 0 7px #000,
      0 40px 80px -15px rgba(0,0,0,0.92),
      0 15px 25px -5px rgba(0,0,0,0.72);
  }

  /* hw button */
  .ch-hw {
    position: absolute;
    background: linear-gradient(90deg, #404040 0%, #171717 100%);
    box-shadow: -2px 0 5px rgba(0,0,0,0.8),
      inset -1px 0 1px rgba(255,255,255,0.14),
      inset  1px 0 2px rgba(0,0,0,0.8);
  }
  .ch-hw-r {
    position: absolute;
    background: linear-gradient(270deg, #404040 0%, #171717 100%);
    box-shadow: 2px 0 5px rgba(0,0,0,0.8),
      inset 1px 0 1px rgba(255,255,255,0.14),
      inset -1px 0 2px rgba(0,0,0,0.8);
  }

  /* screen glare */
  .ch-glare {
    position: absolute; inset: 0; z-index: 40; pointer-events: none;
    background: linear-gradient(110deg, rgba(255,255,255,0.075) 0%, transparent 45%);
  }

  /* widget depth */
  .ch-widget {
    background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
    box-shadow:
      0 8px 20px rgba(0,0,0,0.32),
      inset 0 1px 1px rgba(255,255,255,0.055),
      inset 0 -1px 1px rgba(0,0,0,0.5);
    border: 1px solid rgba(255,255,255,0.035);
    border-radius: 16px;
    display: flex; align-items: center;
    padding: 10px 12px; gap: 12px;
  }

  /* glass badge */
  .ch-badge {
    background: linear-gradient(135deg, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.01) 100%);
    backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
    box-shadow:
      0 0 0 1px rgba(255,255,255,0.1),
      0 22px 44px -10px rgba(0,0,0,0.82),
      inset 0 1px 1px rgba(255,255,255,0.18),
      inset 0 -1px 1px rgba(0,0,0,0.5);
    border-radius: 16px;
  }

  /* tactile buttons */
  .ch-btn-a {
    font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; gap: 19px;
    padding: 14px 28px; border-radius: 20px;
    cursor: pointer; border: none;
    background: linear-gradient(180deg, #fff 0%, #f1f5f9 100%);
    color: #0f172a;
    box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.1),
      0 12px 24px -4px rgba(0,0,0,0.3),
      inset 0 1px 1px #fff, inset 0 -3px 6px rgba(0,0,0,0.06);
    transition: all 0.4s cubic-bezier(0.25,1,0.5,1);
  }
  .ch-btn-a:hover { transform: translateY(-3px); box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 6px 12px -2px rgba(0,0,0,0.15), 0 20px 32px -6px rgba(0,0,0,0.4), inset 0 1px 1px #fff, inset 0 -3px 6px rgba(0,0,0,0.06); }
  .ch-btn-a:active { transform: translateY(1px); background: linear-gradient(180deg,#f1f5f9 0%,#e2e8f0 100%); }

  .ch-btn-g {
    font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; gap: 19px;
    padding: 14px 28px; border-radius: 20px;
    cursor: pointer; border: none;
    background: linear-gradient(180deg, #083F3F 0%, #041f1f 100%);
    color: #fff;
    box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 2px 4px rgba(0,0,0,0.6),
      0 12px 24px -4px rgba(0,0,0,0.9),
      inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -3px 6px rgba(0,0,0,0.8);
    transition: all 0.4s cubic-bezier(0.25,1,0.5,1);
  }
  .ch-btn-g:hover { transform: translateY(-3px); background: linear-gradient(180deg, #0d5555 0%, #083F3F 100%); }
  .ch-btn-g:active { transform: translateY(1px); background: #041f1f; }

  @keyframes ch-dot { 0%,100%{opacity:1} 50%{opacity:0.3} }
  .ch-dot { animation: ch-dot 2s ease-in-out infinite; }

  /* ═══════════════════════════════════════════════════
     GLOBAL PREMIUM BACKGROUND — covers entire hero
     (tagline section, card section, CTA section, header)
  ═══════════════════════════════════════════════════ */

  /* ── PREMIUM BACKGROUND ANIMATION ── */

  /* Orb 1: large slow breathe — center-right anchor */
  @keyframes ch-orb-1 {
    0%,100% { transform: translate(-50%,-50%) scale(1)    translateX(0px)   translateY(0px);   opacity: 0.55; }
    35%     { transform: translate(-50%,-50%) scale(1.08) translateX(30px)  translateY(-18px); opacity: 0.65; }
    70%     { transform: translate(-50%,-50%) scale(0.94) translateX(-20px) translateY(14px);  opacity: 0.48; }
  }

  /* Orb 2: medium slow drift — top-left anchor */
  @keyframes ch-orb-2 {
    0%,100% { transform: translate(-50%,-50%) scale(1)    translateX(0px)   translateY(0px);  opacity: 0.42; }
    40%     { transform: translate(-50%,-50%) scale(1.12) translateX(-25px) translateY(22px); opacity: 0.55; }
    75%     { transform: translate(-50%,-50%) scale(0.9)  translateX(18px)  translateY(-10px);opacity: 0.36; }
  }

  /* Orb 3: accent glow — bottom-center anchor, faster */
  @keyframes ch-orb-3 {
    0%,100% { transform: translate(-50%,-50%) scale(1)    translateX(0px)  translateY(0px);  opacity: 0.3; }
    50%     { transform: translate(-50%,-50%) scale(1.15) translateX(12px) translateY(-30px);opacity: 0.45; }
  }

  /* Central radial beam — subtle pulse */
  @keyframes ch-beam-pulse {
    0%,100% { opacity: 0.12; transform: translate(-50%,-50%) scale(1); }
    50%     { opacity: 0.22; transform: translate(-50%,-50%) scale(1.06); }
  }

  /* Grid slow drift — diagonal */
  @keyframes ch-grid-drift {
    0%   { background-position: 0px 0px; }
    100% { background-position: 60px 60px; }
  }

  /* Horizon line shimmer — single sweep, long pause */
  @keyframes ch-shimmer {
    0%,72%  { transform: translateX(-140%) skewX(-10deg); opacity: 0; }
    74%     { opacity: 1; }
    96%     { opacity: 0.8; }
    100%    { transform: translateX(220%)  skewX(-10deg); opacity: 0; }
  }

  /* Subtle dot twinkle */
  @keyframes ch-twinkle {
    0%,100% { opacity: 0; transform: scale(0.5); }
    50%     { opacity: 1;  transform: scale(1); }
  }

  /* ── Global bg container ── */
  .ch-global-bg {
    position: absolute; inset: 0; z-index: 1; pointer-events: none; overflow: hidden;
  }

  /* Central beam — thin conic radial from top-center */
  .ch-global-beam {
    position: absolute;
    top: 50%; left: 50%;
    width: 140vw; height: 140vh;
    background: conic-gradient(
      from 260deg at 50% 0%,
      transparent 0deg,
      rgba(0,210,180,0.06) 12deg,
      transparent 24deg
    );
    transform: translate(-50%, -50%);
    animation: ch-beam-pulse 8s ease-in-out infinite;
    pointer-events: none;
  }

  /* Orb 1 — large warm teal, center-right */
  .ch-global-aurora-1 {
    position: absolute; top: 38%; left: 62%;
    width: 72vw; height: 72vw; max-width: 980px; max-height: 980px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center,
      rgba(0,200,168,0.22) 0%,
      rgba(8,63,63,0.28)   38%,
      transparent 70%);
    filter: blur(72px);
    animation: ch-orb-1 26s ease-in-out infinite;
    will-change: transform, opacity;
  }

  /* Orb 2 — cool deep teal, top-left */
  .ch-global-aurora-2 {
    position: absolute; top: 12%; left: 8%;
    width: 58vw; height: 58vw; max-width: 800px; max-height: 800px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center,
      rgba(4,90,78,0.32)   0%,
      rgba(0,180,155,0.1)  42%,
      transparent 72%);
    filter: blur(88px);
    animation: ch-orb-2 34s ease-in-out infinite;
    will-change: transform, opacity;
  }

  /* Orb 3 — accent highlight, bottom-center */
  .ch-global-aurora-3 {
    position: absolute; top: 68%; left: 42%;
    width: 44vw; height: 44vw; max-width: 600px; max-height: 600px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center,
      rgba(0,210,180,0.18) 0%,
      rgba(8,63,63,0.22)   45%,
      transparent 72%);
    filter: blur(60px);
    animation: ch-orb-3 20s ease-in-out infinite;
    will-change: transform, opacity;
  }

  /* Subtle dot-grid with slow drift */
  .ch-global-grid {
    position: absolute; inset: 0; pointer-events: none;
    background-size: 60px 60px;
    background-image:
      linear-gradient(to right, rgba(0,210,180,0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0,210,180,0.03) 1px, transparent 1px);
    animation: ch-grid-drift 18s linear infinite;
    mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black 10%, transparent 82%);
    -webkit-mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black 10%, transparent 82%);
  }

  /* Single shimmer sweep with long idle pause */
  .ch-global-shimmer {
    position: absolute; inset: 0; overflow: hidden; pointer-events: none;
  }
  .ch-global-shimmer::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(100deg,
      transparent 0%,
      rgba(255,255,255,0.022) 42%,
      rgba(0,210,180,0.045)   50%,
      rgba(255,255,255,0.022) 58%,
      transparent 100%);
    animation: ch-shimmer 10s ease-in-out infinite;
  }

  /* Static star dots — no rising, just slow twinkle */
  .ch-global-particle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255,255,255,0.9);
    box-shadow: 0 0 4px rgba(0,210,180,0.5);
    pointer-events: none;
    will-change: opacity, transform;
  }
  .ch-global-particle:nth-child(1)  { width:2px;height:2px; top:14%;left:18%;  animation: ch-twinkle 4.5s ease-in-out infinite; animation-delay:0s;   }
  .ch-global-particle:nth-child(2)  { width:1.5px;height:1.5px; top:30%;left:72%;  animation: ch-twinkle 6s ease-in-out infinite;   animation-delay:1.2s; }
  .ch-global-particle:nth-child(3)  { width:2px;height:2px; top:60%;left:88%;  animation: ch-twinkle 5s ease-in-out infinite;   animation-delay:2.4s; }
  .ch-global-particle:nth-child(4)  { width:1.5px;height:1.5px; top:78%;left:22%;  animation: ch-twinkle 7s ease-in-out infinite;   animation-delay:0.6s; }
  .ch-global-particle:nth-child(5)  { width:2px;height:2px; top:22%;left:55%;  animation: ch-twinkle 5.5s ease-in-out infinite; animation-delay:3.1s; }
  .ch-global-particle:nth-child(6)  { width:1.5px;height:1.5px; top:50%;left:6%;   animation: ch-twinkle 8s ease-in-out infinite;   animation-delay:1.8s; }
  .ch-global-particle:nth-child(7)  { width:2px;height:2px; top:86%;left:48%;  animation: ch-twinkle 6.5s ease-in-out infinite; animation-delay:4s;   }
  .ch-global-particle:nth-child(8)  { width:1.5px;height:1.5px; top:8%; left:90%;  animation: ch-twinkle 5s ease-in-out infinite;   animation-delay:2s;   }

  /* Edge vignette — tighter, more cinematic */
  .ch-global-vignette {
    position: absolute; inset: 0; pointer-events: none; z-index: 2;
    background:
      radial-gradient(ellipse 105% 95% at 50% 50%, transparent 42%, rgba(0,0,0,0.72) 100%),
      linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, transparent 10%, transparent 90%, rgba(0,0,0,0.28) 100%);
  }

  /* ── premium header ── */

  /* Teal glow orb behind center pill */
  .ch-nav-glow {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 320px; height: 80px;
    background: radial-gradient(ellipse at center, rgba(0,210,180,0.28) 0%, rgba(0,150,130,0.12) 45%, transparent 75%);
    pointer-events: none;
    filter: blur(2px);
    z-index: 0;
  }

  /* ── logo image in header — no pill needed ── */

  /* Center nav pill */
  .ch-nav-pill {
    display: flex; align-items: center; gap: 4px;
    background: rgba(255,255,255,0.055);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 999px;
    padding: 6px 8px;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow: 0 2px 16px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.06);
    position: relative; z-index: 1;
  }

  /* Individual nav links inside pill */
  .ch-nav-link {
    position: relative;
    font-size: 15.5px;
    font-weight: 500;
    color: rgba(200,220,220,0.75);
    text-decoration: none;
    padding: 6px 26px;
    border-radius: 999px;
    transition: color 0.2s, background 0.2s;
    white-space: nowrap;
  }
  .ch-nav-link:hover {
    color: #fff;
    background: rgba(255,255,255,0.07);
  }
  .ch-nav-link.ch-active {
    color: #fff;
    font-weight: 600;
    background: rgba(255,255,255,0.10);
    box-shadow: inset 0 1px 1px rgba(255,255,255,0.08);
  }

  /* Header Button */
  .ch-nav-cta {
    display: flex; align-items: center; gap: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15.5px;
    font-weight: 550;
    color: #fff;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.13);
    border-radius: 999px;
    padding: 9px 20px;
    cursor: pointer;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 2px 12px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.08);
    transition: all 0.22s cubic-bezier(0.25,1,0.5,1);
    white-space: nowrap;
    flex-shrink: 0;
  }
  .ch-nav-cta:hover {
    background: rgba(255,255,255,0.12);
    border-color: rgba(0,210,180,0.35);
    box-shadow: 0 4px 20px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,210,180,0.15), inset 0 1px 1px rgba(255,255,255,0.12);
    transform: translateY(-1px);
  }
  .ch-nav-cta:active { transform: scale(0.97); }

  /* Mobile hamburger button */
  .ch-hamburger {
    display: none;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 999px;
    padding: 8px 12px;
    cursor: pointer;
    color: #fff;
    font-size: 18px;
    line-height: 1;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    transition: background 0.2s;
  }
  .ch-hamburger:hover { background: rgba(255,255,255,0.11); }

  /* Mobile dropdown menu */
  .ch-mobile-menu {
    display: none;
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 200;
    background: rgba(6,18,18,0.97);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-radius: 0 0 24px 24px;
    padding: 0 0 16px 0;
    box-shadow: 0 20px 60px rgba(0,0,0,0.7);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    transform: translateY(-10px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s, transform 0.25s;
  }
  .ch-mobile-menu.ch-open {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  .ch-mobile-menu-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px 12px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    margin-bottom: 8px;
  }
  .ch-mobile-close {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 50%;
    width: 34px; height: 34px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: rgba(200,220,220,0.7);
    font-size: 16px;
    transition: background 0.2s;
  }
  .ch-mobile-close:hover { background: rgba(255,255,255,0.12); color: #fff; }
  .ch-mobile-link {
    display: block;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500;
    color: rgba(200,220,220,0.8);
    text-decoration: none;
    padding: 13px 24px;
    transition: color 0.18s, background 0.18s;
    border-radius: 8px;
    margin: 0 12px;
  }
  .ch-mobile-link:hover, .ch-mobile-link.ch-active { color: #fff; background: rgba(255,255,255,0.05); }
  .ch-mobile-cta {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: calc(100% - 32px);
    margin: 12px 16px 0;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 600;
    color: #fff;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.13);
    border-radius: 999px;
    padding: 13px 20px;
    cursor: pointer;
    transition: background 0.2s;
  }
  .ch-mobile-cta:hover { background: rgba(255,255,255,0.12); }

  @media (max-width: 768px) {
    .ch-nav-pill { display: none !important; }
    .ch-nav-glow { display: none; }
    .ch-hamburger { display: flex !important; align-items: center; }
    .ch-mobile-menu { display: block; }
    .ch-nav-cta { display: none !important; }
  }

  /* ── MOBILE HERO RESPONSIVE ── */
  @media (max-width: 768px) {

    /* Card grid: single column, centred, no scroll */
    .ch-card-grid {
      grid-template-columns: 1fr !important;
      grid-template-rows: auto auto auto !important;
      align-items: center !important;
      justify-items: center !important;
      padding: 1.5rem 1.25rem 1.25rem !important;
      gap: 0 !important;
      overflow: hidden !important;
    }

    /* Col 2 (phone) on top */
    .ch-col-phone {
      order: 1 !important;
      width: 100% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    /* Phone outer: larger scale, tighter negative margin to close gap */
    .ch-phone-outer {
      transform: scale(0.72) !important;
      transform-origin: top center !important;
      margin-bottom: -108px !important;
    }

    /* Badges hidden on mobile — too cramped */
    .ch-badge-1, .ch-badge-2 {
      display: none !important;
    }

    /* Col 1 (text) below phone — snug, no extra top padding */
    .ch-col-text {
      order: 2 !important;
      text-align: center !important;
      width: 100% !important;
      max-width: 340px !important;
      padding: 0.25rem 0.5rem 0 !important;
    }
    .ch-col-text h3 {
      font-size: clamp(1.15rem, 4.5vw, 1.5rem) !important;
      margin-bottom: 0.5rem !important;
    }
    .ch-col-text p {
      font-size: clamp(0.8rem, 3.2vw, 0.92rem) !important;
      line-height: 1.65 !important;
    }

    /* Col 3 (brand name) at bottom */
    .ch-col-brand {
      order: 3 !important;
      justify-content: center !important;
      width: 100% !important;
      margin-top: 1rem !important;
    }
    .ch-brand {
      font-size: clamp(2.4rem, 13vw, 4rem) !important;
      text-align: center !important;
      letter-spacing: -0.05em !important;
    }

    /* CTA section on mobile */
    .ch-cta-wrap {
      padding: 0 1.25rem !important;
    }
    .ch-cta-h {
      font-size: clamp(1.65rem, 7vw, 2.6rem) !important;
      margin-bottom: 0.875rem !important;
    }
    .ch-cta-desc {
      font-size: clamp(0.875rem, 3.8vw, 1.05rem) !important;
      margin-bottom: 2.25rem !important;
      max-width: 300px !important;
    }
    .ch-cta-buttons {
      flex-direction: column !important;
      align-items: center !important;
      gap: 0.875rem !important;
      width: 100% !important;
    }
    .ch-btn-a, .ch-btn-g {
      width: 100% !important;
      max-width: 260px !important;
      justify-content: center !important;
      padding: 14px 24px !important;
    }

    /* Taglines on mobile */
    .ch-tag1, .ch-tag2 {
      font-size: clamp(1.9rem, 8.5vw, 3.4rem) !important;
      letter-spacing: -0.025em !important;
    }
  }

  @media (max-width: 480px) {
    .ch-phone-outer {
      transform: scale(0.65) !important;
      margin-bottom: -128px !important;
    }
    .ch-brand {
      font-size: clamp(2rem, 11vw, 3rem) !important;
    }
    .ch-tag1, .ch-tag2 {
      font-size: clamp(1.5rem, 7.5vw, 2.2rem) !important;
    }
    .ch-col-text {
      max-width: 290px !important;
    }
  }
`;

/* helpers */
const lerp     = (a,b,t) => a + (b-a)*Math.max(0,Math.min(1,t));
const eOut     = (t,p=3) => 1-Math.pow(1-Math.max(0,Math.min(1,t)),p);
const eIn      = (t,p=3) => Math.pow(Math.max(0,Math.min(1,t)),p);
const eInOut   = t => { t=Math.max(0,Math.min(1,t)); return t<.5?2*t*t:-1+(4-2*t)*t; };
const st       = (el,p) => { if(el) Object.assign(el.style,p); };

const TOTAL_MS = 7200; // full animation duration — slightly longer for smoothness

export default function Hero({
  brandName      = "Felbo",
  tagline1       = "The Standard for,",
  tagline2       = "Mordern Grooming",
  cardHeading    = "Cut, Colour, Care, Perfected.",
  metricValue    = 365,
  ctaHeading     = "Elevate your grooming experience",
  ctaDescription = "Discover top-rated stylists, exclusive offers, and seamless booking with Felbo.",
}) {
  const cardInnerRef  = useRef(null);  // for sheen --mx/--my
  const cardRef       = useRef(null);
  const heroRef       = useRef(null);
  const t1Ref         = useRef(null);
  const t2Ref         = useRef(null);
  const ctaRef        = useRef(null);
  const phoneWrapRef  = useRef(null);
  const phoneRef      = useRef(null);  // for tilt
  const badge1Ref     = useRef(null);
  const badge2Ref     = useRef(null);
  const leftRef       = useRef(null);
  const rightRef      = useRef(null);
  const gridRef       = useRef(null);
  const rafRef        = useRef(null);
  const startRef      = useRef(null);
  const prevCount     = useRef(0);
  const headerRef     = useRef(null);
  const [activeLink, setActiveLink] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = ["Home", "Service","About", "Download", "Contact"];

  /* mouse sheen + phone tilt */
  useEffect(()=>{
    const ids={s:0,t:0};
    const onM=e=>{
      cancelAnimationFrame(ids.s);
      ids.s=requestAnimationFrame(()=>{
        if(!cardInnerRef.current) return;
        const r=cardInnerRef.current.getBoundingClientRect();
        cardInnerRef.current.style.setProperty("--mx",`${e.clientX-r.left}px`);
        cardInnerRef.current.style.setProperty("--my",`${e.clientY-r.top}px`);
      });
      cancelAnimationFrame(ids.t);
      ids.t=requestAnimationFrame(()=>{
        if(!phoneRef.current) return;
        const x=(e.clientX/window.innerWidth -.5)*2;
        const y=(e.clientY/window.innerHeight-.5)*2;
        phoneRef.current.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg)`;
      });
    };
    window.addEventListener("mousemove",onM);
    return()=>{window.removeEventListener("mousemove",onM);cancelAnimationFrame(ids.s);cancelAnimationFrame(ids.t);};
  },[]);

  /* auto-play animation */
  useEffect(()=>{
    const vw=()=>window.innerWidth, vh=()=>window.innerHeight;

    /* initial states */
    st(t1Ref.current,     {opacity:"0",transform:"translateY(40px) scale(0.9) translateZ(0)",filter:"blur(12px)",visibility:"visible",willChange:"transform,opacity,filter"});
    st(t2Ref.current,     {clipPath:"inset(0 100% 0 0)",willChange:"clip-path"});
    st(cardRef.current,   {transform:`translateY(${vh()+200}px) translateZ(0)`,width:`${Math.min(vw()*.92,1100)}px`,height:`${Math.min(vh()*.85,800)}px`,borderRadius:`${Math.min(vw()*.04,40)}px`,opacity:"1",willChange:"transform,width,height,border-radius"});
    st(leftRef.current,   {opacity:"0",transform:"translateX(-40px) translateZ(0)",willChange:"transform,opacity"});
    st(rightRef.current,  {opacity:"0",transform:"translateX(40px) scale(0.9) translateZ(0)",willChange:"transform,opacity"});
    st(phoneWrapRef.current,{opacity:"0",transform:"translateY(60px) rotateX(20deg) translateZ(0)",visibility:"hidden",willChange:"transform,opacity"});
    st(badge1Ref.current, {opacity:"0",transform:"translateY(40px) scale(0.75) rotateZ(-6deg) translateZ(0)",willChange:"transform,opacity"});
    st(badge2Ref.current, {opacity:"0",transform:"translateY(40px) scale(0.75) rotateZ(6deg) translateZ(0)",willChange:"transform,opacity"});
    st(ctaRef.current,    {opacity:"0",transform:"scale(0.88) translateZ(0)",filter:"blur(18px)",visibility:"hidden",willChange:"transform,opacity,filter"});
    st(headerRef.current, {opacity:"0",transform:"translateY(-100%) translateZ(0)",pointerEvents:"none",willChange:"transform,opacity"});

    function seg(raw,a,b){return Math.max(0,Math.min(1,(raw-a)/(b-a)));}

    function frame(ts){
      if(!startRef.current) startRef.current=ts;
      const raw=Math.min((ts-startRef.current)/TOTAL_MS,1);

      /* ── P0 0→0.12  tagline1 reveals ── */
      {const p=eOut(seg(raw,0,.12),3);
        st(t1Ref.current,{opacity:String(p),transform:`translateY(${lerp(40,0,p)}px) scale(${lerp(.9,1,p)}) translateZ(0)`,filter:`blur(${lerp(12,0,p)}px)`});}

      /* ── P1 0.06→0.18  tagline2 clip ── */
      {const p=eInOut(seg(raw,.06,.18));
        if(t2Ref.current) t2Ref.current.style.clipPath=`inset(0 ${lerp(100,0,p)}% 0 0)`;}

      /* ── P2 0.18→0.30  hero fades, grid dims ── */
      {const p=eInOut(seg(raw,.18,.30));
        st(heroRef.current,{transform:`scale(${lerp(1,1.08,p)}) translateZ(0)`,filter:`blur(${lerp(0,14,p)}px)`,opacity:String(lerp(1,.05,p))});
        if(gridRef.current) gridRef.current.style.opacity=String(lerp(.5,.12,p));}

      /* ── P3 0.18→0.34  card rises ── */
      {const p=eInOut(seg(raw,.18,.34));
        if(cardRef.current) cardRef.current.style.transform=`translateY(${lerp(vh()+200,0,p)}px) translateZ(0)`;}

      /* ── P4 0.30→0.42  card expands to fullscreen ── */
      {const p=eInOut(seg(raw,.30,.42));
        if(cardRef.current){
          cardRef.current.style.width        =`${lerp(Math.min(vw()*.92,1100),vw(),p)}px`;
          cardRef.current.style.height       =`${lerp(Math.min(vh()*.85,800), vh(),p)}px`;
          cardRef.current.style.borderRadius =`${lerp(Math.min(vw()*.04,40), 0,   p)}px`;
        }}

      /* ── P5 0.40→0.60  phone flies in ── */
      {const p=eOut(seg(raw,.40,.60),3);
        if(p>0){
          st(phoneWrapRef.current,{visibility:"visible",opacity:String(p),transform:`translateY(${lerp(60,0,p)}px) rotateX(${lerp(20,0,p)}deg) translateZ(0)`});
        }
        }

      /* ── P6 0.48→0.63  badges pop ── */
      {const b1=eOut(seg(raw,.48,.62),3);
        st(badge1Ref.current,{opacity:String(b1),transform:`translateY(${lerp(40,0,b1)}px) scale(${lerp(.78,1,b1)}) rotateZ(${lerp(-6,0,b1)}deg) translateZ(0)`});
        const b2=eOut(seg(raw,.53,.66),3);
        st(badge2Ref.current,{opacity:String(b2),transform:`translateY(${lerp(40,0,b2)}px) scale(${lerp(.78,1,b2)}) rotateZ(${lerp(6,0,b2)}deg) translateZ(0)`});}

      /* ── P7 0.58→0.74  card text slides in ── */
      {const lp=eOut(seg(raw,.58,.73),3);
        st(leftRef.current,{opacity:String(lp),transform:`translateX(${lerp(-40,0,lp)}px) translateZ(0)`});
        const rp=eOut(seg(raw,.60,.75),3);
        st(rightRef.current,{opacity:String(rp),transform:`translateX(${lerp(40,0,rp)}px) scale(${lerp(.9,1,rp)}) translateZ(0)`});}

      /* ── P8 0.76→0.88  CTA fades in, phone/badges fade out ── */
      {const cp=eOut(seg(raw,.76,.88),2);
        if(cp>0){
          if(heroRef.current) heroRef.current.style.visibility="hidden";
          st(ctaRef.current,{visibility:"visible",opacity:String(cp),transform:`scale(${lerp(.9,1,cp)}) translateZ(0)`,filter:`blur(${lerp(18,0,cp)}px)`});
          const fp=eIn(seg(raw,.78,.88));
          [phoneWrapRef.current,badge1Ref.current,badge2Ref.current,leftRef.current,rightRef.current]
            .forEach(el=>st(el,{opacity:String(1-fp),transform:`translateY(${lerp(0,-20,fp)}px) scale(${lerp(1,.93,fp)}) translateZ(0)`}));
        }else{
          st(ctaRef.current,{visibility:"hidden",opacity:"0"});}}

      /* ── P9 0.84→0.94  card pulls back ── */
      {const p=eInOut(seg(raw,.84,.94));
        if(p>0&&cardRef.current){
          cardRef.current.style.width        =`${lerp(vw(),Math.min(vw()*.92,1100),p)}px`;
          cardRef.current.style.height       =`${lerp(vh(),Math.min(vh()*.85,800), p)}px`;
          cardRef.current.style.borderRadius =`${lerp(0,Math.min(vw()*.04,40),    p)}px`;
        }}

      /* ── P10 0.95→1.0  card exits upward ── */
      {const p=eIn(seg(raw,.95,1),2);
        if(p>0&&cardRef.current) cardRef.current.style.transform=`translateY(${lerp(0,-(vh()+300),p)}px) translateZ(0)`;}

      /* ── HEADER slides down once animation is done (raw >= 0.97) ── */
      {const p=eOut(seg(raw,.97,1),3);
        st(headerRef.current,{
          opacity:String(p),
          transform:`translateY(${lerp(-100,0,p)}%)`,
          pointerEvents: p>0.5 ? "auto" : "none",
        });}

      if(raw<1) rafRef.current=requestAnimationFrame(frame);
    }

    rafRef.current=requestAnimationFrame(frame);
    return()=>cancelAnimationFrame(rafRef.current);
  },[metricValue]);

  /* ─── render ─── */
  return (
    <>
      <style dangerouslySetInnerHTML={{__html:STYLES}}/>

      <div
        id="hero"
        className="ch-root relative flex items-center justify-center text-white overflow-hidden"
        style={{background:"linear-gradient(135deg, #000000 0%, #083F3F 100%)", perspective:"1500px", width:"100%", height:"100vh"}}
      >
        <div className="ch-grain" aria-hidden/>
        <div ref={gridRef} className="ch-grid" style={{opacity:.5}} aria-hidden/>

        {/* ── GLOBAL PREMIUM BACKGROUND — visible across ALL sections ── */}
        <div className="ch-global-bg" aria-hidden>
          <div className="ch-global-beam"/>
          <div className="ch-global-aurora-1"/>
          <div className="ch-global-aurora-2"/>
          <div className="ch-global-aurora-3"/>
          <div className="ch-global-grid"/>
          <div className="ch-global-shimmer"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
          <div className="ch-global-particle"/>
        </div>
        <div className="ch-global-vignette" aria-hidden/>

        {/* ─── HERO TEXT ─── */}
        <div ref={heroRef} className="absolute z-10 flex flex-col items-center justify-center text-center w-screen px-4 pointer-events-none">
          <h1 ref={t1Ref} className="ch-tag1 mb-1" style={{visibility:"hidden"}}>{tagline1}</h1>
          <h1 ref={t2Ref} className="ch-tag2">{tagline2}</h1>
        </div>

        {/* ─── GET THE APP ─── */}
        <div ref={ctaRef} className="ch-cta-wrap absolute z-10 flex flex-col items-center justify-center text-center w-screen px-6" style={{visibility:"hidden"}}>

          <h2 className="ch-cta-h" style={{position:"relative",zIndex:2}}>{ctaHeading}</h2>
          <p className="ch-cta-desc" style={{position:"relative",zIndex:2,color:"rgba(100,200,180,0.5)",fontSize:"clamp(0.95rem,1.9vw,1.2rem)",marginBottom:"3rem",maxWidth:480,lineHeight:1.72,fontWeight:400}}>
            {ctaDescription}
          </p>
          <div className="ch-cta-buttons" style={{position:"relative",zIndex:2,display:"flex",flexWrap:"wrap",gap:"1.5rem",justifyContent:"center",pointerEvents:"auto"}}>
            <button className="ch-btn-a">
              <svg width="28" height="28" fill="currentColor" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
              <div style={{textAlign:"left"}}>
                <div style={{fontSize:10,fontWeight:900,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(15,23,42,0.7)",lineHeight:1,marginBottom:3}}>Download on the</div>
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

        {/* ─── MAIN CARD ─── */}
        <div ref={cardRef} className="ch-card absolute z-20 overflow-hidden flex items-center justify-center" style={{transformStyle:"preserve-3d"}}>
          <div ref={cardInnerRef} className="ch-sheen" aria-hidden/>

          {/* 3-col grid — same as original */}
          <div className="ch-card-grid" style={{
            position:"relative",width:"100%",height:"100%",zIndex:1,
            display:"grid",gridTemplateColumns:"1fr 1fr 1fr",alignItems:"center",
            gap:"clamp(1rem,2vw,2.5rem)",
            padding:"clamp(1.5rem,3vw,3rem) clamp(1.5rem,3.5vw,3.5rem)",
          }}>

            {/* ── COL 1: Cut, Color, Care text ── */}
            <div ref={leftRef} className="ch-col-text" style={{display:"flex",flexDirection:"column",justifyContent:"center",opacity:0}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(1.1rem,1.95vw,2rem)",fontWeight:800,letterSpacing:"-0.02em",color:"#fff",lineHeight:1.2,marginBottom:"clamp(0.6rem,1.2vw,1.2rem)"}}>
                {cardHeading}
              </h3>
              <p style={{color:"rgba(100,200,180,0.6)",fontSize:"clamp(0.78rem,1vw,1rem)",lineHeight:1.75,fontWeight:300}}>
                <strong style={{color:"#fff",fontWeight:600}}></strong>Experience expert styling tailored to you—where every detail is crafted to perfection.
              </p>
            </div>

            {/* ── COL 2: iPhone mockup ── */}
            <div ref={phoneWrapRef} className="ch-col-phone" style={{display:"flex",alignItems:"center",justifyContent:"center",visibility:"hidden",perspective:"1000px"}}>

              {/* Outer container — fixed 320×600 to match original exactly */}
              <div className="ch-phone-outer" style={{position:"relative",width:320,height:600,flexShrink:0}}>

                {/* Bezel */}
                <div ref={phoneRef} className="ch-bezel" style={{
                  width:320,height:600,borderRadius:"3rem",
                  position:"relative",transformStyle:"preserve-3d",
                  transition:"transform 1.2s cubic-bezier(0.25,1,0.5,1)",
                }}>
                  {/* LEFT hardware buttons */}
                  <div className="ch-hw" style={{left:-3,top:120,width:3,height:25,borderRadius:"2px 0 0 2px"}} aria-hidden/>
                  <div className="ch-hw" style={{left:-3,top:160,width:3,height:45,borderRadius:"2px 0 0 2px"}} aria-hidden/>
                  <div className="ch-hw" style={{left:-3,top:220,width:3,height:45,borderRadius:"2px 0 0 2px"}} aria-hidden/>
                  {/* RIGHT power button */}
                  <div className="ch-hw-r" style={{right:-3,top:170,width:3,height:70,borderRadius:"0 2px 2px 0"}} aria-hidden/>

                  {/* ── SCREEN: inset 7px on every side ── */}
                  <div style={{
                    position:"absolute",inset:7,
                    background:"#020f0f",borderRadius:"2.5rem",
                    overflow:"hidden",
                    boxShadow:"inset 0 0 15px rgba(0,0,0,1)",
                    color:"#fff",
                  }}>
                    <div className="ch-glare" aria-hidden/>

                    {/* Dynamic Island */}
                    <div style={{
                      position:"absolute",top:5,left:"50%",transform:"translateX(-50%)",
                      width:100,height:28,background:"#000",borderRadius:999,
                      zIndex:50,
                      boxShadow:"inset 0 -1px 2px rgba(255,255,255,0.08)",
                    }}/>

                    {/* ── APP CONTENT ──*/}
                    <img
                      src={screen1}
                      alt="App Screen"
                      style={{
                        position:"absolute",inset:0,
                        width:"100%",height:"100%",
                        objectFit:"cover",
                        objectPosition:"top",
                        borderRadius:"2.5rem",
                        display:"block",
                      }}
                    />
                    {/* end app content */}
                  </div>
                  {/* end screen */}
                </div>
                {/* end bezel */}

              </div>
              {/* end 280×580 wrapper */}
            </div>
            {/* end col 2 */}

            {/* ── COL 3: Brand name ── */}
            <div ref={rightRef} className="ch-col-brand" style={{display:"flex",alignItems:"center",justifyContent:"flex-end",opacity:0}}>
              <span className="ch-brand">{brandName}</span>
            </div>

          </div>
          {/* end grid */}
        </div>
        {/* end card */}

      </div>
      {/* end viewport */}

      {/* ── MOBILE MENU DROPDOWN ── */}
      <div className={`ch-mobile-menu${mobileOpen?" ch-open":""}`}>
        <div className="ch-mobile-menu-header">
          {/* Logo in mobile menu */}
          <img
            src={Logo}
            alt="Felbo"
            style={{height:48,width:"auto",objectFit:"contain",display:"block"}}
          />
          <button className="ch-mobile-close" onClick={()=>setMobileOpen(false)}>✕</button>
        </div>
        {navLinks.map(item=>(
          <a key={item} href="#" className={`ch-mobile-link${activeLink===item?" ch-active":""}`}
            onClick={e=>{
              e.preventDefault();
              setActiveLink(item);
              setMobileOpen(false);
              if(item==="Home"){
                const heroEl=document.getElementById("hero");
                if(heroEl) heroEl.scrollIntoView({behavior:"smooth"});
              }
              if(item==="Service"){
                const serviceEl=document.getElementById("service");
                if(serviceEl) serviceEl.scrollIntoView({behavior:"smooth"});
              }
              if(item==="About"){
                const aboutEl=document.getElementById("about");
                if(aboutEl) aboutEl.scrollIntoView({behavior:"smooth"});
              }
              if(item==="Download"){
                const downloadEl=document.getElementById("download");
                if(downloadEl) downloadEl.scrollIntoView({behavior:"smooth"});
              }
              if(item==="Contact"){
                const contactEl=document.getElementById("contact");
                if(contactEl) contactEl.scrollIntoView({behavior:"smooth"});
              }
            }}>
            {item}
          </a>
        ))}
        <button className="ch-mobile-cta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.6a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
          </svg>
          Get the App
        </button>
      </div>

      {/* ── HEADER — slides in after all animation completes ── */}
      <nav
        ref={headerRef}
        style={{
          position:"fixed",top:0,left:0,right:0,zIndex:100,
          display:"flex",alignItems:"center",justifyContent:"space-between",
          padding:"12px 24px",
          opacity:0,
          transform:"translateY(-100%)",
          pointerEvents:"none",
        }}
      >
        {/* ── LEFT: Logo image ── */}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="flex items-center no-underline shrink-0"
        >
          <img
            src={Logo}
            alt="Felbo"
            className="
              h-[49px] w-auto object-contain block 
              border border-white/25 rounded-[10px]
              transition-all duration-300 ease-out
              hover:bg-white/10
              hover:border-[rgba(0,210,179,0.28)]
              hover:shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,210,180,0.15),inset_0_1px_1px_rgba(255,255,255,0.12)]
              hover:-translate-y-[2px]
              hover:will-change-transform"
          />
        </a>

        {/* ── CENTER: Nav pill with teal glow orb ── */}
        <div style={{position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div className="ch-nav-glow" aria-hidden/>
          <div className="ch-nav-pill">
            {navLinks.map((item,i)=>(
              <a
                key={item}
                href="#"
                onClick={e=>{
                  e.preventDefault();
                  setActiveLink(item);
                  if(item==="Home"){
                    const heroEl=document.getElementById("hero");
                    if(heroEl) heroEl.scrollIntoView({behavior:"smooth"});
                  }
                  if(item==="Service"){
                    const serviceEl=document.getElementById("service");
                    if(serviceEl) serviceEl.scrollIntoView({behavior:"smooth"});
                  }
                  if(item==="About"){
                    const aboutEl=document.getElementById("about");
                    if(aboutEl) aboutEl.scrollIntoView({behavior:"smooth"});
                  }
                  if(item==="Download"){
                    const downloadEl=document.getElementById("download");
                    if(downloadEl) downloadEl.scrollIntoView({behavior:"smooth"});
                  }
                  if(item==="Contact"){
                    const contactEl=document.getElementById("contact");
                    if(contactEl) contactEl.scrollIntoView({behavior:"smooth"});
                  }
                }}
                className={`ch-nav-link${activeLink===item?" ch-active":""}`}
                style={{animationDelay:`${0.15+i*0.07}s`}}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Get the App + mobile hamburger ── */}
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <button className="ch-nav-cta">
            Get the App
          </button>
          <button className="ch-hamburger" onClick={()=>setMobileOpen(o=>!o)} aria-label="Toggle menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </nav>

    </>
  );
}