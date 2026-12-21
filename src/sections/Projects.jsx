import {
  CalendarCheck2,
  CheckCircle2,
  Code2,
  ExternalLink,
  ShoppingCart,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { projectsData } from '../data/projectsData';
import '../styles/Projects.css';

const projectIconMap = {
  'grocery-store': ShoppingCart,
  'kineticage-slot-booking': CalendarCheck2,
};

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <div className="container">
        <SectionTitle
          eyebrow="Projects"
          title="Featured Applications"
          subtitle="Live web projects demonstrating full-stack workflows, authentication, booking management, and clean UI design."
        />

        <div className="projects__grid">
          {projectsData.map((project, index) => {
            const Icon = projectIconMap[project.id] || Code2;
            const numberLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className={`card project-card project-card--${project.accent}`}
              >
                <div className="project-card__accent-bar" aria-hidden="true" />
                <div className="project-card__body">
                  <div className="project-card__top">
                    <div className="project-card__icon">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <span className="project-card__number">Project {numberLabel}</span>
                  </div>

                  <div className="project-card__category">{project.category}</div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="project-card__section-label">Key Features</div>
                  <ul className="project-card__features">
                    {project.features.map((feature) => (
                      <li key={feature} className="project-card__feature">
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__section-label">Technologies</div>
                  <div className="project-card__tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <span>View Live Project</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--sm"
                      >
                        <Code2 size={15} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
