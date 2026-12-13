/* Queen G Invest — interactions légères, sans dépendance. */
(function () {
  "use strict";

  var doc = document;
  var head = doc.getElementById("head");
  var burger = doc.querySelector(".burger");
  var nav = doc.getElementById("nav");
  var mq = window.matchMedia("(max-width: 980px)");

  /* ---- en-tête compact au défilement ---- */
  if (head) {
    var onScroll = function () {
      head.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- menu mobile ---- */
  function setMenu(open, restoreFocus) {
    if (!nav || !burger) return;
    nav.classList.toggle("is-open", open);
    if (head) head.classList.toggle("is-menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    doc.body.style.overflow = open ? "hidden" : "";
    nav.setAttribute("aria-hidden", (!open && mq.matches) ? "true" : "false");
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    } else if (restoreFocus) {
      burger.focus({ preventScroll: true });
    }
  }

  if (burger && nav) {
    nav.setAttribute("aria-hidden", mq.matches ? "true" : "false");
    burger.addEventListener("click", function (event) {
      event.preventDefault();
      setMenu(burger.getAttribute("aria-expanded") !== "true", false);
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false, true);
      }
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false, false);
    });
    var onChange = function () {
      if (!mq.matches) setMenu(false, false);
      nav.setAttribute("aria-hidden", (!mq.matches || nav.classList.contains("is-open")) ? "false" : "true");
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
  }

  /* ---- formulaire de contact : validation puis courriel prérempli ---- */
  var form = doc.getElementById("contact-form");
  if (form) {
    var status = doc.getElementById("form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var required = ["name", "email", "subject", "message"];
      var invalid = null;
      required.forEach(function (name) {
        var field = form.elements[name];
        if (!field) return;
        if (!field.value.trim()) {
          invalid = invalid || field;
          field.setAttribute("aria-invalid", "true");
        } else {
          field.removeAttribute("aria-invalid");
        }
      });
      var email = form.elements.email;
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value)) {
        invalid = invalid || email;
        email.setAttribute("aria-invalid", "true");
      }
      var consent = form.elements.consent;
      if (consent && !consent.checked) {
        invalid = invalid || consent;
      }

      if (invalid) {
        if (status) {
          status.textContent = form.dataset.lang === "fr"
            ? "Merci de compléter les champs obligatoires."
            : "Please complete the required fields.";
          status.classList.add("is-error");
        }
        invalid.focus();
        return;
      }

      var to = form.dataset.email || "contact@queenginvest.com";
      var name = form.elements.name.value.trim();
      var lines = [
        form.elements.message.value.trim(),
        "",
        "—",
        name,
        form.elements.company.value.trim(),
        email.value.trim(),
        form.elements.phone.value.trim()
      ].filter(function (line, index) { return index < 2 || line; });

      var subject = "[Site] " + form.elements.subject.value + " — " + name;
      var href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      if (status) {
        status.textContent = form.dataset.lang === "fr"
          ? "Votre message est prêt. Votre logiciel de messagerie va s’ouvrir."
          : "Your message is ready. Your email client will now open.";
        status.classList.remove("is-error");
      }
      window.location.href = href;
    });
  }
})();
