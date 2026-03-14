import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuthUser } from "./apiService";

export default function Login({ onLoginCallback }) {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const authAction = await getAuthUser(formData.email, formData.password);
      // console.log(authAction);
      // console.log(formData.email);
      // console.log(formData.password);
      if (authAction) {
        sessionStorage.setItem("userEmail", authAction.payload.userEmail);

        // Update the Context State (React memory) via the callback
        onLoginCallback(authAction.payload.userEmail);

        const targetRoute =
          authAction.payload.navTarget === "hr"
            ? "/hr-dashboard"
            : "/emp-dashboard";

        navigate(targetRoute);
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      setError("An error occurred during login. Please try again.");
      console.error("Login failed:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.signupCardHeader}>Synergy HR Portal</h1>
      <div style={styles.signupCard}>
        <h2 style={styles.signupCardHeader}>Login</h2>
        <form onSubmit={handleSubmit} style={styles.signupForm}>
          <div style={styles.formGroup}>
            <label>Email</label>
            <input
              name="email"
              type="email"
              onChange={handleChange}
              style={styles.inputField}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label>Password</label>
            <input
              name="password"
              type="password"
              onChange={handleChange}
              style={styles.inputField}
              required
            />
          </div>

          <button type="submit" style={styles.myButton}>
            Login
          </button>
        </form>

        {error && <p style={styles.errorMessage}>{error}</p>}

        <div style={styles.signupFooter}>
          <p>
            New employee? <Link to="/activate-profile">Set your password</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #8eede4 0%, #3b82f6 100%)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  signupCard: {
    background: "white",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "400px",
  },
  signupCardHeader: {
    marginTop: 0,
    textAlign: "center",
    color: "#333",
  },
  signupForm: {
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  inputField: {
    padding: "0.8rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  myButton: {
    padding: "0.8rem",
    backgroundColor: "#646cff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
  },
  errorMessage: {
    color: "#d9534f",
    textAlign: "center",
    marginTop: "1rem",
    fontSize: "0.9rem",
  },
  signupFooter: {
    marginTop: "1.5rem",
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#666",
  },
  signupLink: {
    color: "#646cff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
