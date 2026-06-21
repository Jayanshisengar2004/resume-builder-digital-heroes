export default function ExperienceSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div className="section-content">
      {items.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">💼</span>
          <p>No work experience added yet. Add your professional history below.</p>
        </div>
      )}

      {items.map((exp, idx) => (
        <div key={exp.id} className="item-card animate-fade-in">
          <div className="item-card-header">
            <h3 className="item-card-title">
              {exp.position || exp.company || `Experience ${idx + 1}`}
            </h3>
            <button
              className="btn btn-danger btn-sm btn-icon"
              onClick={() => onRemove(exp.id)}
              id={`remove-exp-${exp.id}`}
              aria-label={`Remove experience ${idx + 1}`}
              title="Remove this entry"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </button>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor={`exp-company-${exp.id}`}>Company</label>
              <input
                id={`exp-company-${exp.id}`}
                className="form-input"
                placeholder="Company Name"
                value={exp.company}
                onChange={e => onUpdate(exp.id, 'company', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`exp-position-${exp.id}`}>Job Title</label>
              <input
                id={`exp-position-${exp.id}`}
                className="form-input"
                placeholder="e.g. Software Engineer"
                value={exp.position}
                onChange={e => onUpdate(exp.id, 'position', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`exp-location-${exp.id}`}>Location</label>
              <input
                id={`exp-location-${exp.id}`}
                className="form-input"
                placeholder="City, State or Remote"
                value={exp.location}
                onChange={e => onUpdate(exp.id, 'location', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`exp-start-${exp.id}`}>Start Date</label>
              <input
                id={`exp-start-${exp.id}`}
                className="form-input"
                type="month"
                value={exp.startDate}
                onChange={e => onUpdate(exp.id, 'startDate', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`exp-end-${exp.id}`}>End Date</label>
              <input
                id={`exp-end-${exp.id}`}
                className="form-input"
                type="month"
                value={exp.endDate}
                disabled={exp.current}
                onChange={e => onUpdate(exp.id, 'endDate', e.target.value)}
              />
            </div>
            <div className="form-group current-checkbox-group">
              <label className="form-label">&nbsp;</label>
              <label className="checkbox-label" htmlFor={`exp-current-${exp.id}`}>
                <input
                  id={`exp-current-${exp.id}`}
                  type="checkbox"
                  className="checkbox-input"
                  checked={exp.current}
                  onChange={e => onUpdate(exp.id, 'current', e.target.checked)}
                />
                <span className="checkbox-custom" aria-hidden="true" />
                Currently Working Here
              </label>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '0.75rem' }}>
            <label className="form-label" htmlFor={`exp-desc-${exp.id}`}>Key Responsibilities & Achievements</label>
            <textarea
              id={`exp-desc-${exp.id}`}
              className="form-textarea"
              placeholder={`• Led a team of 5 engineers to deliver...\n• Reduced loading time by 40% by...\n• Implemented CI/CD pipeline that...`}
              value={exp.description}
              onChange={e => onUpdate(exp.id, 'description', e.target.value)}
              rows={4}
            />
          </div>
        </div>
      ))}

      <button
        className="btn btn-secondary add-item-btn"
        onClick={onAdd}
        id="btn-add-experience"
        aria-label="Add work experience"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Experience
      </button>
    </div>
  );
}
