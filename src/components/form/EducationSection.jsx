export default function EducationSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div className="section-content">
      {items.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">🎓</span>
          <p>No education added yet. Click the button below to add your degree.</p>
        </div>
      )}

      {items.map((edu, idx) => (
        <div key={edu.id} className="item-card animate-fade-in">
          <div className="item-card-header">
            <h3 className="item-card-title">
              {edu.institution || edu.degree || `Education ${idx + 1}`}
            </h3>
            <button
              className="btn btn-danger btn-sm btn-icon"
              onClick={() => onRemove(edu.id)}
              id={`remove-edu-${edu.id}`}
              aria-label={`Remove education ${idx + 1}`}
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
              <label className="form-label" htmlFor={`edu-institution-${edu.id}`}>Institution</label>
              <input
                id={`edu-institution-${edu.id}`}
                className="form-input"
                placeholder="University / College Name"
                value={edu.institution}
                onChange={e => onUpdate(edu.id, 'institution', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`edu-degree-${edu.id}`}>Degree</label>
              <input
                id={`edu-degree-${edu.id}`}
                className="form-input"
                placeholder="e.g. Bachelor of Science"
                value={edu.degree}
                onChange={e => onUpdate(edu.id, 'degree', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`edu-field-${edu.id}`}>Field of Study</label>
              <input
                id={`edu-field-${edu.id}`}
                className="form-input"
                placeholder="e.g. Computer Science"
                value={edu.field}
                onChange={e => onUpdate(edu.id, 'field', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`edu-gpa-${edu.id}`}>GPA (optional)</label>
              <input
                id={`edu-gpa-${edu.id}`}
                className="form-input"
                placeholder="e.g. 3.8 / 4.0"
                value={edu.gpa}
                onChange={e => onUpdate(edu.id, 'gpa', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`edu-start-${edu.id}`}>Start Date</label>
              <input
                id={`edu-start-${edu.id}`}
                className="form-input"
                type="month"
                value={edu.startDate}
                onChange={e => onUpdate(edu.id, 'startDate', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`edu-end-${edu.id}`}>End Date</label>
              <input
                id={`edu-end-${edu.id}`}
                className="form-input"
                type="month"
                value={edu.endDate}
                onChange={e => onUpdate(edu.id, 'endDate', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '0.75rem' }}>
            <label className="form-label" htmlFor={`edu-desc-${edu.id}`}>Notes (optional)</label>
            <textarea
              id={`edu-desc-${edu.id}`}
              className="form-textarea"
              placeholder="Honors, achievements, relevant coursework..."
              value={edu.description}
              onChange={e => onUpdate(edu.id, 'description', e.target.value)}
              rows={2}
            />
          </div>
        </div>
      ))}

      <button
        className="btn btn-secondary add-item-btn"
        onClick={onAdd}
        id="btn-add-education"
        aria-label="Add education entry"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Education
      </button>
    </div>
  );
}
