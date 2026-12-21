import {
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { personalInfo } from '../data/personalInfo';
import '../styles/About.css';

export default function About() {
  const focusItems = [
    { label: 'MERN Stack Development', icon: Code2 },
    { label: 'Java & Python', icon: Sparkles },
    { label: 'SQL & MongoDB', icon: Sparkles },
    { label: 'Industrial IoT', icon: Cpu },
  ];

  const infoCards = [
    {
      label: 'Education',
      value: personalInfo.educationHighlight.degree,
      sub: `${personalInfo.educationHighlight.college} (${personalInfo.educationHighlight.graduationYear})`,
      icon: GraduationCap,
      variant: 'blue',
    },
    {
      label: 'Academic Standing',
      value: `CGPA: ${personalInfo.educationHighlight.cgpa}`,
      sub: 'Computer Science & Engineering (AI)',
      icon: Sparkles,
      variant: 'purple',
    },
    {
      label: 'Current Role',
      value: personalInfo.availability.role,
      sub: personalInfo.availability.company,
      icon: Briefcase,
      variant: 'emerald',
    },
    {
      label: 'Location',
      value: personalInfo.location,
      sub: 'Open to full-stack & web dev opportunities',
      icon: MapPin,
      variant: 'blue',
    },
  ];

  return (
    <section id="about" className="section section--alt reveal">
      <div className="container">
        <SectionTitle
          eyebrow="About Me"
          title="Building Practical Web Applications With Strong Fundamentals"
          subtitle="A snapshot of my background, academic journey, and hands-on engineering interests."
        />

        <div className="about__grid">
          <div className="card about__story">
            <span className="about__badge">
              <User size={14} aria-hidden="true" />
              Profile Summary
            </span>
            <h3 className="about__heading">
              {personalInfo.tagline}
            </h3>
            <p className="about__text">{personalInfo.summary}</p>
            <p className="about__text">
              Currently pursuing B.Tech in Computer Science &amp; Engineering (AI) at{' '}
              {personalInfo.educationHighlight.college}, I combine coursework with
              real-world internship exposure across both web development and Industrial IoT.
            </p>

            <div className="about__focus-list" aria-label="Core focus areas">
              {focusItems.map(({ label, icon: Icon }) => (
                <span key={label} className="about__focus-pill">
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="about__cards">
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`card about__info-card about__info-card--${item.variant}`}
                >
                  <div className="about__info-icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="about__info-label">{item.label}</div>
                    <div className="about__info-value">{item.value}</div>
                    <div className="about__info-sub">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
