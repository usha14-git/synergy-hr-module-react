import { useState } from "react";

const TestLeaveForm = ({ employee, onReturnUpdate }) => {
  const today = new Date().toISOString().split("T")[0];
  const initialLeaveFormState = {
    startDate: "",
    endDate: "",
    reason: "",
  };

  const [formData, setFormData] = useState(initialLeaveFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingLeaveId, setEditingLeaveId] = useState(null);

  const calculateDaysRequested = (startVal, endVal) => {
    if (!startVal) return 0;
    if (!endVal) return 1;

    const start = new Date(startVal);
    start.setHours(0, 0, 0, 0);

    const end = new Date(endVal);
    end.setHours(0, 0, 0, 0);

    if (end < start) return 0;

    const diffInMs = end - start;
    // Standard conversion: ms to days
    return Math.round(diffInMs / (1000 * 60 * 60 * 24)) + 1;
  };

  function isLeaveOverlapping(newStart, newEnd, leaveHistory, editingLeaveId) {
    return leaveHistory.some((leave) => {
      if (leave.leaveId === editingLeaveId) return false;

      return newStart <= leave.endDate && newEnd >= leave.startDate;
    });
  }

  const computeLeaveEntry = (startDate, endDate, reason) => {
    let days = 0;

    if (startDate && endDate) {
      days = calculateDaysRequested(startDate, endDate);
    }
    if (days > employee.totalLeaveBalance) {
      alert("Insufficient balance!");
      return null;
    }
    return {
      // leaveId: Date.now(),
      leaveAppliedDate: new Date().toISOString().split("T")[0],
      startDate,
      endDate,
      reason,
      days,
      status: "pending",
    };
  };

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Populate form for editing
  const handleEditClick = (leave) => {
    // alert(`leave data on edit: ${leave}`);
    setFormData({
      startDate: leave.startDate,
      endDate: leave.endDate,
      reason: leave.reason,
    });

    setEditingLeaveId(leave.leaveId);
    setIsEditing(true);
  };

  // Populate form for editing
  const handleDeleteClick = (leave) => {
    // alert(`leave data to be deleted: ${leave.leaveId}`);
    const updatedLeaveHistory = employee.leaveHistory.filter(
      (item) => item.leaveId !== leave.leaveId
    );

    const updatedEmployee = {
      ...employee,
      leaveHistory: updatedLeaveHistory,
    };
    setFormData(initialLeaveFormState);
    onReturnUpdate(updatedEmployee);
  };

  //handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      isLeaveOverlapping(
        formData.startDate,
        formData.endDate,
        employee.leaveHistory,
        editingLeaveId
      )
    ) {
      alert("Leave dates overlap with an existing leave request");
      return;
    }

    const updatedEntry = computeLeaveEntry(
      formData.startDate,
      formData.endDate,
      formData.reason
    );

    if (!updatedEntry) return;

    let updatedLeaveHistory;

    // ? { ...leave, ...updatedEntry, leaveId: leave.leaveId }
    if (isEditing) {
      updatedLeaveHistory = employee.leaveHistory.map((leave) =>
        leave.leaveId === editingLeaveId ? { ...leave, ...updatedEntry } : leave
      );
    } else {
      const newEntry = { ...updatedEntry, leaveId: Date.now() };
      // updatedLeaveHistory = [...(employee.leaveHistory || []), updatedEntry];
      updatedLeaveHistory = [...(employee.leaveHistory || []), newEntry];
    }

    const updatedEmployee = {
      ...employee,
      leaveHistory: updatedLeaveHistory,
    };

    setEditingLeaveId(null);
    setIsEditing(false);
    setFormData(initialLeaveFormState);
    await onReturnUpdate(updatedEmployee);
  };

  return (
    <div
      style={{ paddingTop: "10px", paddingBottom: "10px", fontFamily: "Arial" }}
    >
      <h2>{isEditing ? "Edit Leave" : "Add Leave"}</h2>

      <form onSubmit={handleSubmit} style={styles.formContainer}>
        <div style={styles.row}>
          <div style={styles.formGroup}>
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              min={today}
              onChange={handleInputChange}
              style={styles.dateInput}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label>End Date</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              min={formData.startDate || today}
              onChange={handleInputChange}
              style={styles.dateInput}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label>Reason</label>
            <input
              type="text"
              name="reason"
              placeholder="Reason"
              value={formData.reason}
              onChange={handleInputChange}
              style={styles.textareaField}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label>No. of days of leave</label>
            <input
              name="days"
              type="number"
              disabled
              value={calculateDaysRequested(
                formData.startDate,
                formData.endDate
              )}
              style={styles.inputField}
            />
          </div>
          <div style={styles.formGroup}>
            <label>Status</label>
            <input
              name="status"
              type="text"
              disabled
              value={"pending"}
              style={styles.inputField}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          <button
            type="submit"
            style={{
              marginTop: "16px",
              backgroundColor: "#22c55e",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              transition: "all 0.2s ease",
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
              outline: "none",
            }}
          >
            {isEditing ? "Update" : "Add"}
          </button>

          {isEditing && (
            <button
              style={styles.btn}
              onClick={() => {
                setIsEditing(false);
                setFormData(initialLeaveFormState);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <hr />

      <table style={styles.table}>
        {employee.leaveHistory.length > 0 && (
          <thead style={styles.tableHeader}>
            <tr>
              <th
                style={{
                  backgroundColor: "#f8fafc", // Very light grey/blue
                  color: "#475569", // Muted slate text
                  textAlign: "left",
                  padding: "12px 15px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                Start Date
              </th>
              <th
                style={{
                  backgroundColor: "#f8fafc", // Very light grey/blue
                  color: "#475569", // Muted slate text
                  textAlign: "left",
                  padding: "12px 15px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                End Date
              </th>
              <th
                style={{
                  backgroundColor: "#f8fafc", // Very light grey/blue
                  color: "#475569", // Muted slate text
                  textAlign: "left",
                  padding: "12px 15px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                Reason
              </th>
              <th
                style={{
                  backgroundColor: "#f8fafc", // Very light grey/blue
                  color: "#475569", // Muted slate text
                  textAlign: "left",
                  padding: "12px 15px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                Days
              </th>
              <th
                style={{
                  backgroundColor: "#f8fafc", // Very light grey/blue
                  color: "#475569", // Muted slate text
                  textAlign: "left",
                  padding: "12px 15px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                Status
              </th>
              <th
                style={{
                  backgroundColor: "#f8fafc", // Very light grey/blue
                  color: "#475569", // Muted slate text
                  textAlign: "left",
                  padding: "12px 15px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
        )}
        <tbody>
          {employee.leaveHistory &&
            employee.leaveHistory.map((leave) => (
              <tr key={leave.leaveId}>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.startDate}
                </td>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.endDate}
                </td>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.reason}
                </td>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.days}
                </td>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.status}
                </td>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.status === "pending" ? (
                    <button
                      style={{
                        backgroundColor: "#1677ff", // A clean, modern "Primary Blue"
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "8px 16px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "all 0.2s ease-in-out",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        boxShadow: "0 2px 0 rgba(5, 145, 255, 0.1)",
                      }}
                      onClick={() => handleEditClick(leave)}
                    >
                      Edit
                    </button>
                  ) : (
                    <span style={{ height: "30px" }}>Locked</span>
                  )}
                </td>
                <td
                  style={{
                    padding: "12px 15px",
                    fontSize: "0.95rem",
                    color: "#1e293b",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {leave.status === "pending" ? (
                    <button
                      style={{
                        backgroundColor: "#ff4d4f",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "8px 16px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "background-color 0.2s ease",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                      }}
                      onClick={() => handleDeleteClick(leave)}
                    >
                      Delete
                    </button>
                  ) : (
                    <span style={{ height: "30px" }}>Locked</span>
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default TestLeaveForm;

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
    boxSizing: "border-box",
    cursor: "pointer",
    transition: "border-color 0.2s, boxShadow 0.2s",
  },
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
    backgroundColor: "#2563eb", // A vibrant, modern blue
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
    width: "100%", // Spans the full width of the innerWrapper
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
    marginLeft: "16px",
    marginTop: "16px",
    padding: "8px 18px",
    backgroundColor: "#385ef4",
    color: "#ffffff",
    border: "1px solid #030f3f",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  btnHover: {
    backgroundColor: "#0836ef",
  },
  linkBtn: {
    padding: "10px 18px",
    backgroundColor: "#6c5ce7", // Modern Purple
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
    color: "#ff7675", // Soft Red
    border: "1px solid #ff7675",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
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
    borderCollapse: "collapse", // Removes double borders
    marginTop: "1.5rem",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    overflow: "hidden", // Ensures corners stay rounded
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  th: {
    backgroundColor: "#f8fafc", // Very light grey/blue
    color: "#475569", // Muted slate text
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
    justifyContent: "space-between", // Pushes balance to the right
    flexWrap: "wrap",
    gap: "20px",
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
  inputField: {
    width: "100%",
    padding: "10px 12px",
    fontSize: "0.95rem",
    color: "#334155",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    outline: "none",
    boxSizing: "border-box", // Ensures padding doesn't affect width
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
