import { useContext, useState, useEffect } from "react";
import { UserContext } from "./AuthContext.jsx";
import { Link, useNavigate, Outlet } from "react-router-dom";
import { getAllEmployees, deleteUser } from "./apiService";

export default function HRDashboard() {
  const [employees, setEmployees] = useState([]);

  const [error, setError] = useState(null);
  const { email, onLogoutCallback } = useContext(UserContext);
  const navigate = useNavigate();
  let onLeaveToday = [];
  const handleLogoutClick = () => {
    onLogoutCallback(); // Clears state in AppRoutes
    navigate("/login"); // Sends user back to login page
  };

  const fetchEmployees = async () => {
    try {
      const data = await getAllEmployees();
      setEmployees(data || []);
    } catch (err) {
      setError("Failed to load employees");
      alert("Failed to load employees");
    }
  };

  // Trigger on initial component load
  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleEditClick = (emp) => {
    // Navigate to the modal route and pass the existing employee data
    navigate("employee-profile", { state: { editData: emp } });
  };

  const handleDeleteClick = async (emp) => {
    // 1. Confirm before deleting
    if (!window.confirm(`Are you sure you want to delete ${emp.name}?`)) {
      return;
    }

    try {
      // 2. Call the API
      await deleteUser(emp.id);

      // 3. Refresh the list immediately
      await fetchEmployees();

      alert("Employee deleted successfully.");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete employee.");
    }
  };

  const handleLeaveClick = (emp) => {
    // Navigate to the modal route and pass the existing employee data
    navigate("leave-profile", { state: { editData: emp } });
  };

  if (employees.length > 0) {
    const today = new Date().toISOString().split("T")[0]; // "2026-03-06"

    onLeaveToday =
      employees?.filter((emp) =>
        // The ?. ensures it doesn't crash if leaveHistory is missing
        // The || [] ensures it always has an array to run .some() on
        (emp.leaveHistory || []).some(
          (leave) =>
            leave.status === "granted" &&
            today >= leave.startDate &&
            today <= leave.endDate
        )
      ).length || 0; // Fallback to 0 if employees is undefined
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>HR Dashboard</h1>
      <header style={styles.header}>
        <div style={styles.logoSection}>SynergyHR </div>

        <nav style={styles.buttonGroup}>
          <Link to="employee-profile" style={styles.btn}>
            + New Employee
          </Link>

          <button onClick={handleLogoutClick} style={styles.logoutBtn}>
            Logout
          </button>
        </nav>
      </header>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div>
        {employees.length > 0 ? (
          <div style={styles.cardcontainer}>
            {/* Card 1: Total Employees */}
            <div style={{ ...styles.card, borderLeft: "5px solid #4F46E5" }}>
              <div style={styles.iconContainer}>👥</div>
              <div>
                <p style={styles.label}>Total Employees</p>
                <h2 style={styles.value}>{employees.length}</h2>
              </div>
            </div>

            {/* Card 2: On Leave Today */}

            <div style={{ ...styles.card, borderLeft: "5px solid #F59E0B" }}>
              <div style={styles.iconContainer}>🏝️</div>
              <div>
                <p style={styles.label}>On Leave Today</p>
                <h2 style={styles.value}>{onLeaveToday}</h2>
              </div>
            </div>
          </div>
        ) : (
          <p style={styles.placeholder}>No employees list to load.</p>
        )}
        <h3>Employee List</h3>
        {employees.length > 0 ? (
          <table style={styles.table}>
            <thead>
              <tr>
                <th
                  style={{
                    backgroundColor: "#f8fafc",
                    color: "#475569",
                    textAlign: "left",
                    padding: "12px 15px",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    borderBottom: "2px solid #e2e8f0",
                  }}
                >
                  Name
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
                  Email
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
                  Designation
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
                  Department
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
                  Leave Balance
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
                  Edit Action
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
                  Delete Action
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
                  Leave application status
                </th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td
                    style={{
                      padding: "12px 15px",
                      fontSize: "0.95rem",
                      color: "#1e293b",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    {emp.name}
                  </td>
                  <td
                    style={{
                      padding: "12px 15px",
                      fontSize: "0.95rem",
                      color: "#1e293b",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    {emp.email}
                  </td>
                  <td
                    style={{
                      padding: "12px 15px",
                      fontSize: "0.95rem",
                      color: "#1e293b",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    {emp.designation}
                  </td>
                  <td
                    style={{
                      padding: "12px 15px",
                      fontSize: "0.95rem",
                      color: "#1e293b",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    {emp.department}
                  </td>
                  <td
                    style={{
                      padding: "12px 15px",
                      fontSize: "0.95rem",
                      color: "#1e293b",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    {emp.totalLeaveBalance}
                  </td>
                  <td>
                    <button
                      onClick={() => handleEditClick(emp)}
                      style={styles.editBtn}
                    >
                      Edit
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDeleteClick(emp)}
                      style={styles.editBtn}
                    >
                      Delete
                    </button>
                  </td>
                  <td>
                    {(() => {
                      if (emp?.LeaveHistory) {
                        console.log(
                          `Pending check for ${emp.name}:`,
                          emp.LeaveHistory
                        );
                      }

                      // 2. Check if the array exists and has at least one 'pending' status
                      // We use .toLowerCase() and .trim() to be safe from formatting issues
                      const hasPending = emp?.leaveHistory?.some(
                        (history) =>
                          history.status?.trim().toLowerCase() === "pending"
                      );

                      return hasPending ? (
                        <button
                          onClick={() => handleLeaveClick(emp)}
                          style={styles.editBtn}
                        >
                          Show Leave pending
                        </button>
                      ) : null;
                    })()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={styles.placeholder}>No employees list to load.</p>
        )}
      </div>

      {/* The Modal (EmployeeProfile) renders here on top of the list */}
      <Outlet context={{ refreshEmployeeList: fetchEmployees }} />
    </div>
  );
}
const styles = {
  container: {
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
  },
  cardcontainer: {
    display: "flex",
    gap: "20px",
    padding: "8px 0",
    flexWrap: "wrap",
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    backgroundColor: "#ffffff",
    padding: "20px 40px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    minWidth: "60px",
    flex: "1",
  },
  iconContainer: {
    fontSize: "2rem",
    backgroundColor: "#f3f4f6",
    padding: "10px",
    borderRadius: "50%",
    width: "24px",
    height: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    margin: 0,
    color: "#6b7280",
    fontSize: "0.875rem",
    fontWeight: "500",
  },
  value: {
    margin: 0,
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#111827",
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
  title: {
    margin: 0,
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#2d3436",
    letterSpacing: "-0.5px",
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
  // Hover effects (apply via JS onMouseEnter or standard CSS file)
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
};

/* The flow:
  'user' was the object you sent: { email, onLogoutCallback } from AppRoutes.jsx
  We took that object and plugged it into the 'value' attribute of the Context Provider in UserContext.jsx
  So now when I call useContext here, I get that same object back.
  I can destructure it to get the email and the callback function separately.
 */
