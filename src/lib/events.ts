// Window events that let separate parts of the page talk to each other
// without sharing state: the terminal, dock and command palette all fire these.
export const OPEN_PROJECT_EVENT = "rp:open-project"; // detail: project id
export const FOCUS_TERMINAL_EVENT = "rp:focus-terminal"; // opens the shell drawer
export const CLOSE_TERMINAL_EVENT = "rp:close-terminal";
export const MATRIX_EVENT = "rp:matrix";
export const OPEN_PALETTE_EVENT = "rp:open-palette";
export const PLAY_MUSIC_EVENT = "rp:play-music";
export const REQUEST_RESUME_EVENT = "rp:request-resume";

export function requestResume() {
  window.dispatchEvent(new Event(REQUEST_RESUME_EVENT));
}

export function openProject(id: string) {
  document.getElementById("projects")?.scrollIntoView({ block: "start" });
  setTimeout(() => window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: id })), 350);
}

export function scrollToSection(id: string) {
  if (id === "top") window.scrollTo({ top: 0 });
  else document.getElementById(id)?.scrollIntoView({ block: "start" });
}
