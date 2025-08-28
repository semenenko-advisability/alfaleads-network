import { headers } from "next/headers";
import { cache } from "react";
import crypto from "crypto";

// Generate a cryptographically secure nonce
const generateNonce = (): string => {
  if (typeof window !== "undefined") {
    // Client side - use crypto API
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array));
  } else {
    // Server side - use Node.js crypto
    return crypto.randomBytes(16).toString("base64");
  }
};

// Cache the nonce for the duration of the request
export const getCSPNonce = cache(async (): Promise<string> => {
  try {
    const headersList = await headers();
    const existingNonce = headersList.get("x-csp-nonce");

    if (existingNonce) {
      return existingNonce;
    }
  } catch (error) {
    // headers() might not be available in some contexts
    console.warn("Could not access headers for nonce:", error);
  }

  return generateNonce();
});

// Hook for client components
export const useCSPNonce = (): string => {
  return generateNonce();
};
