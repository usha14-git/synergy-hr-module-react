import { useNavigate } from "react-router-dom";

const Unauthorised = () => {
  const navigate = useNavigate();

  const handleLoginRedirectCallback = () => {
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Unauthorised Access</h1>
      <p style={styles.message}>
        Oops! You don't have the necessary permissions to view page
      </p>
      <p>Only HR can access HR Dashboard. Please contact your administrator.</p>

      <button onClick={handleLoginRedirectCallback} style={styles.button}>
        Back to Login
      </button>
    </div>
  );
};

// Simple inline styles for a clean layout
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    fontSize: "2.5rem",
    color: "#d9534f", // Red alert color
    marginBottom: "10px",
  },
  message: {
    fontSize: "1.2rem",
    color: "#555",
    marginBottom: "30px",
  },
  button: {
    padding: "12px 24px",
    fontSize: "1rem",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default Unauthorised;
