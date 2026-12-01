/* Light/dark switch. With no saved choice the page follows the system setting (pure CSS).
   Clicking flips the theme you see; a choice that matches the system is not saved, so the page
   goes back to following the system. Loaded in <head> so a saved theme applies before first paint. */
(function () {
  var root = document.documentElement, KEY = "theme";
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }
  function system() { return mq.matches ? "dark" : "light"; }
  function current() { return root.getAttribute("data-theme") || system(); }
  function label() {
    var b = document.querySelector(".theme-toggle");
    if (b) b.setAttribute("aria-label", current() === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  function apply(v) {
    if (v) root.setAttribute("data-theme", v); else root.removeAttribute("data-theme");
    label();
  }

  var saved = load();
  if (saved === "light" || saved === "dark") apply(saved);
  root.classList.add("js");

  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".theme-toggle")) return;
    var next = current() === "dark" ? "light" : "dark";
    var v = next === system() ? null : next;
    save(v);
    apply(v);
  });
  document.addEventListener("DOMContentLoaded", label);
  if (mq.addEventListener) mq.addEventListener("change", label);
})();
