import axios from "axios";

export const fetchCountries = async () => {
  const url = process.env.NEXT_PUBLIC_AFFISE_URL;
  const token = process.env.NEXT_PUBLIC_AFFISE_TOKEN;

  if (!url || !token) {
    throw new Error("Missing env variables");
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
