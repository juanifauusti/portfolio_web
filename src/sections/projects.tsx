import "../styles/projects.css";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { projectList } from "../assets/data/projects";
import { useTranslation } from "react-i18next";

export default function Projects() {
  const { t } = useTranslation(["translation", "projects"]);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const currentRef = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.15 },
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`projects ${visible ? "fade-in-total" : ""}`}
    >
      <div className="projects-header">
        <h1 className="projects-title">
          {t("translation:projects_section.title")}
        </h1>
        <p className="projects-subtitle">
          {t("translation:projects_section.subtitle")}
        </p>
      </div>

      <div className="projects-list">
        {projectList.slice(0, 2).map((project) => {
          const fullTitle = t(`projects:${project.id}.title`);
          const [splitTitle, splitSubtitle] = fullTitle.split(" - ");
          const explicitSubtitle = t(`projects:${project.id}.subtitle`, {
            defaultValue: "",
          });
          const mainTitle = explicitSubtitle ? fullTitle : splitTitle;
          const subTitle = explicitSubtitle || splitSubtitle;

          return (
            <article className="project-card" key={project.id}>
              <div className="project-info">
                <h3 className="project-title">{mainTitle}</h3>
                {subTitle && <span className="project-type">{subTitle}</span>}
                <span className="project-date">
                  {t(`projects:${project.id}.date`)}
                </span>

                {project.technologies && project.technologies.length > 0 && (
                  <div className="project-tech">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={tech}
                        className="tech-badge"
                        style={{ animationDelay: `${index * 0.35}s` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="project-visual">
                <div className="project-image-wrapper">
                  <img
                    src={Array.isArray(project.image) ? project.image[0] : project.image}
                    alt={mainTitle}
                    className="project-image"
                  />
                </div>

                <div className="project-footer">
                  <p className="project-description">
                    {t(`projects:${project.id}.description`)}
                  </p>
                  <Link
                    to={`/projects/${project.id}`}
                    className="project-btn"
                  >
                    {t("translation:projects_section.view_project")}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {projectList.length > 2 && (
        <div className="projects-more">
          <Link to="/projects" className="btn-primary">
            {t("translation:projects_section.view_more")}
          </Link>
        </div>
      )}
    </section>
  );
}