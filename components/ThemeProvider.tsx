// Inline script to prevent FOUC - runs before React hydration
export function ThemeScript() {
  const script = `
    (function() {
      var lightModePref = window.matchMedia("(prefers-color-scheme: light)");
      function getUserPref() {
        var storedTheme = typeof localStorage !== "undefined" && localStorage.getItem("theme");
        return storedTheme || (lightModePref.matches ? "light" : "dark");
      }
      function setTheme(newTheme) {
        if (newTheme !== "light" && newTheme !== "dark") return;
        var root = document.documentElement;
        if (newTheme === root.getAttribute("data-theme")) return;
        root.setAttribute("data-theme", newTheme);
        if (typeof localStorage !== "undefined") {
          localStorage.setItem("theme", newTheme);
        }
      }
      setTheme(getUserPref());
      document.addEventListener("theme-change", function(e) {
        setTheme(e.detail.theme);
      });
      lightModePref.addEventListener("change", function(e) {
        setTheme(e.matches ? "light" : "dark");
      });
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
