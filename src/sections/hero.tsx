import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "../styles/hero.css";
import github from "../assets/icons/github.svg";
import githubLight from "../assets/icons/githubLight.svg";
import linkedin from "../assets/icons/in.svg";
import linkedinLight from "../assets/icons/linkedinLight.svg";
import wpp from "../assets/icons/wpp.svg";
import wppLight from "../assets/icons/wpp-ligth.svg";
import mail from "../assets/icons/mail.svg";
import mailLight from "../assets/icons/mailLight.svg";
import hero from "../assets/images/hero.jpeg";

export default function Hero() {
  const { t } = useTranslation("translation");
  const [visible, setVisible] = useState(false);
  const [isLight, setIsLight] = useState(() =>
    document.documentElement.classList.contains("light"),
  );

  useEffect(() => {
    setVisible(true);

    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.classList.contains("light"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className={`hero ${visible ? "fade-in" : ""}`}>
      <div className="hero-content">
        <div className="hero-text-section">
          <h1 className="hero-title">
            <span className="hero-title-highlight">{t("hero.greeting")}</span>
            {t("hero.greeting2")}
          </h1>

          <div className="hero-description">
            <p>{t("hero.description")}</p>
            <p>{t("hero.description2")}</p>
          </div>

          <div className="hero-tech-stack">
            <p> React • .NET • C# • SQL • JavaScript • HTML & CSS</p>
          </div>

          <div className="hero-actions">
            <a
              className="btn-primary"
              href="/JuanaCalzada-CV.pdf"
              download="JuanaCalzada-CV.pdf"
            >
              {t("hero.cv")}
            </a>
            <button className="btn-secondary">{t("hero.projects")}</button>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/juanifauusti"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <img src={isLight ? githubLight : github} alt="GitHub" />
            </a>
            <a
              href="https://www.linkedin.com/in/juanacalzada"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <img src={isLight ? linkedinLight : linkedin} alt="LinkedIn" />
            </a>
            <a
              href="https://wa.me/5491166144123?text=Hola%2C%20vengo%20de%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20contactarte"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <img src={isLight ? wppLight : wpp} alt="WhatsApp" />
            </a>
            <a href="mailto:juanacalzada01@gmail.com" aria-label="Email">
              <img src={isLight ? mailLight : mail} alt="Email" />
            </a>
          </div>
        </div>

        <div className="hero-image-section">
          <div className="hero-avatar-intro">
            <img
              src={hero}
              alt="Ilustración de Juana programando"
              className="hero-avatar"
            />
          </div>
          <h2 className="hero-subtitle">&lt; Frontend Developer /&gt;</h2>
        </div>
      </div>
    </section>
  );
}