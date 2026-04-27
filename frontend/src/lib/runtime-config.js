function readRuntimeConfig() {
  if (typeof window === "undefined") {
    return {};
  }

  return window.__CLINIC_SITE_CONFIG__ || {};
}

export function getApiBaseUrl() {
  const runtimeConfig = readRuntimeConfig();

  if (
    runtimeConfig.API_URL &&
    !runtimeConfig.API_URL.includes("SEU-BACKEND.onrender.com")
  ) {
    return runtimeConfig.API_URL.replace(/\/$/, "");
  }

  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/$/, "");
  }

  return "http://127.0.0.1:4000/api";
}
