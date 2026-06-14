const BASE_URL = "http://127.0.0.1:5000/api";

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}

export async function fetchTasks(status = "All") {
  const query = status !== "All" ? `?status=${encodeURIComponent(status)}` : "";
  const response = await fetch(`${BASE_URL}/tasks${query}`);
  return handleResponse(response);
}

export async function createTask(taskData) {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  return handleResponse(response);
}

export async function updateTask(id, taskData) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  return handleResponse(response);
}

export async function deleteTask(id) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
