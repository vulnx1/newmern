import React from 'react';
import { FaEdit, FaTrash, FaCheck, FaUndo, FaCalendarAlt } from 'react-icons/fa';

const TaskItem = ({ task, onEdit, onDelete, onToggle }) => {
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !task.completed;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <h3 className="task-title" style={{ 
          textDecoration: task.completed ? 'line-through' : 'none',
          opacity: task.completed ? 0.7 : 1
        }}>
          {task.title}
        </h3>
        <span className={`task-priority ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-description" style={{ 
        textDecoration: task.completed ? 'line-through' : 'none',
        opacity: task.completed ? 0.7 : 1
      }}>
        {task.description}
      </p>

      <div className="task-meta">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {task.dueDate && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '5px',
              color: isOverdue(task.dueDate) ? '#dc3545' : '#666'
            }}>
              <FaCalendarAlt />
              <span style={{ 
                fontWeight: isOverdue(task.dueDate) ? 'bold' : 'normal'
              }}>
                {formatDate(task.dueDate)}
                {isOverdue(task.dueDate) && ' (Overdue)'}
              </span>
            </div>
          )}
          <span style={{ 
            fontSize: '12px',
            color: '#999'
          }}>
            Created: {formatDate(task.createdAt)}
          </span>
        </div>

        <div className="task-actions">
          <button
            onClick={() => onToggle(task._id, !task.completed)}
            className={`btn btn-sm ${task.completed ? 'btn-secondary' : 'btn-success'}`}
            title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed ? <FaUndo /> : <FaCheck />}
          </button>
          
          <button
            onClick={() => onEdit(task)}
            className="btn btn-sm btn-secondary"
            title="Edit task"
          >
            <FaEdit />
          </button>
          
          <button
            onClick={() => onDelete(task._id)}
            className="btn btn-sm btn-danger"
            title="Delete task"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
