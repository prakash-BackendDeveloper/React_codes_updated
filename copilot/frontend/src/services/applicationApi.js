const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    searchParams.append(key, String(value));
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

function normalizeDate(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
}

function normalizeApplication(application) {
  if (!application) return application;

  const normalized = { ...application };

  if (normalized._id && !normalized.id) {
    normalized.id = normalized._id;
  }

  delete normalized._id;
  delete normalized.__v;

  if (normalized.appliedDate) {
    normalized.appliedDate = normalizeDate(normalized.appliedDate);
  }

  return normalized;
}

async function request(endpoint, method = "GET", body) {
  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body && method !== "GET") {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    const rawText = await response.text();
    let payload = null;

    if (rawText) {
      try {
        payload = JSON.parse(rawText);
      } catch {
        payload = rawText;
      }
    }

    if (!response.ok) {
      throw new Error(
        payload?.message || `Request failed with status ${response.status}`,
      );
    }

    return payload || {};
  } catch (error) {
    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw new Error(
        "The server is unavailable right now. Please try again in a moment.",
      );
    }

    throw error;
  }
}

export async function getApplications(params = {}) {
  const response = await request(`/applications${buildQueryString(params)}`);
  const applications = Array.isArray(response?.data) ? response.data : [];
  return applications.map(normalizeApplication);
}

export async function getApplicationById(id) {
  const response = await request(`/applications/${id}`);
  return normalizeApplication(response?.data);
}

export async function createApplication(applicationData) {
  const response = await request("/applications", "POST", applicationData);
  return normalizeApplication(response?.data);
}

export async function updateApplication(id, applicationData) {
  const response = await request(`/applications/${id}`, "PUT", applicationData);
  return normalizeApplication(response?.data);
}

export async function deleteApplication(id) {
  const response = await request(`/applications/${id}`, "DELETE");
  return response;
}

export async function getDashboardStats() {
  const response = await request("/applications/dashboard");
  return response?.data || {};
}

export async function updateApplicationStatus(id, status) {
  const response = await request(`/applications/${id}/status`, "PATCH", {
    status,
  });
  return normalizeApplication(response?.data);
}
