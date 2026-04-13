import { Phone, Mail, ArrowRight } from "lucide-react";

const THEME = {
  gradientBg: "linear-gradient(135deg, #000000 0%, #042a2a 45%, #083F3F 100%)",
  cardBg: "rgba(8,63,63,0.18)",
  cardBorder: "rgba(74,222,128,0.12)",
};

const contacts = [
  {
    icon: <Phone size={24} color="#5eead4" />,
    iconStyle: {
      background: "linear-gradient(135deg,#041f1f,#083F3F)",
      border: "1px solid rgba(74,222,128,0.2)",
      animation: "pulseRing 3s ease-out infinite",
    },
    title: "Call Us",
    description: "Available for your queries and support.",
    value: "+91 88488 11505",
    href: "tel:+918848811505",
    delay: "0.15s",
  },
  {
    icon: <Mail size={24} color="#fff" />,
    iconStyle: { background: "linear-gradient(135deg,#166534,#5eead4)" },
    title: "Email Us",
    description: "Send us an email for any formal requests.",
    value: "felbocompany@gmail.com",
    href: "mailto:felbocompany@gmail.com",
    delay: "0.3s",
  },
];

export default function ContactUs() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes floatOrb {
          0%,100% { transform:translate(0,0) scale(1); }
          33%      { transform:translate(18px,-14px) scale(1.06); }
          66%      { transform:translate(-12px,10px) scale(0.95); }
        }
        @keyframes pulseRing {
          0%   { box-shadow:0 0 0 0 rgba(74,222,128,0.35); }
          70%  { box-shadow:0 0 0 12px rgba(74,222,128,0); }
          100% { box-shadow:0 0 0 0 rgba(74,222,128,0); }
        }
        .felbo-card {
          transition: border-color 0.3s, transform 0.3s, background 0.3s;
          position: relative; overflow: hidden;
        }
        .felbo-card:hover {
          border-color: rgba(74,222,128,0.28) !important;
          transform: translateY(-6px) scale(1.015);
          background: rgba(8,63,63,0.34) !important;
        }
        .felbo-card:hover .card-glow { opacity: 1 !important; }
        .felbo-link {
          display: inline-flex; align-items: center; gap: 6px;
          transition: color 0.2s, gap 0.2s;
          color: #5eead4; font-weight: 700; font-size: 15px; text-decoration: none;
        }
        .felbo-link:hover { color: #5eead4; gap: 10px; }
        .felbo-link:hover .link-arrow { transform: translateX(3px); }
        .link-arrow { transition: transform 0.2s; }
        .felbo-fadeup { animation: fadeUp 0.7s ease both; }
        .felbo-orb {
          position: absolute; border-radius: 50%;
          filter: blur(60px); pointer-events: none;
        }

        /* Responsive grid */
        @media (max-width: 600px) {
          .felbo-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .felbo-section {
            padding: 56px 20px 64px !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          .felbo-section {
            padding: 64px 28px 72px !important;
          }
        }
      `}</style>

      <section
        id="contact"
        className="felbo-section"
        style={{
          minHeight: "100vh",
          background: THEME.gradientBg,
          padding: "72px 32px 80px",
          fontFamily: "system-ui, sans-serif",
          overflow: "hidden", position: "relative",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}
      >
        {/* Ambient orbs */}
        <div className="felbo-orb" style={{ width:280, height:280, background:"rgba(8,63,63,0.7)", top:-70, left:-70, animation:"floatOrb 9s ease-in-out infinite" }} />
        <div className="felbo-orb" style={{ width:200, height:200, background:"rgba(74,222,128,0.08)", bottom:-50, right:-50, animation:"floatOrb 12s ease-in-out infinite reverse" }} />
        <div className="felbo-orb" style={{ width:150, height:150, background:"rgba(8,100,80,0.35)", top:"40%", left:"50%", animation:"floatOrb 7s ease-in-out 2s infinite" }} />

        {/* Heading */}
        <div
          className="felbo-fadeup"
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 2,
            marginBottom: 48,
            width: "100%",
            maxWidth: 720,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              margin: "0 0 14px",
              letterSpacing: -1,
              color: "#ffffff",
              lineHeight: 1.1,
            }}
          >
            Contact Us
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "clamp(17px, 2vw, 15px)",
              fontWeight: 700,
              maxWidth: 460,
              margin: "0 auto",
              lineHeight: 1.9,
            }}
          >
            Have questions or need assistance? We're here to help you get the best experience with Felbo.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="felbo-cards-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
            maxWidth: 750,
            width: "100%",
            position: "relative",
            zIndex: 2,
          }}
        >
          {contacts.map((c) => (
            <div
              key={c.title}
              className="felbo-card felbo-fadeup"
              style={{
                background: THEME.cardBg,
                border: `1px solid ${THEME.cardBorder}`,
                borderRadius: 20,
                padding: "32px 28px",
                animationDelay: c.delay,
              }}
            >
              <div className="card-glow" style={{
                position: "absolute", inset: 0, borderRadius: 20, pointerEvents: "none",
                background: "linear-gradient(135deg, rgba(74,222,128,0.06) 0%, transparent 60%)",
                opacity: 0, transition: "opacity 0.3s",
              }} />

              <div style={{ width:54, height:54, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:22, ...c.iconStyle }}>
                {c.icon}
              </div>

              <div style={{ width:40, height:2, borderRadius:2, background:"linear-gradient(90deg,#4ade80,transparent)", marginBottom:16 }} />

              <h2 style={{ color:"#fff", fontSize:19, fontWeight:700, margin:"0 0 8px" }}>{c.title}</h2>
              <p style={{ color:"rgba(255,255,255,0.42)", fontSize:14,fontWeight:500, margin:"0 0 20px", lineHeight:1.6 }}>{c.description}</p>

              <a className="felbo-link" href={c.href}>
                {c.value}
                <ArrowRight className="link-arrow" size={14} />
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}