export const getThemeStyles = (isDark) => ({
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '1rem',
  },
  card: {
    backgroundColor: isDark ? '#1f2937' : 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    marginBottom: '1.5rem',
    border: isDark ? '1px solid #374151' : '1px solid #e5e7eb',
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: `1px solid ${isDark ? '#4b5563' : '#d1d5db'}`,
    borderRadius: '0.5rem',
    fontSize: '1rem',
    backgroundColor: isDark ? '#374151' : 'white',
    color: isDark ? 'white' : '#111827',
  },
  button: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '1rem',
  },
});
