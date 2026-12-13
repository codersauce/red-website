// The Worker landing page and the React guides set the same theme before paint.
export const themeScript = `(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  let theme;
  try { theme = localStorage.getItem("red-color-theme"); } catch {}
  if (theme !== "light" && theme !== "dark") theme = system.matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();`;
