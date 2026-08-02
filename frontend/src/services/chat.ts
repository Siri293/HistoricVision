import axios from "axios";

const API = "http://127.0.0.1:8000";

export async function askAI(message: string) {
  const response = await axios.post(`${API}/chat`, {
    message,
  });

  return response.data.reply;
}