import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Stats from './components/Stats';
import { taskAPI, healthCheck } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');

  // Load tasks on component mount
  useEffect(() => {
    loadTasks();
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    try {
      await healthCheck();
      console.log('Server is running');
    } catch (error) {
      console.error('Server health check failed:', error);
      toast.error('Cannot connect to server. Please make sure the backend is running.');
    }
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTasks = await taskAPI.getTasks();
      setTasks(fetchedTasks);
    } catch (error) {
      setError(error.message);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await taskAPI.createTask(taskData);
      setTasks(prev => [newTask, ...prev]);
      setShowForm(false);
      toast.success('Task created successfully!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const updatedTask = await taskAPI.updateTask(editingTask._id, taskData);
      setTasks(prev => prev.map(task => 
        task._id === editingTask._id ? updatedTask : task
      ));
      setEditingTask(null);
      toast.success('Task updated successfully!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(taskId);
        setTasks(prev => prev.filter(task => task._id !== taskId));
        toast.success('Task deleted successfully!');
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  const handleToggleTask = async (taskId, completed) => {
    try {
      const updatedTask = await taskAPI.toggleTask(taskId, completed);
      setTasks(prev => prev.map(task => 
        task._id === taskId ? updatedTask : task
      ));
      toast.success(`Task marked as ${completed ? 'completed' : 'pending'}!`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <h2>Loading tasks...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <header className="header">
        <h1>MERN Task Manager</h1>
        <p>Organize your tasks efficiently with our modern task management system</p>
      </header>

      {error && (
        <div className="error">
          {error}
          <button 
            onClick={loadTasks}
            style={{ 
              marginLeft: '10px', 
              padding: '5px 10px',
              background: 'transparent',
              border: '1px solid #721c24',
              color: '#721c24',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      )}

      <Stats tasks={tasks} />

      {!showForm ? (
        <div className="card">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2>Your Tasks</h2>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Add New Task
            </button>
          </div>

          <TaskList
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onToggle={handleToggleTask}
            filter={filter}
            onFilterChange={setFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>
      ) : (
        <TaskForm
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCancelEdit}
          initialData={editingTask}
          isEditing={!!editingTask}
        />
      )}
    </div>
  );
}

export default App;
