/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

export const extractServerError = (error: unknown): string | null => {
  // Axios error with response
  if (axios.isAxiosError(error) && error.response) {
    const data = error.response.data as any;
    if (data?.errorData?.error) return data.errorData.error;
    if (data?.error) return data.error;
    if (data?.details?.error) return data.details.error;
  }

  // Fallback: plain object with nested shape
  if (
    typeof error === "object" &&
    error !== null &&
    (error as any).errorData?.error
  ) {
    return (error as any).errorData.error;
  }

  return null;
};
