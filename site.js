// Fills in the latest version and checksum from GitHub, and plays the notification demo.
// The page works without this script: the download link always points at the latest release.
(function () {
  "use strict";

  var RELEASES = "https://api.github.com/repos/Zach812/seemless-releases/releases/latest";

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  // ---------- latest release ----------
  fetch(RELEASES, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (release) {
      var version = String(release.tag_name || "").replace(/^v/, "");
      var setup = (release.assets || []).filter(function (a) { return a.name === "Seemless-Setup.exe"; })[0];
      if (!version || !setup) return;
      var mb = (setup.size / 1048576).toFixed(1);
      setText("release-meta", "Version " + version + " · " + mb + " MB · Free");
      setText("footer-version", "Seemless " + version);
      // GitHub publishes each file's SHA-256 as "sha256:<hex>"
      if (typeof setup.digest === "string" && setup.digest.indexOf("sha256:") === 0) {
        var hash = document.getElementById("faq-hash");
        if (hash) {
          hash.textContent = ". The current one is ";
          var code = document.createElement("code");
          code.textContent = setup.digest.slice(7).toUpperCase();
          hash.appendChild(code);
        }
      }
    })
    .catch(function () { /* rate-limited or offline: keep the defaults */ });

  // ---------- notification demo ----------
  var toast = document.getElementById("demo-toast");
  if (!toast) return;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var steps = [
    ["AirPods Max · 90–99%", "Connected"],
    ["AirPods Max · 90–99%", "Paused"],
    ["AirPods Max · 90–99%", "Resumed"],
    ["AirPods Max", "Moved to another device"]
  ];
  var i = 0;

  function show() {
    setText("demo-title", steps[i][0]);
    setText("demo-text", steps[i][1]);
    if (still) return;
    toast.classList.remove("hide");
    void toast.offsetWidth;           // restart the animation
    toast.classList.add("show");
    setTimeout(function () {
      toast.classList.remove("show");
      toast.classList.add("hide");
    }, 2500);
  }

  show();
  setInterval(function () {
    i = (i + 1) % steps.length;
    show();
  }, still ? 3000 : 3400);
})();
