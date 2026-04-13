import { useState, useEffect, useRef } from "react";

// ── CHANGE YOUR PHOTO PATH HERE ──
import myPhoto from "../assets/logo.png";
/* ── Icons ── */
const icons = {
  Facebook:  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>,
  Instagram: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  Twitter:   <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  GitHub:    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .29a12 12 0 00-3.797 23.401c.6.11.82-.26.82-.577v-2.17c-3.338.726-4.042-1.415-4.042-1.415-.546-1.387-1.332-1.756-1.332-1.756-1.09-.744.084-.729.084-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.809 1.306 3.495.999.106-.775.418-1.307.76-1.608-2.665-.301-5.466-1.332-5.466-5.933 0-1.31.469-2.381 1.236-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.007-.322 3.301 1.23a11.502 11.502 0 016.002 0c2.292-1.552 3.297-1.23 3.297-1.23.654 1.653.242 2.873.119 3.176.77.841 1.235 1.912 1.235 3.222 0 4.61-2.805 5.629-5.476 5.925.429.369.813 1.096.813 2.211v3.285c0 .32.217.694.825.576A12 12 0 0012 .29"/></svg>,
  Dribbble:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>,
  Mail:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Phone:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.4 2.12 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  MapPin:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  ChevronDown: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>,
};

const socials = [
  { key: "Facebook",  href: "#" },
  { key: "Instagram", href: "#" },
  { key: "Twitter",   href: "#" },
  { key: "GitHub",    href: "#" },
  { key: "Dribbble",  href: "#" },
];

const navSections = [
  { title: "COMPANY",      links: ["Home", "Feature","Download", "Contact Us"] },
  {
    title: "LEGAL",
    links: [
      { text: "User Terms",     href: "/UserTerms" },
      { text: "Vendor Terms",   href: "/VendorTerms" },
      { text: "User Privacy",   href: "/UserPrivacy" },
      { text: "Vendor Privacy", href: "/VendorPrivacy" },
    ],
  },
];

const contactItems = [
  { icon:"Mail",   text:"hello@mvpblocks.com" },
  { icon:"Phone",  text:"+91 8637373116" },
];

/* ─── Shared animation timing ─── */
const EASE     = "cubic-bezier(0.4,0,0.2,1)";
const DUR_FAST = "200ms";
const DUR_MED  = "300ms";
const DUR_SLOW = "550ms";

/* ─── FadeInUp on scroll ─── */
function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.08 });
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(22px)",
      transition: `opacity ${DUR_SLOW} ${EASE} ${delay}ms, transform ${DUR_SLOW} ${EASE} ${delay}ms`,
    }}>{children}</div>
  );
}

/* ─── Animated nav link ─── */
function NavLink({ children, pulse, href = "#" }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:"inline-flex", alignItems:"center", gap:6,
        color: hov ? "#5eead4" : "rgba(255,255,255,0.48)",
        fontSize:"0.875rem", fontFamily:"sans-serif", textDecoration:"none",
        transition: `color ${DUR_FAST} ${EASE}, transform ${DUR_MED} ${EASE}`,
        transform: hov ? "translateX(5px)" : "translateX(0)",
      }}
    >
      {children}
      {pulse && (
        <span style={{ position:"relative", display:"inline-flex", width:8, height:8 }}>
          <span style={{ position:"absolute", inset:0, borderRadius:"50%", background:"#0d9488", animation:"mvp-ping 1.4s ease-out infinite" }} />
          <span style={{ position:"relative", borderRadius:"50%", width:8, height:8, background:"#0d9488" }} />
        </span>
      )}
    </a>
  );
}

/* ─── Social icon button ─── */
function SocialBtn({ href, iconKey }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} aria-label={iconKey}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width:36, height:36, borderRadius:"50%",
        display:"flex", alignItems:"center", justifyContent:"center",
        border:`1px solid ${hov ? "#5eead4" : "rgba(8,63,63,0.55)"}`,
        color: hov ? "#5eead4" : "rgba(255,255,255,0.4)",
        background: hov ? "rgba(8,63,63,0.28)" : "transparent",
        transform: hov ? "translateY(-4px) scale(1.12)" : "translateY(0) scale(1)",
        boxShadow: hov ? "0 6px 20px rgba(13,148,136,0.28)" : "none",
        transition: `all ${DUR_MED} ${EASE}`,
      }}
    >{icons[iconKey]}</a>
  );
}

/* ─── Accordion section (used on mobile) ─── */
function Accordion({ title, links }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);
  const [h, setH] = useState("0px");
  useEffect(() => { if (bodyRef.current) setH(open ? bodyRef.current.scrollHeight + "px" : "0px"); }, [open]);

  return (
    <div style={{ borderBottom:"1px solid rgba(8,63,63,0.45)" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width:"100%", display:"flex", justifyContent:"space-between", alignItems:"center",
        padding:"0.9rem 0", background:"none", border:"none", cursor:"pointer",
      }}>
        <span style={{ color:"#5eead4", fontSize:"0.78rem", fontWeight:700, letterSpacing:"0.13em", textTransform:"uppercase", fontFamily:"sans-serif" }}>{title}</span>
        <span style={{ color:"rgba(255,255,255,0.4)", transition:`transform ${DUR_MED} ${EASE}`, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>{icons.ChevronDown}</span>
      </button>
      <div ref={bodyRef} style={{ overflow:"hidden", height:h, transition:`height ${DUR_MED} ${EASE}` }}>
        <ul style={{ listStyle:"none", padding:"0.25rem 0 1rem", margin:0, display:"flex", flexDirection:"column", gap:"0.6rem" }}>
          {links.map((link, i) => {
            const text  = typeof link === "string" ? link : link.text;
            const pulse = typeof link === "object" && link.pulse;
            const href  = typeof link === "object" && link.href ? link.href : "#";
            return <li key={i}><NavLink pulse={pulse} href={href}>{text}</NavLink></li>;
          })}
        </ul>
      </div>
    </div>
  );
}

/* ─── Section header (desktop) ─── */
const SecHead = ({ children }) => (
  <p style={{ color:"#5eead4", fontSize:"0.78rem", fontWeight:700, letterSpacing:"0.13em", textTransform:"uppercase", fontFamily:"sans-serif", marginBottom:"1.2rem" }}>
    {children}
  </p>
);

/* ─── Main ─── */
export default function Footer() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const chk = () => setMobile(window.innerWidth < 768);
    chk();
    window.addEventListener("resize", chk);
    return () => window.removeEventListener("resize", chk);
  }, []);

  return (
    /* Updated gradient: #000000 dominates (0%→40% and 75%→100%), #083F3F is a subtle mid-accent only */
    <div style={{ background:"linear-gradient(160deg,#000000 0%,#000000 40%,#083F3F 60%,#000000 75%,#000000 100%)", display:"flex", flexDirection:"column", margin:0, padding:0 }}>

      <footer style={{ width:"100%", position:"relative", overflow:"hidden", margin:0, padding:0, boxSizing:"border-box" }}>

        {/* Ambient glow blobs */}
        <div aria-hidden style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0 }}>
          <div style={{ position:"absolute", top:"-90px", left:"12%", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(8,63,63,0.38) 0%,transparent 70%)", filter:"blur(42px)", animation:"mvp-float 9s ease-in-out infinite" }} />
          <div style={{ position:"absolute", bottom:0, right:"10%", width:240, height:240, borderRadius:"50%", background:"radial-gradient(circle,rgba(13,148,136,0.22) 0%,transparent 70%)", filter:"blur(36px)", animation:"mvp-float 12s ease-in-out infinite reverse" }} />
        </div>

        {/* Top accent line */}
        <div style={{ height:1, background:"linear-gradient(90deg,transparent,#0d9488 50%,transparent)" }} />

        <div style={{ maxWidth:1200, margin:"0 auto", padding: mobile ? "2.5rem 1.25rem 0" : "3.5rem 2rem 0", position:"relative", zIndex:1 }}>

          {mobile ? (
            /* ══ MOBILE ══ */
            <>
              <FadeUp delay={0}>
                <div style={{ textAlign:"center", marginBottom:"2rem" }}>
                  {/* ── YOUR PHOTO LOGO (mobile) ── */}
                  <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", justifyContent:"center", marginBottom:"0.75rem" }}>
                    <img
                      src={myPhoto}
                      alt="Logo"
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "15%",
                        objectFit: "cover",
                        boxShadow: "0 0 18px rgba(13,148,136,0.4)",
                        border: "1.5px solid rgba(13,148,136,0.5)",
                      }}
                    />
                    <span style={{ fontSize:"1.2rem", fontWeight:700, fontFamily:"sans-serif", background:"linear-gradient(90deg,#5eead4,#fff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>FELBO</span>
                  </div>
                  <p style={{ color:"rgba(255,255,255,0.45)", fontSize:"0.85rem", lineHeight:1.7, fontFamily:"sans-serif", maxWidth:300, margin:"0 auto 1.25rem" }}>
                    Building beautiful web experiences with modern technologies. We help startups create their digital presence.
                  </p>
                  <div style={{ display:"flex", gap:"0.55rem", justifyContent:"center", flexWrap:"wrap" }}>
                    {socials.map(s => <SocialBtn key={s.key} href={s.href} iconKey={s.key} />)}
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={120}>
                {navSections.map((s, i) => <Accordion key={i} title={s.title} links={s.links} />)}
              </FadeUp>

              <FadeUp delay={220}>
                <div style={{ marginTop:"1.5rem" }}>
                  <SecHead>Contact Us</SecHead>
                  <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"0.8rem" }}>
                    {contactItems.map((c, i) => (
                      <li key={i} style={{ display:"flex", alignItems:"flex-start", gap:"0.6rem" }}>
                        <span style={{ color:"#5eead4", marginTop:2, flexShrink:0 }}>{icons[c.icon]}</span>
                        {c.isAddress
                          ? <address style={{ color:"rgba(255,255,255,0.48)", fontSize:"0.875rem", fontStyle:"normal", fontFamily:"sans-serif", lineHeight:1.5 }}>{c.text}</address>
                          : <span style={{ color:"rgba(255,255,255,0.48)", fontSize:"0.875rem", fontFamily:"sans-serif" }}>{c.text}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            </>
          ) : (
            /* ══ DESKTOP ══ */
            <div style={{ display:"grid", gridTemplateColumns:"2.2fr 1fr 1fr 1.5fr", gap:"3rem", alignItems:"start" }}>

              <FadeUp delay={0}>
                <div>
                  {/* ── YOUR PHOTO LOGO (desktop) ── */}
                  <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", marginBottom:"1rem" }}>
                    <img
                      src={myPhoto}
                      alt="Logo"
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "15%",
                        objectFit: "cover",
                        boxShadow: "0 0 20px rgba(13,148,136,0.45)",
                        border: "1.5px solid rgba(13,148,136,0.5)",
                      }}
                    />
                    <span style={{ fontSize:"1.25rem", fontWeight:700, fontFamily:"sans-serif", background:"linear-gradient(90deg,#5eead4,#fff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Felbo</span>
                  </div>
                  <p style={{ color:"rgba(255,255,255,0.45)", fontSize:"0.875rem", lineHeight:1.75, fontFamily:"sans-serif", marginBottom:"1.5rem", maxWidth:270 }}>
                   Discover top-rated stylists, exclusive offers, and seamless booking with Felbo.
                  </p>
                  <div style={{ display:"flex", gap:"0.55rem", flexWrap:"wrap" }}>
                    {socials.map(s => <SocialBtn key={s.key} href={s.href} iconKey={s.key} />)}
                  </div>
                </div>
              </FadeUp>

              {navSections.map((section, si) => (
                <FadeUp key={si} delay={100 + si * 80}>
                  <SecHead>{section.title}</SecHead>
                  <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"0.7rem" }}>
                    {section.links.map((link, li) => {
                      const text  = typeof link === "string" ? link : link.text;
                      const pulse = typeof link === "object" && link.pulse;
                      const href  = typeof link === "object" && link.href ? link.href : "#";
                      return <li key={li}><NavLink pulse={pulse} href={href}>{text}</NavLink></li>;
                    })}
                  </ul>
                </FadeUp>
              ))}

              <FadeUp delay={340}>
                <SecHead>Contact Us</SecHead>
                <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"0.9rem" }}>
                  {contactItems.map((c, i) => (
                    <li key={i} style={{ display:"flex", alignItems:"flex-start", gap:"0.6rem" }}>
                      <span style={{ color:"#5eead4", marginTop:2, flexShrink:0 }}>{icons[c.icon]}</span>
                      {c.isAddress
                        ? <address style={{ color:"rgba(255,255,255,0.48)", fontSize:"0.875rem", fontStyle:"normal", fontFamily:"sans-serif", lineHeight:1.5 }}>{c.text}</address>
                        : <span style={{ color:"rgba(255,255,255,0.48)", fontSize:"0.875rem", fontFamily:"sans-serif" }}>{c.text}</span>}
                    </li>
                  ))}
                </ul>
              </FadeUp>

            </div>
          )}

          {/* bottom bar */}
          <FadeUp delay={420}>
            <div style={{ marginTop:"2rem", height:1, background:"linear-gradient(90deg,transparent,rgba(13,148,136,0.45),transparent)" }} />
            <div style={{ paddingTop:"1rem", paddingBottom:"1.25rem", display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:"0.5rem" }}>
              <span style={{ color:"rgba(255,255,255,0.22)", fontSize:"0.78rem", fontFamily:"sans-serif" }}>© 2026 Felbo. All rights reserved.</span>
              <span style={{ color:"rgba(255,255,255,0.22)", fontSize:"0.78rem", fontFamily:"sans-serif" }}>System Operational</span>
            </div>
          </FadeUp>

        </div>
      </footer>

      <style>{`
        @keyframes mvp-ping  { 0%{transform:scale(1);opacity:.75} 100%{transform:scale(2.5);opacity:0} }
        @keyframes mvp-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
      `}</style>
    </div>
  );
}