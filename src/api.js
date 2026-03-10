const API_URL = "/api"; // Vercel routes /api/* to backend

export const bookConsultation = async (data) => {
  const res = await fetch(`${API_URL}/consultation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};