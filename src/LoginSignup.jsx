import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginSignup.css";

const patterns = {
  name: /^[A-Za-z ]{3,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  mobile: /^[6-9]\d{9}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

const initialData = {
  name: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
  state: "",
  district: "",
  address: "",
};

export default function LoginSignup() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("login");
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (activeTab === "signup") {
      if (!patterns.name.test(formData.name.trim())) {
        newErrors.name = "Enter a valid name (3–50 letters).";
      }

      if (!patterns.mobile.test(formData.mobile)) {
        newErrors.mobile =
          "Enter a valid 10-digit Indian mobile number.";
      }

      if (!formData.state.trim()) {
        newErrors.state = "State is required.";
      }

      if (!formData.district.trim()) {
        newErrors.district = "District / City is required.";
      }

      if (!patterns.password.test(formData.password)) {
        newErrors.password =
          "Use 8+ characters with uppercase, lowercase, number and special character.";
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }

      if (!formData.terms) {
        newErrors.terms =
          "Please accept the Terms & Conditions.";
      }
    }

    if (!patterns.email.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (activeTab === "login" && !formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);

    if (activeTab === "login") {
      console.log("Valid Login Data:", {
        email: formData.email,
        password: formData.password,
      });

      // Frontend-only login: navigate directly to Citizen Dashboard
      navigate("/citizen");
    } else {
      console.log("Valid Signup Data:", formData);

      // Signup validation successful
      alert("Account details validated successfully! Please Sign In.");

      switchTab("login");
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setErrors({});
    setSubmitted(false);
  };

  const passwordStrength = () => {
    const password = formData.password;
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 12l3 3a2 2 0 003-1l2-2" />
              <path d="M7 10l3-3 4 1 3 2" />
              <path d="M4 9l3-3 3 2" />
              <path d="M20 9l-3-3-3 2" />
              <path d="M3 10l3 6 3-2" />
              <path d="M21 10l-3 6-3-2" />
            </svg>
          </div>

          <h1>
            Nagar<span>Mitra</span>
          </h1>

          <p>Your City. Your Voice.</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={activeTab === "login" ? "active" : ""}
            onClick={() => switchTab("login")}
          >
            Sign In
          </button>

          <button
            type="button"
            className={activeTab === "signup" ? "active" : ""}
            onClick={() => switchTab("signup")}
          >
            Sign Up
          </button>
        </div>

        <div className="auth-title">
          <h2>
            {activeTab === "login"
              ? "Welcome back!"
              : "Create your account"}
          </h2>

          <p>
            {activeTab === "login"
              ? "Sign in to continue making a difference."
              : "Join your community and make your voice heard."}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {activeTab === "signup" && (
            <>
              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "input-error" : ""}
                />

                {errors.name && (
                  <small className="field-error">
                    {errors.name}
                  </small>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Mobile Number</label>

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="10-digit mobile"
                    maxLength="10"
                    value={formData.mobile}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      handleChange({
                        target: {
                          name: "mobile",
                          value,
                        },
                      });
                    }}
                    className={errors.mobile ? "input-error" : ""}
                  />

                  {errors.mobile && (
                    <small className="field-error">
                      {errors.mobile}
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label>State</label>

                  <input
                    type="text"
                    name="state"
                    placeholder="Your state"
                    value={formData.state}
                    onChange={handleChange}
                    className={errors.state ? "input-error" : ""}
                  />

                  {errors.state && (
                    <small className="field-error">
                      {errors.state}
                    </small>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>District / City</label>

                <input
                  type="text"
                  name="district"
                  placeholder="Enter your district or city"
                  value={formData.district}
                  onChange={handleChange}
                  className={errors.district ? "input-error" : ""}
                />

                {errors.district && (
                  <small className="field-error">
                    {errors.district}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>
                  Address <span>(Optional)</span>
                </label>

                <input
                  type="text"
                  name="address"
                  placeholder="Enter your residential address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "input-error" : ""}
            />

            {errors.email && (
              <small className="field-error">
                {errors.email}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? "input-error" : ""}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {activeTab === "signup" && formData.password && (
              <small
                className={`password-strength ${passwordStrength().toLowerCase()}`}
              >
                Password strength: {passwordStrength()}
              </small>
            )}

            {errors.password && (
              <small className="field-error">
                {errors.password}
              </small>
            )}
          </div>

          {activeTab === "login" && (
            <div className="auth-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  alert("Forgot Password feature coming soon!")
                }
              >
                Forgot Password?
              </button>
            </div>
          )}

          {activeTab === "signup" && (
            <>
              <div className="form-group">
                <label>Confirm Password</label>

                <div className="password-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={
                      errors.confirmPassword ? "input-error" : ""
                    }
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <small className="field-error">
                    {errors.confirmPassword}
                  </small>
                )}
              </div>

              <label className="terms-check">
                <input
                  type="checkbox"
                  name="terms"
                  checked={!!formData.terms}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      terms: e.target.checked,
                    })
                  }
                />

                <span>
                  I agree to the Terms & Conditions and Privacy Policy.
                </span>
              </label>

              {errors.terms && (
                <small className="field-error terms-error">
                  {errors.terms}
                </small>
              )}
            </>
          )}

          <button type="submit" className="auth-submit">
            {activeTab === "login"
              ? "Sign In"
              : "Create Account"}

            <span>→</span>
          </button>

          {submitted && activeTab === "signup" && (
            <div className="success-message">
              Signup validation successful!
            </div>
          )}
        </form>

        <div className="auth-footer">
          {activeTab === "login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() =>
              switchTab(activeTab === "login" ? "signup" : "login")
            }
          >
            {activeTab === "login" ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}