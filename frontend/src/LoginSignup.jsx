
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginSignup.css";

const patterns = {
  name: /^[A-Za-z ]{3,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  mobile: /^[6-9]\d{9}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
};

const initialData = {
  name: "", email: "", mobile: "", password: "",
  confirmPassword: "", state: "", district: "",
  address: "", role: "citizen", terms: false
};

export default function LoginSignup() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setErrors({});
    setFormData(initialData);
  };

  const validate = () => {
    const err = {};

    if (!patterns.email.test(formData.email))
      err.email = "Enter a valid email address.";

    if (!formData.password)
      err.password = "Password is required.";

    if (!["citizen", "worker", "admin"].includes(formData.role))
      err.role = "Select a valid role.";

    if (activeTab === "signup") {
      if (!patterns.name.test(formData.name.trim()))
        err.name = "Enter a valid name (3–50 letters).";

      if (!patterns.mobile.test(formData.mobile))
        err.mobile = "Enter a valid 10-digit mobile number.";

      if (!formData.state.trim())
        err.state = "State is required.";

      if (!formData.district.trim())
        err.district = "District / City is required.";

      if (!patterns.password.test(formData.password))
        err.password = "Use 8+ characters with uppercase, lowercase, number and special character.";

      if (formData.password !== formData.confirmPassword)
        err.confirmPassword = "Passwords do not match.";

      if (!formData.terms)
        err.terms = "Please accept Terms & Conditions.";

      if (formData.role !== "citizen")
        err.role = "Worker and Admin accounts must be created by an authorized Admin.";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (activeTab === "signup") {
      alert("Citizen signup details validated! Backend registration is not connected yet.");
      switchTab("login");
      return;
    }

    // Frontend demonstration only; real role verification requires backend authentication.
    navigate({
      citizen: "/citizen",
      worker: "/worker",
      admin: "/admin"
    }[formData.role]);
  };

  const passwordStrength = () => {
    const p = formData.password;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[a-z]/.test(p)) score++;
    if (/\d/.test(p)) score++;
    if (/[@$!%*?&]/.test(p)) score++;
    return score <= 2 ? "Weak" : score <= 4 ? "Medium" : "Strong";
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 12l3 3a2 2 0 003-1l2-2" />
              <path d="M7 10l3-3 4 1 3 2" />
              <path d="M4 9l3-3 3 2" />
              <path d="M20 9l-3-3-3 2" />
              <path d="M3 10l3 6 3-2" />
              <path d="M21 10l-3 6-3-2" />
            </svg>
          </div>
          <h1>Nagar<span>Mitra</span></h1>
          <p>Your City. Your Voice.</p>
        </div>

        <div className="auth-tabs">
          <button type="button" className={activeTab === "login" ? "active" : ""}
            onClick={() => switchTab("login")}>Sign In</button>
          <button type="button" className={activeTab === "signup" ? "active" : ""}
            onClick={() => switchTab("signup")}>Sign Up</button>
        </div>

        <div className="auth-title">
          <h2>{activeTab === "login" ? "Welcome back!" : "Create your account"}</h2>
          <p>{activeTab === "login"
            ? "Sign in to continue making a difference."
            : "Join your community and make your voice heard."}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {activeTab === "signup" && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" placeholder="Enter your full name"
                  value={formData.name} onChange={handleChange} />
                {errors.name && <small className="field-error">{errors.name}</small>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Mobile Number</label>
                  <input name="mobile" placeholder="10-digit mobile"
                    maxLength="10" value={formData.mobile}
                    onChange={e => handleChange({
                      target: { name: "mobile", value: e.target.value.replace(/\D/g, "") }
                    })} />
                  {errors.mobile && <small className="field-error">{errors.mobile}</small>}
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input name="state" placeholder="Your state"
                    value={formData.state} onChange={handleChange} />
                  {errors.state && <small className="field-error">{errors.state}</small>}
                </div>
              </div>

              <div className="form-group">
                <label>District / City</label>
                <input name="district" placeholder="Enter your district or city"
                  value={formData.district} onChange={handleChange} />
                {errors.district && <small className="field-error">{errors.district}</small>}
              </div>

              <div className="form-group">
                <label>Address <span>(Optional)</span></label>
                <input name="address" placeholder="Residential address"
                  value={formData.address} onChange={handleChange} />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Select Role</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="citizen">Citizen</option>
              <option value="worker">Worker</option>
              <option value="admin">Admin</option>
            </select>
            {activeTab === "signup" &&
              <small className="role-note">Worker and Admin accounts require authorization.</small>}
            {errors.role && <small className="field-error">{errors.role}</small>}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" placeholder="you@example.com"
              value={formData.email} onChange={handleChange} />
            {errors.email && <small className="field-error">{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input type={showPassword ? "text" : "password"}
                name="password" placeholder="Enter your password"
                value={formData.password} onChange={handleChange} />
              <button type="button" className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {activeTab === "signup" && formData.password &&
              <small className={`password-strength ${passwordStrength().toLowerCase()}`}>
                Password strength: {passwordStrength()}
              </small>}
            {errors.password && <small className="field-error">{errors.password}</small>}
          </div>

          {activeTab === "signup" ? (
            <>
              <div className="form-group">
                <label>Confirm Password</label>
                <div className="password-wrapper">
                  <input type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword" placeholder="Re-enter your password"
                    value={formData.confirmPassword} onChange={handleChange} />
                  <button type="button" className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.confirmPassword &&
                  <small className="field-error">{errors.confirmPassword}</small>}
              </div>

              <label className="terms-check">
                <input type="checkbox" checked={formData.terms}
                  onChange={e => setFormData(prev => ({
                    ...prev, terms: e.target.checked
                  }))} />
                <span>I agree to the Terms & Conditions and Privacy Policy.</span>
              </label>
              {errors.terms && <small className="field-error terms-error">{errors.terms}</small>}
            </>
          ) : (
            <div className="auth-options">
              <label className="remember-me">
                <input type="checkbox" /> Remember me
              </label>
              <button type="button" className="forgot-password"
                onClick={() => alert("Forgot Password feature coming soon!")}>
                Forgot Password?
              </button>
            </div>
          )}

          <button type="submit" className="auth-submit">
            {activeTab === "login" ? "Sign In" : "Create Account"} <span>→</span>
          </button>
        </form>

        <div className="auth-footer">
          {activeTab === "login" ? "Don't have an account?" : "Already have an account?"}
          <button type="button"
            onClick={() => switchTab(activeTab === "login" ? "signup" : "login")}>
            {activeTab === "login" ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
