import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserByEmail, updateEmployee } from "./apiService";

export default function ActivateProfile() {
  const [step, setStep] = useState(1); // 1: Verify Email, 2: Set Password
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const BackToLoginClick = () => {
    // onLogoutCallback(); // Clears state in AppRoutes
    navigate("/login"); // Sends user back to login page
  };

  // Step 1: Check if HR has created this email
  const handleVerifyEmail = async () => {
    try {
      const user = await getUserByEmail(formData.email);
      if (user) {
        setFormData({ ...formData, role: user.role, id: user.id });
        setStep(2);
      } else {
        setError("Email not found. Please contact your HR.");
      }
    } catch (err) {
      setError("Verification failed.");
    }
  };

  const handleActivate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      // We only send the password and the activation status.
      // The ID identifies the record; the rest stays as HR set it.
      await updateEmployee(formData.id, {
        password: formData.password,
        isActive: true,
      });
      alert("Profile Activated! You can now login.");
      navigate("/login");
    } catch (err) {
      setError("Could not set password.");
    }
  };

  return (
    <div
      style={{
        marginTop: "0",
        paddingTop: "0",
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#f8f9fa",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxSizing: "border-box",
        gap: "2rem",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 2rem",
          backgroundColor: "#ffffff",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
          borderRadius: "12px",
          width: "100%", // Spans the full width of the innerWrapper
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "2rem",
            fontWeight: "800",
            fontFamily: '"Inter", "Segoe UI", sans-serif',
            letterSpacing: "-0.05em",
            background:
              "linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          SynergyHR{" "}
        </div>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={BackToLoginClick}
            style={{
              padding: "10px 18px",
              backgroundColor: "transparent",
              color: "#ff7675", // Soft Red
              border: "1px solid #ff7675",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Back to Login
          </button>
        </nav>
      </header>
      <h2>Activate Account </h2>

      <div style={styles.card}>
        {step === 1 ? (
          <div style={styles.formGroup}>
            <p>
              Your new profile has been created by HR admin, verify your email
            </p>
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              style={styles.inputField}
            />
            <button onClick={handleVerifyEmail} style={styles.button}>
              Verify Email
            </button>
          </div>
        ) : (
          <form onSubmit={handleActivate} style={styles.formGroup}>
            <p>
              {" "}
              Email Verified, Set a password and you can login to the Portal{" "}
            </p>
            <label>Assigned Role</label>
            <input
              type="text"
              value={formData.role}
              disabled
              style={styles.disabledInput}
            />

            <label>Set Password</label>
            <input
              type="password"
              required
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              style={styles.inputField}
            />
            <button type="submit" style={styles.button}>
              Activate Profile
            </button>
          </form>
        )}

        {error && <p style={styles.errorMessage}>{error}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "2rem",
    width: "100%",
    maxWidth: "1200px", // Optional: Prevents the dashboard from getting too wide on huge monitors
    margin: "0 auto", // Centers the container itself on the screen
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column", // Keeps header on top and list below
    alignItems: "center", // Centers children horizontally
    justifyContent: "center", // Starts content from the top (better for dashboards)
    boxSizing: "border-box",
  },
  card: {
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
  disabledInput: {
    padding: "0.75rem",
    backgroundColor: "#f0f2f5", // Greyed out
    border: "1px solid #ccd0d5",
    borderRadius: "6px",
    color: "#888",
    cursor: "not-allowed",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  input: {
    padding: "0.75rem",
    border: "1px solid #ccd0d5",
    borderRadius: "6px",
    marginBottom: "1rem",
  },
  button: {
    padding: "0.9rem",
    backgroundColor: "#2ecc71", // Green for 'Activate'
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
