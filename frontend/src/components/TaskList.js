import React from 'react';
import TaskItem from './TaskItem';
import { FaFilter, FaSort } from 'react-icons/fa';

const TaskList = ({ 
  tasks, 
  onEdit, 
  onDelete, 
  onToggle, 
  filter, 
  onFilterChange, 
  sortBy, 
  onSortChange 
}) => {
  const getFilteredAndSortedTasks = () => {
    let filteredTasks = [...tasks];

    // Apply filter
    if (filter !== 'all') {
      filteredTasks = filteredTasks.filter(task => {
        switch (filter) {
          case 'completed':
            return task.completed;
          case 'pending':
            return !task.completed;
          case 'high':
            return task.priority === 'high';
          case 'medium':
            return task.priority === 'medium';
          case 'low':
            return task.priority === 'low';
          default:
            return true;
        }
      });
    }

    // Apply sorting
    filteredTasks.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'created':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return filteredTasks;
  };

  const filteredTasks = getFilteredAndSortedTasks();

  if (tasks.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <h3 style={{ color: '#666', marginBottom: '10px' }}>No tasks yet</h3>
        <p style={{ color: '#999' }}>Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Filter and Sort Controls */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaFilter />
            <label htmlFor="filter" style={{ fontWeight: '600' }}>Filter:</label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="form-select"
              style={{ width: 'auto', minWidth: '120px' }}
            >
              <option value="all">All Tasks</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaSort />
            <label htmlFor="sort" style={{ fontWeight: '600' }}>Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="form-select"
              style={{ width: 'auto', minWidth: '120px' }}
            >
              <option value="created">Created Date</option>
              <option value="title">Title</option>
              <option value="priority">Priority</option>
              <option value="dueDate">Due Date</option>
            </select>
          </div>

          <div style={{ 
            marginLeft: 'auto', 
            fontSize: '14px', 
            color: '#666',
            fontWeight: '600'
          }}>
            {filteredTasks.length} of {tasks.length} tasks
          </div>
        </div>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>No tasks match your filter</h3>
          <p style={{ color: '#999' }}>Try changing your filter criteria.</p>
        </div>
      ) : (
        <div>
          {filteredTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
