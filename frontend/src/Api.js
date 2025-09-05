export const BASE_URL = "http://localhost:8000"; // Your FastAPI backend URL

export async function getProjects(skill) {
  let url = `${BASE_URL}/projects`;
  if (skill) {
    url += `?skill=${encodeURIComponent(skill)}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }
  return response.json();
}

export async function getProfile() {
  const response = await fetch(`${BASE_URL}/profile`);
  if (!response.ok) {
    throw new Error("Failed to fetch profile");
  }
  return response.json();
}
