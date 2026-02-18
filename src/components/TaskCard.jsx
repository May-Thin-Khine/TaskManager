import React, { useState } from 'react';

const TaskCard = ({ task, tags, onUpdate, onDelete, onDragStart, onDrop, onDragOver, onToggleActive, isActive, activeTime }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [taskName, setTaskName] = useState(task.name);
  const [selectedTags, setSelectedTags] = useState(
    task.tags ? task.tags.split(',').map(Number) : []
  );
  const [showTagSelector, setShowTagSelector] = useState(false);

  const handleSave = () => {
    onUpdate(task.id, taskName, selectedTags);
    setIsEditing(false);
  };

  const handleAddTag = (tagId) => {
    if (!selectedTags.includes(tagId)) {
      const newTags = [...selectedTags, tagId];
      setSelectedTags(newTags);
      onUpdate(task.id, taskName, newTags);
    }
    setShowTagSelector(false);
  };

  const handleRemoveTag = (tagId) => {
    const newTags = selectedTags.filter(id => id !== tagId);
    setSelectedTags(newTags);
    onUpdate(task.id, taskName, newTags);
  };

  const taskTags = selectedTags.map(id => tags.find(tag => tag.id === id)).filter(Boolean);
  const availableTags = tags.filter(tag => !selectedTags.includes(tag.id));

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDrop={(e) => onDrop(e, task.id)}
      onDragOver={onDragOver}
      style={{
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '0.5rem',
        marginBottom: '1rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        cursor: 'move',
        border: isActive ? '2px solid #10b981' : '1px solid #e5e7eb'
      }}
    >
      {isEditing ? (
        <div>
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', fontSize: '1.25rem', marginBottom: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.25rem' }}
          />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={handleSave} style={{ padding: '0.375rem 0.75rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}>Save</button>
            <button onClick={() => setIsEditing(false)} style={{ padding: '0.375rem 0.75rem', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0 }}>{task.name}</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button onClick={() => onToggleActive(task.id)} style={{ padding: '0.375rem 0.75rem', backgroundColor: isActive ? '#dc2626' : '#10b981', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                {isActive ? 'Stop' : 'Start'}
              </button>
              <button onClick={() => setIsEditing(true)} style={{ padding: '0.375rem 0.75rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.875rem' }}>Edit</button>
              <button onClick={() => onDelete(task.id)} style={{ padding: '0.375rem 0.75rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.875rem' }}>Delete</button>
            </div>
          </div>
          {activeTime > 0 && (
            <div style={{ fontSize: '0.875rem', color: '#059669', marginBottom: '0.5rem', fontWeight: '600' }}>
              Active Time: {formatTime(activeTime)}
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            {taskTags.map(tag => (
              <span key={tag.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 0.75rem', backgroundColor: '#dbeafe', color: '#1e40af', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '500' }}>
                {tag.name}
                <button onClick={() => handleRemoveTag(tag.id)} style={{ background: 'none', border: 'none', color: '#1e40af', cursor: 'pointer', fontSize: '1rem', padding: 0, fontWeight: 'bold' }}>×</button>
              </span>
            ))}
          </div>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setShowTagSelector(!showTagSelector)} style={{ padding: '0.375rem 0.75rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.875rem' }}>+ Add Tag</button>
            {showTagSelector && availableTags.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: '0.5rem', backgroundColor: 'white', border: '1px solid #d1d5db', borderRadius: '0.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', zIndex: 10, minWidth: '200px', maxHeight: '300px', overflowY: 'auto' }}>
                {availableTags.map(tag => (
                  <div key={tag.id} onClick={() => handleAddTag(tag.id)} style={{ padding: '0.75rem', cursor: 'pointer', borderBottom: '1px solid #f3f4f6' }}>
                    {tag.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
