// Paste your AdSense details here after approval. Used by all tool pages.
window.ADS = { publisher: "", slot: "" };
// Google Analytics (visitor counting).
window.GA_ID = "G-MEBXZDPR69";
(function () {
  if (!window.GA_ID) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + window.GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", window.GA_ID);
})();
