import { useState } from "react";
import "./AdminDashboard.css";

const initialComplaints = [];

const statuses = [
  "Submitted",
  "Verified",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected"
];

const initialWorkers = [];

function Icon({ type }) {
  const paths = {
    view: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    verify: <path d="m5 12 4 4L19 6" />,
    reject: <path d="m6 6 12 12M18 6 6 18" />
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[type]}
    </svg>
  );
}

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [workers, setWorkers] = useState(initialWorkers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState("");
  const [selected, setSelected] = useState(null);

  const [workerForm, setWorkerForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  // DASHBOARD STATISTICS
  const total = complaints.length;

  const resolved = complaints.filter(
    c => c.status === "Resolved"
  ).length;

  const pending = complaints.filter(
    c => !["Resolved", "Rejected"].includes(c.status)
  ).length;

  const highPriority = complaints.filter(
    c =>
      c.severity === "High" &&
      !["Resolved", "Rejected"].includes(c.status)
  ).length;

  // SEARCH AND FILTER
  const filtered = complaints.filter(c => {
    const text = `${c.title} ${c.category} ${c.address} ${c.id} ${c.assignedTo}`
      .toLowerCase();

    return (
      text.includes(search.toLowerCase()) &&
      (filter === "All" || c.status === filter)
    );
  });

  // STATUS CLASS
  function statusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
  }

  // VERIFY COMPLAINT
  function verifyComplaint(id) {
    setComplaints(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, status: "Verified" }
          : c
      )
    );
  }

  // REJECT COMPLAINT
  function rejectComplaint(id) {
    if (
      !window.confirm(
        "Are you sure you want to reject this complaint?"
      )
    ) {
      return;
    }

    setComplaints(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, status: "Rejected" }
          : c
      )
    );
  }

  // ASSIGN WORKER
  function assignWorker(id, workerName) {
    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== id) return c;

        if (!workerName) {
          return {
            ...c,
            assignedTo: "",
            status: "Verified"
          };
        }

        return {
          ...c,
          assignedTo: workerName,
          status: "Assigned"
        };
      })
    );
  }

  // ADD WORKER
  function addWorker(e) {
    e.preventDefault();

    if (
      !workerForm.name.trim() ||
      !workerForm.email.trim() ||
      !workerForm.password.trim()
    ) {
      alert("Please fill all worker details.");
      return;
    }

    setWorkers(prev => [
      ...prev,
      {
        id: Date.now(),
        name: workerForm.name.trim(),
        email: workerForm.email.trim()
      }
    ]);

    setWorkerForm({
      name: "",
      email: "",
      password: ""
    });

    setModal("");

    alert("Worker added successfully!");
  }

  return (
    <div className="admin-page">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-icon">N</div>

          <div>
            <b>NagarMitra</b>
            <small>Admin Portal</small>
          </div>
        </div>

        <nav>
          <a href="#dashboard" className="active">
            ▦ Dashboard
          </a>

          <a href="#complaints">
            ▤ Complaints
          </a>

          <a href="#insights">
            ✦ AI Insights
          </a>

          <a href="#overview">
            ◷ Overview
          </a>
        </nav>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>

          <div>
            <b>Administrator</b>
            <small>System Admin</small>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="admin-main" id="dashboard">

        {/* HEADER */}
        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>
              Manage citizen complaints and monitor community issues.
            </p>
          </div>

          <span className="admin-online">
            ● Admin Panel
          </span>
        </header>

        {/* WELCOME */}
        <section className="admin-welcome">
          <div>
            <span className="welcome-tag">
              NAGAR MITRA · ADMINISTRATION
            </span>

            <h2>Welcome back, Administrator!</h2>

            <p>
              Review reports, manage complaints and help make your
              community better.
            </p>
          </div>

          <div className="welcome-art">🏙️</div>
        </section>

        {/* STATS */}
        <section className="admin-stats">

          <div className="admin-stat">
            <span>Total Complaints</span>
            <strong>{total}</strong>
            <small>All citizen reports</small>
          </div>

          <div className="admin-stat">
            <span>Pending Issues</span>
            <strong>{pending}</strong>
            <small>Awaiting resolution</small>
          </div>

          <div className="admin-stat">
            <span>High Priority</span>
            <strong>{highPriority}</strong>
            <small>Requires attention</small>
          </div>

          <div className="admin-stat">
            <span>Resolved</span>
            <strong>{resolved}</strong>
            <small>Successfully completed</small>
          </div>

        </section>

        {/* AI INSIGHTS */}
        <section className="ai-insights" id="insights">
          <span className="ai-label">
            ✦ AI ASSISTANT
          </span>

          <h2>Smart Complaint Insights</h2>

          <p>
            {highPriority > 0
              ? `${highPriority} high-priority complaint(s) need attention. Review urgent issues first.`
              : "No high-priority complaints currently. Continue monitoring new reports."}
            {" "}
            Garbage and water-related complaints may require faster
            attention due to public health concerns.
          </p>
        </section>

        {/* COMPLAINT MANAGEMENT */}
        <section className="admin-panel" id="complaints">

          <div className="panel-heading">
            <div>
              <h2>Complaint Management</h2>

              <p>
                Verify citizen reports, reject invalid complaints
                and assign workers.
              </p>
            </div>

            <button
              className="add-btn"
              onClick={() => setModal("addWorker")}
            >
              ＋ Add Worker
            </button>
          </div>

          {/* SEARCH */}
          <div className="complaint-tools">
            <input
              type="search"
              placeholder="Search title, category, address, worker or ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>

              {statuses.map(s => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* COMPLAINT TABLE */}
          <div className="complaint-table-wrap">
            <table className="complaint-table">

              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                  <th>Worker Assignment</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map(c => (
                  <tr key={c.id}>

                    <td>
                      <b>{c.title}</b>
                      <small>
                        #{c.id} · {c.address}
                      </small>
                    </td>

                    <td>{c.category}</td>

                    <td>
                      <span
                        className={`severity ${c.severity.toLowerCase()}`}
                      >
                        {c.severity}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${statusClass(c.status)}`}
                      >
                        {c.status}
                      </span>
                    </td>

                    {/* ASSIGNED TO */}
                    <td className="assigned-name">
                      {c.assignedTo || "Not assigned"}
                    </td>

                    {/* WORKER ASSIGNMENT */}
                    <td>
                      <select
                        className="worker-select"
                        value={c.assignedTo || ""}
                        onChange={e =>
                          assignWorker(c.id, e.target.value)
                        }
                      >
                        <option value="">Select Worker</option>

                        {workers.map(w => (
                          <option key={w.id} value={w.name}>
                            {w.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* ACTIONS */}
                    <td>
                      <div className="action-buttons">

                        <button
                          className="action view"
                          title="View Complaint"
                          onClick={() => {
                            setSelected(c);
                            setModal("view");
                          }}
                        >
                          <Icon type="view" />
                        </button>

                        <button
                          className="action verify"
                          title="Verify Complaint"
                          onClick={() => verifyComplaint(c.id)}
                        >
                          <Icon type="verify" />
                        </button>

                        <button
                          className="action reject"
                          title="Reject Complaint"
                          onClick={() => rejectComplaint(c.id)}
                        >
                          <Icon type="reject" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {/* EMPTY STATE */}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      No complaints found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

        </section>

        {/* COMPLAINT OVERVIEW */}
        <section className="complaint-overview" id="overview">
          <h2>Complaint Overview</h2>

          <p>Current distribution by status</p>

          <div className="overview-list">
            {statuses.map(status => (
              <div className="overview-item" key={status}>
                <span>{status}</span>

                <span className="overview-count">
                  {complaints.filter(
                    c => c.status === status
                  ).length}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="admin-footer">
          © 2026 NagarMitra · Smart City / Better Community
        </footer>

      </main>

      {/* MODALS */}
      {modal && (
        <div
          className="modal-overlay"
          onClick={() => setModal("")}
        >
          <div
            className="complaint-modal"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setModal("")}
            >
              ×
            </button>

            {/* VIEW COMPLAINT */}
            {modal === "view" && selected && (
              <>
                <span className="ai-label">
                  COMPLAINT DETAILS
                </span>

                <h2>{selected.title}</h2>

                <small>
                  Complaint ID: #{selected.id}
                </small>

                <p className="view-description">
                  {selected.description}
                </p>

                <div className="modal-details">
                  <p>
                    <b>Category</b>
                    <span>{selected.category}</span>
                  </p>

                  <p>
                    <b>Address</b>
                    <span>{selected.address}</span>
                  </p>

                  <p>
                    <b>Priority</b>
                    <span>{selected.severity}</span>
                  </p>

                  <p>
                    <b>Status</b>
                    <span>{selected.status}</span>
                  </p>

                  <p>
                    <b>Assigned To</b>
                    <span>
                      {selected.assignedTo || "Not assigned"}
                    </span>
                  </p>
                </div>

                <button
                  className="save-status"
                  onClick={() => setModal("")}
                >
                  Close Details
                </button>
              </>
            )}

            {/* ADD WORKER */}
            {modal === "addWorker" && (
              <>
                <span className="ai-label">
                  WORKER MANAGEMENT
                </span>

                <h2>Add New Worker</h2>

                <small>
                  Create a worker profile for complaint assignment.
                </small>

                <form
                  className="admin-form"
                  onSubmit={addWorker}
                >
                  <label>Worker Name *</label>

                  <input
                    value={workerForm.name}
                    onChange={e =>
                      setWorkerForm({
                        ...workerForm,
                        name: e.target.value
                      })
                    }
                    placeholder="Enter worker name"
                    required
                  />

                  <label>Email Address *</label>

                  <input
                    type="email"
                    value={workerForm.email}
                    onChange={e =>
                      setWorkerForm({
                        ...workerForm,
                        email: e.target.value
                      })
                    }
                    placeholder="worker@example.com"
                    required
                  />

                  <label>Password *</label>

                  <input
                    type="password"
                    value={workerForm.password}
                    onChange={e =>
                      setWorkerForm({
                        ...workerForm,
                        password: e.target.value
                      })
                    }
                    placeholder="Create worker password"
                    required
                  />

                  <button
                    type="submit"
                    className="save-status"
                  >
                    Add Worker
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}