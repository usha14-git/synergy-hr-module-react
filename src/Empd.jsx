import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "./AuthContext.jsx";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { getUserByEmail } from "./apiService";
import { updateEmployee } from "./apiService";
import TestLeaveForm from "./TestLeaveForm.jsx";

export default function Empd() {
  const { email, onLogoutCallback } = useContext(UserContext);
  // const email = "ameya@email.com";
  const [error, setError] = useState(null);
  const [employee, setEmployee] = useState(null);

  const today = new Date().toISOString().split("T")[0];
  const navigate = useNavigate();

  const firstTimePopulate = async () => {
    try {
      if (email) {
        const data = await getUserByEmail(email);
        setEmployee(data);
      }
    } catch (err) {
      setError(err);
    }
  };
  useEffect(() => {
    firstTimePopulate();
  }, []);

  const refreshData = async (updatedEmployee) => {
    try {
      await updateEmployee(employee.id, updatedEmployee);
      console.log("update successful");
    } catch (error) {
      console.error("Failed to update leave record:", error);
      alert("Failed to update leave request.");
    }

    setEmployee(updatedEmployee); // triggers the UI update
  };

  const handleLogoutClick = () => {
    onLogoutCallback(); // Clears state in AppRoutes
    navigate("/login"); // Sends user back to login page
  };

  if (!employee) return <div>Fetching your dashboard...</div>;
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Employee Dashboard</h1>
      <header style={styles.header}>
        <div style={styles.logoSection}>SynergyHR </div>

        <nav style={styles.buttonGroup}>
          <p>
            <strong>{email}</strong>
          </p>

          <Link to="employee-fullprofile" style={styles.btn}>
            Edit Employee Profile
          </Link>

          <button onClick={handleLogoutClick} style={styles.logoutBtn}>
            LogOut
          </button>
        </nav>
      </header>
      {error && (
        <p style={{ marginTop: "8px", marginBottom: "8px", color: "red" }}>
          Error: {error}
        </p>
      )}
      <div style={styles.headerCard}>
        <h2 style={styles.title}>Welcome, {employee.name}</h2>

        <div style={styles.infoBar}>
          {/*  Employee Details */}
          <div style={styles.metaData}>
            <span>
              <strong style={{ color: "#718096" }}>ID:</strong>
              <span style={{ color: "#000000" }}> {employee.employeeId}</span>
            </span>
            <span>
              <strong style={{ color: "#718096" }}>Dept:</strong>
              <span style={{ color: "#000000" }}> {employee.department}</span>
            </span>
            <span>
              <strong style={{ color: "#718096" }}>Designation:</strong>
              <span style={{ color: "#000000" }}> {employee.designation}</span>
            </span>
            <span>
              <strong style={{ color: "#718096" }}>Date of Joining:</strong>
              <span style={{ color: "#000000" }}>{employee.dateOfJoining}</span>
            </span>
          </div>
        </div>

        <div style={styles.infoBar}>
          {/* Leave Balance */}
          <div style={styles.badge}>
            <span style={styles.balanceLabel}>Leave Balance</span>
            <span style={styles.balanceValue}>
              {employee.totalLeaveBalance}
            </span>
          </div>
          {/* granted leave comma separated*/}
          <div style={styles.badge}>
            <span style={styles.balanceLabel}>Granted Leave</span>

            <span style={styles.balanceValueSmall}>
              {employee.leaveHistory
                ?.filter((leave) => leave.status === "granted")
                .map((leave, index, array) => (
                  <React.Fragment key={leave.leaveId || index}>
                    {leave.startDate} to {leave.endDate || "--"}
                    {/* Only add <br /> if it's NOT the last item in the list */}
                    {index < array.length - 1 && <br />}
                  </React.Fragment>
                )) || "No granted leave"}
            </span>
          </div>
          <div style={styles.badge}>
            <span style={styles.balanceLabel}>Declined Leave</span>

            <span style={styles.balanceValueSmall}>
              {employee.leaveHistory
                ?.filter((leave) => leave.status === "declined")
                .map((leave, index, array) => (
                  <React.Fragment key={leave.leaveId || index}>
                    {leave.startDate} to {leave.endDate || "--"}
                    {/* Only add <br /> if it's NOT the last item in the list */}
                    {index < array.length - 1 && <br />}
                  </React.Fragment>
                )) || "No declined leave"}
            </span>
          </div>
          <div style={styles.badge}>
            <span style={styles.balanceLabel}>Pending Leave</span>

            <span style={styles.balanceValueSmall}>
              {employee.leaveHistory
                ?.filter((leave) => leave.status === "pending")
                .map((leave, index, array) => (
                  <React.Fragment key={leave.leaveId || index}>
                    {leave.startDate} to {leave.endDate || "--"}
                    {index < array.length - 1 && <br />}
                  </React.Fragment>
                )) || "No pending leave"}
            </span>
          </div>
        </div>
      </div>
      {/* headercard */}
      <TestLeaveForm employee={employee} onReturnUpdate={refreshData} />
      {/* <Outlet context={{ refreshEmployee: employee }} /> */}
      <Outlet context={{ refreshEmployeeList: refreshData, employee }} />
    </div>
  );
}

//styles
const styles = {
  dateInput: {
    padding: "10px 14px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "0.95rem",
    color: "#1e293b",
    backgroundColor: "#ffffff",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    width: "100%",
    boxSizing: "border-box", // Ensures padding doesn't affect width
    cursor: "pointer",
    transition: "border-color 0.2s, boxShadow 0.2s",
  },
  // Use this for focus states via onFocus/onBlur if needed
  dateInputFocus: {
    borderColor: "#2563eb",
    boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
  },
  textareaField: {
    padding: "8px 8px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "0.95rem",
    color: "#1e293b",
    outline: "none",
    fontFamily: "'Inter', system-ui, sans-serif",
    lineHeight: "1.5",
    resize: "vertical",
    width: "90%",
    backgroundColor: "#ffffff",
  },
  container: {
    marginTop: "0",
    paddingTop: "2rem",
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#f8f9fa",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxSizing: "border-box",
    gap: "2rem",
  },
  formContainer: {
    backgroundColor: "#f8fafc",
    padding: "8px",
    borderRadius: "8px",
    marginBottom: "10px",
    border: "1px solid #e2e8f0",
  },
  addBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    padding: "10px 24px",
    fontSize: "0.95rem",
    fontWeight: "600",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
    width: "200px",
    height: "42px",
    marginTop: "10px",
    outline: "none",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
    borderRadius: "12px",
    width: "100%",
    boxSizing: "border-box",
  },
  logoSection: {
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
  },
  buttonGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    justifyContent: "space-between",
  },
  btn: {
    padding: "10px 18px",
    backgroundColor: "#f1f2f6",
    color: "#2d3436",
    border: "none",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  linkBtn: {
    padding: "10px 18px",
    backgroundColor: "#6c5ce7",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 6px rgba(108, 92, 231, 0.2)",
  },
  logoutBtn: {
    padding: "10px 18px",
    backgroundColor: "transparent",
    color: "#ff7675",
    border: "1px solid #ff7675",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  btnHover: {
    backgroundColor: "#dfe6e9",
  },
  linkBtnHover: {
    backgroundColor: "#a29bfe",
    transform: "translateY(-1px)",
  },
  logoutBtnHover: {
    backgroundColor: "#fff5f5",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "1.5rem",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  th: {
    backgroundColor: "#f8fafc",
    color: "#475569",
    textAlign: "left",
    padding: "12px 15px",
    fontSize: "0.85rem",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    borderBottom: "2px solid #e2e8f0",
  },
  td: {
    padding: "20px 15px",
    fontSize: "0.95rem",
    color: "#1e293b",
    borderBottom: "1px solid #f1f5f9",
  },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#f0f7ff",
    color: "#2563eb",
    border: "1px solid #bfdbfe",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: "500",
    transition: "all 0.2s ease",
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
    flex: "1 1 280px",
  },
  signupForm: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  headerCard: {
    backgroundColor: "#ffffff",
    padding: "12px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    marginBottom: "4px",
    border: "1px solid #eef2f6",
  },
  title: {
    margin: "0 0 16px 0",
    color: "#1a202c",
    fontSize: "1.5rem",
    fontWeight: "600",
  },
  infoBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "16px",
  },
  metaData: {
    display: "flex",
    gap: "24px",
    color: "#4a5568",
    fontSize: "0.95rem",
  },
  badge: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#ebf8ff",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "1px solid #bee3f8",
  },
  balanceLabel: {
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "#2b6cb0",
    fontWeight: "700",
  },
  balanceValue: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#2c5282",
    lineHeight: "1",
  },
  balanceValueSmall: {
    fontSize: "14px",
    fontWeight: "300",
    color: "#000000",
    lineHeight: "1.2",
  },
  inputField: {
    width: "100%",
    padding: "10px 12px",
    fontSize: "0.95rem",
    color: "#334155",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    fontFamily: "'Inter', sans-serif",
  },
  // Use this for the label above the input
  label: {
    display: "block",
    marginBottom: "6px",
    fontSize: "0.875rem",
    fontWeight: "600",
    color: "#475569",
  },
};
