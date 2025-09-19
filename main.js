// main.js — compiled JS (drop this into the same folder and index.html will work)
document.addEventListener("DOMContentLoaded", function () {
    var $ = function (id) {
        var el = document.getElementById(id);
        if (!el)
            throw new Error("#" + id + " not found in DOM");
        return el;
    };
    var screen1 = $("screen1");
    var screen2 = $("screen2");
    var ageInput = $("ageInput");
    var submitAge = $("submitAge");
    var ageMessage = $("ageMessage");
    var movieInput = $("movieInput");
    var showMovie = $("showMovie");
    var movieMessage = $("movieMessage");
    var backToAge = $("backToAge");
    var movies = ["Inception", "Interstellar", "Matrix", "The Matrix", "The Dark Knight", "Avatar"];
    // NOTE: the above accidentally contained "Matrix" twice in older drafts; final array used in TypeScript is:
    movies = ["Inception", "Interstellar", "The Matrix", "The Dark Knight", "Avatar"];
    var setMessage = function (el, text, kind) {
        if (kind === void 0) { kind = "error"; }
        el.textContent = text;
        el.className = "message " + (kind === "clear" ? "" : kind);
    };
    function validateIntegerInRange(value, min, max) {
        var trimmed = value.trim();
        if (!trimmed)
            return { ok: false, reason: "Please enter a value." };
        var n = Number(trimmed);
        if (!Number.isFinite(n))
            return { ok: false, reason: "Please enter a valid number." };
        if (!Number.isInteger(n))
            return { ok: false, reason: "Please enter a whole number." };
        if (n < min || n > max)
            return { ok: false, reason: "Please enter a number between " + min + " and " + max + "." };
        return { ok: true, num: n };
    }
    // start state
    screen2.classList.add("hidden");
    setMessage(ageMessage, "", "clear");
    setMessage(movieMessage, "", "clear");
    function handleAge() {
        var res = validateIntegerInRange(ageInput.value, 1, 120);
        if (!res.ok) {
            setMessage(ageMessage, res.reason, "error");
            ageInput.focus();
            return;
        }
        var age = res.num;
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
        var res = validateIntegerInRange(movieInput.value, 1, 5);
        if (!res.ok) {
            setMessage(movieMessage, res.reason, "error");
            movieInput.focus();
            return;
        }
        var choice = res.num;
        var movie = movies[choice - 1] || "Unknown";
        setMessage(movieMessage, "You chose: " + choice + " — " + movie, "success");
    }
    // events
    submitAge.addEventListener("click", handleAge);
    ageInput.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); handleAge(); } });
    showMovie.addEventListener("click", handleMovie);
    movieInput.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); handleMovie(); } });
    backToAge.addEventListener("click", function () {
        screen2.classList.add("hidden");
        screen1.classList.remove("hidden");
        ageInput.focus();
    });
});
