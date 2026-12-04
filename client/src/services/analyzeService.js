
const API_URL = "http://localhost:5000/api/analyze";

export const analyzeResume = async (resume, jobDescription) => {
  const formData = new FormData();

  formData.append("resume", resume);
  formData.append("jobDescription", jobDescription);

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Resume analysis failed");
  }

  return await response.json();
};
