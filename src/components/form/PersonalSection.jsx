export default function PersonalSection({ data, onChange }) {
  const fields = [
    { key: 'fullName', label: 'Full Name', placeholder: 'e.g. Jane Smith', type: 'text', required: true },
    { key: 'email', label: 'Email Address', placeholder: 'jane@example.com', type: 'email', required: true },
    { key: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' },
    { key: 'location', label: 'Location', placeholder: 'City, State, Country', type: 'text' },
    { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/username', type: 'url' },
    { key: 'github', label: 'GitHub URL', placeholder: 'github.com/username', type: 'url' },
  ];

  return (
    <div className="section-content">
      <div className="grid-2">
        {fields.map(({ key, label, placeholder, type, required }) => (
          <div className="form-group" key={key}>
            <label className="form-label" htmlFor={`personal-${key}`}>
              {label} {required && <span className="required-star" aria-hidden="true">*</span>}
            </label>
            <input
              id={`personal-${key}`}
              className="form-input"
              type={type}
              placeholder={placeholder}
              value={data[key] || ''}
              onChange={e => onChange(key, e.target.value)}
              aria-required={required}
            />
          </div>
        ))}
      </div>

      <div className="form-group" style={{ marginTop: '1rem' }}>
        <label className="form-label" htmlFor="personal-summary">
          Professional Summary
        </label>
        <textarea
          id="personal-summary"
          className="form-textarea"
          placeholder="Write a compelling 2-3 sentence summary highlighting your experience, skills, and career goals..."
          value={data.summary || ''}
          onChange={e => onChange('summary', e.target.value)}
          rows={4}
          aria-describedby="summary-hint"
        />
        <p id="summary-hint" className="form-hint">
          Tip: Keep it concise and tailored to the role you're applying for.
        </p>
      </div>
    </div>
  );
}
