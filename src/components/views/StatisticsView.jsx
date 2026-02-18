import React from 'react';
import { getThemeStyles } from '../themeStyles';

const StatisticsView = ({ tasks, tags, taskActiveTimes, observationInterval, settings }) => {
  const isDark = settings.theme === 'dark';
  const styles = getThemeStyles(isDark);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const getTagActiveTimes = () => {
    const tagTimes = {};
    tasks.forEach((task) => {
      const taskTime = taskActiveTimes[task.id] || 0;
      if (task.tags) {
        const taskTagIds = task.tags.split(',').map(Number);
        taskTagIds.forEach((tagId) => {
          tagTimes[tagId] = (tagTimes[tagId] || 0) + taskTime;
        });
      }
    });
    return tagTimes;
  };

  const tagActiveTimes = getTagActiveTimes();

  return (
    <div style={styles.container}>
      <h1
        style={{
          fontSize: '2rem',
          marginBottom: '2rem',
          textAlign: 'center',
          color: isDark ? 'white' : '#111827'
        }}
      >
        Statistics
      </h1>

      <div style={styles.card}>
        <h2
          style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            color: isDark ? '#f3f4f6' : '#111827'
          }}
        >
          Observation Interval
        </h2>
        <p style={{ color: isDark ? '#f9fafb' : '#111827' }}>
          Current interval: {observationInterval} seconds (updates every {observationInterval}s)
        </p>
      </div>

      <div style={styles.card}>
        <h2
          style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            color: isDark ? '#f3f4f6' : '#111827'
          }}
        >
          Total Active Times per Task
        </h2>
        {tasks.length === 0 ? (
          <p style={{ color: isDark ? '#f9fafb' : '#111827', textAlign: 'center', padding: '1rem' }}>
            No tasks available.
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {tasks.map((task) => (
              <div
                key={task.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.75rem',
                  backgroundColor: isDark ? '#374151' : '#f9fafb',
                  borderRadius: '0.5rem',
                  color: isDark ? 'white' : '#111827'
                }}
              >
                <span style={{ fontWeight: '500' }}>{task.name}</span>
                <span style={{ color: '#059669', fontWeight: '600' }}>
                  {formatTime(taskActiveTimes[task.id] || 0)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={styles.card}>
        <h2
          style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            color: isDark ? '#f3f4f6' : '#111827'
          }}
        >
          Total Active Times per Tag
        </h2>
        {tags.length === 0 ? (
          <p style={{ color: isDark ? '#f9fafb' : '#111827', textAlign: 'center', padding: '1rem' }}>
            No tags available.
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {tags.map((tag) => (
              <div
                key={tag.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.75rem',
                  backgroundColor: isDark ? '#374151' : '#f9fafb',
                  borderRadius: '0.5rem',
                  color: isDark ? 'white' : '#111827'
                }}
              >
                <span style={{ fontWeight: '500' }}>{tag.name}</span>
                <span style={{ color: '#059669', fontWeight: '600' }}>
                  {formatTime(tagActiveTimes[tag.id] || 0)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatisticsView;
