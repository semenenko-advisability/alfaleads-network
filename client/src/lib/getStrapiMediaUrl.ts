export const getStrapiMediaUrl = (
  path: string | null | undefined
): string | null => {
  if (!path) return null;

  const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL ?? "";

  if (/^https?:\/\//.test(path)) {
    return path;
  }

  if (BASE_URL.endsWith("/") && path.startsWith("/")) {
    return `${BASE_URL}${path.slice(1)}`;
  }

  return `${BASE_URL}${path}`;
};
