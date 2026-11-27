(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (!toggle || !nav) return;

  var mq = window.matchMedia("(max-width: 980px)");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("nav-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  function sync() {
    if (!mq.matches) setOpen(false);
  }

  if (mq.addEventListener) mq.addEventListener("change", sync);
  else mq.addListener(sync);

  var dock = document.querySelector(".wa-dock");
  var heroActions = document.querySelector(".hero-actions");
  if (dock && heroActions && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        dock.classList.toggle("is-hidden", entry.isIntersecting);
      });
    }, { threshold: 0.15 });
    observer.observe(heroActions);
  }
})();
