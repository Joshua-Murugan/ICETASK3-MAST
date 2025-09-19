// main.ts — TypeScript version
document.addEventListener("DOMContentLoaded", () => {
  const $ = <T extends HTMLElement>(id: string): T => {
    const el = document.getElementById(id);
    if (!el) throw new Error(`#${id} not found in DOM`);
    return el as T;
  };

  const screen1 = $("screen1");
  const screen2 = $("screen2");
  const ageInput = $("ageInput") as HTMLInputElement;
  const submitAge = $("submitAge") as HTMLButtonElement;
  const ageMessage = $("ageMessage");
  const movieInput = $("movieInput") as HTMLInputElement;
  const showMovie = $("showMovie") as HTMLButtonElement;
  const movieMessage = $("movieMessage");
  const backToAge = $("backToAge") as HTMLButtonElement;

  const movies = ["Inception", "Interstellar", "The Matrix", "The Dark Knight", "Avatar"];

  const setMessage = (el: HTMLElement, text: string, kind: "error" | "info" | "success" | "clear" = "error") => {
    el.textContent = text;
    el.className = "message " + (kind === "clear" ? "" : kind);
  };

  // small reusable validator
  function validateIntegerInRange(value: string, min: number, max: number) {
    const trimmed = value.trim();
    if (!trimmed) return { ok: false, reason: "Please enter a value." };
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return { ok: false, reason: "Please enter a valid number." };
    if (!Number.isInteger(n)) return { ok: false, reason: "Please enter a whole number." };
    if (n < min || n > max) return { ok: false, reason: `Please enter a number between ${min} and ${max}.` };
    return { ok: true, num: n };
  }

  // start state
  screen2.classList.add("hidden");
  setMessage(ageMessage, "", "clear");
  setMessage(movieMessage, "", "clear");

  function handleAge() {
    const res = validateIntegerInRange(ageInput.value, 1, 120);
    if (!res.ok) { setMessage(ageMessage, res.reason!, "error"); ageInput.focus(); return; }
    const age = res.num!;
    if (age < 18) {
      setMessage(ageMessage, "You are not allowed.", "error");
      return;
    }
    if (age < 21) {
      setMessage(ageMessage, "You are old enough, but not allowed to pick movies yet.", "info");
      return;
    }
    // age >= 21 -> go to next screen
    setMessage(ageMessage, "", "clear");
    screen1.classList.add("hidden");
    screen2.classList.remove("hidden");
    movieInput.focus();
  }

  function handleMovie() {
    const res = validateIntegerInRange(movieInput.value, 1, 5);
    if (!res.ok) { setMessage(movieMessage, res.reason!, "error"); movieInput.focus(); return; }
    const choice = res.num!;
    const movie = movies[choice - 1] ?? "Unknown";
    setMessage(movieMessage, `You chose: ${choice} — ${movie}`, "success");
  }

  // events
  submitAge.addEventListener("click", handleAge);
  ageInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); handleAge(); } });

  showMovie.addEventListener("click", handleMovie);
  movieInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); handleMovie(); } });

  backToAge.addEventListener("click", () => {
    screen2.classList.add("hidden");
    screen1.classList.remove("hidden");
    ageInput.focus();
  });
});
