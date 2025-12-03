// // src/pages/Dashboard.tsx

// import React, { useEffect, useState, useMemo } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { Plus, LogOut, Sparkles, CheckCircle2, Clock, ListTodo } from 'lucide-react';
// import { AppDispatch, RootState } from '../store/store';
// import { logoutUser } from '../store/slices/authSlice';
// import {
//   fetchTasks,
//   addTask,
//   updateTask,
//   deleteTask,
//   setSortBy,
//   setFilter,
//   clearFilter,
// } from '../store/slices/taskSlice';
// import { Task, TaskStatus, Priority, TaskFormData } from '../types';
// import TaskItem from '../components/TaskItem';
// import TaskForm from '../components/TaskForm';
// import FilterSort from '../components/FilterSort';
// import { sortTasks, filterTasks } from '../utils/sortUtils';

// const Dashboard: React.FC = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const navigate = useNavigate();
//   const { user } = useSelector((state: RootState) => state.auth);
//   const { tasks, isLoading, filter, sortBy } = useSelector((state: RootState) => state.tasks);

//   const [showTaskForm, setShowTaskForm] = useState(false);
//   const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
//   const [searchQuery, setSearchQuery] = useState('');

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//     } else {
//       dispatch(fetchTasks(user.uid));
//     }
//   }, [user, dispatch, navigate]);

//   const handleLogout = async () => {
//     await dispatch(logoutUser());
//     navigate('/login');
//   };

//   const handleAddTask = async (taskData: TaskFormData) => {
//     if (!user) return;

//     await dispatch(
//       addTask({
//         userId: user.uid,
//         title: taskData.title,
//         description: taskData.description,
//         dateTime: taskData.dateTime.toISOString(),
//         deadline: taskData.deadline.toISOString(),
//         priority: taskData.priority,
//         status: TaskStatus.PENDING,
//         category: taskData.category,
//         tags: taskData.tags,
//       })
//     );
//     setShowTaskForm(false);
//   };

//   const handleUpdateTask = async (taskData: TaskFormData) => {
//     if (!editingTask) return;

//     await dispatch(
//       updateTask({
//         ...editingTask,
//         title: taskData.title,
//         description: taskData.description,
//         dateTime: taskData.dateTime.toISOString(),
//         deadline: taskData.deadline.toISOString(),
//         priority: taskData.priority,
//         category: taskData.category,
//         tags: taskData.tags,
//       })
//     );
//     setEditingTask(undefined);
//     setShowTaskForm(false);
//   };

//   const handleToggleComplete = async (task: Task) => {
//     await dispatch(
//       updateTask({
//         ...task,
//         status:
//           task.status === TaskStatus.COMPLETED
//             ? TaskStatus.PENDING
//             : TaskStatus.COMPLETED,
//       })
//     );
//   };

//   const handleDeleteTask = async (taskId: string) => {
//     if (window.confirm('Are you sure you want to delete this task?')) {
//       await dispatch(deleteTask(taskId));
//     }
//   };

//   const handleEditTask = (task: Task) => {
//     setEditingTask(task);
//     setShowTaskForm(true);
//   };

//   const handleCloseForm = () => {
//     setShowTaskForm(false);
//     setEditingTask(undefined);
//   };

//   const handleClearFilters = () => {
//     dispatch(clearFilter());
//     setSearchQuery('');
//   };

//   // Filter and sort tasks
//   const processedTasks = useMemo(() => {
//     let result = [...tasks];
    
//     // Apply filters
//     result = filterTasks(result, { ...filter, searchQuery });
    
//     // Apply sort
//     result = sortTasks(result, sortBy);
    
//     return result;
//   }, [tasks, filter, sortBy, searchQuery]);

//   // Statistics
//   const stats = useMemo(() => {
//     const total = tasks.length;
//     const completed = tasks.filter((t) => t.status === TaskStatus.COMPLETED).length;
//     const pending = tasks.filter((t) => t.status === TaskStatus.PENDING).length;
//     const overdue = tasks.filter(
//       (t) => t.status === TaskStatus.PENDING && new Date(t.deadline) < new Date()
//     ).length;

//     return { total, completed, pending, overdue };
//   }, [tasks]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
//                 <ListTodo className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
//                 <p className="text-sm text-gray-600">{user?.email}</p>
//               </div>
//             </div>
//             <button
//               onClick={handleLogout}
//               className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
//             >
//               <LogOut className="w-5 h-5" />
//               <span className="hidden sm:inline">Logout</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Statistics Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-600 mb-1">Total Tasks</p>
//                 <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
//               </div>
//               <ListTodo className="w-10 h-10 text-purple-500" />
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-600 mb-1">Completed</p>
//                 <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
//               </div>
//               <CheckCircle2 className="w-10 h-10 text-green-500" />
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-600 mb-1">Pending</p>
//                 <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
//               </div>
//               <Clock className="w-10 h-10 text-orange-500" />
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-600 mb-1">Overdue</p>
//                 <p className="text-3xl font-bold text-red-600">{stats.overdue}</p>
//               </div>
//               <Sparkles className="w-10 h-10 text-red-500" />
//             </div>
//           </div>
//         </div>

//         {/* Add Task Button */}
//         <button
//           onClick={() => setShowTaskForm(true)}
//           className="w-full sm:w-auto mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition flex items-center justify-center gap-2"
//         >
//           <Plus className="w-5 h-5" />
//           Add New Task
//         </button>

//         {/* Filter and Sort */}
//         <FilterSort
//           searchQuery={searchQuery}
//           onSearchChange={setSearchQuery}
//           selectedStatus={filter.status}
//           onStatusChange={(status) => dispatch(setFilter({ ...filter, status }))}
//           selectedPriority={filter.priority}
//           onPriorityChange={(priority) => dispatch(setFilter({ ...filter, priority }))}
//           sortBy={sortBy}
//           onSortChange={(sort) => dispatch(setSortBy(sort))}
//           onClearFilters={handleClearFilters}
//         />

//         {/* Task List */}
//         {isLoading ? (
//           <div className="flex justify-center items-center py-20">
//             <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
//           </div>
//         ) : processedTasks.length === 0 ? (
//           <div className="text-center py-20">
//             <ListTodo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//             <h3 className="text-xl font-semibold text-gray-600 mb-2">
//               {tasks.length === 0 ? 'No tasks yet' : 'No tasks match your filters'}
//             </h3>
//             <p className="text-gray-500">
//               {tasks.length === 0
//                 ? 'Create your first task to get started!'
//                 : 'Try adjusting your filters to see more tasks'}
//             </p>
//           </div>
//         ) : (
//           <div>
//             {processedTasks.map((task) => (
//               <TaskItem
//                 key={task.id}
//                 task={task}
//                 onToggleComplete={handleToggleComplete}
//                 onDelete={handleDeleteTask}
//                 onEdit={handleEditTask}
//               />
//             ))}
//           </div>
//         )}
//       </main>

//       {/* Task Form Modal */}
//       {showTaskForm && (
//         <TaskForm
//           task={editingTask}
//           onSubmit={editingTask ? handleUpdateTask : handleAddTask}
//           onClose={handleCloseForm}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;



// src/pages/Dashboard.tsx

import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus, LogOut, Sparkles, CheckCircle2, Clock, ListTodo } from 'lucide-react';
import { AppDispatch, RootState } from '../store/store';
import { logoutUser } from '../store/slices/authSlice';
import {
  fetchTasks,
  addTask,
  updateTask,
  deleteTask,
  setSortBy,
  setFilter,
  clearFilter,
} from '../store/slices/taskSlice';
import { Task, TaskStatus, Priority, TaskFormData } from '../types';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import FilterSort from '../components/FilterSort';
import { sortTasks, filterTasks } from '../utils/sortUtils';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { tasks, isLoading, filter, sortBy } = useSelector((state: RootState) => state.tasks);

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      dispatch(fetchTasks(user.uid));
    }
  }, [user, dispatch, navigate]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  const handleAddTask = async (taskData: TaskFormData) => {
    if (!user) return;

    try {
      await dispatch(
        addTask({
          userId: user.uid,
          title: taskData.title,
          description: taskData.description,
          dateTime: taskData.dateTime.toISOString(),
          deadline: taskData.deadline.toISOString(),
          priority: taskData.priority,
          status: TaskStatus.PENDING,
          category: taskData.category,
          tags: taskData.tags,
        })
      ).unwrap();
      setShowTaskForm(false);
    } catch (error) {
      console.error('Failed to add task:', error);
      alert('Failed to add task. Please try again.');
    }
  };

  const handleUpdateTask = async (taskData: TaskFormData) => {
    if (!editingTask) return;

    try {
      await dispatch(
        updateTask({
          ...editingTask,
          title: taskData.title,
          description: taskData.description,
          dateTime: taskData.dateTime.toISOString(),
          deadline: taskData.deadline.toISOString(),
          priority: taskData.priority,
          category: taskData.category,
          tags: taskData.tags,
        })
      ).unwrap();
      setEditingTask(undefined);
      setShowTaskForm(false);
    } catch (error) {
      console.error('Failed to update task:', error);
      alert('Failed to update task. Please try again.');
    }
  };

  const handleToggleComplete = async (task: Task) => {
    await dispatch(
      updateTask({
        ...task,
        status:
          task.status === TaskStatus.COMPLETED
            ? TaskStatus.PENDING
            : TaskStatus.COMPLETED,
      })
    );
  };

  const handleDeleteTask = async (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await dispatch(deleteTask(taskId));
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(undefined);
  };

  const handleClearFilters = () => {
    dispatch(clearFilter());
    setSearchQuery('');
  };

  // Filter and sort tasks
  const processedTasks = useMemo(() => {
    let result = [...tasks];
    
    // Apply filters
    result = filterTasks(result, { ...filter, searchQuery });
    
    // Apply sort
    result = sortTasks(result, sortBy);
    
    return result;
  }, [tasks, filter, sortBy, searchQuery]);

  // Statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === TaskStatus.COMPLETED).length;
    const pending = tasks.filter((t) => t.status === TaskStatus.PENDING).length;
    const overdue = tasks.filter(
      (t) => t.status === TaskStatus.PENDING && new Date(t.deadline) < new Date()
    ).length;

    return { total, completed, pending, overdue };
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <ListTodo className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <ListTodo className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
              </div>
              <Clock className="w-10 h-10 text-orange-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Overdue</p>
                <p className="text-3xl font-bold text-red-600">{stats.overdue}</p>
              </div>
              <Sparkles className="w-10 h-10 text-red-500" />
            </div>
          </div>
        </div>

        {/* Add Task Button */}
        <button
          onClick={() => setShowTaskForm(true)}
          className="w-full sm:w-auto mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-bluep-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add New Task
        </button>

        {/* Filter and Sort */}
        <FilterSort
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedStatus={filter.status}
          onStatusChange={(status) => dispatch(setFilter({ ...filter, status }))}
          selectedPriority={filter.priority}
          onPriorityChange={(priority) => dispatch(setFilter({ ...filter, priority }))}
          sortBy={sortBy}
          onSortChange={(sort) => dispatch(setSortBy(sort))}
          onClearFilters={handleClearFilters}
        />

        {/* Task List */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : processedTasks.length === 0 ? (
          <div className="text-center py-20">
            <ListTodo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {tasks.length === 0 ? 'No tasks yet' : 'No tasks match your filters'}
            </h3>
            <p className="text-gray-500">
              {tasks.length === 0
                ? 'Create your first task to get started!'
                : 'Try adjusting your filters to see more tasks'}
            </p>
          </div>
        ) : (
          <div>
            {processedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
              />
            ))}
          </div>
        )}
      </main>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default Dashboard;