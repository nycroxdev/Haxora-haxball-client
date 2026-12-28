(() => {
  const root = document.documentElement;
  const isEn = root.lang === "en";
  const url = new URL(location.href);

  // Eski ?lang=en bağlantıları /en/ adresine gider.
  if (!isEn && url.searchParams.get("lang") === "en") {
    const anchors = { "#indir": "#download", "#haxora-nedir": "#about", "#ozellikler": "#features", "#kurulum": "#install", "#sss": "#faq", "#surum": "#release" };
    url.pathname = url.pathname.replace(/(?:index\.html)?$/, "en/");
    url.searchParams.delete("lang");
    url.hash = anchors[url.hash] || "";
    location.replace(url.href);
    return;
  }

  const themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    const label = () => {
      const text = root.dataset.theme === "dark" ? (isEn ? "Light theme" : "Açık tema") : (isEn ? "Dark theme" : "Koyu tema");
      themeBtn.setAttribute("aria-label", text);
      themeBtn.title = text;
    };
    themeBtn.hidden = false;
    label();
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      label();
      try { localStorage.setItem("haxora-site-theme", root.dataset.theme); } catch {}
    });
  }

  // Bir bağlantı kapalı bir soruya gidiyorsa soruyu aç.
  const openTarget = () => {
    const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === "DETAILS") el.open = true;
  };
  openTarget();
  addEventListener("hashchange", openTarget);

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const original = btn.textContent;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = isEn ? "Copied" : "Kopyalandı";
        setTimeout(() => { btn.textContent = original; }, 1800);
      } catch {
        getSelection().selectAllChildren(btn.previousElementSibling);
      }
    });
  });

  // Sürüm numarası ve dosya boyutu GitHub'daki son sürümden; ulaşılamazsa sayfadaki değer kalır.
  if (!document.querySelector("[data-release-version],[data-asset-size]")) return;
  fetch("https://api.github.com/repos/nycroxdev/Haxora-haxball-client/releases/latest")
    .then((r) => (r.ok ? r.json() : null))
    .then((release) => {
      if (!release || !/^v?\d+\.\d+\.\d+$/.test(release.tag_name || "")) return;
      document.querySelectorAll("[data-release-version]").forEach((el) => { el.textContent = release.tag_name.replace(/^v/, ""); });
      document.querySelectorAll("[data-asset-size]").forEach((el) => {
        const asset = (release.assets || []).find((a) => a.name === el.dataset.assetSize);
        if (asset && asset.size > 0) el.textContent = Math.round(asset.size / 1048576) + " MB";
      });
    })
    .catch(() => {});
})();
