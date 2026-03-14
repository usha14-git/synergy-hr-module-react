import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import HRDashboard from "./HRDashboard";
import Empd from "./empd";
import ProtectedRoute from "./ProtectedRoute";
import Unauthorized from "./Unauthorized";
import Userauthorized from "./UserContext";
import EmployeeProfile from "./EmployeeProfile";
import ActivateProfile from "./ActivateProfile";
import EmployeeFullProfile from "./EmployeeFullProfile";
import LeaveProfile from "./LeaveProfile";
// import AddLeaveForm from "./AddLeaveForm";

export default function AppRoutes() {
  const [currentUser, setCurrentUser] = useState(
    sessionStorage.getItem("userEmail")
  );

  //The callback function for Login.jsx to call
  const handleUserLoginCallback = (email) => {
    setCurrentUser(email);
  };

  // this callback to handle logout
  const handleLogoutCallback = () => {
    sessionStorage.removeItem("userEmail");
    setCurrentUser(null);
  };

  return (
    /* 5. Wrap EVERYTHING in your Context Provider */
    <Userauthorized
      user={{ email: currentUser, onLogoutCallback: handleLogoutCallback }}
    >
      {/* <Userauthorized user={currentUser}> */}
      <Routes>
        <Route
          path="/"
          element={<Login onLoginCallback={handleUserLoginCallback} />}
        />
        <Route
          path="/login"
          element={<Login onLoginCallback={handleUserLoginCallback} />}
        />
        {/* <Route path="/login" element={<Login />} /> mar7*/}
        <Route path="/activate-profile" element={<ActivateProfile />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route element={<ProtectedRoute allowedRoles={["hr"]} />}>
          <Route path="/hr-dashboard" element={<HRDashboard />}>
            <Route path="employee-profile" element={<EmployeeProfile />} />
            <Route path="leave-profile" element={<LeaveProfile />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["emp"]} />}>
          <Route path="/emp-dashboard" element={<Empd />} />
          {/* <Route path="add-leave" element={<AddLeaveForm />} /> */}
          <Route
            path="/emp-dashboard/employee-fullprofile"
            element={<EmployeeFullProfile />}
          />
        </Route>
      </Routes>
    </Userauthorized>
  );
}
