// src/components/TaskItem.tsx

import React from 'react';
import { CheckCircle, Circle, Trash2, Edit, Clock, AlertCircle, Tag } from 'lucide-react';
import { Task, Priority, TaskStatus } from '../types';
import { formatDate, formatDeadline, getUrgencyLevel } from '../utils/dateUtils';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDelete, onEdit }) => {
  const urgency = getUrgencyLevel(task.deadline);
  
  const priorityColors = {
    [Priority.HIGH]: 'bg-red-100 text-red-700 border-red-300',
    [Priority.MEDIUM]: 'bg-orange-100 text-orange-700 border-orange-300',
    [Priority.LOW]: 'bg-green-100 text-green-700 border-green-300',
  };

  const urgencyColors = {
    overdue: 'border-red-500 bg-red-50',
    urgent: 'border-orange-500 bg-orange-50',
    soon: 'border-yellow-500 bg-yellow-50',
    normal: 'border-gray-200 bg-white',
  };

  const isCompleted = task.status === TaskStatus.COMPLETED;

  return (
    <div
      className={`border-l-4 ${urgencyColors[urgency]} rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 mb-3`}
    >
      <div className="flex items-start gap-3">
        {/* Complete Button */}
        <button
          onClick={() => onToggleComplete(task)}
          className="mt-1 flex-shrink-0 hover:scale-110 transition-transform"
        >
          {isCompleted ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <Circle className="w-6 h-6 text-gray-400 hover:text-green-500" />
          )}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          {/* Title and Priority */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3
              className={`font-semibold text-gray-800 ${
                isCompleted ? 'line-through text-gray-500' : ''
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${
                priorityColors[task.priority]
              }`}
            >
              {task.priority.toUpperCase()}
            </span>
          </div>

          {/* Description */}
          {task.description && (
            <p className={`text-sm text-gray-600 mb-3 ${isCompleted ? 'line-through' : ''}`}>
              {task.description}
            </p>
          )}

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            {/* Date Time */}
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{formatDate(task.dateTime)}</span>
            </div>

            {/* Deadline */}
            <div className={`flex items-center gap-1 ${urgency === 'overdue' ? 'text-red-600 font-semibold' : ''}`}>
              <AlertCircle className="w-4 h-4" />
              <span>{formatDeadline(task.deadline)}</span>
            </div>

            {/* Category */}
            {task.category && (
              <div className="flex items-center gap-1">
                <Tag className="w-4 h-4" />
                <span>{task.category}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Edit task"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;