import { useState, useEffect } from "react";
import { useLocation, useOutletContext, useNavigate } from "react-router-dom";
import { updateLeaveStatus } from "./apiService";

function LeaveProfile() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const { refreshEmployeeList } = useOutletContext(); // Get the function from the parent
  const [selectedUser, setSelectedUser] = useState(null);
  const location = useLocation();

  // Extract the employee data passed from the HRDashboard

  useEffect(() => {
    // Check if we arrived here via an "Grant leave" click
    if (location.state?.editData) {
      // console.log(location.state?.editData);
      setSelectedUser(location.state.editData);
    }
  }, [location.state]);

  const handleClose = () => {
    navigate("/hr-dashboard"); // Navigate back to parent to "close" modal
  };

  const handleLeaveStatusUpdate = async (newStatus, leave) => {
    const balance = Number(selectedUser.totalLeaveBalance) || 0;
    let newBalance = balance;

    if (newStatus === "granted") {
      if (balance < leave.days) {
        alert("Insufficient leave balance");
        return;
      }

      newBalance = balance - leave.days;
    }

    const updatedHistory = selectedUser.leaveHistory.map((item) => ({
      ...item,
      status: item.startDate === leave.startDate ? newStatus : item.status,
    }));

    setError(null);

    try {
      await updateLeaveStatus(selectedUser.id, {
        totalLeaveBalance: newBalance,
        leaveHistory: updatedHistory,
      });

      setSelectedUser({
        ...selectedUser,
        totalLeaveBalance: newBalance,
        leaveHistory: updatedHistory,
      });

      if (newStatus === "granted") {
        alert("Leave Granted");
      } else {
        alert("Leave request declined, contact your Manager");
      }

      if (refreshEmployeeList) {
        await refreshEmployeeList();
      }

      navigate("/hr-dashboard");
    } catch (err) {
      console.error("Grant Leave failed", err);
      alert("Failed to update leave. Please check the server.");
      setError(err);
    }
  };

  //JSX for modal
  return (
    <div style={modalStyles.overlay}>
      <div style={styles.signupCard}>
        <h2 style={styles.signupCardHeader}>Grant/Deny Leave</h2>
        <div style={{ textAlign: "right" }}>
          <button onClick={handleClose} style={modalStyles.closeBtn}>
            &times;
          </button>
        </div>
        {/* Sidebar */}

        {selectedUser && (
          <div
            className="sidebar"
            style={{ flex: 1, borderLeft: "1px solid #ccc", padding: "20px" }}
          >
            <h3>Pending Leave request for {selectedUser.name}</h3>
            <h3>Available Leaves : {selectedUser.totalLeaveBalance}</h3>

            {selectedUser.leaveHistory
              .filter((l) => l.status === "pending")
              .map((leave, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e0e0e0",
                    borderRadius: "8px",
                    padding: "16px",
                    marginBottom: "12px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                    fontFamily: "sans-serif",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 8px 0",
                      color: "#333",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    <span style={{ marginRight: "16px" }}>
                      {leave.startDate}
                    </span>
                    <span style={{ marginRight: "16px" }}>
                      {leave.endDate}{" "}
                    </span>
                    <span style={{ marginRight: "16px" }}>
                      ({leave.days} days)
                    </span>
                  </p>
                  <p
                    style={{
                      margin: "0 0 16px 0",
                      color: "#666",
                      fontSize: "16px",
                      fontStyle: "italic",
                    }}
                  >
                    Reason: {leave.reason}
                  </p>
                  <button
                    onClick={() => handleLeaveStatusUpdate("granted", leave)}
                    style={{
                      backgroundColor: "#28a745",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      marginRight: "16px",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    Grant
                  </button>
                  <button
                    onClick={() => handleLeaveStatusUpdate("declined", leave)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    Deny
                  </button>
                </div>
              ))}
            <button onClick={() => setSelectedUser(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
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
    padding: "2.5rem",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "650px", // Increased width for the grid
  },
  signupCardHeader: {
    margin: "0 0 1.5rem 0",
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
export default LeaveProfile;
