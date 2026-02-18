import React, { useState } from 'react';
import { getThemeStyles } from '../themeStyles';

const IntervalsView = ({ tasks, taskIntervals, onAddInterval, onDeleteInterval, onUpdateInterval, settings }) => {
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [newIntervalStart, setNewIntervalStart] = useState('');
  const [newIntervalEnd, setNewIntervalEnd] = useState('');
  const [editingIntervalId, setEditingIntervalId] = useState(null);
  const [editStart, setEditStart] = useState('');
  const [editEnd, setEditEnd] = useState('');
  const isDark = settings.theme === 'dark';
  const styles = getThemeStyles(isDark);

  const formatDateTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getTaskIntervals = () => {
    if (!selectedTaskId) return [];
    const intervals = taskIntervals[selectedTaskId] || [];

    if (!startDate && !endDate) return intervals;

    return intervals.filter(interval => {
      const start = new Date(interval.start);
      const end = new Date(interval.end);
      const filterStart = startDate ? new Date(startDate) : null;
      const filterEnd = endDate ? new Date(endDate) : null;

      if (filterStart && end < filterStart) return false;
      if (filterEnd && start > filterEnd) return false;
      return true;
    });
  };

  const checkOverlaps = (intervals) => {
    const overlaps = new Set();
    for (let i = 0; i < intervals.length; i++) {
      for (let j = i + 1; j < intervals.length; j++) {
        const a = intervals[i];
        const b = intervals[j];
        if (a.start < b.end && a.end > b.start) {
          overlaps.add(a.id);
          overlaps.add(b.id);
        }
      }
    }
    return overlaps;
  };

  const intervals = getTaskIntervals();
  const overlaps = checkOverlaps(intervals);

  const handleAddInterval = () => {
    if (selectedTaskId && newIntervalStart && newIntervalEnd) {
      onAddInterval(selectedTaskId, new Date(newIntervalStart).getTime(), new Date(newIntervalEnd).getTime());
      setNewIntervalStart('');
      setNewIntervalEnd('');
    }
  };

  const handleUpdateInterval = (intervalId) => {
    if (editStart && editEnd) {
      onUpdateInterval(selectedTaskId, intervalId, new Date(editStart).getTime(), new Date(editEnd).getTime());
      setEditingIntervalId(null);
      setEditStart('');
      setEditEnd('');
    }
  };

  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  return (
    <div style={styles.container}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: isDark ? '#f3f4f6' : '#111827' }}>Activity Intervals</h1>

      <div style={styles.card}>
      <div style={{ backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Select Task</h2>
        <select
          value={selectedTaskId || ''}
          onChange={(e) => setSelectedTaskId(Number(e.target.value))}
          style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '1rem', backgroundColor: isDark ? '#374151' : 'white', color: isDark ? 'white' : '#111827' }}
        >
          <option value="">Choose a task...</option>
          {tasks.map(task => (
            <option key={task.id} value={task.id}>{task.name}</option>
          ))}
        </select>
      </div>

      {selectedTaskId && (
        <>
          <div style={{ backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Filter by Date Range</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: isDark ? 'white' : '#111827' }}>Start Date</label>
                <input
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: isDark ? '#374151' : 'white', color: isDark ? 'white' : '#111827' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: isDark ? 'white' : '#111827' }}>End Date</label>
                <input
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: isDark ? '#374151' : 'white', color: isDark ? 'white' : '#111827' }}
                />
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Add New Interval</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: isDark ? 'white' : '#111827' }}>Start Time</label>
                <input
                  type="datetime-local"
                  value={newIntervalStart}
                  onChange={(e) => setNewIntervalStart(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: isDark ? '#374151' : 'white', color: isDark ? 'white' : '#111827' }}
                />
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>Add New Interval</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: isDark ? 'white' : '#111827' }}>Start Time</label>
                <input
                  type="datetime-local"
                  value={newIntervalStart}
                  onChange={(e) => setNewIntervalStart(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: isDark ? '#374151' : 'white', color: isDark ? 'white' : '#111827'  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: isDark ? 'white' : '#111827' }}>End Time</label>
                <input
                  type="datetime-local"
                  value={newIntervalEnd}
                  onChange={(e) => setNewIntervalEnd(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: isDark ? '#374151' : 'white', color: isDark ? 'white' : '#111827' }}
                />
              </div>
            </div>
            <button onClick={handleAddInterval} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#2563eb', color: isDark ? 'white' : '#111827', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '500' }}>Add Interval</button>
          </div>

          <div style={{ backgroundColor: isDark ? '#1f2937' : '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: isDark ? 'white' : '#111827' }}>
              Intervals for {selectedTask.name} ({intervals.length})
            </h2>
            {intervals.length === 0 ? (
              <p style={{ color: isDark ? 'white' : '#111827' }}>No intervals recorded for this task.</p>
            ) : (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {intervals.map(interval => (
                  <div
                    key={interval.id}
                    style={{
                      padding: '1rem',
                      backgroundColor: overlaps.has(interval.id) ? '#fee2e2' : '#f9fafb',
                      borderRadius: '0.5rem',
                      border: overlaps.has(interval.id) ? '2px solid #dc2626' : '1px solid #e5e7eb'
                    }}
                  >
                    {editingIntervalId === interval.id ? (
                      <div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                          <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Start</label>
                            <input
                              type="datetime-local"
                              value={editStart}
                              onChange={(e) => setEditStart(e.target.value)}
                              style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.25rem' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>End</label>
                            <input
                              type="datetime-local"
                              value={editEnd}
                              onChange={(e) => setEditEnd(e.target.value)}
                              style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.25rem' }}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => handleUpdateInterval(interval.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#2563eb', color: isDark ? '#f3f4f6' : '#111827', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}>Save</button>
                          <button onClick={() => setEditingIntervalId(null)} style={{ padding: '0.5rem 1rem', backgroundColor: '#6b7280', color: isDark ? '#f3f4f6' : '#111827', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div>
                          <div style={{ fontWeight: '500' }}>Start: {formatDateTime(interval.start)}</div>
                          <div style={{ fontWeight: '500' }}>End: {formatDateTime(interval.end)}</div>
                          <div style={{ fontSize: '0.875rem', color: isDark ? '#f3f4f6' : '#111827', marginTop: '0.25rem' }}>
                            Duration: {Math.round((interval.end - interval.start) / 1000)}s
                          </div>
                          {overlaps.has(interval.id) && (
                            <div style={{ color: '#dc2626', fontSize: '0.875rem', fontWeight: '600', marginTop: '0.25rem' }}>
                             Overlaps with another interval
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            onClick={() => {
                              setEditingIntervalId(interval.id);
                              setEditStart(new Date(interval.start).toISOString().slice(0, 16));
                              setEditEnd(new Date(interval.end).toISOString().slice(0, 16));
                            }}
                            style={{ padding: '0.5rem 1rem', backgroundColor: '#2563eb', color: isDark ? '#f3f4f6' : '#111827', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.875rem' }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => onDeleteInterval(selectedTaskId, interval.id)}
                            style={{ padding: '0.5rem 1rem', backgroundColor: '#dc2626', color: isDark ? '#f3f4f6' : '#111827', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.875rem' }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
     </div>
    </div>
  );
};

export default IntervalsView;
