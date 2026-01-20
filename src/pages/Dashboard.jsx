import { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../auth/AuthContext';

const Dashboard = () => {
  const { logout } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Failed to fetch tasks');
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await api.post('/tasks', { title });
    setTitle('');
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    await api.put(`/tasks/${task.id}`, {
      status: task.status === 'pending' ? 'completed' : 'pending'
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'all' || task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 max-w-xl mx-auto ">
      <div className="flex justify-between items-center mb-6 ">
        <h1 className="text-xl font-bold">Task Dashboard</h1>
        <button
          onClick={logout}
          className="border border-gray-300 text-red-500 px-3 py-1 rounded-md hover:border-gray-500"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          className="border-b  border-gray-500 p-2 flex-1 outline-none"
          placeholder="New task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={addTask}
          className="border border-gray-300 bg-gray-900 text-white font-medium  rounded-md hover:border-gray-500 px-4"
        >
          Add
        </button>
      </div>

      <div className="flex gap-3 mb-4">
        <input
          className="p-2 flex-1 border-b  border-gray-500 outline-none"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border border-gray-300 text-white bg-gray-900 rounded-md hover:border-gray-500 p-2 outline-none"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks found.</p>
      ) : (
        filteredTasks.map(task => (
          <div
            key={task.id}
            className="border rounded-md p-3 mb-2 flex justify-between items-center"
          >
            <span
              className={`cursor-pointer ${
                task.status === 'completed'
                  ? 'line-through text-gray-500'
                  : ''
              }`}
              onClick={() => toggleStatus(task)}
            >
              {task.title}
            </span>

            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-500 font-bold text-sm"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;
