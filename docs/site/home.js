(() => {
  const isEn = document.documentElement.lang === "en";
  const url = new URL(window.location.href);

  if (!isEn && url.searchParams.get("lang") === "en") {
    const anchors = {
      "#indir": "#download",
      "#haxora-nedir": "#about",
      "#ozellikler": "#features",
      "#kurulum": "#install",
      "#sss": "#faq",
      "#surum": "#release",
    };
    url.pathname = url.pathname.replace(/(?:index\.html)?$/, "en/");
    url.searchParams.delete("lang");
    url.hash = anchors[url.hash] || "";
    window.location.replace(url.href);
    return;
  }

  const themeBtn = document.querySelector("[data-theme-toggle]");
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (!themeBtn) return;
    themeBtn.textContent = theme === "dark"
      ? (isEn ? "Light theme" : "Açık tema")
      : (isEn ? "Dark theme" : "Koyu tema");
  };

  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.hidden = false;
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("haxora-site-theme", next); } catch {}
    });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const original = btn.textContent;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.getAttribute("data-copy"));
        btn.textContent = isEn ? "Copied" : "Kopyalandı";
        setTimeout(() => { btn.textContent = original; }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(btn.previousElementSibling);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
  });

  fetch("https://api.github.com/repos/nycr0x/Haxora-haxball-client/releases/latest")
    .then((response) => (response.ok ? response.json() : null))
    .then((release) => {
      const tag = release && release.tag_name;
      if (!/^v?\d+\.\d+\.\d+$/.test(tag || "")) return;

      document.querySelectorAll("[data-release-version]").forEach((el) => {
        el.textContent = tag.replace(/^v/, "");
      });
      document.querySelectorAll("[data-release-link]").forEach((el) => {
        el.href = "https://github.com/nycr0x/Haxora-haxball-client/releases/tag/" + encodeURIComponent(tag);
      });

      if (!Array.isArray(release.assets)) return;
      document.querySelectorAll("[data-asset-size]").forEach((el) => {
        const asset = release.assets.find((item) => item.name === el.dataset.assetSize);
        if (asset && typeof asset.size === "number") {
          el.textContent = Math.round(asset.size / 1048576) + " MB";
        }
      });
    })
    .catch(() => {});
})();
