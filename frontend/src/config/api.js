const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

if (!configuredApiBaseUrl) {
  throw new Error("VITE_API_BASE_URL must be configured for this build");
}

let parsedApiBaseUrl;

try {
  parsedApiBaseUrl = new URL(configuredApiBaseUrl);
} catch {
  throw new Error("VITE_API_BASE_URL must be a valid absolute URL");
}

if (!["http:", "https:"].includes(parsedApiBaseUrl.protocol)) {
  throw new Error("VITE_API_BASE_URL must use HTTP or HTTPS");
}

if (
  parsedApiBaseUrl.username ||
  parsedApiBaseUrl.password ||
  parsedApiBaseUrl.search ||
  parsedApiBaseUrl.hash
) {
  throw new Error("VITE_API_BASE_URL must not contain credentials or query data");
}

const normalizedPath = parsedApiBaseUrl.pathname
  .replace(/\/{2,}/g, "/")
  .replace(/\/+$/, "");

if (!normalizedPath.endsWith("/api")) {
  throw new Error("VITE_API_BASE_URL must include the /api prefix");
}

const hostname = parsedApiBaseUrl.hostname.toLowerCase();
const isLoopbackHost =
  hostname === "localhost" ||
  hostname.endsWith(".localhost") ||
  hostname === "[::1]" ||
  /^127(?:\.\d{1,3}){3}$/.test(hostname);

if (import.meta.env.PROD && isLoopbackHost) {
  throw new Error("VITE_API_BASE_URL must not use a loopback host in production");
}

export const API_BASE_URL = `${parsedApiBaseUrl.origin}${normalizedPath}`;
