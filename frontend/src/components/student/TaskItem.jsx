import { useState } from 'react';
import { Button } from '../common';
import { Check, Circle, Edit2, Trash2, X } from 'lucide-react';

const TaskItem = ({
  task,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(task.description);

  const { id, description, status } = task;
  const isDone = status === 'DONE';

  const handleSave = () => {
    if (editedDescription.trim()) {
      onUpdate?.(id, editedDescription.trim(), status);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedDescription(description);
    setIsEditing(false);
  };

  return (
    <div
      className={`
        flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg border
        transition-all duration-200
        ${isDone ? 'border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/20' : 'border-gray-200 dark:border-gray-700'}
      `}
    >
      <button
        onClick={() => onToggle?.(id)}
        className={`
          flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
          transition-colors duration-200
          ${isDone
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
          }
        `}
      >
        {isDone && <Check className="w-4 h-4" />}
      </button>

      {isEditing ? (
        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="flex-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 dark:text-white"
            autoFocus
          />
          <Button variant="ghost" size="sm" onClick={handleSave}>
            <Check className="w-4 h-4 text-green-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleCancel}>
            <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </Button>
        </div>
      ) : (
        <>
          <span
            className={`
              flex-1 text-gray-900 dark:text-white
              ${isDone ? 'line-through text-gray-500 dark:text-gray-400' : ''}
            `}
          >
            {description}
          </span>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 className="w-4 h-4 text-gray-400" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete?.(id)}
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskItem;
