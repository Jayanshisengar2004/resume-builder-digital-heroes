import { useState } from 'react';

export default function SkillsSection({ skills, onAdd, onRemove }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim()) {
      onAdd(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAdd();
    }
  };

  const suggestions = [
    'JavaScript', 'React', 'Node.js', 'Python', 'TypeScript',
    'CSS', 'HTML', 'Git', 'SQL', 'Docker', 'AWS', 'Figma',
    'Java', 'C++', 'MongoDB', 'GraphQL', 'REST APIs', 'Agile',
  ].filter(s => !skills.includes(s));

  return (
    <div className="section-content">
      <div className="skills-input-row">
        <div className="form-group" style={{ flex: 1 }}>
          <label className="form-label" htmlFor="skills-input">Add a Skill</label>
          <input
            id="skills-input"
            className="form-input"
            type="text"
            placeholder="e.g. React, Python, Figma..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-describedby="skills-hint"
          />
        </div>
        <button
          className="btn btn-primary"
          onClick={handleAdd}
          disabled={!input.trim()}
          id="btn-add-skill"
          style={{ marginTop: '1.5rem' }}
          aria-label="Add skill"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>

      <p id="skills-hint" className="form-hint">Press Enter or comma to add multiple skills quickly.</p>

      {skills.length > 0 && (
        <div className="skills-tags" role="list" aria-label="Added skills">
          {skills.map(skill => (
            <span key={skill} className="tag" role="listitem">
              {skill}
              <button
                className="tag-remove"
                onClick={() => onRemove(skill)}
                aria-label={`Remove ${skill}`}
                id={`remove-skill-${skill.replace(/\s+/g, '-')}`}
              >×</button>
            </span>
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="suggestions-section">
          <p className="form-label" style={{ marginBottom: '0.5rem' }}>Quick Add:</p>
          <div className="suggestions-list">
            {suggestions.slice(0, 10).map(s => (
              <button
                key={s}
                className="suggestion-chip"
                onClick={() => onAdd(s)}
                id={`suggest-${s.replace(/\s+/g, '-')}`}
                aria-label={`Add ${s} to skills`}
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
