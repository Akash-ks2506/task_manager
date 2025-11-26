import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { getTasks, createTask, updateTask, deleteTask, getTaskStats } from '../utils/api';
import {
  Plus,
  Search,
  Filter,
  LogOut,
  User,
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  Edit,
  X,
  Calendar,
  Zap,
} from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: '',
  });

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [statusFilter, priorityFilter, searchTerm]);

  const fetchTasks = async () => {
    try {
      const filters = {};
      if (statusFilter) filters.status = statusFilter;
      if (priorityFilter) filters.priority = priorityFilter;
      if (searchTerm) filters.search = searchTerm;

      const data = await getTasks(filters);
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getTaskStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
      } else {
        await createTask(formData);
      }
      fetchTasks();
      fetchStats();
      closeModal();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        fetchTasks();
        fetchStats();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const openModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
      });
    } else {
      setEditingTask(null);
      setFormData({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        dueDate: '',
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'in-progress':
        return <Clock className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl mx-4 mt-4 mb-6 p-6 border-b-2 border-[#0ea5e9]/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-xl flex items-center justify-center shadow-lg shadow-[#0ea5e9]/50">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#f1f5f9]">Task Manager</h1>
              <p className="text-[#94a3b8] text-sm">Welcome back, {user?.name}!</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/profile')}
              className="bg-[#1e293b] hover:bg-[#334155] text-[#f1f5f9] font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-[#334155] hover:border-[#475569] flex items-center space-x-2"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
            <button onClick={logout} className="bg-[#1e293b] hover:bg-[#334155] text-[#f1f5f9] font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-[#334155] hover:border-[#475569] flex items-center space-x-2">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="mx-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 border-l-4 border-[#0ea5e9]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#94a3b8] text-sm font-semibold">Total Tasks</p>
                <p className="text-3xl font-bold text-[#f1f5f9] mt-1">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-[#0ea5e9]/10 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#38bdf8]" />
              </div>
            </div>
          </div>
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#94a3b8] text-sm font-semibold">Pending</p>
                <p className="text-3xl font-bold text-[#f1f5f9] mt-1">{stats.pending}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-yellow-400" />
            </div>
          </div>
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#94a3b8] text-sm font-semibold">In Progress</p>
                <p className="text-3xl font-bold text-[#f1f5f9] mt-1">{stats['in-progress']}</p>
              </div>
              <Clock className="w-12 h-12 text-blue-400" />
            </div>
          </div>
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#94a3b8] text-sm font-semibold">Completed</p>
                <p className="text-3xl font-bold text-[#f1f5f9] mt-1">{stats.completed}</p>
              </div>
              <CheckCircle2 className="w-12 h-12 text-green-400" />
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="mx-4 mb-6">
        <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#f8fafc]0" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300  pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
            >
              <option value="">All Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button onClick={() => openModal()} className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#0ea5e9]/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>New Task</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="mx-4 space-y-4">
        {loading ? (
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-12 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-[#0ea5e9] border-t-transparent rounded-full mx-auto"></div>
            <p className="text-[#94a3b8] mt-4">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-12 text-center">
            <AlertCircle className="w-16 h-16 text-[#475569] mx-auto mb-4" />
            <p className="text-[#94a3b8] text-lg">No tasks found</p>
            <button onClick={() => openModal()} className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#0ea5e9]/50 disabled:opacity-50 disabled:cursor-not-allowed mt-4">
              Create Your First Task
            </button>
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 hover:border-[#0ea5e9]/50 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-[#f1f5f9]">{task.title}</h3>
                    <span className={`badge badge-${task.status}`}>
                      {getStatusIcon(task.status)}
                      <span className="ml-1">{task.status}</span>
                    </span>
                    <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  </div>
                  {task.description && (
                    <p className="text-[#94a3b8] mb-3">{task.description}</p>
                  )}
                  {task.dueDate && (
                    <div className="flex items-center text-[#f8fafc]0 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => openModal(task)}
                    className="p-2 hover:bg-[#1e293b] rounded-lg transition-colors"
                  >
                    <Edit className="w-5 h-5 text-[#38bdf8]" />
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="p-2 hover:bg-[#1e293b] rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#f1f5f9]">
                {editingTask ? 'Edit Task' : 'Create New Task'}
              </h2>
              <button onClick={closeModal} className="p-2 hover:bg-[#1e293b] rounded-lg">
                <X className="w-6 h-6 text-[#94a3b8]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                  required
                />
              </div>

              <div>
                <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300  h-32 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                />
              </div>

              <div className="flex space-x-4">
                <button type="submit" className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#0ea5e9]/50 disabled:opacity-50 disabled:cursor-not-allowed flex-1">
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
                <button type="button" onClick={closeModal} className="bg-[#1e293b] hover:bg-[#334155] text-[#f1f5f9] font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-[#334155] hover:border-[#475569] flex-1">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;