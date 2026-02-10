import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { Trash2, Plus, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    // Derived state for filtering - no need for useEffect synch
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all'); // all, pending, completed

    // Filter logic derived directly from tasks state
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error('Error fetching tasks', err);
            toast.error('Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!title) return;

        try {
            const res = await api.post('/tasks', { title, description });
            setTasks([res.data, ...tasks]);
            setTitle('');
            setDescription('');
            toast.success('Task added successfully');
        } catch (err) {
            console.error('Error adding task', err);
            toast.error('Failed to add task');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(task => task._id !== id));
            toast.info('Task deleted');
        } catch (err) {
            console.error('Error deleting task', err);
            toast.error('Failed to delete task');
        }
    };

    const toggleTaskStatus = async (task) => {
        try {
            const newStatus = task.status === 'completed' ? 'pending' : 'completed';
            
            // Optimistic update
            const updatedTasks = tasks.map(t => 
                t._id === task._id ? { ...t, status: newStatus } : t
            );
            setTasks(updatedTasks);

            // API Call
            await api.put(`/tasks/${task._id}`, { status: newStatus });
            
            toast.success(`Task marked as ${newStatus}`);
        } catch (err) {
            console.error('Error updating status', err);
            toast.error('Failed to update status');
            // Revert on error
            fetchTasks();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <ToastContainer position="bottom-right" autoClose={3000} />
            <Navbar />
            
            <div className="container mx-auto p-6 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Add Task Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-panel p-6 rounded-2xl h-fit md:col-span-1"
                    >
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                <Plus size={20} />
                            </div>
                            New Task
                        </h2>
                        <form onSubmit={handleAddTask} className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Task Title"
                                className="input-field"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                            <textarea
                                placeholder="Description (optional)"
                                className="input-field min-h-[100px] resize-none"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                            <button
                                type="submit"
                                className="btn-primary"
                            >
                                Create Task
                            </button>
                        </form>
                    </motion.div>

                    {/* Task List */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Search and Filter Bar */}
                        <div className="flex gap-4 mb-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="Search tasks..." 
                                    className="input-field !pl-12"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <select 
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="p-3 bg-white border border-gray-200 rounded-xl text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="all">All Tasks</option>
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <div className="space-y-4">
                            {loading ? (
                                <p className="text-center text-gray-500 animate-pulse">Loading tasks...</p>
                            ) : filteredTasks.length === 0 ? (
                                <div className="text-center py-12 text-gray-400">
                                    <p className="text-lg">No tasks found</p>
                                    <p className="text-sm">Create a new task to get started</p>
                                </div>
                            ) : (
                                <AnimatePresence>
                                    {filteredTasks.map((task) => (
                                        <motion.div 
                                            key={task._id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            layout
                                            className={`bg-white p-5 rounded-xl border transition-all group ${
                                                task.status === 'completed' ? 'border-green-200 bg-green-50/50' : 'border-gray-100 shadow-sm hover:shadow-md'
                                            }`}
                                        >
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-start gap-4">
                                                    <input 
                                                        type="checkbox"
                                                        checked={task.status === 'completed'}
                                                        onChange={() => toggleTaskStatus(task)}
                                                        className="mt-1.5 w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300 cursor-pointer"
                                                    />
                                                    <div>
                                                        <h3 className={`font-bold text-lg ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                                                            {task.title}
                                                        </h3>
                                                        {task.description && <p className={`mt-1 ${task.status === 'completed' ? 'text-gray-400' : 'text-gray-500'}`}>{task.description}</p>}
                                                        <span className="text-xs text-gray-400 mt-3 block">
                                                            {new Date(task.createdAt).toLocaleDateString(undefined, {
                                                                weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
                                                            })}
                                                        </span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleDeleteTask(task._id)}
                                                    className="text-gray-300 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
