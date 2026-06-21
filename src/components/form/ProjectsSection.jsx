export default function ProjectsSection({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div className="section-content">
      {items.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">🚀</span>
          <p>Showcase your best work. Add projects to stand out from the crowd.</p>
        </div>
      )}

      {items.map((proj, idx) => (
        <div key={proj.id} className="item-card animate-fade-in">
          <div className="item-card-header">
            <h3 className="item-card-title">
              {proj.name || `Project ${idx + 1}`}
            </h3>
            <button
              className="btn btn-danger btn-sm btn-icon"
              onClick={() => onRemove(proj.id)}
              id={`remove-proj-${proj.id}`}
              aria-label={`Remove project ${idx + 1}`}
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
              <label className="form-label" htmlFor={`proj-name-${proj.id}`}>Project Name</label>
              <input
                id={`proj-name-${proj.id}`}
                className="form-input"
                placeholder="e.g. Portfolio Website"
                value={proj.name}
                onChange={e => onUpdate(proj.id, 'name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`proj-tech-${proj.id}`}>Technologies Used</label>
              <input
                id={`proj-tech-${proj.id}`}
                className="form-input"
                placeholder="e.g. React, Node.js, MongoDB"
                value={proj.technologies}
                onChange={e => onUpdate(proj.id, 'technologies', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`proj-link-${proj.id}`}>Live Demo URL</label>
              <input
                id={`proj-link-${proj.id}`}
                className="form-input"
                type="url"
                placeholder="https://myproject.com"
                value={proj.link}
                onChange={e => onUpdate(proj.id, 'link', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor={`proj-github-${proj.id}`}>GitHub URL</label>
              <input
                id={`proj-github-${proj.id}`}
                className="form-input"
                type="url"
                placeholder="https://github.com/user/repo"
                value={proj.github}
                onChange={e => onUpdate(proj.id, 'github', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '0.75rem' }}>
            <label className="form-label" htmlFor={`proj-desc-${proj.id}`}>Project Description</label>
            <textarea
              id={`proj-desc-${proj.id}`}
              className="form-textarea"
              placeholder="Describe what the project does, your role, and key features or impact..."
              value={proj.description}
              onChange={e => onUpdate(proj.id, 'description', e.target.value)}
              rows={3}
            />
          </div>
        </div>
      ))}

      <button
        className="btn btn-secondary add-item-btn"
        onClick={onAdd}
        id="btn-add-project"
        aria-label="Add project"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Project
      </button>
    </div>
  );
}
