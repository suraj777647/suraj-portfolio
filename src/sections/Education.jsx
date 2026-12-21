import { useState } from 'react';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { educationData } from '../data/educationData';
import '../styles/Education.css';

const campusImages = import.meta.glob(
  '../assets/images/gift-autonomous.{jpg,jpeg,png,webp}',
  {
    eager: true,
    import: 'default',
  }
);

const giftCampusSrc = Object.values(campusImages)[0] || null;

export default function Education() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="education" className="section section--alt reveal">
      <div className="container">
        <SectionTitle
          eyebrow="Education"
          title="Academic Background"
          subtitle="Consistent academic foundation in Computer Science, Science, and Mathematics."
        />

        <div className="education__grid">
          {educationData.map((edu) => {
            const showImage = edu.hasCampusImage && Boolean(giftCampusSrc) && !imgFailed;
            return (
              <article
                key={edu.id}
                className={`card edu-card ${showImage ? 'edu-card--featured' : ''}`}
              >
                {showImage && (
                  <div className="edu-card__media">
                    <img
                      src={giftCampusSrc}
                      alt={`${edu.institution}, ${edu.location}`}
                      className="edu-card__img"
                      loading="lazy"
                      onError={() => setImgFailed(true)}
                    />
                    <div className="edu-card__media-overlay">
                      <span className="edu-card__campus-label">
                        <MapPin size={13} aria-hidden="true" />
                        {edu.institution}, {edu.location}
                      </span>
                    </div>
                  </div>
                )}

                <div className="edu-card__content">
                  <div>
                    <div className="edu-card__top">
                      <div className="edu-card__icon">
                        <GraduationCap size={22} aria-hidden="true" />
                      </div>
                      <span className="edu-card__type">{edu.boardOrType}</span>
                    </div>

                    <h3 className="edu-card__degree">{edu.degree}</h3>
                    <p className="edu-card__institution">{edu.institution}</p>
                  </div>

                  <div className="edu-card__meta">
                    <div className="edu-card__meta-group">
                      <span className="edu-card__meta-item">
                        <Calendar size={14} aria-hidden="true" />
                        {edu.period}
                      </span>
                      <span className="edu-card__meta-item">
                        <MapPin size={14} aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>

                    <span className="edu-card__score">
                      <Award size={14} aria-hidden="true" />
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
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
