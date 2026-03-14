import { useState, useContext, useEffect } from "react";
import { updateEmployee } from "./apiService";
import { useNavigate } from "react-router-dom";
import { getUserByEmail } from "./apiService";
import { UserContext } from "./AuthContext.jsx";

export default function EmployeeFullProfile() {
  const [error, setError] = useState(null);
  const [employeeData, setEmployeeData] = useState(null);
  const navigate = useNavigate();
  const { email, onLogoutCallback } = useContext(UserContext);
  // initialization
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    role: "",
    profilePicture: "",
    contactNumber: "",
    address: "",
    dateOfBirth: "",
    skills: "",
    isActive: "",
  });

  useEffect(() => {
    if (email) {
      // Reusing the function we wrote earlier!
      getUserByEmail(email).then((data) => {
        setEmployeeData(data);
        console.log(data.name);
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  useEffect(() => {
    if (employeeData) {
      // Convert skills array to comma-separated string for the input field
      const skillsString = Array.isArray(employeeData.skills)
        ? employeeData.skills.join(", ")
        : employeeData.skills;

      setFormData({ ...employeeData, skills: skillsString });
    }
  }, [employeeData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await updateEmployee(employeeData.id, formData);
      navigate("/emp-dashboard"); // Go back to emp dashboard after saving
    } catch (err) {
      setError("Failed to save profile. Please try again.");
    }
  };
  const handleClose = () => {
    navigate("/emp-dashboard"); // Navigate back to parent to "close" modal
  };

  return (
    <div style={modalStyles.overlay}>
      <div style={styles.signupCard}>
        <div style={styles.headerContainer}>
          <h2 style={styles.signupCardHeader}>
            {formData.id ? "Update Profile" : "Create Employee Record"}
          </h2>
          {/* Requirement: Display ID and Role as text */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p style={styles.subHeader}>
              <strong>NAME:</strong> {formData.name || "Loading..."} |{" "}
              <strong>ID:</strong> {formData.employeeId || " New "} |{" "}
              <strong>Role:</strong> {formData.role?.toUpperCase()}
            </p>
            <button onClick={handleClose} style={modalStyles.closeBtn}>
              &times;
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.signupForm}>
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Profile Picture URL</label>
              <input
                name="profilePicture"
                type="url"
                value={formData.profilePicture}
                onChange={handleChange}
                style={styles.inputField}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Date of Birth</label>
              <input
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange}
                style={styles.inputField}
                required
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Contact Number</label>
              <input
                name="contactNumber"
                type="tel"
                value={formData.contactNumber}
                onChange={handleChange}
                style={styles.inputField}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                style={styles.inputField}
                required
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                style={{ ...styles.inputField, height: "60px" }}
                required
              />
            </div>
          </div>
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Skills (Comma separated)</label>
              <input
                name="skills"
                value={
                  Array.isArray(formData.skills)
                    ? formData.skills.join(", ")
                    : formData.skills
                }
                onChange={handleChange}
                style={styles.inputField}
                placeholder="React, Java, CSS"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Portal Status </label>
              <input
                name="isActive"
                value={formData.isActive ? "Active" : "Deactivated"}
                style={styles.inputField}
                disabled
              />
            </div>
          </div>

          {error && <p style={{ color: "red", fontSize: "0.8rem" }}>{error}</p>}

          {/* <div style={styles.buttonRow}> */}
          <div style={styles.buttonRow}>
            <button type="submit" style={styles.button}>
              Save
            </button>
            <button type="button" onClick={() => navigate("/emp-dashboard")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
const styles = {
  profileHeader: {
    textAlign: "center",
    marginBottom: "1.5rem",
    borderBottom: "2px solid #f0f2f5",
    paddingBottom: "1rem",
  },
  subHeaderText: {
    color: "#666",
    fontSize: "0.95rem",
    marginTop: "-1rem",
  },
  signupWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  signupCard: {
    background: "white",
    padding: "1rem",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "650px", // Increased width for the grid
  },
  signupCardHeader: {
    // margin: "0 0 1.5rem 0",
    textAlign: "center",
    color: "#1a1a1a",
    fontSize: "1.8rem",
  },
  signupForm: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  row: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
    flex: "1 1 280px", // Allows responsiveness
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: "600",
    color: "#444",
  },
  inputField: {
    padding: "0.75rem",
    border: "1px solid #ccd0d5",
    borderRadius: "6px",
    fontSize: "1rem",
    transition: "border-color 0.2s",
  },
  readOnlyInput: {
    padding: "0.75rem",
    borderRadius: "6px",
    fontSize: "1rem",

    // Visual Cues
    backgroundColor: "#f5f7f9",
    border: "1px solid #e1e4e8",
    color: "#767676",

    // Interactive Cues
    cursor: "not-allowed",
    outline: "none",
    boxShadow: "none",

    fontWeight: "500",
  },
  checkboxGroup: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    marginTop: "0.5rem",
  },
  checkboxLabel: {
    fontSize: "0.9rem",
    color: "#555",
    cursor: "pointer",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #eee",
    margin: "1rem 0",
  },
  button: {
    marginTop: "1rem",
    padding: "0.9rem",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    // marginTop: "1.5rem",
    paddingTop: "1rem",
  },
};

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.6)", // Dims the dashboard
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000, // Ensures it sits on top
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: "2rem",
    cursor: "pointer",
    color: "#333",
  },
};
