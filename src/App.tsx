import { useState, useEffect } from "react";
import { Button, Card, Tag } from "antd";
import {
  SafetyOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  GlobalOutlined,
  ScanOutlined,
  ArrowRightOutlined,
  CheckCircleFilled,
  StarFilled,
  MenuOutlined,
  CloseOutlined,
  HeartFilled,
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  PlayCircleOutlined,
  TeamOutlined,
} from "@ant-design/icons";

const COLORS = {
  primary: "#E91E63",
  primaryLight: "#F48FB1",
  primaryDark: "#AD1457",
  primaryGhost: "rgba(233,30,99,0.08)",
  white: "#FFFFFF",
  offWhite: "#FFF8FB",
  grayLight: "#F5F5F5",
  grayMid: "#E0E0E0",
  grayText: "#9E9E9E",
  dark: "#212121",
  darkMid: "#424242",
  accent: "#FF6090",
  gold: "#FFC107",
};

const font = "'Chakra Petch', sans-serif";

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: ${font}; min-height: 100vh; background: linear-gradient(180deg, #fff8fb 0%, #ffffff 38%, #fff1f7 100%); color: ${COLORS.dark}; }
  html, body, #root { min-height: 100%; }
  a { color: inherit; text-decoration: none; }
  button, input, textarea, select { font-family: inherit; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${COLORS.grayLight}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.primaryLight}; border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(233,30,99,0.3); }
    50% { box-shadow: 0 0 0 14px rgba(233,30,99,0); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    14% { transform: scale(1.18); }
    28% { transform: scale(1); }
    42% { transform: scale(1.12); }
    70% { transform: scale(1); }
  }

  .fade-up { animation: fadeUp 0.7s ease both; }
  .fade-up-d1 { animation: fadeUp 0.7s ease 0.15s both; }
  .fade-up-d2 { animation: fadeUp 0.7s ease 0.3s both; }
  .fade-up-d3 { animation: fadeUp 0.7s ease 0.45s both; }
  .fade-up-d4 { animation: fadeUp 0.7s ease 0.6s both; }

  .feature-card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 20px 48px rgba(233,30,99,0.14) !important; }
  .feature-card { transition: transform 0.32s cubic-bezier(.25,.8,.25,1), box-shadow 0.32s ease !important; }

  .cta-btn-primary:hover { background: ${COLORS.primaryDark} !important; transform: translateY(-2px); box-shadow: 0 8px 28px rgba(233,30,99,0.4) !important; }
  .cta-btn-primary { transition: all 0.25s ease !important; }
  .cta-btn-outline:hover { background: ${COLORS.primaryGhost} !important; transform: translateY(-2px); border-color: ${COLORS.primary} !important; color: ${COLORS.primary} !important; }
  .cta-btn-outline { transition: all 0.25s ease !important; }

  .nav-link:hover { color: ${COLORS.primary} !important; }
  .nav-link { transition: color 0.2s; cursor: pointer; }

  .stat-card:hover { border-color: ${COLORS.primary} !important; }
  .stat-card { transition: border-color 0.25s; }

  .testimonial-card:hover { box-shadow: 0 12px 40px rgba(233,30,99,0.12) !important; }
  .testimonial-card { transition: box-shadow 0.3s; }

  .ant-carousel .slick-dots li button { background: ${COLORS.primaryLight} !important; }
  .ant-carousel .slick-dots li.slick-active button { background: ${COLORS.primary} !important; }
  
  /* Responsive tweaks */
  @media (max-width: 1024px) {
    body { font-size: 15px; }
    .hero-grid, .main-content-grid { gap: 36px !important; padding: 0 12px; }
    .features-grid { gap: 20px !important; }
  }

  @media (max-width: 860px) {
    body { font-size: 14px; }
    .hero-grid, .main-content-grid, .features-grid, .testimonials-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
    header { position: relative; padding: 8px 12px !important; }
    header > div { height: auto !important; padding: 8px 12px !important; }
    .desktop-nav { display: none !important; }
    .mobile-menu-btn { display: flex !important; }
    .feature-card { padding: 18px !important; }
    .cta-btn-primary, .cta-btn-outline { height: 48px !important; padding: 0 18px !important; }
  }

  @media (max-width: 640px) {
    body { font-size: 13px; }
    .hero-grid { padding: 28px 12px !important; }
    h1, h2, h3 { line-height: 1.12; }
    .features-grid { grid-template-columns: 1fr !important; }
    .feature-card { border-radius: 12px !important; }
    .footer-grid { grid-template-columns: 1fr 1fr !important; }
  }

  @media (max-width: 480px) {
    body { font-size: 12px; }
    .hero-grid { gap: 20px !important; }
    .cta-btn-primary, .cta-btn-outline { font-size: 14px !important; height: 44px !important; }
    .footer-grid { grid-template-columns: 1fr !important; }
    .nav-link { font-size: 13px !important; }
  }

`;

// ─────────────── DECORATIVE ELEMENTS ───────────────

const PetalDecor = ({ style = {} }) => (
  <svg
    width="60"
    height="60"
    viewBox="0 0 60 60"
    style={{ opacity: 0.13, ...style }}
  >
    <ellipse
      cx="30"
      cy="15"
      rx="8"
      ry="14"
      fill={COLORS.primary}
      transform="rotate(0 30 30)"
    />
    <ellipse
      cx="30"
      cy="15"
      rx="8"
      ry="14"
      fill={COLORS.primary}
      transform="rotate(60 30 30)"
    />
    <ellipse
      cx="30"
      cy="15"
      rx="8"
      ry="14"
      fill={COLORS.primary}
      transform="rotate(120 30 30)"
    />
    <ellipse
      cx="30"
      cy="15"
      rx="8"
      ry="14"
      fill={COLORS.primary}
      transform="rotate(180 30 30)"
    />
    <ellipse
      cx="30"
      cy="15"
      rx="8"
      ry="14"
      fill={COLORS.primary}
      transform="rotate(240 30 30)"
    />
    <ellipse
      cx="30"
      cy="15"
      rx="8"
      ry="14"
      fill={COLORS.primary}
      transform="rotate(300 30 30)"
    />
  </svg>
);

const RingDecor = ({ size = 80, style = {} }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    style={{ opacity: 0.07, ...style }}
  >
    <circle
      cx="40"
      cy="40"
      r="32"
      fill="none"
      stroke={COLORS.primary}
      strokeWidth="8"
    />
    <circle
      cx="40"
      cy="40"
      r="20"
      fill="none"
      stroke={COLORS.primary}
      strokeWidth="4"
    />
  </svg>
);

// ─────────────── LOGO PLACEHOLDER ───────────────

const LogoPlaceholder = () => (
  <div
    style={{
      width: 52,
      height: 52,
      borderRadius: 14,
      background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: `0 4px 16px rgba(233,30,99,0.35)`,
      flexShrink: 0,
      animation: "pulse 2.5s infinite",
    }}
  >
    <HeartFilled
      style={{
        fontSize: 26,
        color: "#fff",
        animation: "heartbeat 1.8s infinite",
      }}
    />
  </div>
);

// ─────────────── HEADER ───────────────

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Accueil", "Fonctionnalités", "Tarifs", "Contact"];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.97)" : COLORS.white,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled
          ? "0 4px 30px rgba(0,0,0,0.08)"
          : "0 1px 0 rgba(0,0,0,0.06)",
        transition: "all 0.3s ease",
        borderBottom: `1px solid ${COLORS.grayMid}`,
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "0 24px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* LEFT: Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexShrink: 0,
          }}
        >
          <LogoPlaceholder />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: 1.15,
            }}
          >
            <span
              style={{
                fontFamily: font,
                fontWeight: 700,
                fontSize: 15,
                color: COLORS.primary,
                letterSpacing: "0.02em",
              }}
            >
              GEM
            </span>
            <span
              style={{
                fontFamily: font,
                fontSize: 10,
                color: COLORS.grayText,
                letterSpacing: "0.04em",
              }}
            >
              Plateforme Officielle
            </span>
          </div>
        </div>

        {/* CENTER: Title */}
        <div
          style={{
            flex: 1,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <h1
            style={{
              fontFamily: font,
              fontWeight: 700,
              fontSize: "clamp(13px, 2vw, 20px)",
              color: COLORS.dark,
              margin: 0,
              letterSpacing: "0.01em",
              lineHeight: 1.2,
            }}
          >
            Gestion Électronique des Mariages
          </h1>
          <p
            style={{
              fontFamily: font,
              fontWeight: 300,
              fontSize: "clamp(10px, 1.2vw, 12px)",
              color: COLORS.grayText,
              margin: 0,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Moderniser • Sécuriser • Simplifier
          </p>
        </div>

        {/* RIGHT: Nav + Illustration zone */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexShrink: 0,
          }}
        >
          {/* Desktop Nav */}
          <nav
            style={{ display: "flex", gap: 24, alignItems: "center" }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <span
                key={link}
                className="nav-link"
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  fontWeight: 500,
                  color: COLORS.darkMid,
                  letterSpacing: "0.02em",
                }}
              >
                {link}
              </span>
            ))}
          </nav>
          <Button
            type="primary"
            style={{
              background: COLORS.primary,
              border: "none",
              borderRadius: 999,
              padding: "0 22px",
              height: 40,
              fontFamily: font,
              fontWeight: 700,
              boxShadow: "0 12px 30px rgba(233,30,99,0.18)",
            }}
          >
            Connexion
          </Button>

          {/* Illustration zone / CTA */}
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.primaryLight}40, ${COLORS.primary}20)`,
              border: `2px solid ${COLORS.primaryLight}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {/* Placeholder for header right image */}
            <span style={{ fontSize: 20 }}>💍</span>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: COLORS.primary,
              fontSize: 22,
              padding: 4,
              display: "none",
            }}
            className="mobile-menu-btn"
          >
            {menuOpen ? <CloseOutlined /> : <MenuOutlined />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: 72,
            left: 0,
            right: 0,
            background: COLORS.white,
            borderTop: `1px solid ${COLORS.grayMid}`,
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            padding: "16px 24px",
            animation: "fadeIn 0.2s ease",
            zIndex: 99,
          }}
        >
          {navLinks.map((link) => (
            <div
              key={link}
              style={{
                padding: "12px 0",
                borderBottom: `1px solid ${COLORS.grayLight}`,
                fontFamily: font,
                fontSize: 14,
                fontWeight: 500,
                color: COLORS.darkMid,
                cursor: "pointer",
              }}
            >
              {link}
            </div>
          ))}
          <Button
            type="primary"
            block
            style={{
              marginTop: 16,
              background: COLORS.primary,
              border: "none",
              fontFamily: font,
              fontWeight: 600,
            }}
          >
            Connexion
          </Button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
};

// ─────────────── HERO SECTION ───────────────

const Hero = () => (
  <section
    style={{
      background: `linear-gradient(135deg, #fff7fb 0%, #ffffff 40%, #fff0f5 100%)`,
      padding: "88px 24px 68px",
      position: "relative",
      overflow: "hidden",
      borderRadius: 36,
      boxShadow: `0 28px 80px rgba(233,30,99,0.08)`,
      margin: "32px 0",
    }}
  >
    {/* Background decorations */}
    <div
      style={{
        position: "absolute",
        top: -20,
        left: -20,
        pointerEvents: "none",
      }}
    >
      <RingDecor size={200} />
    </div>
    <div
      style={{
        position: "absolute",
        bottom: -30,
        right: -30,
        pointerEvents: "none",
      }}
    >
      <RingDecor size={240} />
    </div>
    <PetalDecor
      style={{ position: "absolute", top: 40, right: "15%", opacity: 0.1 }}
    />
    <PetalDecor
      style={{ position: "absolute", bottom: 40, left: "10%", opacity: 0.08 }}
    />

    <div
      style={{
        maxWidth: 1320,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 60,
        alignItems: "center",
      }}
      className="hero-grid"
    >
      {/* Left */}
      <div className="fade-up">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: COLORS.primaryGhost,
            border: `1px solid ${COLORS.primaryLight}`,
            borderRadius: 100,
            padding: "6px 16px",
            marginBottom: 24,
          }}
        >
          <StarFilled style={{ color: COLORS.primary, fontSize: 12 }} />
          <span
            style={{
              fontFamily: font,
              fontSize: 12,
              fontWeight: 600,
              color: COLORS.primary,
              letterSpacing: "0.08em",
            }}
          >
            PLATEFORME OFFICIELLE 2025
          </span>
        </div>

        <h2
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: "clamp(28px, 4vw, 52px)",
            color: COLORS.dark,
            lineHeight: 1.15,
            marginBottom: 20,
          }}
        >
          La Gestion des{" "}
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Mariages
          </span>{" "}
          Réinventée
        </h2>

        <p
          style={{
            fontFamily: font,
            fontWeight: 300,
            fontSize: 16,
            lineHeight: 1.8,
            color: COLORS.darkMid,
            marginBottom: 32,
            maxWidth: 520,
          }}
        >
          Une plateforme numérique moderne, sécurisée et intuitive pour
          dématérialiser l'enregistrement des mariages, automatiser les
          documents officiels et garantir un suivi administratif irréprochable.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >
          <Button
            type="primary"
            size="large"
            icon={<ArrowRightOutlined />}
            className="cta-btn-primary"
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
              border: "none",
              fontFamily: font,
              fontWeight: 600,
              height: 52,
              padding: "0 32px",
              borderRadius: 12,
              fontSize: 15,
              boxShadow: `0 6px 20px rgba(233,30,99,0.35)`,
            }}
          >
            Commencer
          </Button>
          <Button
            size="large"
            className="cta-btn-outline"
            icon={<PlayCircleOutlined />}
            style={{
              border: `2px solid ${COLORS.primary}`,
              color: COLORS.primary,
              fontFamily: font,
              fontWeight: 600,
              height: 52,
              padding: "0 28px",
              borderRadius: 12,
              fontSize: 15,
              background: "transparent",
            }}
          >
            Découvrir
          </Button>
          <Button
            size="large"
            className="cta-btn-primary"
            icon={<FolderOpenOutlined />}
            style={{
              background: `linear-gradient(135deg, ${COLORS.primaryDark}, #880E4F)`,
              border: "none",
              fontFamily: font,
              fontWeight: 600,
              height: 52,
              padding: "0 28px",
              borderRadius: 12,
              fontSize: 15,
              boxShadow: `0 6px 20px rgba(173,20,87,0.3)`,
            }}
          >
            Créer un dossier
          </Button>
        </div>

        {/* Trust indicators */}
        <div
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {[
            { icon: <CheckCircleFilled />, text: "Certifié conforme" },
            { icon: <SafetyOutlined />, text: "Données sécurisées" },
            { icon: <GlobalOutlined />, text: "Accessible 24h/7j" },
          ].map((item, i) => (
            <div
              key={i}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <span style={{ color: COLORS.primary, fontSize: 14 }}>
                {item.icon}
              </span>
              <span
                style={{
                  fontFamily: font,
                  fontSize: 12,
                  fontWeight: 500,
                  color: COLORS.grayText,
                }}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Illustration zone */}
      <div className="fade-up-d2" style={{ position: "relative" }}>
        <div
          style={{
            borderRadius: 34,
            background: `linear-gradient(135deg, ${COLORS.primaryGhost}, rgba(255,96,144,0.08))`,
            border: `1px solid ${COLORS.primaryLight}40`,
            padding: 36,
            minHeight: 420,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            animation: "float 5s ease-in-out infinite",
            position: "relative",
            overflow: "hidden",
            boxShadow: `0 30px 80px rgba(233,30,99,0.14)`,
          }}
        >
          {/* Decorative rings inside card */}
          <div
            style={{ position: "absolute", top: -40, right: -40, opacity: 0.2 }}
          >
            <RingDecor size={160} style={{ opacity: 1 }} />
          </div>

          {/* Image placeholder */}
          <div
            style={{
              width: 160,
              height: 160,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.primaryLight}40, ${COLORS.primary}20)`,
              border: `3px dashed ${COLORS.primaryLight}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 52, marginBottom: 4 }}>💍</span>
            <span
              style={{
                fontFamily: font,
                fontSize: 10,
                color: COLORS.primaryLight,
                textAlign: "center",
                letterSpacing: "0.06em",
              }}
            >
              ESPACE IMAGE
            </span>
          </div>

          <h3
            style={{
              fontFamily: font,
              fontWeight: 600,
              fontSize: 18,
              color: COLORS.primary,
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Dossier Numérique Sécurisé
          </h3>
          <p
            style={{
              fontFamily: font,
              fontSize: 13,
              fontWeight: 300,
              color: COLORS.grayText,
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            Gérez l'intégralité de votre processus marital en ligne avec notre
            système certifié
          </p>

          {/* Mini stats */}
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 24,
              background: "rgba(255,255,255,0.8)",
              borderRadius: 12,
              padding: "12px 20px",
              backdropFilter: "blur(8px)",
            }}
          >
            {[
              { val: "98%", label: "Satisfaction" },
              { val: "12K+", label: "Mariages" },
              { val: "100%", label: "Sécurisé" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: font,
                    fontWeight: 700,
                    fontSize: 18,
                    color: COLORS.primary,
                  }}
                >
                  {s.val}
                </div>
                <div
                  style={{
                    fontFamily: font,
                    fontSize: 10,
                    color: COLORS.grayText,
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <style>{`
      @media (max-width: 860px) {
        .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      }
    `}</style>
  </section>
);

// ─────────────── FEATURES ───────────────

const features = [
  {
    icon: <ScanOutlined />,
    title: "Numérisation des Mariages",
    desc: "Dématérialisez entièrement le processus d'enregistrement civil avec capture optique et validation automatique.",
    color: "#E91E63",
  },
  {
    icon: <SafetyOutlined />,
    title: "Sécurité des Données",
    desc: "Chiffrement militaire AES-256, authentification biométrique et audit trail complet de chaque action.",
    color: "#AD1457",
  },
  {
    icon: <FileTextOutlined />,
    title: "Génération Automatique",
    desc: "Production instantanée de tous les documents officiels : actes, certificats, extraits et livrets de famille.",
    color: "#E91E63",
  },
  {
    icon: <FolderOpenOutlined />,
    title: "Suivi des Dossiers",
    desc: "Tableau de bord temps réel avec notifications, historique complet et statut de chaque étape administrative.",
    color: "#AD1457",
  },
  {
    icon: <GlobalOutlined />,
    title: "Accessibilité en Ligne",
    desc: "Disponible 24h/24, 7j/7 depuis n'importe quel appareil.",
    color: "#E91E63",
  },
];

const FeaturesSection = () => (
  <section style={{ padding: "80px 24px", background: COLORS.white }}>
    <div style={{ maxWidth: 1320, margin: "0 auto" }}>
      <div
        style={{ textAlign: "center", marginBottom: 56 }}
        className="fade-up"
      >
        <Tag
          color={COLORS.primary}
          style={{
            fontFamily: font,
            fontWeight: 600,
            fontSize: 11,
            letterSpacing: "0.1em",
            borderRadius: 100,
            padding: "4px 16px",
            marginBottom: 16,
            border: `1px solid ${COLORS.primaryLight}`,
          }}
        >
          NOS FONCTIONNALITÉS
        </Tag>
        <h2
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: "clamp(26px, 3.5vw, 42px)",
            color: COLORS.dark,
            margin: "8px 0",
          }}
        >
          Tout ce dont vous avez besoin
        </h2>
        <p
          style={{
            fontFamily: font,
            fontWeight: 300,
            fontSize: 16,
            color: COLORS.grayText,
            maxWidth: 560,
            margin: "0 auto",
          }}
        >
          Une suite complète d'outils pour une administration matrimoniale
          moderne, efficace et conforme aux exigences légales.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24,
        }}
        className="features-grid"
      >
        {features.map((f, i) => (
          <Card
            key={i}
            className={`feature-card fade-up-d${Math.min(i, 4)}`}
            style={{
              borderRadius: 26,
              border: `1px solid ${COLORS.grayMid}`,
              boxShadow: "0 24px 65px rgba(0,0,0,0.08)",
              overflow: "hidden",
              background: COLORS.white,
            }}
            bodyStyle={{ padding: "30px 28px" }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: `linear-gradient(135deg, ${f.color}18, ${f.color}08)`,
                border: `1px solid ${f.color}25`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
                fontSize: 22,
                color: f.color,
              }}
            >
              {f.icon}
            </div>
            <h3
              style={{
                fontFamily: font,
                fontWeight: 600,
                fontSize: 16,
                color: COLORS.dark,
                marginBottom: 10,
              }}
            >
              {f.title}
            </h3>
            <p
              style={{
                fontFamily: font,
                fontWeight: 300,
                fontSize: 13.5,
                color: COLORS.grayText,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {f.desc}
            </p>
            <div
              style={{
                marginTop: 18,
                display: "flex",
                alignItems: "center",
                gap: 4,
                color: f.color,
                fontSize: 13,
                fontFamily: font,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              En savoir plus <ArrowRightOutlined style={{ fontSize: 11 }} />
            </div>
          </Card>
        ))}
      </div>
    </div>
    <style>{`
      @media (max-width: 960px) { .features-grid { grid-template-columns: 1fr 1fr !important; } }
      @media (max-width: 600px) { .features-grid { grid-template-columns: 1fr !important; } }
    `}</style>
  </section>
);

// ─────────────── CTA BANNER ───────────────

const CTABanner = () => (
  <section
    style={{
      padding: "72px 24px",
      background: `radial-gradient(circle at top left, rgba(255, 255, 255, 0.18), transparent 32%), linear-gradient(135deg, ${COLORS.primaryDark}, ${COLORS.primary}, ${COLORS.accent})`,
      position: "relative",
      overflow: "hidden",
      textAlign: "center",
      borderRadius: 32,
      boxShadow: `0 28px 90px rgba(102,16,52,0.18)`,
      margin: "40px 0",
    }}
  >
    <div style={{ position: "absolute", top: -60, left: -60, opacity: 0.1 }}>
      <RingDecor size={300} style={{ opacity: 1 }} />
    </div>
    <div
      style={{ position: "absolute", bottom: -60, right: -60, opacity: 0.1 }}
    >
      <RingDecor size={280} style={{ opacity: 1 }} />
    </div>
    <div
      style={{
        position: "relative",
        zIndex: 1,
        maxWidth: 680,
        margin: "0 auto",
      }}
    >
      <div style={{ fontSize: 48, marginBottom: 16 }}>💍</div>
      <h2
        style={{
          fontFamily: font,
          fontWeight: 700,
          fontSize: "clamp(24px, 3.5vw, 42px)",
          color: COLORS.white,
          marginBottom: 16,
          lineHeight: 1.2,
        }}
      >
        Prêt à moderniser votre administration matrimoniale ?
      </h2>
      <p
        style={{
          fontFamily: font,
          fontWeight: 300,
          fontSize: 16,
          color: "rgba(255,255,255,0.85)",
          marginBottom: 36,
          lineHeight: 1.7,
        }}
      >
        Rejoignez les 150+ communes qui font confiance à GEM pour une gestion
        civile moderne, rapide et sécurisée.
      </p>
      <div
        style={{
          display: "flex",
          gap: 16,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Button
          size="large"
          style={{
            background: COLORS.white,
            color: COLORS.primary,
            border: "none",
            fontFamily: font,
            fontWeight: 700,
            height: 54,
            padding: "0 36px",
            borderRadius: 14,
            fontSize: 16,
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          }}
          className="cta-btn-primary"
          icon={<ArrowRightOutlined />}
        >
          Démarrer maintenant
        </Button>
        <Button
          size="large"
          style={{
            background: "transparent",
            color: COLORS.white,
            border: "2px solid rgba(255,255,255,0.7)",
            fontFamily: font,
            fontWeight: 600,
            height: 54,
            padding: "0 32px",
            borderRadius: 14,
            fontSize: 16,
          }}
          className="cta-btn-outline"
          icon={<TeamOutlined />}
        >
          Contacter l'équipe
        </Button>
      </div>
    </div>
  </section>
);

// ─────────────── FOOTER ───────────────

const Footer = () => (
  <footer
    style={{
      background: COLORS.dark,
      padding: "56px 24px 28px",
      color: COLORS.white,
    }}
  >
    <div style={{ maxWidth: 1320, margin: "0 auto" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 40,
          marginBottom: 48,
          paddingBottom: 40,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
        className="footer-grid"
      >
        {/* Brand */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <LogoPlaceholder />
            <div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 16,
                  color: COLORS.white,
                }}
              >
                GEM Platform
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontSize: 11,
                  color: "rgba(255,255,255,0.45)",
                  letterSpacing: "0.05em",
                }}
              >
                Gestion Électronique des Mariages
              </div>
            </div>
          </div>
          <p
            style={{
              fontFamily: font,
              fontSize: 13,
              fontWeight: 300,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.8,
              marginBottom: 20,
            }}
          >
            La plateforme officielle de dématérialisation des actes
            matrimoniaux, au service des administrations et des citoyens.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            {["📘", "🐦", "📷", "💼"].map((ico, i) => (
              <div
                key={i}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: 16,
                  transition: "background 0.2s",
                }}
              >
                {ico}
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          {
            title: "Plateforme",
            links: [
              "Fonctionnalités",
              "Tarifs",
              "Documentation",
              "API",
              "Sécurité",
            ],
          },
          {
            title: "Support",
            links: [
              "Centre d'aide",
              "Formation",
              "Communauté",
              "Statut",
              "Contact",
            ],
          },
          {
            title: "Légal",
            links: [
              "Conditions",
              "Confidentialité",
              "RGPD",
              "Mentions légales",
              "Accessibilité",
            ],
          },
        ].map((col, i) => (
          <div key={i}>
            <h4
              style={{
                fontFamily: font,
                fontWeight: 600,
                fontSize: 13,
                color: COLORS.white,
                marginBottom: 16,
                letterSpacing: "0.05em",
              }}
            >
              {col.title}
            </h4>
            {col.links.map((link) => (
              <div
                key={link}
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 10,
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
                className="nav-link"
              >
                {link}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Contact row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 32,
        }}
      >
        {[
          { icon: <PhoneOutlined />, text: "+213 (0) 21 XX XX XX" },
          { icon: <MailOutlined />, text: "contact@gem-platform.example" },
          {
            icon: <EnvironmentOutlined />,
            text: "Ministère de l'Intérieur, Alger",
          },
        ].map((c, i) => (
          <div
            key={i}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <span style={{ color: COLORS.primary, fontSize: 14 }}>
              {c.icon}
            </span>
            <span
              style={{
                fontFamily: font,
                fontSize: 13,
                fontWeight: 300,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              {c.text}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 20,
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <p
          style={{
            fontFamily: font,
            fontSize: 12,
            fontWeight: 300,
            color: "rgba(255,255,255,0.35)",
            margin: 0,
          }}
        >
          © 2025 GEM Platform — Tous droits réservés
        </p>
        <p
          style={{
            fontFamily: font,
            fontSize: 12,
            fontWeight: 300,
            color: "rgba(255,255,255,0.35)",
            margin: 0,
          }}
        >
          Fait avec{" "}
          <HeartFilled
            style={{ color: COLORS.primary, fontSize: 10, margin: "0 4px" }}
          />{" "}
          pour moderniser l'administration
        </p>
      </div>
    </div>

    <style>{`
      @media (max-width: 860px) {
        .footer-grid { grid-template-columns: 1fr 1fr !important; }
      }
      @media (max-width: 500px) {
        .footer-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>
  </footer>
);

// ─────────────── APP ───────────────

export default function App() {
  return (
    <>
      <style>{globalStyle}</style>
      <div style={{ minHeight: "100vh", fontFamily: font }}>
        <Header />
        <main>
          <Hero />
          <FeaturesSection />
          <CTABanner />
        </main>
        <Footer />
      </div>
    </>
  );
}
