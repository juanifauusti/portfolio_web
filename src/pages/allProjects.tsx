import { Link } from "react-router-dom";
import { projectList } from "../assets/data/projects";
import "../styles/projects.css";
import { useTranslation } from "react-i18next";

export default function AllProjects() {
  const { t } = useTranslation(["translation", "projects"]);

  return (
    <section className="projects all-projects fade-in-total">
      <div className="all-projects-top">
        <Link className="back-link" to="/">
          ← {t("translation:all_projects.back")}
        </Link>
      </div>

      <div className="projects-header">
        <h1 className="projects-title">
          {t("translation:all_projects.title")}
        </h1>
        <p className="projects-subtitle">
          {t("translation:all_projects.subtitle")}
        </p>
      </div>

      <div className="projects-list">
        {projectList.map((project) => {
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
    </section>
  );
}