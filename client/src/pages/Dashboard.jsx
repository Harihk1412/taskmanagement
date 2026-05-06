import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { toast } from "react-toastify";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const role = localStorage.getItem("role");
  const selectedProj = projects.find((p) => p._id === selectedProject);
  const members = selectedProj?.members || [];
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  const fetchUsers = async () => {
    const res = await axios.get("/users");
    setUsers(res.data);
  };

  // Create projects
  const createProject = async () => {
    if (!projectName || !projectDesc) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      await axios.post("/projects", {
        name: projectName,
        description: projectDesc,
      });

      setProjectName("");
      setProjectDesc("");
      toast.success("Project created successfully ✅");
      fetchProjects();
    } catch (err) {
      toast.error("Failed to create project");
    } finally {
      setLoading(false);
    }
  };

  // Delete tasks
  const deleteTask = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`);
      toast.success("Task deleted ✅");
      fetchTasks(selectedProject);
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  // Fetch projects
  const fetchProjects = async () => {
    const res = await axios.get("/projects");
    setProjects(res.data);
  };

  // Fetch tasks
  const fetchTasks = async (projectId) => {
    if (!projectId) return;
    const res = await axios.get(`/tasks/${projectId}`);
    setTasks(res.data);
  };

  // Create task
  const createTask = async () => {
    if (!title || !description || !selectedProject) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      await axios.post("/tasks", {
        title,
        description,
        projectId: selectedProject,
      });

      setTitle("");
      setDescription("");
      toast.success("Task created successfully ✅");
      fetchTasks(selectedProject);
    } catch (err) {
      toast.error("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  // Add member
  const addMember = async () => {
    if (!selectedUser || !selectedProject) {
      toast.error("Please select a user");
      return;
    }

    try {
      await axios.post(`/projects/${selectedProject}/add-member`, {
        userId: selectedUser,
      });

      toast.success("Member added ✅");
      fetchProjects();
      setSelectedUser("");
    } catch (err) {
      toast.error("Failed to add member");
    }
  };

  // Remove member
  const removeMember = async (id) => {
    try {
      await axios.post(`/projects/${selectedProject}/remove-member`, {
        userId: id,
      });

      toast.success("Member removed ✅");
      fetchProjects();
    } catch (err) {
      toast.error("Failed to remove member");
    }
  };

  // Update task status
  const updateTask = async (id, status) => {
    try {
      await axios.put(`/tasks/${id}`, { status });
      toast.success("Task updated ✅");
      fetchTasks(selectedProject);
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "To Do").length,
    inProgress: tasks.filter((t) => t.status === "In Progress").length,
    done: tasks.filter((t) => t.status === "Done").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 animate-fadeIn">
          <div className="card p-6 text-center">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-gray-700 text-sm font-black mb-1">Total Tasks</p>
            <p className="text-3xl font-black text-blue-600">{taskStats.total}</p>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl mb-2">📋</div>
            <p className="text-gray-700 text-sm font-black mb-1">To Do</p>
            <p className="text-3xl font-black text-red-600">{taskStats.todo}</p>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl mb-2">⚡</div>
            <p className="text-gray-700 text-sm font-black mb-1">In Progress</p>
            <p className="text-3xl font-black text-yellow-600">{taskStats.inProgress}</p>
          </div>
          <div className="card p-6 text-center">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-gray-700 text-sm font-black mb-1">Done</p>
            <p className="text-3xl font-black text-green-600">{taskStats.done}</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="space-y-6">
            {/* Create Project */}
            {role === "admin" && (
              <div className="card p-6 animate-slideIn">
                <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                  <span>🚀</span> New Project
                </h2>

                <input
                  type="text"
                  placeholder="Project Name"
                  className="input-field mb-3"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Description"
                  className="input-field mb-4"
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                />

                <button
                  onClick={createProject}
                  disabled={loading}
                  className="btn-success w-full"
                >
                  {loading ? "Creating..." : "Create Project"}
                </button>
              </div>
            )}

            {/* Select Project */}
            <div className="card p-6 animate-slideIn">
              <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                <span>📁</span> Projects
              </h2>

              <select
                className="select-field mb-4"
                value={selectedProject}
                onChange={(e) => {
                  const id = e.target.value;
                  setSelectedProject(id);
                  if (id) fetchTasks(id);
                }}
              >
                <option value="">Select a project</option>
                {projects
                  .filter((p) => p.name)
                  .map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
              </select>

              {selectedProject && (
                <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-xs text-gray-700 mb-1 font-black">Current Project</p>
                  <p className="font-black text-blue-700 text-lg">
                    {projects.find((p) => p._id === selectedProject)?.name}
                  </p>
                </div>
              )}
            </div>

            {/* Add Member */}
            {role === "admin" && selectedProject && (
              <div className="card p-6 animate-slideIn">
                <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                  <span>👥</span> Add Member
                </h2>

                <select
                  className="select-field mb-3"
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                >
                  <option value="">Select user</option>
                  {users
                    .filter((u) => !members.some((m) => m._id === u._id))
                    .map((u) => (
                      <option key={u._id} value={u._id}>
                        {u.name} ({u.email})
                      </option>
                    ))}
                </select>

                <button onClick={addMember} className="btn-primary w-full">
                  Add Member
                </button>
              </div>
            )}

            {/* Members List */}
            {role === "admin" && selectedProject && (
              <div className="card p-6 animate-slideIn">
                <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                  <span>👨‍💼</span> Team Members
                </h2>

                {members.length === 0 ? (
                  <p className="text-gray-700 text-sm italic font-semibold">No members yet</p>
                ) : (
                  <div className="space-y-2">
                    {members.map((m) => (
                      <div
                        key={m._id}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition group"
                      >
                        <div>
                          <p className="font-black text-gray-900">{m.name}</p>
                          <p className="text-xs text-gray-700 font-semibold">{m.email}</p>
                        </div>
                        <button
                          onClick={() => removeMember(m._id)}
                          className="btn-danger py-1 px-2 text-xs opacity-0 group-hover:opacity-100 transition"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Task */}
            <div className="card p-6 animate-scaleIn">
              <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                <span>➕</span> Create Task
              </h2>

              {!selectedProject && (
                <p className="text-sm text-orange-700 mb-4 p-3 bg-orange-50 rounded-lg font-black">
                  ⚠️ Please select a project first
                </p>
              )}

              <div className="space-y-3">
                <input
                  type="text"
                  className="input-field"
                  placeholder="Task Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                  className="input-field resize-none h-20"
                  placeholder="Task Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>

                <button
                  onClick={createTask}
                  disabled={!selectedProject || loading}
                  className="btn-primary w-full"
                >
                  {loading ? "Creating..." : "Add Task"}
                </button>
              </div>
            </div>

            {/* Tasks Grid */}
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-2">
                <span>📝</span> Tasks
              </h2>

              {tasks.length === 0 ? (
                <div className="card p-12 text-center">
                  <p className="text-4xl mb-2">📭</p>
                  <p className="text-gray-800 font-black text-lg">No tasks yet</p>
                  <p className="text-gray-700 text-sm font-semibold">
                    Create a task to get started!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onStatusChange={updateTask}
                      onDelete={() => deleteTask(task._id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
