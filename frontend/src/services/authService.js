import { apiRequest } from "../navigation/apiClient";

export function login(credentials) {
  return apiRequest("/login", {
    method: "POST",
    body: credentials,
    token: null,
  });
}

export function getUserInfo() {
  return apiRequest("/userInfo");
}
