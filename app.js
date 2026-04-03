(function () {
  const nav = document.getElementById("main-nav");
  const toggle = document.getElementById("nav-toggle");
  const trigger = document.getElementById("services-trigger");
  const panel = document.getElementById("services-panel");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 960px)").matches) {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
        }
      });
    });
  }

  function closeServices() {
    if (trigger && panel) {
      trigger.setAttribute("aria-expanded", "false");
      panel.classList.remove("is-open");
    }
  }

  if (trigger && panel) {
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!open));
      panel.classList.toggle("is-open", !open);
    });

    document.addEventListener("click", function (e) {
      if (!trigger.contains(e.target) && !panel.contains(e.target)) {
        closeServices();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeServices();
    });
  }

  var mq = window.matchMedia("(max-width: 960px)");
  function syncMobileDropdown() {
    if (!trigger || !panel) return;
    if (!mq.matches) {
      panel.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  }
  mq.addEventListener("change", syncMobileDropdown);

  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) {
      obs.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
