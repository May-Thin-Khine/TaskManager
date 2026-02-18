import React, { useState } from 'react';

const SettingsView = ({ settings, onUpdateSettings }) => {
  const [observationInterval, setObservationInterval] = useState(settings.observationInterval);
  const [taskObservationInterval, setTaskObservationInterval] = useState(settings.taskObservationInterval || 300);
  const [tagObservationInterval, setTagObservationInterval] = useState(settings.tagObservationInterval || 300);
  const [taskDetailsInterval, setTaskDetailsInterval] = useState(settings.taskDetailsInterval || 86400);
  const [theme, setTheme] = useState(settings.theme);
  const [singleActiveMode, setSingleActiveMode] = useState(settings.singleActiveMode);

  const handleSave = () => {
    onUpdateSettings({
      observationInterval,
      taskObservationInterval,
      tagObservationInterval,
      taskDetailsInterval,
      theme,
      singleActiveMode
    });
  };

  const isDark = settings.theme === 'dark';

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '1rem'
  };

  const titleStyle = {
    fontSize: '2rem',
    marginBottom: '2rem',
    textAlign: 'center',
    color: isDark ? 'white' : '#111827'
  };

  const cardStyle = {
    backgroundColor: isDark ? '#1f2937' : 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    marginBottom: '1.5rem',
    border: isDark ? '1px solid #374151' : '1px solid #e5e7eb'
  };

  const headingStyle = {
    fontSize: '1.25rem',
    marginBottom: '1rem',
    color: isDark ? '#f9fafb' : '#111827'
  };

  const descriptionStyle = {
    marginBottom: '1rem',
    color: isDark ? '#9ca3af' : '#6b7280'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: `1px solid ${isDark ? '#4b5563' : '#d1d5db'}`,
    borderRadius: '0.5rem',
    fontSize: '1rem',
    backgroundColor: isDark ? '#374151' : 'white',
    color: isDark ? 'white' : '#111827'
  };

  const themeOptionStyle = {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem'
  };

  const themeButtonStyle = (isSelected) => ({
    flex: 1,
    padding: '1rem',
    border: `2px solid ${isSelected ? '#2563eb' : (isDark ? '#4b5563' : '#d1d5db')}`,
    borderRadius: '0.5rem',
    cursor: 'pointer',
    backgroundColor: isSelected ? (isDark ? '#1e3a8a' : '#dbeafe') : (isDark ? '#374151' : '#f9fafb'),
    transition: 'all 0.2s',
    textAlign: 'center'
  });

  const themeIconStyle = {
    fontSize: '2rem',
    marginBottom: '0.5rem'
  };

  const themeLabelStyle = {
    fontSize: '1rem',
    fontWeight: '500',
    color: isDark ? '#f9fafb' : '#111827'
  };

  const checkboxContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    cursor: 'pointer',
    padding: '1rem',
    borderRadius: '0.5rem',
    backgroundColor: isDark ? '#374151' : '#f9fafb',
    border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}`
  };

  const checkboxStyle = {
    width: '1.25rem',
    height: '1.25rem',
    cursor: 'pointer',
    accentColor: '#2563eb'
  };

  const checkboxLabelStyle = {
    fontSize: '1rem',
    color: isDark ? '#f9fafb' : '#111827'
  };

  const buttonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '1rem',
    transition: 'background-color 0.2s',
    width: '100%'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Settings</h1>

      <div style={cardStyle}>
        <h2 style={headingStyle}>Timer Update Interval</h2>
        <p style={descriptionStyle}>
          Set how frequently the timer updates (in seconds)
        </p>
        <input
          type="number"
          value={observationInterval}
          onChange={(e) => setObservationInterval(Number(e.target.value))}
          min="1"
          max="60"
          style={inputStyle}
          aria-label="Timer update interval in seconds"
        />
      </div>

      <div style={cardStyle}>
        <h2 style={headingStyle}>Task Observation Interval</h2>
        <p style={descriptionStyle}>
          Set the time period for task activity observation (in seconds). Tasks active within this period will be shown in statistics.
        </p>
        <input
          type="number"
          value={taskObservationInterval}
          onChange={(e) => setTaskObservationInterval(Number(e.target.value))}
          min="60"
          max="86400"
          style={inputStyle}
          aria-label="Task observation interval in seconds"
        />
        <p style={{ ...descriptionStyle, marginTop: '0.5rem', fontSize: '0.875rem' }}>
          Current: {Math.floor(taskObservationInterval / 3600)}h {Math.floor((taskObservationInterval % 3600) / 60)}m
        </p>
      </div>

      <div style={cardStyle}>
        <h2 style={headingStyle}>Tag Observation Interval</h2>
        <p style={descriptionStyle}>
          Set the time period for tag activity observation (in seconds, separate from task interval).
        </p>
        <input
          type="number"
          value={tagObservationInterval}
          onChange={(e) => setTagObservationInterval(Number(e.target.value))}
          min="60"
          max="86400"
          style={inputStyle}
          aria-label="Tag observation interval in seconds"
        />
        <p style={{ ...descriptionStyle, marginTop: '0.5rem', fontSize: '0.875rem' }}>
          Current: {Math.floor(tagObservationInterval / 3600)}h {Math.floor((tagObservationInterval % 3600) / 60)}m
        </p>
      </div>

      <div style={cardStyle}>
        <h2 style={headingStyle}>Task Details Interval</h2>
        <p style={descriptionStyle}>
          Set the default interval for viewing task activity details (in seconds).
        </p>
        <input
          type="number"
          value={taskDetailsInterval}
          onChange={(e) => setTaskDetailsInterval(Number(e.target.value))}
          min="3600"
          max="2592000"
          style={inputStyle}
          aria-label="Task details interval in seconds"
        />
        <p style={{ ...descriptionStyle, marginTop: '0.5rem', fontSize: '0.875rem' }}>
          Current: {Math.floor(taskDetailsInterval / 86400)} days
        </p>
      </div>

      <div style={cardStyle}>
        <h2 style={headingStyle}>Theme</h2>
        <p style={descriptionStyle}>
          Choose your preferred color scheme
        </p>
        <div style={themeOptionStyle}>
          <button
            onClick={() => setTheme('light')}
            style={themeButtonStyle(theme === 'light')}
          >
            <div style={themeIconStyle}>☀️</div>
            <div style={themeLabelStyle}>Light</div>
          </button>
          <button
            onClick={() => setTheme('dark')}
            style={themeButtonStyle(theme === 'dark')}
          >
            <div style={themeIconStyle}>🌙</div>
            <div style={themeLabelStyle}>Dark</div>
          </button>
        </div>
      </div>

      <div style={cardStyle}>
        <h2 style={headingStyle}>Active Tasks Mode</h2>
        <label style={checkboxContainerStyle}>
          <input
            type="checkbox"
            checked={singleActiveMode}
            onChange={(e) => setSingleActiveMode(e.target.checked)}
            style={checkboxStyle}
          />
          <span style={checkboxLabelStyle}>
            Single Active Task Mode (only one task can be active at a time)
          </span>
        </label>
      </div>

      <button
        onClick={handleSave}
        style={buttonStyle}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
      >
        Save Settings
      </button>
    </div>
  );
};

export default SettingsView;
