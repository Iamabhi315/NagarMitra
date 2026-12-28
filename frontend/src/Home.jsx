import React from "react";
import "./Home.css";
import { useLanguage } from "./LanguageContext";

function Logo() {
  const { t } = useLanguage();

  return (
    <div className="brand">
      <div className="brand-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5 12 4l9 6.5" />
          <path d="M5 9v10h14V9" />
          <path d="M9 19v-6h6v6" />
          <path d="m9 9 2 2 4-4" />
        </svg>
      </div>

      <div>
        <h2>NagarMitra</h2>
        <span>{t("Your City, Your Voice", "आपका शहर, आपकी आवाज़")}</span>
      </div>
    </div>
  );
}

function ArrowIcon() {
  return <span className="arrow">↗</span>;
}

function Home() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <div className="homepage" id="home">
      <header className="navbar">
        <Logo />

        <nav className="nav-links">
          <a href="#home">{t("Home", "होम")}</a>
          <a href="#services">{t("Services", "सेवाएँ")}</a>
          <a href="#how-it-works">{t("How it works", "कैसे काम करता है")}</a>
          <a href="#about">{t("About us", "हमारे बारे में")}</a>
        </nav>

        <div className="nav-actions">
          <button className="language-btn" onClick={toggleLanguage}>
            {language === "en" ? "हिंदी" : "English"}
          </button>

          <a href="/login" className="login-btn">
            {t("Log in", "लॉग इन")}
          </a>

          <a href="/register" className="nav-cta">
            {t("Get started", "शुरू करें")} <ArrowIcon />
          </a>
        </div>
      </header>

      <main className="hero">
        <section className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            {t("SMARTER CITIES START HERE", "बेहतर शहरों की शुरुआत यहाँ से")}
          </div>

          <h1>
            {t("Your city.", "आपका शहर।")}
            <br />
            {t("Your voice.", "आपकी आवाज़।")}
            <br />
            <span>{t("Real change.", "असली बदलाव।")}</span>
          </h1>

          <p className="hero-description">
            {t(
              "Report civic issues, track their progress, and help build a better community. Your voice deserves to be heard.",
              "शहर की समस्याओं की शिकायत करें, उनकी प्रगति ट्रैक करें और बेहतर समुदाय बनाने में मदद करें। आपकी आवाज़ सुनी जानी चाहिए।"
            )}
          </p>

          <div className="hero-buttons">
            <a href="/register" className="primary-btn">
              {t("Report an issue", "समस्या की शिकायत करें")} <ArrowIcon />
            </a>

            <a href="/login" className="secondary-btn">
              {t("Track complaint", "शिकायत ट्रैक करें")} <span>→</span>
            </a>
          </div>

          <div className="hero-trust">
            <span>{t("✓ Transparent reporting", "✓ पारदर्शी शिकायत प्रक्रिया")}</span>
            <span>{t("✓ AI-powered assistance", "✓ AI आधारित सहायता")}</span>
          </div>
        </section>

        <section className="dashboard-preview">
          <div className="dashboard-top">
            <div className="assistant-icon">✦</div>
            <div>
              <h3>{t("NagarMitra AI Assistant", "नगरमित्र AI सहायक")}</h3>
              <p>{t("Your smart civic companion", "आपका स्मार्ट नागरिक साथी")}</p>
            </div>
            <span className="online-dot"></span>
          </div>

          <div className="chat-area">
            <div className="chat-message bot-message">
              {t("Hi there! 👋", "नमस्ते! 👋")}
              <br />
              {t(
                "What civic issue are you facing today?",
                "आज आपको शहर की कौन सी समस्या का सामना करना पड़ रहा है?"
              )}
            </div>

            <div className="chat-message user-message">
              {t(
                "There's garbage piling up near my street.",
                "मेरी सड़क के पास कचरा जमा हो रहा है।"
              )}
            </div>

            <div className="chat-message bot-message">
              {t(
                "I can help you report that! This sounds like a Waste Management issue. Let's get it resolved.",
                "मैं इसकी शिकायत करने में आपकी मदद कर सकता हूँ! यह कचरा प्रबंधन की समस्या लगती है। चलिए इसे हल करते हैं।"
              )}
            </div>
          </div>

          <div className="category-box">
            <div className="category-label">
              {t("SUGGESTED CATEGORY", "सुझाई गई श्रेणी")}
            </div>

            <div className="category-result">
              <div className="category-icon">♻</div>

              <div className="category-text">
                <strong>{t("Waste Management", "कचरा प्रबंधन")}</strong>
                <span>{t("Garbage & cleanliness", "कचरा और सफाई")}</span>
              </div>

              <span className="category-check">✓</span>
            </div>
          </div>

          <div className="chat-input">
            <span>
              {t("Describe your civic issue...", "अपनी समस्या बताएँ...")}
            </span>
            <button>↑</button>
          </div>

          <div className="floating-tag tag-top">
            <span>✓</span>
            {t("Complaint received", "शिकायत प्राप्त हुई")}
          </div>

          <div className="floating-tag tag-bottom">
            <span>✓</span>
            <div>
              <strong>{t("Issue resolved!", "समस्या हल हो गई!")}</strong>
              <small>{t("Community made better", "समुदाय अब बेहतर है")}</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;