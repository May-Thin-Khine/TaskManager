import React from 'react';
import { getThemeStyles } from '../themeStyles';

const AboutView = ({ settings }) => {
  const isDark = settings.theme === 'dark';
  const styles = getThemeStyles(isDark);

  return (
    <div style={styles.container}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: isDark ? 'white' : '#111827' }}>
        About Info
      </h1>

      <div style={{ marginBottom: '2rem', backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', boxColor: isDark ? '#1f2937' : 'white' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Author Information</h2>
        <p style={{ lineHeight: 1.6, color: isDark ? 'white' : '#111827' }}>Created by: May Thin Khine</p>
      </div>

      <div style={{ marginBottom: '2rem', backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Instructions</h2>
        <ul style={{ lineHeight: 1.8, paddingLeft: '1.5rem', color: isDark ? 'white' : '#111827' }}>
          <li><strong>Home View:</strong> Filter listed tasks by tags (click tags to filter and unfilter by clicking again)
              <div style={{ marginLeft: '6rem' }}>
                    Manage all tasks - add, edit, delete, start/stop timers, and drag to reorder
              </div>
          </li>
          <li><strong>Tags View:</strong> Create and manage tags for organizing tasks</li>
          <li><strong>Statistics View:</strong> View total active times per task and per tag</li>
          <li><strong>Intervals View:</strong> View, add, edit, and delete activity intervals for tasks</li>
          <li><strong>Settings View:</strong> Configure observation interval, theme, and active task mode (remember to
               <div style={{ marginLeft: '7rem' }}>
                   save changes)
               </div>
            </li>
          <li><strong>Task Timers:</strong> Click Start/Stop to track time spent on taskss</li>
          <li><strong>Tag Filtering:</strong> Click tags to filter tasks by one or multiple tags</li>
          <li><strong>Keyboard Navigation:</strong> Use Tab to navigate, and Enter to submit forms and actions</li>
        </ul>
      </div>

      <div style={{ marginBottom: '2rem', backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Content Licenses</h2>
        <p style={{ lineHeight: 1.6, color: isDark ? 'white' : '#111827' }}>This application is created by myself for educational purpose.</p>
        <p style={{ lineHeight: 1.6, color: isDark ? 'white' : '#111827' }}>TThe icons were legally obtained from{' '}
                <a
                 href="https://getemoji.com/"
                 target="_blank" rel="noopener noreferrer"
                 style={{
                  color: '#2563eb',
                  textDecoration: 'underline',
                  fontStyle: 'italic'
                  }}
                >
                  this link
                </a>.
        </p>
      </div>

      <div style={{ marginBottom: '2rem', backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>AI Usage Information</h2>
        <p style={{ lineHeight: 1.6, marginTop: '1rem', color: isDark ? 'white' : '#111827' }}><strong>AI was used for:</strong></p>
        <ul style={{ lineHeight: 1.8, paddingLeft: '1.5rem', color: isDark ? 'white' : '#111827' }}>
          <li>Error handling</li>
          <li>UI/UX design ideas was based on YouTube</li>
        </ul>
        <p style={{ lineHeight: 1.6, marginTop: '1rem', color: isDark ? 'white' : '#111827' }}><strong>Developer contributions:</strong></p>
        <ul style={{ lineHeight: 1.8, paddingLeft: '1.5rem', color: isDark ? 'white' : '#111827' }}>
          <li>Project requirements specification</li>
          <li>Project Implementation</li>
          <li>Backend data fetching and implementation</li>
          <li>UI (CSS) design and style look through YouTube</li>
          <li>Integration and deployment</li>
        </ul>
      </div>

      <div style={{ backgroundColor: isDark ? '#1f2937' : 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Accessibility Features</h2>
        <ul style={{ lineHeight: 1.8, paddingLeft: '1.5rem', color: isDark ? 'white' : '#111827' }}>
          <li>Keyboard navigation support (Tab, Enter)</li>
          <li>WCAG AA compliant color contrast ratios</li>
          <li>ARIA labels on form inputs</li>
          <li>Responsive design for various screen sizes</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutView;
