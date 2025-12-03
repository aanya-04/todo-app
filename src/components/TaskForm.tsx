// // src/components/TaskForm.tsx

// import React, { useState, useEffect } from 'react';
// import { X, Save, Calendar, Clock, AlertTriangle } from 'lucide-react';
// import { Task, Priority, TaskStatus, TaskFormData } from '../types';

// interface TaskFormProps {
//   task?: Task;
//   onSubmit: (taskData: TaskFormData) => void;
//   onClose: () => void;
// }

// const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onClose }) => {
//   const [formData, setFormData] = useState<TaskFormData>({
//     title: task?.title || '',
//     description: task?.description || '',
//     dateTime: task ? new Date(task.dateTime) : new Date(),
//     deadline: task ? new Date(task.deadline) : new Date(Date.now() + 24 * 60 * 60 * 1000),
//     priority: task?.priority || Priority.MEDIUM,
//     category: task?.category || '',
//     tags: task?.tags || [],
//   });

//   const [tagInput, setTagInput] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   const handleAddTag = () => {
//     if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
//       setFormData({
//         ...formData,
//         tags: [...(formData.tags || []), tagInput.trim()],
//       });
//       setTagInput('');
//     }
//   };

//   const handleRemoveTag = (tagToRemove: string) => {
//     setFormData({
//       ...formData,
//       tags: formData.tags?.filter((tag) => tag !== tagToRemove),
//     });
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
//           <h2 className="text-2xl font-bold text-gray-800">
//             {task ? 'Edit Task' : 'Create New Task'}
//           </h2>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-lg transition"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-5">
//           {/* Title */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Title *
//             </label>
//             <input
//               type="text"
//               value={formData.title}
//               onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               placeholder="Enter task title"
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Description
//             </label>
//             <textarea
//               value={formData.description}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               rows={3}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
//               placeholder="Enter task description"
//             />
//           </div>

//           {/* Date Time and Deadline Row */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Date Time */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Calendar className="w-4 h-4 inline mr-1" />
//                 Start Date & Time *
//               </label>
//               <input
//                 type="datetime-local"
//                 value={formData.dateTime.toISOString().slice(0, 16)}
//                 onChange={(e) =>
//                   setFormData({ ...formData, dateTime: new Date(e.target.value) })
//                 }
//                 required
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               />
//             </div>

//             {/* Deadline */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Clock className="w-4 h-4 inline mr-1" />
//                 Deadline *
//               </label>
//               <input
//                 type="datetime-local"
//                 value={formData.deadline.toISOString().slice(0, 16)}
//                 onChange={(e) =>
//                   setFormData({ ...formData, deadline: new Date(e.target.value) })
//                 }
//                 required
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               />
//             </div>
//           </div>

//           {/* Priority */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               <AlertTriangle className="w-4 h-4 inline mr-1" />
//               Priority *
//             </label>
//             <div className="grid grid-cols-3 gap-3">
//               {[Priority.LOW, Priority.MEDIUM, Priority.HIGH].map((priority) => (
//                 <button
//                   key={priority}
//                   type="button"
//                   onClick={() => setFormData({ ...formData, priority })}
//                   className={`py-3 rounded-lg font-medium transition ${
//                     formData.priority === priority
//                       ? priority === Priority.HIGH
//                         ? 'bg-red-500 text-white'
//                         : priority === Priority.MEDIUM
//                         ? 'bg-orange-500 text-white'
//                         : 'bg-green-500 text-white'
//                       : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                   }`}
//                 >
//                   {priority.toUpperCase()}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Category */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Category (Optional)
//             </label>
//             <input
//               type="text"
//               value={formData.category}
//               onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               placeholder="e.g., Work, Personal, Shopping"
//             />
//           </div>

//           {/* Tags */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Tags (Optional)
//             </label>
//             <div className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 value={tagInput}
//                 onChange={(e) => setTagInput(e.target.value)}
//                 onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
//                 className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//                 placeholder="Add a tag and press Enter"
//               />
//               <button
//                 type="button"
//                 onClick={handleAddTag}
//                 className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition font-medium"
//               >
//                 Add
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {formData.tags?.map((tag, index) => (
//                 <span
//                   key={index}
//                   className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-2"
//                 >
//                   #{tag}
//                   <button
//                     type="button"
//                     onClick={() => handleRemoveTag(tag)}
//                     className="hover:text-purple-900"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Submit Buttons */}
//           <div className="flex gap-3 pt-4">
//             <button
//               type="submit"
//               className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
//             >
//               <Save className="w-5 h-5" />
//               {task ? 'Update Task' : 'Create Task'}
//             </button>
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default TaskForm;



// // src/components/TaskForm.tsx

// import React, { useState, useEffect } from 'react';
// import { X, Save, Calendar, Clock, AlertTriangle } from 'lucide-react';
// import { Task, Priority, TaskStatus, TaskFormData } from '../types';

// interface TaskFormProps {
//   task?: Task;
//   onSubmit: (taskData: TaskFormData) => void;
//   onClose: () => void;
// }

// const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onClose }) => {
//   const [formData, setFormData] = useState<TaskFormData>({
//     title: task?.title || '',
//     description: task?.description || '',
//     dateTime: task ? new Date(task.dateTime) : new Date(),
//     deadline: task ? new Date(task.deadline) : new Date(Date.now() + 24 * 60 * 60 * 1000),
//     priority: task?.priority || Priority.MEDIUM,
//     category: task?.category || '',
//     tags: task?.tags || [],
//   });

//   const [tagInput, setTagInput] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await onSubmit(formData);
//       onClose(); // Close the form after successful submission
//     } catch (error) {
//       console.error('Error submitting task:', error);
//     }
//   };

//   const handleAddTag = () => {
//     if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
//       setFormData({
//         ...formData,
//         tags: [...(formData.tags || []), tagInput.trim()],
//       });
//       setTagInput('');
//     }
//   };

//   const handleRemoveTag = (tagToRemove: string) => {
//     setFormData({
//       ...formData,
//       tags: formData.tags?.filter((tag) => tag !== tagToRemove),
//     });
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
//           <h2 className="text-2xl font-bold text-gray-800">
//             {task ? 'Edit Task' : 'Create New Task'}
//           </h2>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-lg transition"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-5">
//           {/* Title */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Title *
//             </label>
//             <input
//               type="text"
//               value={formData.title}
//               onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               placeholder="Enter task title"
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Description
//             </label>
//             <textarea
//               value={formData.description}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               rows={3}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
//               placeholder="Enter task description"
//             />
//           </div>

//           {/* Date Time and Deadline Row */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Date Time */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Calendar className="w-4 h-4 inline mr-1" />
//                 Start Date & Time *
//               </label>
//               <input
//                 type="datetime-local"
//                 value={formData.dateTime.toISOString().slice(0, 16)}
//                 onChange={(e) =>
//                   setFormData({ ...formData, dateTime: new Date(e.target.value) })
//                 }
//                 required
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               />
//             </div>

//             {/* Deadline */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 <Clock className="w-4 h-4 inline mr-1" />
//                 Deadline *
//               </label>
//               <input
//                 type="datetime-local"
//                 value={formData.deadline.toISOString().slice(0, 16)}
//                 onChange={(e) =>
//                   setFormData({ ...formData, deadline: new Date(e.target.value) })
//                 }
//                 required
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               />
//             </div>
//           </div>

//           {/* Priority */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               <AlertTriangle className="w-4 h-4 inline mr-1" />
//               Priority *
//             </label>
//             <div className="grid grid-cols-3 gap-3">
//               {[Priority.LOW, Priority.MEDIUM, Priority.HIGH].map((priority) => (
//                 <button
//                   key={priority}
//                   type="button"
//                   onClick={() => setFormData({ ...formData, priority })}
//                   className={`py-3 rounded-lg font-medium transition ${
//                     formData.priority === priority
//                       ? priority === Priority.HIGH
//                         ? 'bg-red-500 text-white'
//                         : priority === Priority.MEDIUM
//                         ? 'bg-orange-500 text-white'
//                         : 'bg-green-500 text-white'
//                       : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                   }`}
//                 >
//                   {priority.toUpperCase()}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Category */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Category (Optional)
//             </label>
//             <input
//               type="text"
//               value={formData.category}
//               onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//               placeholder="e.g., Work, Personal, Shopping"
//             />
//           </div>

//           {/* Tags */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Tags (Optional)
//             </label>
//             <div className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 value={tagInput}
//                 onChange={(e) => setTagInput(e.target.value)}
//                 onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
//                 className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
//                 placeholder="Add a tag and press Enter"
//               />
//               <button
//                 type="button"
//                 onClick={handleAddTag}
//                 className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition font-medium"
//               >
//                 Add
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {formData.tags?.map((tag, index) => (
//                 <span
//                   key={index}
//                   className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-2"
//                 >
//                   #{tag}
//                   <button
//                     type="button"
//                     onClick={() => handleRemoveTag(tag)}
//                     className="hover:text-purple-900"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Submit Buttons */}
//           <div className="flex gap-3 pt-4">
//             <button
//               type="submit"
//               className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
//             >
//               <Save className="w-5 h-5" />
//               {task ? 'Update Task' : 'Create Task'}
//             </button>
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default TaskForm;


// src/components/TaskForm.tsx

import React, { useState, useEffect } from 'react';
import { X, Save, Calendar, Clock, AlertTriangle } from 'lucide-react';
import { Task, Priority, TaskStatus, TaskFormData } from '../types';

interface TaskFormProps {
  task?: Task;
  onSubmit: (taskData: TaskFormData) => void;
  onClose: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: task?.title || '',
    description: task?.description || '',
    dateTime: task ? new Date(task.dateTime) : new Date(),
    deadline: task ? new Date(task.deadline) : new Date(Date.now() + 24 * 60 * 60 * 1000),
    priority: task?.priority || Priority.MEDIUM,
    category: task?.category || '',
    tags: task?.tags || [],
  });

  const [tagInput, setTagInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Don't close here - let parent component handle closing after successful submission
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...(formData.tags || []), tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags?.filter((tag) => tag !== tagToRemove),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            {task ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter task title"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter task description"
            />
          </div>

          {/* Date Time and Deadline Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Start Date & Time *
              </label>
              <input
                type="datetime-local"
                value={formData.dateTime.toISOString().slice(0, 16)}
                onChange={(e) =>
                  setFormData({ ...formData, dateTime: new Date(e.target.value) })
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Deadline */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Deadline *
              </label>
              <input
                type="datetime-local"
                value={formData.deadline.toISOString().slice(0, 16)}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: new Date(e.target.value) })
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <AlertTriangle className="w-4 h-4 inline mr-1" />
              Priority *
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[Priority.LOW, Priority.MEDIUM, Priority.HIGH].map((priority) => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority })}
                  className={`py-3 rounded-lg font-medium transition ${
                    formData.priority === priority
                      ? priority === Priority.HIGH
                        ? 'bg-red-500 text-white'
                        : priority === Priority.MEDIUM
                        ? 'bg-orange-500 text-white'
                        : 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {priority.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category (Optional)
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g., Work, Personal, Shopping"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags (Optional)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Add a tag and press Enter"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-purple-200 transition font-medium"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-purple-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-blue-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              {task ? 'Update Task' : 'Create Task'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;