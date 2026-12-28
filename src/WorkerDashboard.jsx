import { useEffect, useState } from "react";
import "./WorkerDashboard.css";

function WorkerDashboard({
  workerData = null,
  assignedTasks = [],
  onTaskUpdate,
}) {
  const [tasks, setTasks] = useState(assignedTasks);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [completionPhoto, setCompletionPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  useEffect(() => {
    setTasks(assignedTasks);
  }, [assignedTasks]);

  const worker = workerData;

  const pending = tasks.filter(task => task.status === "Assigned").length;
  const inProgress = tasks.filter(task => task.status === "In Progress").length;
  const completed = tasks.filter(task => task.status === "Resolved").length;

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select an image");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast("Photo must be under 5 MB");
      return;
    }

    setCompletionPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const updateTask = (id, status, photo = null) => {
    if (onTaskUpdate) {
      onTaskUpdate(id, status, photo);
    }

    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, status, ...(photo ? { completionPhoto: photo } : {}) }
          : task
      )
    );

    showToast(`Complaint ${id} updated to ${status}`);

    if (selectedTask?.id === id) {
      setSelectedTask(prev => ({
        ...prev,
        status,
        ...(photo ? { completionPhoto: photo } : {}),
      }));
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = activeFilter === "All" || task.status === activeFilter;
    const searchText = search.toLowerCase();

    const matchesSearch =
      task.title?.toLowerCase().includes(searchText) ||
      task.id?.toLowerCase().includes(searchText) ||
      task.location?.toLowerCase().includes(searchText);

    return matchesFilter && matchesSearch;
  });

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const resolveTask = () => {
    if (!completionPhoto) {
      showToast("Upload completion photo first");
      return;
    }

    updateTask(selectedTask.id, "Resolved", completionPhoto);
    setSelectedTask(null);
    setCompletionPhoto(null);
    setPhotoPreview("");
  };

  return (
    <div className="worker-app">
      {sidebarOpen && (
        <div className="worker-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`worker-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="worker-brand">
          <div className="worker-brand-icon">NM</div>
          <div>
            <h2>Nagar<span>Mitra</span></h2>
            <p>Field Operations</p>
          </div>
        </div>

        <div className="worker-profile">
          <div className="worker-avatar">
            {worker?.name
              ? worker.name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase()
              : "W"}
          </div>
          <div>
            <h3>{worker?.name || "Worker Account"}</h3>
            <p>{worker?.role || "Field Worker"}</p>
          </div>
          <span className="worker-online" />
        </div>

        <div className="worker-menu-label">WORKSPACE</div>

        <button className="worker-nav active" onClick={() => {
          setActiveFilter("All");
          setSidebarOpen(false);
        }}>
          <span>▦</span> My Dashboard
        </button>

        <button className="worker-nav" onClick={() => {
          setActiveFilter("Assigned");
          setSidebarOpen(false);
        }}>
          <span>◷</span> New Assignments
          <b>{pending}</b>
        </button>

        <button className="worker-nav" onClick={() => {
          setActiveFilter("In Progress");
          setSidebarOpen(false);
        }}>
          <span>◉</span> In Progress
        </button>

        <button className="worker-nav" onClick={() => {
          setActiveFilter("Resolved");
          setSidebarOpen(false);
        }}>
          <span>✓</span> Completed Work
        </button>

        <div className="worker-sidebar-bottom">
          <div className="worker-ward-card">
            <span>Assigned Area</span>
            <strong>{worker?.ward || "Not assigned"}</strong>
            <small>Municipal Field Operations</small>
          </div>

          <button className="worker-nav logout" onClick={() => {
            window.location.href = "/";
          }}>
            <span>↪</span> Logout
          </button>
        </div>
      </aside>

      <main className="worker-main">
        <header className="worker-topbar">
          <button className="worker-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>

          <div className="worker-breadcrumb">
            <span>Workspace</span> / <strong>Worker Dashboard</strong>
          </div>

          <div className="worker-top-right">
            <span className="worker-live-status"><i /> Field Operations</span>
            <div className="worker-top-avatar">
              {worker?.name
                ? worker.name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase()
                : "W"}
            </div>
          </div>
        </header>

        <div className="worker-content">
          <section className="worker-welcome">
            <div>
              <div className="worker-welcome-tag">WORKER PORTAL</div>
              <h1>{worker?.name ? `Welcome, ${worker.name.split(" ")[0]}` : "Worker Dashboard"}</h1>
              <p>Manage your assignments and help make your city better.</p>

              <div className="worker-welcome-meta">
                <span>{worker?.ward || "Assigned Area"}</span>
                <span>•</span>
                <span>Worker ID: {worker?.id || "Available after login"}</span>
              </div>
            </div>

            <div className="worker-welcome-art">
              <div className="worker-art-circle">
                <div className="worker-art-card">
                  <span>✓</span>
                  <strong>Making a Difference</strong>
                  <small>One task at a time</small>
                </div>
                <div className="worker-art-leaf">🌿</div>
              </div>
            </div>
          </section>

          <section className="worker-stats">
            {[
              ["green", "▦", "Total Assignments", tasks.length, "Assigned complaints"],
              ["orange", "◷", "Pending Tasks", pending, "Awaiting your action"],
              ["blue", "◉", "In Progress", inProgress, "Currently being handled"],
              ["purple", "✓", "Resolved", completed, "Successfully completed"],
            ].map(([color, icon, label, count, desc]) => (
              <div className="worker-stat-card" key={label}>
                <div className={`worker-stat-icon ${color}`}>{icon}</div>
                <div>
                  <p>{label}</p>
                  <h2>{count}</h2>
                  <small>{desc}</small>
                </div>
              </div>
            ))}
          </section>

          <section className="worker-section">
            <div className="worker-section-heading">
              <div>
                <h2>My Assignments</h2>
                <p>Review complaints and update your work status.</p>
              </div>
              <span className="worker-assignment-count">{filteredTasks.length} Tasks</span>
            </div>

            <div className="worker-toolbar">
              <div className="worker-search">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search complaints, ID or location..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <select value={activeFilter} onChange={e => setActiveFilter(e.target.value)}>
                <option value="All">All Tasks</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="worker-task-list">
              {filteredTasks.length === 0 ? (
                <div className="worker-empty">
                  <span>📋</span>
                  <h3>No assignments found</h3>
                  <p>Your assigned complaints will appear here.</p>
                </div>
              ) : filteredTasks.map(task => (
                <article className="worker-task-card" key={task.id}>
                  <div className="worker-task-top">
                    <span className="worker-task-id">{task.id}</span>
                    <span className={`worker-status ${task.status.toLowerCase().replace(" ", "-")}`}>
                      {task.status}
                    </span>
                  </div>

                  <h3>{task.title}</h3>

                  <div className="worker-task-details">
                    <span>📂 {task.category}</span>
                    <span>📍 {task.location}</span>
                    <span>👤 {task.citizen}</span>
                  </div>

                  <div className="worker-task-bottom">
                    <span className={`worker-priority ${task.priority.toLowerCase()}`}>
                      {task.priority} Priority
                    </span>

                    <div className="worker-task-actions">
                      <button className="worker-view-btn" onClick={() => {
                        setSelectedTask(task);
                        setCompletionPhoto(null);
                        setPhotoPreview("");
                      }}>
                        View Details
                      </button>

                      {task.status === "Assigned" && (
                        <>
                          <button className="worker-accept-btn" onClick={() => updateTask(task.id, "In Progress")}>
                            ✓ Accept
                          </button>
                          <button className="worker-reject-btn" onClick={() => updateTask(task.id, "Rejected")}>
                            ✕
                          </button>
                        </>
                      )}

                      {task.status === "In Progress" && (
                        <button className="worker-complete-btn" onClick={() => {
                          setSelectedTask(task);
                          setCompletionPhoto(null);
                          setPhotoPreview("");
                        }}>
                          ✓ Mark Resolved
                        </button>
                      )}

                      {task.status === "Resolved" && (
                        <span className="worker-completed-label">✓ Completed</span>
                      )}

                      {task.status === "Rejected" && (
                        <span className="worker-rejected-label">✕ Declined</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="worker-bottom-info">
            <div>
              <span className="worker-info-icon">✦</span>
              <div>
                <h3>Every completed task makes a difference.</h3>
                <p>Thank you for keeping our neighborhoods clean and safe.</p>
              </div>
            </div>

            <div className="worker-progress">
              <span>Completion Rate</span>
              <strong>{completionRate}%</strong>
              <div className="worker-progress-bar">
                <div style={{ width: `${completionRate}%` }} />
              </div>
            </div>
          </section>

          <footer className="worker-footer">
            <span>© 2026 NagarMitra · Field Operations</span>
            <span>Building Better Neighborhoods 🌱</span>
          </footer>
        </div>
      </main>

      {selectedTask && (
        <div className="worker-modal-overlay" onClick={() => setSelectedTask(null)}>
          <div className="worker-modal" onClick={e => e.stopPropagation()}>
            <div className="worker-modal-header">
              <div>
                <span>{selectedTask.id}</span>
                <h2>Complaint Details</h2>
              </div>
              <button onClick={() => setSelectedTask(null)}>✕</button>
            </div>

            <div className="worker-modal-body">
              <h3>{selectedTask.title}</h3>

              <span className={`worker-status ${selectedTask.status.toLowerCase().replace(" ", "-")}`}>
                {selectedTask.status}
              </span>

              <p>{selectedTask.description}</p>

              <div className="worker-detail-grid">
                <div><small>Category</small><strong>{selectedTask.category}</strong></div>
                <div><small>Priority</small><strong>{selectedTask.priority}</strong></div>
                <div><small>Citizen</small><strong>{selectedTask.citizen}</strong></div>
                <div><small>Submitted On</small><strong>{selectedTask.date}</strong></div>
                <div><small>Location</small><strong>{selectedTask.location}</strong></div>
                <div><small>Complaint ID</small><strong>{selectedTask.id}</strong></div>
              </div>

              {selectedTask.status === "In Progress" && (
                <div className="worker-photo-upload">
                  <h3>Completion Photo</h3>
                  <p>Upload a photo of the completed work before resolving.</p>

                  <label>
                    📷 Upload Photo
                    <input type="file" accept="image/*" capture="environment" onChange={handlePhotoUpload} />
                  </label>

                  {photoPreview && (
                    <div className="worker-photo-preview">
                      <img src={photoPreview} alt="Completion preview" />
                      <button onClick={() => {
                        setCompletionPhoto(null);
                        setPhotoPreview("");
                      }}>
                        Remove Photo
                      </button>
                    </div>
                  )}
                </div>
              )}

              {selectedTask.status === "Resolved" && selectedTask.completionPhoto && (
                <div className="worker-photo-upload">
                  <h3>Completion Evidence</h3>
                  <img
                    className="worker-modal-evidence"
                    src={typeof selectedTask.completionPhoto === "string"
                      ? selectedTask.completionPhoto
                      : URL.createObjectURL(selectedTask.completionPhoto)}
                    alt="Completed work"
                  />
                </div>
              )}
            </div>

            <div className="worker-modal-footer">
              {selectedTask.status === "Assigned" && (
                <>
                  <button className="worker-reject-btn" onClick={() => {
                    updateTask(selectedTask.id, "Rejected");
                    setSelectedTask(null);
                  }}>
                    ✕ Reject
                  </button>

                  <button className="worker-accept-btn" onClick={() => updateTask(selectedTask.id, "In Progress")}>
                    ✓ Accept Assignment
                  </button>
                </>
              )}

              {selectedTask.status === "In Progress" && (
                <button className="worker-complete-btn" onClick={resolveTask}>
                  ✓ Upload Photo & Resolve
                </button>
              )}

              <button className="worker-view-btn" onClick={() => setSelectedTask(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="worker-toast">✓ {toast}</div>}
    </div>
  );
}

export default WorkerDashboard;