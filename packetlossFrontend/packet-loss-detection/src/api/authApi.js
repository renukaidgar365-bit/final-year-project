// Hardcoding the URL is the most reliable way to fix the 404 immediately
const API_BASE_URL = "http://localhost:8081/api";

/**
 * Helper to handle errors from Spring Boot
 */
async function handleResponse(res) {
  if (!res.ok) {
    let errorMessage = 'An error occurred';
    try {
      const data = await res.json();
      // Spring Boot usually returns errors in 'message' or 'error' fields
      errorMessage = data.message || data.error || JSON.stringify(data);
    } catch (e) {
      errorMessage = res.statusText || 'Server Error';
    }
    throw new Error(errorMessage);
  }
  return res.json();
}

/**
 * Register User
 * Note: Your backend returns a token here, so we return the JSON 
 * directly to the Context to log the user in.
 */
export const registerUser = async (username, password) => {
  console.log("🚀 Calling Register API at:", `${API_BASE_URL}/auth/register`);
  
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  return handleResponse(response);
};

/**
 * Login User
 */
export const loginUser = async (username, password) => {
  console.log("🔑 Calling Login API at:", `${API_BASE_URL}/auth/login`);

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  return handleResponse(response);
};