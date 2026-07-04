import { apiRequest } from "../navigation/apiClient";

export function createAnswer(payload) {
  return apiRequest("/answer", {
    method: "POST",
    body: payload,
  });
}

export function voteOnAnswer(targetId, value) {
  return apiRequest("/vote", {
    method: "POST",
    body: {
      targetType: "answer",
      targetId,
      value,
    },
  });
}
