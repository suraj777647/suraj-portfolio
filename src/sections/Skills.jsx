import {
  Atom,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Layers,
  Layout,
  Palette,
  Route,
  Server,
  SquareCode,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { skillsData } from '../data/skillsData';
import '../styles/Skills.css';

const iconMap = {
  Layout,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Server,
  Cpu,
  Route,
  Database,
  Layers,
  Table2,
  Code2,
  Coffee,
  Terminal,
  Wrench,
  SquareCode,
  FileText,
  FileSpreadsheet,
};

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <div className="container">
        <SectionTitle
          eyebrow="Technical Skills"
          title="Technologies & Tools I Work With"
          subtitle="Core frontend, backend, database, programming, and productivity skills from coursework and internships."
        />

        <div className="skills__grid">
          {skillsData.map((group) => {
            const CategoryIcon = iconMap[group.icon] || Code2;
            return (
              <article
                key={group.id}
                className={`card skill-card skill-card--${group.accent}`}
              >
                <div className="skill-card__header">
                  <div className="skill-card__icon">
                    <CategoryIcon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="skill-card__title">{group.category}</h3>
                </div>

                <p className="skill-card__desc">{group.description}</p>

                <ul className="skill-card__items">
                  {group.skills.map((skill) => {
                    const SkillIcon = iconMap[skill.icon] || Code2;
                    return (
                      <li key={skill.name} className="skill-chip">
                        <SkillIcon size={15} aria-hidden="true" />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
