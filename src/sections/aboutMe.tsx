import "../styles/aboutMe.css";
import Me from "../assets/images/me.jpg";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const iconModules = import.meta.glob("../assets/icons/tech/*.svg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getIcon = (fileName: string) =>
  iconModules[`../assets/icons/tech/${fileName}`] ?? "";

interface TechItem {
  name: string;
  category: string;
  icon: string;
}

const TECHNOLOGIES: TechItem[] = [
  { name: ".NET", category: "Backend", icon: "dotnet-icon.svg" },
  { name: "C#", category: "Language", icon: "csharp-icon.svg" },
  { name: "Canva", category: "Design", icon: "canva-icon.svg" },
  { name: "Entity Framework", category: "Backend", icon: "entityFramework-icon.svg" },
  { name: "Expo", category: "Mobile", icon: "expo-icon.svg" },
  { name: "Express.js", category: "Backend", icon: "expressjs-icon.svg" },
  { name: "Figma", category: "UI/UX Design", icon: "figma-icon.svg" },
  { name: "Firebase", category: "Backend", icon: "firebase-icon.svg" },
  { name: "GitHub", category: "Platform", icon: "github-icon.svg" },
  { name: "HTML5", category: "Markup", icon: "html-icon.svg" },
  { name: "JavaScript", category: "Language", icon: "javascript-icon.svg" },
  { name: "MongoDB", category: "Database", icon: "mongoDB-icon.svg" },
  { name: "Node.js", category: "Runtime", icon: "nodejs-icon.svg" },
  { name: "PostgreSQL", category: "Database", icon: "postgreSQL-icon.svg" },
  { name: "Powershell", category: "Scripting", icon: "powershell-icon.svg" },
  { name: "Prisma", category: "ORM", icon: "prisma-icon.svg" },
  { name: "Python", category: "Language", icon: "python-icon.svg" },
  { name: "React", category: "Frontend", icon: "react-icon.svg" },
  { name: "SQL Server", category: "Database", icon: "sql-icon.svg" },
  { name: "Trello", category: "Productivity", icon: "trello-icon.svg" },
  { name: "TypeScript", category: "Language", icon: "typescript-icon.svg" },
  { name: "Vercel", category: "Deployment", icon: "vercel-icon.svg" },
  { name: "Visual Studio", category: "Code Editor", icon: "visualstudio-icon.svg" },
  { name: "Vite", category: "Build Tool", icon: "vite-icon.svg" },
  { name: "VS Code", category: "Code Editor", icon: "vsCode-icon.svg" },
];

const FIRST_ROW_TECH = TECHNOLOGIES.slice(0, 13);
const SECOND_ROW_TECH = TECHNOLOGIES.slice(13);

export default function AboutMe() {
  const { t } = useTranslation("translation");
  const [activeService, setActiveService] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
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

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveService((current) => (current + 1) % services.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, services.length]);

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
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={(event) => {
          setIsPaused(true);
          setTouchStart(event.touches[0].clientX);
        }}
        onTouchEnd={(event) => {
          handleTouchEnd(event.changedTouches[0].clientX);
          setIsPaused(false);
        }}
      >
        <div className="services-stage" aria-live="polite">
          {services.map((serviceIndex) => {
            let positionClass = "is-center";
            if (
              serviceIndex ===
              (activeService - 1 + services.length) % services.length
            ) {
              positionClass = "is-left";
            } else if (serviceIndex === (activeService + 1) % services.length) {
              positionClass = "is-right";
            }

            const isHighlighted = positionClass === "is-center";

            return (
              <div
                key={serviceIndex}
                onClick={() => !isHighlighted && setActiveService(serviceIndex)}
                className={`service-card ${positionClass} ${
                  isHighlighted ? "highlighted" : "service-card-side"
                }`}
              >
                <h3>{t(`about.services.cards.${serviceIndex}.title`)}</h3>
                <span className="service-subtitle">
                  {t(`about.services.cards.${serviceIndex}.subtitle`)}
                </span>
                <p className="service-description">
                  {t(`about.services.cards.${serviceIndex}.description`)}
                </p>
                <span className="service-technologies">
                  {t(`about.services.cards.${serviceIndex}.technologies`)}
                </span>
              </div>
            );
          })}
        </div>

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
      <div
        className="tech-marquee"
        onMouseEnter={(e) => {
          e.currentTarget
            .getAnimations({ subtree: true })
            .forEach((anim) => anim.updatePlaybackRate(0.3));
        }}
        onMouseLeave={(e) => {
          e.currentTarget
            .getAnimations({ subtree: true })
            .forEach((anim) => anim.updatePlaybackRate(1));
        }}
      >
        <div className="tech-row">
          <div className="tech-track scroll-left">
            {[...FIRST_ROW_TECH, ...FIRST_ROW_TECH].map((tech, index) => (
              <div key={`row1-${tech.name}-${index}`} className="tech-box">
                <div className="tech-icon-content">
                  <img
                    src={getIcon(tech.icon)}
                    alt={tech.name}
                    className="tech-svg"
                  />
                  <span className="tech-title">{tech.name}</span>
                  <span className="tech-sub">{tech.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tech-row">
          <div className="tech-track scroll-right">
            {[...SECOND_ROW_TECH, ...SECOND_ROW_TECH].map((tech, index) => (
              <div key={`row2-${tech.name}-${index}`} className="tech-box">
                <div className="tech-icon-content">
                  <img
                    src={getIcon(tech.icon)}
                    alt={tech.name}
                    className="tech-svg"
                  />
                  <span className="tech-title">{tech.name}</span>
                  <span className="tech-sub">{tech.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}