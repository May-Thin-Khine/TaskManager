import React, { useState } from 'react';
import { getThemeStyles } from '../themeStyles';

const TagsView = ({ tags, onAddTag, onDeleteTag, settings }) => {

  const isDark = settings.theme === 'dark';
  const styles = getThemeStyles(isDark);

  const [newTagName, setNewTagName] = useState('');

  const handleAddTag = () => {
    if (newTagName.trim()) {
      onAddTag(newTagName);
      setNewTagName('');
    }
  };

  return (
    <div style={styles.container}>
      <h1
        style={{
        fontSize: '2rem',
        marginBottom: '2rem',
        textAlign: 'center',
        color: isDark ? 'white' : '#111827',
    }}
>
  All Tags
</h1>

      <div style={{ ...styles.card }}>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={newTagName}
          onChange={(e) => setNewTagName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
          placeholder="Enter new tag name..."
          style={styles.input}
          aria-label="New tag name"
        />
        <button onClick={handleAddTag}
                style={styles.button}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#1d4ed8')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#2563eb')} >Add Tag</button>
      </div>

      {tags.length === 0 ? (
        <p style={{ color: isDark ? 'white' : '#111827', textAlign: 'center', padding: '2rem' }}>No tags available.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {tags.map(tag => (
            <div key={tag.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', padding: '0.75rem 1rem', backgroundColor: isDark ? '#374151' : '#d1fae5', color: isDark ? '#f9fafb' : '#065f46', borderRadius: '0.5rem', fontWeight: '500' }}>
              {tag.name}
              <button onClick={() => onDeleteTag(tag.id)} style={{ background: 'none', border: 'none', color: isDark ? '#f9fafb' : '#065f46', cursor: 'pointer', fontSize: '1.25rem', padding: 0, fontWeight: 'bold' }}>×</button>
            </div>
          ))}
        </div>
      )}
    </div>
   </div>
  );
};

export default TagsView;