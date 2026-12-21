import {
  Award,
  BadgeCheck,
  Briefcase,
  Cloud,
  Cpu,
  ExternalLink,
  Network,
  Terminal,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { certificationsData } from '../data/certificationsData';
import '../styles/Certifications.css';

const certIconMap = {
  Cpu,
  Cloud,
  Network,
  Briefcase,
  Terminal,
};

export default function Certifications() {
  return (
    <section id="certifications" className="section reveal">
      <div className="container">
        <SectionTitle
          eyebrow="Certifications"
          title="Verified Certificates"
          subtitle="Academic, internship, and technical training certificates strengthening my foundation across IoT, cloud, networking, Python, and MERN stack development."
        />

        <div className="certifications__grid">
          {certificationsData.map((cert) => {
            const Icon = certIconMap[cert.icon] || Award;
            return (
              <article
                key={cert.id}
                className={`card cert-card cert-card--${cert.accent}`}
              >
                <div className="cert-card__top">
                  <div className="cert-card__icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <span className="cert-card__issuer">
                    <Award size={13} aria-hidden="true" />
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__full">{cert.fullTitle}</p>

                {cert.meta && <p className="cert-card__meta">{cert.meta}</p>}
                {cert.credentialId && (
                  <p className="cert-card__id">{cert.credentialId}</p>
                )}

                <div className="cert-card__footer">
                  <span className="cert-card__verified">
                    <BadgeCheck size={16} aria-hidden="true" />
                    <span>Verified</span>
                  </span>

                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm cert-card__btn"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
