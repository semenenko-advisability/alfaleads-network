import axios from "axios";

export const fetchCountries = async () => {
  const url = process.env.NEXT_PUBLIC_AFFISE_URL;
  const token = process.env.NEXT_PUBLIC_AFFISE_API_KEY;

  const response = await axios.get(`${url}/api/alfaleads/countries`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  console.log(response.data);
  return response.data;
};
