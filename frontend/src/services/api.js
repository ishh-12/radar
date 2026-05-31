const BASE_URL = import.meta.env.VITE_API_URL || "";
const API_URL = BASE_URL
  ? BASE_URL.endsWith("/api")
    ? BASE_URL
    : `${BASE_URL}/api`
  : "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.message || "Request failed");
  }

  return body;
}

export const eventApi = {
  async getEvents(filters = {}) {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, value);
      }
    });

    const query = params.toString();
    const result = await request(`/events${query ? `?${query}` : ""}`);
    return result;
  },

  async createEvent(event) {
    const result = await request("/events", {
      method: "POST",
      body: JSON.stringify(event),
    });
    return result.data;
  },

  async deleteEvent(id) {
    return request(`/events/${id}`, {
      method: "DELETE",
    });
  },

  async getSummary() {
    const result = await request("/analytics/summary");
    return result.data;
  },
};