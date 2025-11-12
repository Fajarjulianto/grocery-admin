const API_BASE_URL = "http://localhost:3001";

/**
 * Retrieves the authentication token from localStorage.
 * Ensures this code only runs in the browser.
 */
const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("access_token");
  }
  return null;
};

/**
 * A centralized handler for API responses.
 * It checks for errors and parses the JSON response.
 */
async function handleResponse(response: Response) {
  // Handle 'No Content' responses (like DELETE)
  if (response.status === 204) {
    return { success: true };
  }

  const data = await response.json();

  if (!response.ok) {
    // Use the error message from the backend, or a default one
    throw new Error(data.message || "An API error occurred");
  }

  return data;
}

// --- Product Services (CRUD) ---

/**
 * Fetches the full list of all products.
 */
export const getProductList = () => {
  return fetch(`${API_BASE_URL}/api/all-products`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  }).then(handleResponse);
};

/**
 * **(Requested)**
 * Adds a new product to the database.
 * Uses FormData to support file (image) uploads.
 *
 * @param productData - The FormData object containing product details and the file.
 */
export const addProduct = (productData: FormData) => {
  const token = getToken();
  if (!token) {
    return Promise.reject(new Error("No authentication token found."));
  }

  return fetch(`${API_BASE_URL}/api/upload-products`, {
    method: "POST",
    headers: {
      // DO NOT set 'Content-Type'. The browser will automatically
      // set it to 'multipart/form-data' with the correct boundary.
      Authorization: `Bearer ${token}`,
    },
    body: productData,
  }).then(handleResponse);
};

/**
 * **(Requested)**
 * Edits an existing product by its ID.
 * Uses FormData to support optional file (image) updates.
 *
 * @param productId - The ID of the product to edit.
 * @param productData - The FormData object with the updated product details.
 */
export const editProduct = (
  productId: string | number,
  productData: FormData
) => {
  const token = getToken();
  if (!token) {
    return Promise.reject(new Error("No authentication token found."));
  }

  return fetch(`${API_BASE_URL}/api/products/${productId}`, {
    method: "PUT", // Or 'PATCH' if your backend API is set up for it
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: productData,
  }).then(handleResponse);
};

/**
 * **(Requested)**
 * Deletes a product by its ID.
 *
 * @param productId - The ID of the product to delete.
 */
export const deleteProduct = (productId: string | number) => {
  const token = getToken();
  if (!token) {
    return Promise.reject(new Error("No authentication token found."));
  }

  return fetch(`${API_BASE_URL}/api/products/${productId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(handleResponse);
};

// --- Order Services ---

/**
 * Fetches the full list of all orders.
 */
export const getOrderList = () => {
  return fetch(`${API_BASE_URL}/api/order-list`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  }).then(handleResponse);
};

export const getMostPopularProducts = () => {
  return fetch(`${API_BASE_URL}/api/statistics/most-popular-products`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  }).then(handleResponse);
};

export const getMontlyRevenue = () => {
  return fetch(`${API_BASE_URL}/api/statistics/montly-revenue`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  }).then(handleResponse);
};

export const getPopularCategory = () => {
  return fetch(`${API_BASE_URL}/api/statistics/popular-category`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  }).then(handleResponse);
};
