export const THEME_STORAGE_KEY = "heroui-theme";

export const themeInitScript = `(function () {
  try {
    var stored = localStorage.getItem("${THEME_STORAGE_KEY}");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored === "dark" || ((stored === null || stored === "system") && prefersDark) ? "dark" : "light";
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#060606" : "#f5f5f5");
    }
  } catch {}
})();`;
