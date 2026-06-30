import axios from "axios";

export async function improveResume(text) {
  try {
    const response = await axios.post(
      "http://localhost:5000/improve",
      { text }
    );

    return response.data.generated_text;
  } catch (error) {
    console.error(error);
    return (
      "Error: " +
      (error.response?.data?.error || error.message)
    );
  }
}