import {
  Building2,
  Calendar,
  CheckCircle2,
  Edit3,
  MapPin,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { experienceData } from '../data/experienceData';
import '../styles/Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section section--alt reveal">
      <div className="container">
        <SectionTitle
          eyebrow="Internship Experience"
          title="Practical Industry Exposure"
          subtitle="My current web development internship followed by previous MERN Stack and Industrial IoT internships."
        />

        <div className="timeline">
          {experienceData.map((item) => (
            <article key={item.id} className="timeline__item">
              <div
                className={`timeline__marker ${
                  item.isCurrent ? 'timeline__marker--current' : ''
                }`}
                aria-hidden="true"
              />

              <div
                className={`card timeline__card ${
                  item.isCurrent ? 'timeline__card--current' : ''
                }`}
              >
                <div className="timeline__top">
                  <div>
                    <h3 className="timeline__role">{item.role}</h3>
                    <div className="timeline__company">
                      <Building2 size={17} aria-hidden="true" />
                      <span>{item.company}</span>
                    </div>
                  </div>

                  <div className="timeline__badges">
                    {item.isCurrent ? (
                      <span className="status-badge status-badge--active">
                        <span className="status-dot" aria-hidden="true" />
                        {item.statusLabel}
                      </span>
                    ) : (
                      <span className="timeline__duration-pill">
                        {item.durationBadge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="timeline__meta">
                  {item.isCurrent ? (
                    <>
                      <span className="timeline__meta-item">
                        <Calendar size={15} aria-hidden="true" />
                        Joined: {item.joiningDate}
                      </span>
                      <span className="timeline__meta-item">
                        <Calendar size={15} aria-hidden="true" />
                        Expected Completion: {item.expectedCompletion}
                      </span>
                    </>
                  ) : (
                    <span className="timeline__meta-item">
                      <Calendar size={15} aria-hidden="true" />
                      {item.period}
                    </span>
                  )}

                  {item.location && (
                    <span className="timeline__meta-item">
                      <MapPin size={15} aria-hidden="true" />
                      {item.location}
                    </span>
                  )}
                </div>

                <p className="timeline__desc">{item.description}</p>

                {item.responsibilities.length > 0 && (
                  <ul className="timeline__list">
                    {item.responsibilities.map((point) => (
                      <li key={point} className="timeline__list-item">
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.note && (
                  <div className="timeline__editable-note">
                    <Edit3 size={15} aria-hidden="true" />
                    <span>{item.note}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
