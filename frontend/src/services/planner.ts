import axios from "axios";

const API = "http://127.0.0.1:8000";

export async function generatePlan(
  location: string,
  days: number,
  budget: string
) {
  const response = await axios.post(`${API}/planner`, {
    location,
    days,
    budget,
  });

  return response.data.plan;
}