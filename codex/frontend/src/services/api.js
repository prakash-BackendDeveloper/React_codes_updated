const API_BASE_URL = "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Unable to reach the ExpenseFlow backend. Check that it is running on port 5000.");
    }
    throw error;
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }
  if (!response.ok || result.success === false) {
    throw new Error(result.message || `Request failed (${response.status}).`);
  }
  return result.data;
}

export function getExpenses(params = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && String(value).trim()) {
      query.set(key, value);
    }
  }
  const suffix = query.size ? `?${query.toString()}` : "";
  return request(`/expenses${suffix}`);
}

export function getExpenseById(id) {
  return request(`/expenses/${encodeURIComponent(id)}`);
}

export function createExpense(data) {
  return request("/expenses", { method: "POST", body: JSON.stringify(data) });
}

export function updateExpense(id, data) {
  return request(`/expenses/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(data) });
}

export function deleteExpense(id) {
  return request(`/expenses/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function getCategories() {
  return request("/categories");
}

export function getCategoryById(id) {
  return request(`/categories/${encodeURIComponent(id)}`);
}

export function createCategory(data) {
  return request("/categories", { method: "POST", body: JSON.stringify(data) });
}

export function updateCategory(id, data) {
  return request(`/categories/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(data) });
}

export function deleteCategory(id) {
  return request(`/categories/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export const normalizeExpense = (item) => ({
  ...item,
  id: item._id,
  date: String(item.date).slice(0, 10),
  merchant: item.title,
  method: item.paymentMethod,
});

export const normalizeCategory = (item) => ({
  ...item,
  id: item._id,
  icon: "✦",
  color: "blue",
  budget: 0,
});

export function getDashboardSummary() {
  return request("/dashboard/summary");
}

export function getReportsSummary() {
  return request("/reports/summary");
}
