import { useState } from 'react';
import PersonalSection from './form/PersonalSection';
import SkillsSection from './form/SkillsSection';
import EducationSection from './form/EducationSection';
import ExperienceSection from './form/ExperienceSection';
import ProjectsSection from './form/ProjectsSection';

const SECTIONS = [
  { id: 'personal', label: 'Personal Info', icon: '👤' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
];

export default function ResumeForm(props) {
  const [openSections, setOpenSections] = useState({ personal: true });

  const toggle = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const { resumeData, updatePersonal,
    addSkill, removeSkill,
    addEducation, updateEducation, removeEducation,
    addExperience, updateExperience, removeExperience,
    addProject, updateProject, removeProject,
    showToast,
  } = props;

  const sectionContent = (id) => {
    switch (id) {
      case 'personal':
        return (
          <PersonalSection
            data={resumeData.personal}
            onChange={updatePersonal}
          />
        );
      case 'skills':
        return (
          <SkillsSection
            skills={resumeData.skills}
            onAdd={addSkill}
            onRemove={removeSkill}
          />
        );
      case 'education':
        return (
          <EducationSection
            items={resumeData.education}
            onAdd={addEducation}
            onUpdate={updateEducation}
            onRemove={removeEducation}
          />
        );
      case 'experience':
        return (
          <ExperienceSection
            items={resumeData.experience}
            onAdd={addExperience}
            onUpdate={updateExperience}
            onRemove={removeExperience}
          />
        );
      case 'projects':
        return (
          <ProjectsSection
            items={resumeData.projects}
            onAdd={addProject}
            onUpdate={updateProject}
            onRemove={removeProject}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="resume-form" role="form" aria-label="Resume editor">
      <div className="form-intro">
        <p className="form-intro-text">
          Fill in the sections below — your resume updates live on the right ✨
        </p>
      </div>

      {SECTIONS.map(({ id, label, icon }) => (
        <div key={id} className="section-accordion animate-fade-in">
          <button
            className="accordion-header"
            onClick={() => toggle(id)}
            aria-expanded={!!openSections[id]}
            aria-controls={`section-body-${id}`}
            id={`accordion-btn-${id}`}
          >
            <div className="accordion-title">
              <span className="accordion-icon" aria-hidden="true">{icon}</span>
              <span className="accordion-label">{label}</span>
              {id !== 'personal' && (
                <span className="accordion-count">
                  {resumeData[id]?.length > 0
                    ? Array.isArray(resumeData[id])
                      ? resumeData[id].length
                      : null
                    : null}
                </span>
              )}
            </div>
            <svg
              className={`accordion-chevron ${openSections[id] ? 'open' : ''}`}
              width="16" height="16" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {openSections[id] && (
            <div
              className="accordion-body animate-slide-down"
              id={`section-body-${id}`}
              role="region"
              aria-labelledby={`accordion-btn-${id}`}
            >
              {sectionContent(id)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
