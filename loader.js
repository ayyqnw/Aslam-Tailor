(() => {
  const injectStyle = () => {
    if (document.getElementById("at-loader-css")) return;
    const st = document.createElement("style");
    st.id = "at-loader-css";
    st.textContent =
      `#loader{position:fixed;inset:0;z-index:99999;display:grid;place-content:center;justify-items:center;gap:18px;background:#f6f4ef;color:#252621;font:400 17px "Playfair Display",Georgia,serif;opacity:1;transform:translateY(0);transition:transform .5s cubic-bezier(.22,1,.36,1) !important;will-change:transform}` +
      `#loader.from-bottom{transform:translateY(100%)}` +
      `#loader.in{transform:translateY(0) !important}` +
      `#loader.out{transform:translateY(100%) !important;pointer-events:none}` +
      `#loader .ld-mark{display:grid;place-items:center;width:64px;height:64px;border:1.5px solid #50634b;background:#fffefa;color:#50634b;font:400 34px/1 "Playfair Display",Georgia,serif;animation:atPulse 1.1s ease-in-out infinite alternate !important}` +
      `#loader .ld-sub{font:500 10px/1 "DM Sans",Arial,sans-serif;letter-spacing:2.4px;text-transform:uppercase;color:#77766f;margin-top:-8px}` +
      `#loader i{display:block;width:150px;height:2px;background:#dedbd3;overflow:hidden}` +
      `#loader i::after{content:"";display:block;height:100%;background:#50634b;transform-origin:left;animation:atBar .55s ease-out forwards !important}` +
      `#loader.leaving i::after{animation:atBarPart .36s ease-out forwards !important}` +
      `#loader.arriving i::after{animation:atBarEnd .2s ease-out forwards !important}` +
      `#loader span{font:500 13px/1.2 "DM Sans",Arial,sans-serif;color:#595952}` +
      `@keyframes atPulse{from{transform:translateY(0);border-color:#50634b}to{transform:translateY(-5px);border-color:#b36748;color:#364636}}` +
      `@keyframes atBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}` +
      `@keyframes atBarPart{from{transform:scaleX(0)}to{transform:scaleX(.62)}}` +
      `@keyframes atBarEnd{from{transform:scaleX(.62)}to{transform:scaleX(1)}}`;
    document.head.appendChild(st);
  };

  const makeBox = (label, extraClass) => {
    injectStyle();
    const old = document.getElementById("loader");
    if (old) old.remove();
    const box = document.createElement("div");
    box.id = "loader";
    if (extraClass) box.className = extraClass;
    box.setAttribute("aria-hidden", "true");
    box.innerHTML =
      `<div class="ld-mark">A</div>` +
      `<div class="ld-sub">Aslam Tailoring</div>` +
      `<i></i>` +
      `<span>${label}</span>`;
    document.documentElement.appendChild(box);
    return box;
  };

  const pageLabel = (href) => {
    const clean = href.split(/[?#]/)[0].split("/").pop().toLowerCase().replace(/\.html$/, "");
    if (!clean || clean === "index") return "Going home...";
    if (clean === "products") return "Opening products...";
    if (clean === "zainjee") return "Opening Zainjee...";
    if (clean === "admani-man") return "Opening Admani Man...";
    if (clean === "grace") return "Opening Grace...";
    if (clean === "super-dynasty") return "Opening Super Dynasty...";
    if (clean === "ib") return "Opening I.B...";
    if (clean === "services") return "Opening services & rates...";
    if (clean === "gallery") return "Opening gallery...";
    if (clean === "about") return "Opening our story...";
    if (clean === "contact") return "Opening contact...";
    return "Opening page...";
  };

  const isReload = (() => {
    try {
      const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      if (nav) return nav.type === "reload";
      return !!(performance.navigation && performance.navigation.type === 1);
    } catch (e) {
      return false;
    }
  })();

  let isFirstVisit = false;
  let fromNav = "";
  try {
    fromNav = sessionStorage.getItem("aslam-nav") || "";
    sessionStorage.removeItem("aslam-nav");
    if (!sessionStorage.getItem("aslam-loaded")) {
      isFirstVisit = true;
      sessionStorage.setItem("aslam-loaded", "1");
    }
  } catch (e) {}

  if (isFirstVisit || fromNav || isReload) {
    const label = fromNav || (isReload ? "Reloading..." : "Welcome to Aslam Tailor...");
    const box = makeBox(label, fromNav ? "arriving" : "");
    const start = Date.now();
    const minWait = fromNav ? 180 : isReload ? 360 : 520;
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      setTimeout(() => {
        box.classList.add("out");
        setTimeout(() => box.remove(), 540);
      }, Math.max(0, minWait - (Date.now() - start)));
    };
    if (fromNav) {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hide, { once: true });
      else hide();
    } else {
      addEventListener("load", hide, { once: true });
    }
    setTimeout(hide, 2400);
  }

  let leaving = false;
  document.addEventListener("click", (e) => {
    if (leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const raw = a.getAttribute("href") || "";
    if (!raw || raw.startsWith("#") || /^(mailto:|tel:|javascript:|data:)/i.test(raw)) return;
    let url;
    try { url = new URL(raw, location.href); } catch (err) { return; }
    if (url.origin !== location.origin) return;
    const samePath = url.pathname.replace(/\/index(\.html)?$/, "/").replace(/\.html$/, "") ===
      location.pathname.replace(/\/index(\.html)?$/, "/").replace(/\.html$/, "");
    if (samePath && url.search === location.search) return;

    e.preventDefault();
    leaving = true;
    const lbl = pageLabel(raw);
    try { sessionStorage.setItem("aslam-nav", lbl); } catch (err) {}
    const box = makeBox(lbl, "from-bottom leaving");
    void box.offsetWidth;
    requestAnimationFrame(() => box.classList.add("in"));
    setTimeout(() => { location.href = url.href; }, 340);
  });

  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      leaving = false;
      const old = document.getElementById("loader");
      if (old) old.remove();
    }
  });
})();
