// Firehawk demo site behaviour: navigation, cookie choice, demo forms.
// Nothing here sends data anywhere. Forms validate in the browser and stop.

(function () {
  "use strict";

  // ---- Mobile navigation ----
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }

  // ---- Sports submenu (disclosure button) ----
  var menuButton = document.querySelector(".menu-button");
  var submenu = menuButton && document.getElementById(menuButton.getAttribute("aria-controls"));
  function setMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    submenu.hidden = !open;
  }
  if (menuButton && submenu) {
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("click", function (event) {
      if (!menuButton.parentElement.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  // ---- Cookie choice ----
  // The demo sets no cookies. The only thing stored is this choice, in localStorage.
  var CONSENT_KEY = "firehawk-cookie-choice";
  var banner = document.getElementById("cookie-banner");
  function readChoice() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      return null;
    }
  }
  function saveChoice(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (e) {
      /* Storage blocked: the banner will show again next visit. */
    }
    banner.hidden = true;
  }
  if (banner) {
    if (!readChoice()) banner.hidden = false;
    banner.querySelectorAll("[data-consent]").forEach(function (button) {
      button.addEventListener("click", function () {
        saveChoice(button.getAttribute("data-consent"));
      });
    });
    document.querySelectorAll("[data-cookie-settings]").forEach(function (button) {
      button.addEventListener("click", function () {
        banner.hidden = false;
        banner.querySelector("[data-consent]").focus();
      });
    });
  }

  // ---- Demo form validation ----
  function fieldError(field) {
    if (field.validity.valueMissing) {
      if (field.type === "checkbox") return "Tick this box to continue.";
      if (field.tagName === "SELECT" || field.type === "date") return "Choose " + field.getAttribute("data-label") + ".";
      return "Fill in " + field.getAttribute("data-label") + ".";
    }
    if (field.validity.typeMismatch && field.type === "email") return "Enter an email address like name@example.com.";
    if (field.validity.rangeUnderflow || field.validity.rangeOverflow) {
      if (field.type === "date") return "Choose a date from tomorrow onwards.";
      return "Enter a number from " + field.min + " to " + field.max + ".";
    }
    if (field.validity.tooLong) return "Keep this under " + field.maxLength + " characters.";
    return field.validationMessage;
  }

  function showError(field) {
    var slot = document.getElementById(field.id + "-error");
    var message = field.validity.valid ? "" : fieldError(field);
    field.setAttribute("aria-invalid", field.validity.valid ? "false" : "true");
    if (slot) slot.textContent = message;
  }

  document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var fields = form.querySelectorAll("input, select, textarea");
    form.noValidate = true;

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        if (field.getAttribute("aria-invalid") !== null) showError(field);
      });
      field.addEventListener("change", function () {
        if (field.getAttribute("aria-invalid") === "true") showError(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstBad = null;
      fields.forEach(function (field) {
        showError(field);
        if (!field.validity.valid && !firstBad) firstBad = field;
      });
      if (firstBad) {
        status.textContent = "";
        firstBad.focus();
        return;
      }
      status.textContent = form.getAttribute("data-success");
      form.reset();
      fields.forEach(function (field) {
        field.removeAttribute("aria-invalid");
      });
      status.focus();
    });
  });

  // ---- Session filter (home page) ----
  var filterButtons = document.querySelectorAll("[data-filter]");
  var filterStatus = document.querySelector(".filter-status");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-filter");
      var shown = 0;
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });
      document.querySelectorAll(".card[data-category]").forEach(function (card) {
        var match = value === "all" || card.getAttribute("data-category") === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (filterStatus) filterStatus.textContent = shown + (shown === 1 ? " session shown" : " sessions shown");
    });
  });

  // ---- Booking dialog ----
  var dialog = document.getElementById("booking-dialog");
  if (dialog) {
    var dateInput = dialog.querySelector('input[type="date"]');
    if (dateInput) {
      var tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.min = tomorrow.toISOString().slice(0, 10);
    }
    var lastTrigger = null;
    document.querySelectorAll("[data-book]").forEach(function (button) {
      button.addEventListener("click", function () {
        lastTrigger = button;
        var select = dialog.querySelector("select[name='sport']");
        if (select && button.getAttribute("data-book")) select.value = button.getAttribute("data-book");
        dialog.querySelector(".form-status").textContent = "";
        dialog.showModal();
      });
    });
    dialog.querySelector("[data-close]").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (lastTrigger) lastTrigger.focus();
    });
  }
})();
