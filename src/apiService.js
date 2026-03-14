import axios from "axios";

const API_URL = "http://localhost:5000/users";

export const createUser = async (userData) => {
  try {
    const response = await axios.post(API_URL, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteUser = async (userid) => {
  try {
    // Perform the DELETE request
    const response = await axios.delete(`${API_URL}/${userid}`);

    // Return the response data in case you need to confirm the deletion
    return response.data;
  } catch (error) {
    console.error(`Error deleting user with ID ${userid}:`, error);
    // Re-throw the error so the calling component can handle the failure
    throw error;
  }
};

// export const getAuthUser = async (email, password) => {
//   try {
//     const response = await axios.get(API_URL, {
//       params: { email, password },
//     });
//     const user = response.data.length > 0 ? response.data[0] : null;

//     if (!user) return null;

//     return {
//       type: "LOGIN_SUCCESS",
//       payload: {
//         userEmail: user.email,
//         navTarget: user.role?.toLowerCase() === "hr" ? "hr" : "emp",
//       },
//     };
//   } catch (error) {
//     throw error;
//   }
// };

export const getAuthUser = async (email, password) => {
  try {
    // 1. Fetch all users to perform a secure, manual check
    const response = await axios.get(API_URL);
    const users = response.data;

    // 2. Find the user by email
    const user = users.find((u) => u.email === email);

    // 3.  Check:
    // - Does the user exist?
    // - Does the user have a 'password' field? (prevents matching against undefined)
    // - Does the provided password match the stored one?
    if (!user || !user.password || user.password !== password) {
      return null; // Authorization failed
    }

    // 4. If we reach here, credentials are valid
    return {
      type: "LOGIN_SUCCESS",
      payload: {
        userEmail: user.email,
        navTarget: user.role?.toLowerCase() === "hr" ? "hr" : "emp",
      },
    };
  } catch (error) {
    console.error("Auth error:", error);
    throw error; // Let the UI handle the connection error
  }
};

// FUNCTION 2: Used to verify role (can be used in ProtectedRoute)
export const verifyUserRole = async (email) => {
  try {
    const response = await axios.get(API_URL, {
      params: { email },
    });
    const user = response.data.length > 0 ? response.data[0] : null;

    // Return just the navigation string "hr" or "emp"
    return user ? (user.role?.toLowerCase() === "hr" ? "hr" : "emp") : null;
  } catch (error) {
    throw error;
  }
};

export const getAllEmployees = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data; // Assuming the API returns an array of employee objects
    console.log("Employees:", response.data);
  } catch (error) {
    console.error("Error fetching employees:", error);
    throw error;
  }
};

export const updateEmployee = async (id, updatedData) => {
  try {
    // PATCH is the key here!
    const response = await axios.patch(`${API_URL}/${id}`, updatedData);
    return response.data;
  } catch (error) {
    console.error("Error updating employee:", error);
    throw error;
  }
};

export const getUserByEmail = async (email) => {
  try {
    // We use query parameters: /employees?email=user@example.com
    const response = await axios.get(API_URL, {
      params: { email: email },
    });

    // json-server always returns an array for filtered GET requests.
    // If the email exists, data[0] will be the user object.
    // If it doesn't exist, data will be an empty array [].
    return response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    console.error("Error fetching user by email:", error);
    throw error;
  }
};

export const updateLeaveStatus = async (id, updatedData) => {
  try {
    const response = await axios.patch(`${API_URL}/${id}`, updatedData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getNextEmployeeId = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const users = await response.json();
    if (!Array.isArray(users)) throw new Error("Expected array of users");

    // Strictly get the count and increment
    const count = users.length;
    const nextIdNumber = count + 1;

    // Construct "EMP" + "001" format
    return `EMP${nextIdNumber.toString().padStart(3, "0")}`;
  } catch (error) {
    console.error("Failed to generate ID:", error);
    return null;
  }
};
