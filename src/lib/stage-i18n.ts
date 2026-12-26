// Read once, before any demo module initializes its sample data, timers or portals.
// Changing the host language navigates the iframe to the matching URL.
export const stageEnglish = new URLSearchParams(location.search).get("lang") === "en";
export const stageLocale = stageEnglish ? "en-US" : "zh-CN";

export function enableStageEn(_root: HTMLElement) {
  document.documentElement.lang = stageEnglish ? "en" : "zh-CN";
}
