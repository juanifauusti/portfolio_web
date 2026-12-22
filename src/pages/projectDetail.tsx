import { useParams, Link } from "react-router-dom";
import { projectList } from "../assets/data/projects";
import "../styles/projectDetail.css";
import { useTranslation } from "react-i18next";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projectList.find((p) => p.id === id);
  const { t } = useTranslation(["projects", "translation"]);

  if (!project) return <h1>{t("translation:project_detail.not_found")}</h1>;

  const rawTitle = t(`projects:${project.id}.title`);
  const explicitSubtitle = t(`projects:${project.id}.subtitle`, {
    defaultValue: "",
  });
  const displayTitle = explicitSubtitle
    ? `${rawTitle} - ${explicitSubtitle}`
    : rawTitle;
  const shortTitle = explicitSubtitle ? rawTitle : rawTitle.split(" - ")[0];

  const galleryImages = Array.isArray(project.image)
    ? project.image
    : [project.image];

  const hasCarousel = galleryImages.length > 1;
  const mainImage = galleryImages[0];
  const extraImages = galleryImages.slice(1);

  const role = t(`projects:${project.id}.role`, {
    defaultValue: "",
  });

  const rawResponsibilities = t(`projects:${project.id}.responsibilities`, {
    returnObjects: true,
    defaultValue: [],
  });
  const responsibilities = Array.isArray(rawResponsibilities)
    ? (rawResponsibilities as string[])
    : [];

  const qaDescription = t(`projects:${project.id}.QADescription`, {
    defaultValue: "",
  });

  return (
    <div className="project-detail fade-in">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/projects" className="breadcrumb-back">
          ← {t("translation:navbar.projects")}
        </Link>
      </nav>

      {hasCarousel ? (
        <div className="detail-gallery has-carousel">
          <div className="detail-main-card">
            <img
              src={mainImage}
              alt={shortTitle}
              className="detail-main-image"
              draggable={false}
            />
          </div>

          <div className="detail-marquee-viewport">
            <div className="detail-marquee-track">
              {[...extraImages, ...extraImages].map((imgSrc, index) => (
                <div key={index} className="detail-gallery-item">
                  <img
                    src={imgSrc}
                    alt={`${shortTitle} ${(index % extraImages.length) + 2}`}
                    className="detail-image"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="detail-gallery single-image">
          <div className="detail-gallery-item">
            <img
              src={mainImage}
              alt={shortTitle}
              className="detail-image"
              draggable={false}
            />
          </div>
        </div>
      )}

      <div className="detail-hero-grid">
        <div className="detail-header">
          <h1>{displayTitle}</h1>
          <p className="detail-date">{t(`projects:${project.id}.date`)}</p>
          {role && <p className="detail-role">{role}</p>}
          <p className="detail-description">
            {t(`projects:${project.id}.description`)}
          </p>

          <div className="project-actions">
            {project.live && (
              <a
                href={
                  project.live.startsWith("http")
                    ? project.live
                    : `https://${project.live}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="external-btn"
              >
                {t("translation:project_detail.go_live")}
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="download-btn"
              >
                {t("translation:project_detail.view_github")}
              </a>
            )}

            {project.downloadUrl && (
              <a href={project.downloadUrl} download className="download-btn">
                {t("translation:project_detail.download_docs")}
              </a>
            )}
          </div>
        </div>

        <div className="detail-technologies">
          {project.technologies.map((tech, index) => (
            <span
              key={tech}
              className="detail-tech-badge"
              style={{ animationDelay: `${index * 0.35}s` }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="detail-content">
        <section>
          <h2>{t("translation:project_detail.problem_title")}</h2>
          <p>{t(`projects:${project.id}.problem`)}</p>
        </section>

        <section>
          <h2>{t("translation:project_detail.solution_title")}</h2>
          <p>{t(`projects:${project.id}.solution`)}</p>
        </section>

        {responsibilities.length > 0 && (
          <section className="responsibilities-section">
            <h2>
              {t("translation:project_detail.responsibilities_title", {
                defaultValue: "Responsabilidades",
              })}
            </h2>
            <ul>
              {responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2>{t("translation:project_detail.features_title")}</h2>
          <ul>
            {(
              t(`projects:${project.id}.features`, {
                returnObjects: true,
              }) as string[]
            ).map((f, index) => (
              <li key={index}>{f}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t("translation:project_detail.challenges_title")}</h2>
          <p>{t(`projects:${project.id}.challenges`)}</p>
        </section>

        {qaDescription && (
          <section className="qa-section">
            <h2>
              {t("translation:project_detail.qa_title", {
                defaultValue: "Estrategia de Calidad & QA",
              })}
            </h2>
            <p>{qaDescription}</p>
            <ul>
              {(
                t(`projects:${project.id}.QAPoints`, {
                  returnObjects: true,
                  defaultValue: [],
                }) as string[]
              ).map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}