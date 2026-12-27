/* SkillTrace — small, dependency-free UI behaviour.
   No CDN, no framework: everything below is plain DOM code. */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (event) {
      if (!document.body.classList.contains("nav-open")) return;
      if (event.target.closest(".sidebar") || event.target.closest("[data-nav-toggle]")) return;
      document.body.classList.remove("nav-open");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") document.body.classList.remove("nav-open");
    });
  }

  /* ---------- Flash messages ---------- */
  function initFlash() {
    document.querySelectorAll(".flash").forEach(function (flash) {
      var close = flash.querySelector("button");
      if (close) {
        close.addEventListener("click", function () { flash.remove(); });
      }
      window.setTimeout(function () {
        flash.style.transition = "opacity 400ms ease, transform 400ms ease";
        flash.style.opacity = "0";
        flash.style.transform = "translateY(-6px)";
        window.setTimeout(function () { flash.remove(); }, 420);
      }, 9000);
    });
  }

  /* ---------- Live word counts on long-answer boxes ---------- */
  function initCounters() {
    document.querySelectorAll("[data-counter]").forEach(function (area) {
      var target = document.getElementById(area.getAttribute("data-counter"));
      if (!target) return;
      var update = function () {
        var words = area.value.trim().split(/\s+/).filter(Boolean).length;
        target.textContent = words + (words === 1 ? " word" : " words");
        target.classList.toggle("strong", words >= 40);
      };
      area.addEventListener("input", update);
      update();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Confirm destructive actions ---------- */
  function initConfirms() {
    document.querySelectorAll("form[data-confirm]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        if (!window.confirm(form.getAttribute("data-confirm"))) event.preventDefault();
      });
    });
  }

  /* ---------- Registration: show the fields for the chosen role ---------- */
  function initRoleSwitch() {
    var radios = document.querySelectorAll("[data-role-radio]");
    if (!radios.length) return;
    var panels = document.querySelectorAll("[data-role-panel]");
    var sync = function () {
      var checked = document.querySelector("[data-role-radio]:checked");
      var role = checked ? checked.value : "student";
      panels.forEach(function (panel) {
        var mine = panel.getAttribute("data-role-panel") === role;
        panel.hidden = !mine;
      });
    };
    radios.forEach(function (radio) { radio.addEventListener("change", sync); });
    sync();
  }

  /* ---------- Demo credential quick-fill on the login page ---------- */
  function initDemoFill() {
    document.querySelectorAll("[data-fill-email]").forEach(function (button) {
      button.addEventListener("click", function () {
        var email = document.getElementById("email");
        var password = document.getElementById("password");
        if (email) email.value = button.getAttribute("data-fill-email");
        if (password) password.value = button.getAttribute("data-fill-password") || "";
        if (password) password.focus();
      });
    });
  }

  /* ---------- Assessment: require an option before continuing ---------- */
  function initSingleChoice() {
    document.querySelectorAll("[data-choice-group]").forEach(function (group) {
      group.addEventListener("change", function () {
        group.querySelectorAll(".q-option-body, .radio-card-body").forEach(function (body) {
          body.classList.remove("is-selected");
        });
        var checked = group.querySelector("input:checked");
        if (checked && checked.nextElementSibling) {
          checked.nextElementSibling.classList.add("is-selected");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initFlash();
    initCounters();
    initReveal();
    initConfirms();
    initRoleSwitch();
    initDemoFill();
    initSingleChoice();
  });
})();
