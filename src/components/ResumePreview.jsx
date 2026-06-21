function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

function nl2bullets(text) {
  if (!text) return null;
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length === 0) return null;
  return (
    <ul className="preview-bullets">
      {lines.map((line, i) => (
        <li key={i}>{line.replace(/^[•\-*]\s*/, '')}</li>
      ))}
    </ul>
  );
}

export default function ResumePreview({ resumeData }) {
  const { personal, education, experience, projects, skills } = resumeData;

  const isEmpty = !personal.fullName && !personal.email && experience.length === 0
    && education.length === 0 && projects.length === 0;

  if (isEmpty) {
    return (
      <div className="preview-empty">
        <div className="preview-empty-inner">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <h3>Your resume preview will appear here</h3>
          <p>Start filling in your details on the left to see a live preview of your resume.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-wrapper">
      <div className="preview-label">Live Preview · A4</div>
      <div className="resume-sheet" id="resume-preview-content" aria-label="Resume preview">

        {/* Header */}
        <header className="rp-header">
          <div className="rp-name-block">
            {personal.fullName && <h1 className="rp-name">{personal.fullName}</h1>}
            <div className="rp-contact-row">
              {personal.email && (
                <span className="rp-contact-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  {personal.email}
                </span>
              )}
              {personal.phone && (
                <span className="rp-contact-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.8 16.93z"/></svg>
                  {personal.phone}
                </span>
              )}
              {personal.location && (
                <span className="rp-contact-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {personal.location}
                </span>
              )}
              {personal.linkedin && (
                <span className="rp-contact-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                  {personal.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                </span>
              )}
              {personal.github && (
                <span className="rp-contact-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  {personal.github.replace(/^https?:\/\/(www\.)?/, '')}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Summary */}
        {personal.summary && (
          <section className="rp-section" aria-label="Professional summary">
            <h2 className="rp-section-title">Professional Summary</h2>
            <div className="rp-divider" />
            <p className="rp-summary">{personal.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="rp-section" aria-label="Work experience">
            <h2 className="rp-section-title">Work Experience</h2>
            <div className="rp-divider" />
            {experience.map(exp => (
              <div key={exp.id} className="rp-entry">
                <div className="rp-entry-header">
                  <div>
                    <p className="rp-entry-title">{exp.position}</p>
                    <p className="rp-entry-subtitle">{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                  </div>
                  <div className="rp-entry-date">
                    {formatDate(exp.startDate)}
                    {(exp.startDate || exp.endDate || exp.current) && ' – '}
                    {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </div>
                </div>
                {exp.description && nl2bullets(exp.description)}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="rp-section" aria-label="Education">
            <h2 className="rp-section-title">Education</h2>
            <div className="rp-divider" />
            {education.map(edu => (
              <div key={edu.id} className="rp-entry">
                <div className="rp-entry-header">
                  <div>
                    <p className="rp-entry-title">
                      {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
                    </p>
                    <p className="rp-entry-subtitle">
                      {edu.institution}
                      {edu.gpa ? ` · GPA: ${edu.gpa}` : ''}
                    </p>
                  </div>
                  <div className="rp-entry-date">
                    {formatDate(edu.startDate)}
                    {(edu.startDate || edu.endDate) && ' – '}
                    {formatDate(edu.endDate)}
                  </div>
                </div>
                {edu.description && (
                  <p className="rp-entry-note">{edu.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="rp-section" aria-label="Projects">
            <h2 className="rp-section-title">Projects</h2>
            <div className="rp-divider" />
            {projects.map(proj => (
              <div key={proj.id} className="rp-entry">
                <div className="rp-entry-header">
                  <div>
                    <p className="rp-entry-title">{proj.name}</p>
                    {proj.technologies && (
                      <p className="rp-entry-tech">{proj.technologies}</p>
                    )}
                  </div>
                  <div className="rp-entry-links">
                    {proj.link && <span className="rp-link">{proj.link.replace(/^https?:\/\//, '')}</span>}
                    {proj.github && <span className="rp-link">{proj.github.replace(/^https?:\/\//, '')}</span>}
                  </div>
                </div>
                {proj.description && nl2bullets(proj.description)}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="rp-section" aria-label="Skills">
            <h2 className="rp-section-title">Skills</h2>
            <div className="rp-divider" />
            <div className="rp-skills-wrap">
              {skills.map(skill => (
                <span key={skill} className="rp-skill-tag">{skill}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
