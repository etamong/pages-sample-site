// Proves the subfolder asset (assets/app.js) is fetched and runs — i.e. nested
// paths survive the GitHub clone → pages deploy pipeline (no folder flattening).
(function () {
  var el = document.getElementById("marker");
  if (!el) return;
  el.textContent = "assets/app.js OK · " + new Date().toISOString();
  el.dataset.ok = "1";
})();
