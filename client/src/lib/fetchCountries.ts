import axios from "axios";

export const fetchCountries = async () => {
  const url = process.env.AFFISE_URL;
  const token = process.env.AFFISE_TOKEN;

  if (!url || !token) {
    console.warn("AFFISE credentials are not set in environment variables");
    return [];
  }

  try {
    const response = await axios.get(`${url}/api/alfaleads/countries`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch countries:", error);
    return [];
  }
};
