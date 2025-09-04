export const API_CONFIG = {
  development: {
    baseUrl: "http://localhost:3000/api",
  },
  production: {
    baseUrl: "https://api.example.com",
  },
};

export const ENV =
  window.location.hostname === "localhost" ? "development" : "production";
