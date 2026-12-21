import {
  ArrowDown,
  ArrowRight,
  Code2,
  Cpu,
  Download,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import ProfileAvatar from '../components/ProfileAvatar';
import SocialLinks from '../components/SocialLinks';
import { personalInfo } from '../data/personalInfo';
import { experienceData } from '../data/experienceData';
import { certificationsData } from '../data/certificationsData';
import '../styles/Hero.css';

export default function Hero() {
  const stats = [
    { value: personalInfo.educationHighlight.graduationYear, label: 'Expected Graduation' },
    { value: personalInfo.educationHighlight.cgpa, label: 'B.Tech CGPA' },
    { value: `${experienceData.length}`, label: 'Internships (1 Current)' },
    { value: `${certificationsData.length}`, label: 'NPTEL Certifications' },
  ];

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__status-wrap">
              <span className="status-badge status-badge--active">
                <span className="status-dot" aria-hidden="true" />
                {personalInfo.availability.status} · {personalInfo.availability.company}
              </span>
            </div>

            <p className="hero__greeting">&lt;Hello, I&apos;m /&gt;</p>
            <h1 className="hero__name">{personalInfo.name}</h1>
            <p className="hero__role">{personalInfo.role}</p>

            <p className="hero__intro">{personalInfo.shortIntro}</p>

            <div className="hero__meta">
              <span className="hero__meta-item">
                <GraduationCap size={17} aria-hidden="true" />
                B.Tech CSE (AI) · GIFT Autonomous College
              </span>
              <span className="hero__meta-item">
                <MapPin size={17} aria-hidden="true" />
                {personalInfo.location}
              </span>
            </div>

            <div className="hero__cta">
              <a href="#projects" className="btn btn--primary">
                <span>View Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                className="btn btn--secondary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero__socials">
              <span className="hero__socials-label">Connect</span>
              <SocialLinks />
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__avatar-stage">
              <div className="hero__avatar-glow" aria-hidden="true" />
              <ProfileAvatar size="lg" showRing />
              <div className="hero__float-chip hero__float-chip--top" aria-hidden="true">
                <Code2 size={15} />
                <span>MERN Stack</span>
              </div>
              <div className="hero__float-chip hero__float-chip--bottom" aria-hidden="true">
                <Cpu size={15} />
                <span>Industrial IoT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__stats" aria-label="Quick highlights">
          {stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <div className="hero__stat-value">{stat.value}</div>
              <div className="hero__stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="hero__scroll">
          <a href="#about" className="hero__scroll-link">
            <span>Scroll to explore</span>
            <ArrowDown size={15} className="hero__scroll-icon" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
