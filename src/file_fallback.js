(function () {
  if (window.location.protocol !== "file:") {
    return;
  }
  const main = document.querySelector("main");
  if (!main) {
    return;
  }
  const warning = document.createElement("div");
  warning.className = "message message--warning";
  warning.innerHTML = "<span aria-hidden=\"true\">!</span><span><strong>Local module mode needed:</strong> this browser blocks JavaScript modules opened directly with file://. Run <code>python3 -m http.server 8000</code> in this folder and open the localhost address. The app still makes no network requests.</span>";
  main.prepend(warning);
})();
