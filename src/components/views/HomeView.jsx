import React, { useState } from 'react';
import TaskCard from '../TaskCard.jsx';
import { getThemeStyles } from '../themeStyles';

const HomeView = ({
  tasks,
  tags,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onReorderTasks,
  selectedTagFilters,
  onToggleTagFilter,
  activeTasks,
  onToggleActive,
  taskActiveTimes,
  settings
}) => {
  const [newTaskName, setNewTaskName] = useState('');
  const [draggedId, setDraggedId] = useState(null);

  const isDark = settings.theme === 'dark';
  const styles = getThemeStyles(isDark);

  const handleAddTask = () => {
    if (newTaskName.trim()) {
      onAddTask(newTaskName);
      setNewTaskName('');
    }
  };

  const filteredTasks =
    selectedTagFilters.length === 0
      ? tasks
      : tasks.filter((task) => {
          const taskTagIds = task.tags
            ? task.tags.split(',').map(Number)
            : [];
          return selectedTagFilters.some((filterId) =>
            taskTagIds.includes(filterId)
          );
        });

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
        All Tasks
      </h1>

      <div style={styles.card}>
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}
        >
          <input
            type="text"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            placeholder="Enter new task name..."
            style={styles.input}
            aria-label="New task name"
          />
          <button
            onClick={handleAddTask}
            style={styles.button}
            onMouseEnter={(e) =>
              (e.target.style.backgroundColor = '#1d4ed8')
            }
            onMouseLeave={(e) =>
              (e.target.style.backgroundColor = '#2563eb')
            }
          >
            Add Task
          </button>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: isDark ? '#f9fafb' : '#111827'
            }}
          >
            Filter by Tags:
          </h3>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            {tags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => onToggleTagFilter(tag.id)}
                style={{
                  padding: '0.5rem 1rem',
                  border: 'none',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  backgroundColor: selectedTagFilters.includes(tag.id)
                    ? '#2563eb'
                    : isDark
                    ? '#374151'
                    : '#e5e7eb',
                  color: selectedTagFilters.includes(tag.id)
                    ? 'white'
                    : isDark
                    ? '#f9fafb'
                    : '#111827'
                }}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <p
            style={{
              color: isDark ? '#f9fafb' : '#111827',
              textAlign: 'center',
              padding: '2rem',
              backgroundColor: isDark ? '#1f2937' : '#f3f4f6'
            }}
          >
            No tasks available.
          </p>
        ) : (
          <div>
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                tags={tags}
                onUpdate={onUpdateTask}
                onDelete={onDeleteTask}
                onDragStart={(e, id) => setDraggedId(id)}
                onDrop={(e, targetId) => {
                  e.preventDefault();
                  if (draggedId !== targetId)
                    onReorderTasks(draggedId, targetId);
                  setDraggedId(null);
                }}
                onDragOver={(e) => e.preventDefault()}
                onToggleActive={onToggleActive}
                isActive={activeTasks.includes(task.id)}
                activeTime={taskActiveTimes[task.id] || 0}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeView;
