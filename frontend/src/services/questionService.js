import { apiRequest } from "../navigation/apiClient";

export function getQuestions(tags = []) {
  const normalizedTags = Array.isArray(tags)
    ? tags
    : String(tags || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

  return apiRequest("/getQuestions", {
    query: normalizedTags.length
      ? {
          tags: normalizedTags.join(","),
        }
      : undefined,
  });
}

export function createQuestion(payload) {
  return apiRequest("/createQuestion", {
    method: "POST",
    body: payload,
  });
}

export function getQuestionDetails(questionId) {
  return apiRequest("/getQuestionAnswer", {
    query: { questionId },
  });
}
