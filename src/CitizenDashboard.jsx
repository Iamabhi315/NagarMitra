import { useState } from "react";
import "./CitizenDashboard.css";
import LocationPicker from "./LocationPicker";

const categories = ["Garbage", "Water Leakage", "Road", "Streetlight", "Other"];
const statusStages = ["Submitted", "Verified", "Assigned", "In Progress", "Resolved"];

const emptyForm = {
  title: "", description: "", category: "", severity: "Medium", address: "",
};

const initialComplaints = [];

function getCategorySuggestion(description) {
  const text = description.toLowerCase();
  if (/street ?light|lamp ?post|light not working|electricity|power cut/.test(text)) return "Streetlight";
  if (/garbage|waste|trash|dustbin|rubbish|litter|sanitation/.test(text)) return "Garbage";
  if (/water|leak|pipe|drinking water|water supply/.test(text)) return "Water Leakage";
  if (/road|pothole|footpath|pavement|broken street/.test(text)) return "Road";
  return "Other";
}

function HandshakeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 12l3 3a2 2 0 003-1l1-1" />
      <path d="M16 12l2-2 3 3-4 4a2 2 0 01-3 0l-1-1" />
      <path d="M8 12l-2-2-4 4 4 4a2 2 0 003 0l2-2" />
      <path d="M8 12l3-3a2 2 0 013 0l2 2" />
    </svg>
  );
}

function CitizenDashboard() {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [formData, setFormData] = useState(emptyForm);
  const [categoryManuallySelected, setCategoryManuallySelected] = useState(false);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const suggestedCategory = getCategorySuggestion(formData.description);

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
  };

  const handleLogout = () => {
    window.location.href = "/signup";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") setCategoryManuallySelected(value !== "");

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "description" && !categoryManuallySelected)
        updated.category = getCategorySuggestion(value);
      return updated;
    });
    setMessage("");
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setFormData((prev) => ({
      ...prev,
      address: `Latitude: ${location.lat.toFixed(6)}, Longitude: ${location.lng.toFixed(6)}`,
    }));
    setMessage("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return showMessage("Please select a valid image file.", "error");
    if (file.size > 5 * 1024 * 1024)
      return showMessage("Image size must be less than 5 MB.", "error");

    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
    setMessage("");
  };

  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImage(null);
    setImagePreview("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { title, description, category, address } = formData;

    if (!title.trim() || !description.trim() || !category || !address.trim())
      return showMessage("Please fill in all required fields.", "error");

    if (!selectedLocation)
      return showMessage("Please select the complaint location on the map.", "error");

    const newComplaint = {
      ...formData,
      id: `NM-${Date.now().toString().slice(-6)}`,
      title: title.trim(),
      description: description.trim(),
      address: address.trim(),
      latitude: selectedLocation.lat,
      longitude: selectedLocation.lng,
      status: "Submitted",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
      }),
      image: imagePreview,
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    setFormData(emptyForm);
    setCategoryManuallySelected(false);
    setSelectedLocation(null);
    setImage(null);
    setImagePreview("");
    showMessage(`Complaint ${newComplaint.id} submitted successfully!`, "success");
  };

  const countBy = (...statuses) => complaints.filter((c) => statuses.includes(c.status)).length;

  const stats = [
    { color: "green-icon", icon: "▤", label: "Total Complaints", value: complaints.length },
    { color: "orange-icon", icon: "◷", label: "Pending", value: countBy("Submitted") },
    { color: "blue-icon", icon: "⚙", label: "In Progress", value: countBy("Verified", "Assigned", "In Progress") },
    { color: "purple-icon", icon: "✓", label: "Resolved", value: countBy("Resolved") },
  ];

  return (
    <div className="citizen-dashboard">
      <header className="dashboard-header">
        <a href="/citizen" className="dashboard-brand">
          <div className="dashboard-logo"><HandshakeIcon /></div>
          <div className="brand-text">
            <h2>Nagar<span>Mitra</span></h2>
            <p>Your City. Your Voice.</p>
          </div>
        </a>

        <div className="dashboard-header-right">
          <div className="citizen-profile">
            <div className="profile-avatar">C</div>
            <div className="profile-info">
              <strong>Citizen</strong>
              <span>Resident Account</span>
            </div>
          </div>
          <button type="button" className="logout-btn" onClick={handleLogout}>↪ Logout</button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-tag"><span className="welcome-dot" /> CITIZEN PORTAL</span>
            <h1>Welcome to <span>NagarMitra!</span></h1>
            <p>Help make your city better. Report an issue and track its progress right here.</p>
          </div>
          <div className="welcome-illustration">
            <div className="illustration-circle"><span>🏙️</span></div>
          </div>
        </section>

        <section className="dashboard-stats">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
              <div className="stat-content">
                <span>{stat.label}</span>
                <h3>{stat.value}</h3>
              </div>
            </div>
          ))}
        </section>

        <section className="complaint-form-section">
          <div className="section-heading">
            <div className="section-heading-icon">＋</div>
            <div>
              <h2>Raise a Complaint</h2>
              <p>Tell us about the civic issue you are facing.</p>
            </div>
          </div>

          <form className="complaint-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group full-width">
                <label htmlFor="title">Complaint Title <span>*</span></label>
                <input id="title" name="title" type="text" maxLength={100} required placeholder="e.g. Broken street light near my home" value={formData.title} onChange={handleChange} />
              </div>

              <div className="form-group full-width">
                <label htmlFor="description">Description <span>*</span></label>
                <textarea id="description" name="description" rows={4} maxLength={1000} required placeholder="Describe the issue in detail..." value={formData.description} onChange={handleChange} />
                <small className="character-count">{formData.description.length}/1000 characters</small>

                {formData.description.trim() && (
                  <div className="ai-suggestion">
                    <div className="ai-suggestion-icon">✦</div>
                    <div className="ai-suggestion-content">
                      <strong>AI Category Suggestion</strong>
                      <p>Suggested category: <b>{suggestedCategory}</b></p>
                      <small>Automatic keyword-based demo suggestion. You can change the category manually.</small>
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="category">Category <span>*</span></label>
                <select id="category" name="category" required value={formData.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="severity">Severity <span>*</span></label>
                <select id="severity" name="severity" required value={formData.severity} onChange={handleChange}>
                  <option value="Low">Low - Minor issue</option>
                  <option value="Medium">Medium - Needs attention</option>
                  <option value="High">High - Urgent issue</option>
                  <option value="Critical">Critical - Immediate action</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="address">Location / Address <span>*</span></label>
                <input id="address" name="address" type="text" required placeholder="Select location on the map below" value={formData.address} onChange={handleChange} />
                <LocationPicker onLocationSelect={handleLocationSelect} />
                {selectedLocation && <small className="location-confirmation">✓ Location selected successfully</small>}
              </div>

              <div className="form-group full-width">
                <label htmlFor="complaint-image">Upload Image <span className="optional">(Optional)</span></label>
                <label htmlFor="complaint-image" className="upload-box">
                  <div className="upload-icon">↑</div>
                  <div>
                    <strong>Click to upload an image</strong>
                    <p>PNG, JPG or WEBP · Maximum 5 MB</p>
                  </div>
                </label>
                <input id="complaint-image" className="hidden-file-input" type="file" accept="image/*" onChange={handleImageChange} />

                {imagePreview && (
                  <div className="image-preview-container">
                    <img src={imagePreview} alt="Complaint preview" />
                    <div className="image-preview-info">
                      <strong>{image?.name}</strong>
                      <span>{image ? `${(image.size / 1024).toFixed(0)} KB` : ""}</span>
                    </div>
                    <button type="button" className="remove-image-btn" onClick={removeImage}>Remove image</button>
                  </div>
                )}
              </div>
            </div>

            {message && <div className={`form-message ${messageType}-message`} role="status">{message}</div>}

            <div className="form-footer">
              <p><span>*</span> Required fields</p>
              <button type="submit" className="submit-complaint-btn">Submit Complaint <span>→</span></button>
            </div>
          </form>
        </section>

        <section className="my-complaints-section">
          <div className="my-complaints-heading">
            <div>
              <h2>My Complaints</h2>
              <p>Track and manage the issues you have reported.</p>
            </div>
            <div className="complaint-count">{complaints.length} Complaints</div>
          </div>

          <div className="complaints-list">
            {complaints.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <h3>No complaints yet</h3>
                <p>You haven't reported any civic issues yet. Submit your first complaint to get started.</p>
              </div>
            ) : (
              complaints.map((complaint) => {
                const currentStage = statusStages.indexOf(complaint.status);
                const statusClass = complaint.status.toLowerCase().replace(/\s+/g, "-");

                return (
                  <article className="complaint-card" key={complaint.id}>
                    <div className="complaint-card-top">
                      <div className="complaint-card-title">
                        <div className="complaint-category-icon">📌</div>
                        <div>
                          <h3>{complaint.title}</h3>
                          <span className="complaint-id">ID: {complaint.id}</span>
                        </div>
                      </div>
                      <span className={`status-badge ${statusClass}`}>
                        <span className="status-dot" /> {complaint.status}
                      </span>
                    </div>

                    <div className="status-tracker">
                      {statusStages.map((stage, index) => {
                        const isCompleted = index < currentStage;
                        const isCurrent = index === currentStage;
                        return (
                          <div key={stage} className={`tracker-stage ${isCompleted || isCurrent ? "completed" : ""} ${isCurrent ? "current" : ""}`}>
                            <div className="tracker-circle">{isCompleted ? "✓" : index + 1}</div>
                            <span>{stage}</span>
                          </div>
                        );
                      })}
                    </div>

                    <p className="complaint-description">{complaint.description}</p>
                    {complaint.image && <img src={complaint.image} alt="Complaint attachment" className="complaint-list-image" />}

                    <div className="complaint-details">
                      <span>🏷️ {complaint.category}</span>
                      <span>⚠️ {complaint.severity}</span>
                      <span>📍 {complaint.address}</span>
                      <span>📅 {complaint.date}</span>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </main>

      <footer className="dashboard-footer">
        <h3>Nagar<span>Mitra</span></h3>
        <p>Your City. Your Voice. Together, we make a difference.</p>
        <small>© 2026 NagarMitra Citizen Portal</small>
      </footer>
    </div>
  );
}

export default CitizenDashboard;