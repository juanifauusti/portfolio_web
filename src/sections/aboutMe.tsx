import "../styles/aboutMe.css";
import Me from "../assets/images/me.jpg";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const iconModules = import.meta.glob("../assets/icons/tech/*", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getIcon = (fileName: string) =>
  iconModules[`../assets/icons/${fileName}`] ?? "";

interface TechItem {
  name: string;
  category: string;
  icon: string;
}

const TECHNOLOGIES: TechItem[] = [
  { name: "React", category: "Frontend", icon: "react.svg" },
  { name: "Next.js", category: "Framework", icon: "nextjs.svg" },
  { name: "TypeScript", category: "Language", icon: "typescript.svg" },
  { name: "JavaScript", category: "Language", icon: "javascript.svg" },
  { name: "HTML5", category: "Markup", icon: "html.svg" },
  { name: "CSS3", category: "Styling", icon: "css.svg" },
  { name: "Tailwind", category: "CSS Framework", icon: "tailwind.svg" },
  { name: "React Native", category: "Mobile", icon: "react-native.svg" },
  { name: "Expo", category: "Mobile", icon: "expo.svg" },
  { name: "C#", category: "Language", icon: "csharp.svg" },
  { name: ".NET", category: "Backend", icon: "dotnet.svg" },
  { name: "Node.js", category: "Runtime", icon: "nodejs.svg" },
  { name: "SQL Server", category: "Database", icon: "sqlserver.svg" },
  { name: "PostgreSQL", category: "Database", icon: "postgresql.svg" },
  { name: "Git", category: "Version Control", icon: "git.svg" },
  { name: "GitHub", category: "Platform", icon: "github.svg" },
  { name: "Figma", category: "UI/UX Design", icon: "figma.svg" },
  { name: "Sanity", category: "Headless CMS", icon: "sanity.svg" },
  { name: "Vercel", category: "Deployment", icon: "vercel.svg" },
  { name: "VS Code", category: "Code Editor", icon: "vscode.svg" },
];

export default function AboutMe() {
  const { t } = useTranslation("translation");
  const technologiesBoxes = Array.from({ length: 20 }, (_, i) => i);
  const [activeService, setActiveService] = useState(1);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const services = [0, 1, 2];

  const previousService = () => {
    setActiveService((current) =>
      current === 0 ? services.length - 1 : current - 1,
    );
  };

  const nextService = () => {
    setActiveService((current) => (current + 1) % services.length);
  };

  const visibleServices = services.map((_, offset) => {
    const index =
      (activeService + offset - 1 + services.length) % services.length;
    return { index };
  });

  const handleTouchEnd = (touchEnd: number) => {
    if (touchStart === null) return;

    const distance = touchStart - touchEnd;
    if (Math.abs(distance) > 50) {
      if (distance > 0) {
        nextService();
      } else {
        previousService();
      }
    }
    setTouchStart(null);
  };

  return (
    <section id="aboutMe" className="about-section">
      <h2 className="section-title">{t("about.title")}</h2>
      <div className="about-container">
        <div className="image-wrapper">
          <img
            src={Me}
            alt={t("about.profile_alt")}
            className="profile-image"
          />
        </div>
        <div className="about-text">
          <p>
            {t("about.education.before_degree")}{" "}
            <span className="highlight">{t("about.education.degree")}</span>{" "}
            {t("about.education.after_degree")}{" "}
            <span className="highlight">
              {t("about.education.problem_solving")}
            </span>
          </p>
          <p>
            {t("about.experience.before_highlights")}{" "}
            <span className="highlight">
              {t("about.experience.highlights")}
            </span>{" "}
            {t("about.experience.between_highlights")}{" "}
            <span className="highlight">
              {t("about.experience.responsive")}
            </span>
            .
          </p>
          <p>
            <span className="highlight">{t("about.deployment.highlight")}</span>{" "}
            {t("about.deployment.text")}
          </p>
        </div>
      </div>
      <h2 className="section-title">{t("about.services.title")}</h2>
      <div
        className="services-carousel"
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
      >
        <button
          className="carousel-arrow carousel-arrow-left"
          type="button"
          onClick={previousService}
          aria-label={t("about.services.previous")}
        >
          ‹
        </button>

        <div className="services-container" aria-live="polite">
          {visibleServices.map((service, position) => (
            <div
              key={service.index}
              className={`service-card ${
                position === 1 ? "highlighted" : "service-card-side"
              }`}
            >
              <h3>{t(`about.services.cards.${service.index}.title`)}</h3>
              <span className="service-subtitle">
                {t(`about.services.cards.${service.index}.subtitle`)}
              </span>
              {position === 1 && (
                <p className="service-description">
                  {t(`about.services.cards.${service.index}.description`)}
                </p>
              )}
              <span className="service-technologies">
                {t(`about.services.cards.${service.index}.technologies`)}
              </span>
            </div>
          ))}
        </div>

        <button
          className="carousel-arrow carousel-arrow-right"
          type="button"
          onClick={nextService}
          aria-label={t("about.services.next")}
        >
          ›
        </button>

        <div className="carousel-dots" aria-label={t("about.services.select")}>
          {services.map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === activeService ? "active" : ""}
              onClick={() => setActiveService(index)}
              aria-label={`${t("about.services.go_to")} ${index + 1}`}
              aria-current={index === activeService ? "true" : undefined}
            />
          ))}
        </div>
      </div>
      <h2 className="section-title">{t("about.technologies")}</h2>
      <div className="tech-grid">
        {technologiesBoxes.map((boxIndex) => (
          <div key={boxIndex} className="tech-box">
            {boxIndex < 2 && (
              <div className="tech-icon-content">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
                </svg>
                <span className="tech-title">VS Code</span>
                <span className="tech-sub">Code Editor</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
