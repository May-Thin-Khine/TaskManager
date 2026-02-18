import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomeView from './components/views/HomeView';
import TagsView from './components/views/TagsView';
import AboutView from './components/views/AboutView';
import StatisticsView from './components/views/StatisticsView';
import IntervalsView from './components/views/IntervalsView';
import SettingsView from './components/views/SettingsView';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [tags, setTags] = useState([]);
  const [currentView, setCurrentView] = useState('home');
  const [selectedTagFilters, setSelectedTagFilters] = useState([]);
  const [activeTasks, setActiveTasks] = useState([]);
  const [taskActiveTimes, setTaskActiveTimes] = useState({});
  const [taskIntervals, setTaskIntervals] = useState({});
  const [settings, setSettings] = useState({
    observationInterval: 1,
    theme: 'dark',
    singleActiveMode: false
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tasksRes = await fetch('http://localhost:3010/tasks');
        const tagsRes = await fetch('http://localhost:3010/tags');
        const tasksData = await tasksRes.json();
        const tagsData = await tagsRes.json();
        setTasks(tasksData);
        setTags(tagsData);
      } catch (err) {
        console.error('Error fetching data from backend:', err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    document.body.classList.remove('light-theme', 'dark-theme');
    document.body.classList.add(settings.theme === 'dark' ? 'dark-theme' : 'light-theme');
  }, [settings.theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (activeTasks.length > 0) {
        setTaskActiveTimes(prev => {
          const updated = { ...prev };
          activeTasks.forEach(taskId => {
            updated[taskId] = (updated[taskId] || 0) + settings.observationInterval;
          });
          return updated;
        });
      }
    }, settings.observationInterval * 1000);

    return () => clearInterval(interval);
  }, [activeTasks, settings.observationInterval]);

  const handleAddTask = async (name) => {
    const newTask = { name, tags: '' };
    try {
      const res = await fetch('http://localhost:3010/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      const saved = await res.json();
      if (saved && saved.id) {
        const completeTask = {
          id: saved.id,
          name: saved.name || name,
          tags: saved.tags || ''
        };
        setTasks(prev => [...prev, completeTask]);
      }
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const handleUpdateTask = async (id, name, tagIds) => {
    const tagsString = tagIds.join(',');
    try {
      await fetch(`http://localhost:3010/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, tags: tagsString }),
      });
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, name, tags: tagsString } : task
      ));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await fetch(`http://localhost:3010/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(task => task.id !== id));
      setActiveTasks(activeTasks.filter(taskId => taskId !== id));
      const newTimes = { ...taskActiveTimes };
      delete newTimes[id];
      setTaskActiveTimes(newTimes);
      const newIntervals = { ...taskIntervals };
      delete newIntervals[id];
      setTaskIntervals(newIntervals);
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const handleReorderTasks = (draggedId, targetId) => {
    const draggedIndex = tasks.findIndex(t => t.id === draggedId);
    const targetIndex = tasks.findIndex(t => t.id === targetId);
    const newTasks = [...tasks];
    const [removed] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(targetIndex, 0, removed);
    setTasks(newTasks);
  };

  const handleAddTag = async (name) => {
    const newTag = { name };
    try {
      const res = await fetch('http://localhost:3010/tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTag),
      });
      const saved = await res.json();
      if (saved && saved.id) {
        const completeTag = {
          id: saved.id,
          name: saved.name || name
        };
        setTags(prev => [...prev, completeTag]);
      }
    } catch (err) {
      console.error('Error adding tag:', err);
    }
  };

  const handleDeleteTag = async (id) => {
    try {
      await fetch(`http://localhost:3010/tags/${id}`, { method: 'DELETE' });
      setTags(tags.filter(tag => tag.id !== id));
      const updatedTasks = tasks.map(task => ({
        ...task,
        tags: task.tags
          ? task.tags.split(',').filter(tagId => parseInt(tagId) !== id).join(',')
          : ''
      }));
      setTasks(updatedTasks);
      setSelectedTagFilters(selectedTagFilters.filter(tagId => tagId !== id));
    } catch (err) {
      console.error('Error deleting tag:', err);
    }
  };

  const handleToggleTagFilter = (tagId) => {
    setSelectedTagFilters(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleAddInterval = (taskId, start, end) => {
    const newInterval = { id: Date.now(), start, end };
    setTaskIntervals(prev => ({
      ...prev,
      [taskId]: [...(prev[taskId] || []), newInterval],
    }));
  };

  const handleDeleteInterval = (taskId, intervalId) => {
    setTaskIntervals(prev => ({
      ...prev,
      [taskId]: (prev[taskId] || []).filter(i => i.id !== intervalId),
    }));
  };

  const handleUpdateInterval = (taskId, intervalId, start, end) => {
    setTaskIntervals(prev => ({
      ...prev,
      [taskId]: (prev[taskId] || []).map(i =>
        i.id === intervalId ? { ...i, start, end } : i
      ),
    }));
  };

  const handleToggleActive = (taskId) => {
    setActiveTasks(prev => {
      if (prev.includes(taskId)) {
        const startTime = Date.now() - (taskActiveTimes[taskId] || 0) * 1000;
        handleAddInterval(taskId, startTime, Date.now());
        return prev.filter(id => id !== taskId);
      } else {
        if (settings.singleActiveMode) {
          prev.forEach(id => {
            const startTime = Date.now() - (taskActiveTimes[id] || 0) * 1000;
            handleAddInterval(id, startTime, Date.now());
          });
          return [taskId];
        }
        return [...prev, taskId];
      }
    });
  };

  const handleUpdateSettings = (newSettings) => {
    setSettings(newSettings);
  };

  const appStyle = {
    minHeight: '100vh',
    backgroundColor: settings.theme === 'dark' ? '#374151' : '#f3f4f6',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  };

  return (
    <div style={appStyle}>
      <Navigation currentView={currentView} setCurrentView={setCurrentView} />
      <main role="main">
        {currentView === 'home' && (
          <HomeView
            tasks={tasks}
            tags={tags}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onReorderTasks={handleReorderTasks}
            selectedTagFilters={selectedTagFilters}
            onToggleTagFilter={handleToggleTagFilter}
            activeTasks={activeTasks}
            onToggleActive={handleToggleActive}
            taskActiveTimes={taskActiveTimes}
            settings={settings}
          />
        )}
        {currentView === 'tags' && (
          <TagsView
            tags={tags}
            onAddTag={handleAddTag}
            onDeleteTag={handleDeleteTag}
            settings={settings}
          />
        )}
        {currentView === 'statistics' && (
          <StatisticsView
            tasks={tasks}
            tags={tags}
            taskActiveTimes={taskActiveTimes}
            taskIntervals={taskIntervals}
            observationInterval={settings.observationInterval}
            settings={settings}
          />
        )}
        {currentView === 'intervals' && (
          <IntervalsView
            tasks={tasks}
            taskIntervals={taskIntervals}
            onAddInterval={handleAddInterval}
            onDeleteInterval={handleDeleteInterval}
            onUpdateInterval={handleUpdateInterval}
            settings={settings}
          />
        )}
        {currentView === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
        {currentView === 'about' && <AboutView
          settings={settings}
        />}
      </main>
    </div>
  );
}

export default App;
