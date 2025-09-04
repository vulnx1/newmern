import React from 'react';
import { FaTasks, FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa';

const Stats = ({ tasks }) => {
  const stats = {
    total: tasks.length,
    completed: tasks.filter(task => task.completed).length,
    pending: tasks.filter(task => !task.completed).length,
    overdue: tasks.filter(task => {
      if (!task.dueDate || task.completed) return false;
      return new Date(task.dueDate) < new Date();
    }).length
  };

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">
          <FaTasks style={{ marginRight: '8px' }} />
          Total Tasks
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-number" style={{ color: '#28a745' }}>{stats.completed}</div>
        <div className="stat-label">
          <FaCheckCircle style={{ marginRight: '8px', color: '#28a745' }} />
          Completed
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-number" style={{ color: '#ffc107' }}>{stats.pending}</div>
        <div className="stat-label">
          <FaClock style={{ marginRight: '8px', color: '#ffc107' }} />
          Pending
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-number" style={{ color: '#dc3545' }}>{stats.overdue}</div>
        <div className="stat-label">
          <FaExclamationTriangle style={{ marginRight: '8px', color: '#dc3545' }} />
          Overdue
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-number" style={{ color: '#667eea' }}>{completionRate}%</div>
        <div className="stat-label">Completion Rate</div>
      </div>
    </div>
  );
};

export default Stats;
