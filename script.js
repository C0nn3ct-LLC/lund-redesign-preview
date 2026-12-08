/* Lund preview — small interactions:
   1. Mobile navigation toggle
   2. Working on-page search (demonstrates the RFP's findability requirement)
   3. Contact form preview (front-end only; shows a confirmation, submits nothing) */

(function () {
  "use strict";

  /* ---------- Private preview gate ---------- */
  var GATE_PASSWORD = "Lund2027";
  var gate = document.getElementById("preview-gate");
  var gateForm = document.getElementById("preview-gate-form");
  var gateInput = document.getElementById("preview-password");
  var gateError = document.getElementById("preview-gate-error");
  function unlockGate() {
    if (gate) gate.setAttribute("hidden", "");
    document.body.classList.remove("gated");
  }
  if (gate) {
    var unlocked = false;
    try {
      unlocked = sessionStorage.getItem("lund-preview-unlocked") === "1";
    } catch (e) {
      unlocked = false;
    }
    if (unlocked) {
      unlockGate();
    } else {
      document.body.classList.add("gated");
    }
    if (gateForm && gateInput) {
      gateForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (gateInput.value === GATE_PASSWORD) {
          try {
            sessionStorage.setItem("lund-preview-unlocked", "1");
          } catch (e) {}
          unlockGate();
        } else {
          if (gateError) gateError.removeAttribute("hidden");
          gateInput.select();
        }
      });
    }
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ---------- Site search ---------- */
  var searchButton = document.querySelector(".search-button");
  var searchPanel = document.getElementById("site-search");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");

  var INDEX = [
    { title: "Adoption", text: "Full-service adoption agency — infant adoption, older children, and life-long family support.", href: "#adoption", keys: "adopt adoption birth parent adoptee forever home project family" },
    { title: "Clinical Treatment Services", text: "Residential and outpatient treatment for substance use disorder and mental health.", href: "#divisions", keys: "treatment residential outpatient substance use mental health recovery rehab" },
    { title: "Parent Child Center Services", text: "Early childhood education and family support for parents of young children.", href: "#divisions", keys: "parent child center pcc childcare daycare preschool early childhood" },
    { title: "Early Childhood Education", text: "5 STAR rated program for children aged six weeks to five years.", href: "#programs", keys: "childcare daycare preschool early education 5 star" },
    { title: "Residential Treatment", text: "The only place in Vermont where parents can receive treatment while living with their children.", href: "#programs", keys: "residential treatment mothers pregnant parenting" },
    { title: "Outpatient Treatment", text: "Treatment in person in South Burlington and via telehealth across Vermont.", href: "#programs", keys: "outpatient telehealth counseling therapy" },
    { title: "Screening & Assessment", text: "Comprehensive screening and assessment for parental substance abuse.", href: "#programs", keys: "screening assessment child welfare" },
    { title: "Family Support Services", text: "Parenting education, developmental screenings, case management, and supervised visitation.", href: "#programs", keys: "family support parenting visitation case management" },
    { title: "Ways to Give", text: "Give once or monthly, corporate giving, planned giving, and gifts of stock.", href: "#give", keys: "donate donation give giving monthly planned corporate" },
    { title: "Contact Lund", text: "50 Joy Drive, South Burlington, VT 05403 · Toll-free 800-639-1741 · 802-864-7467", href: "#contact", keys: "contact address phone email location hours" },
    { title: "Our Mission", text: "Lund strengthens families so children can thrive.", href: "#top", keys: "mission about history 1890" }
  ];

  function renderResults(query) {
    var q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = "";
      return;
    }
    var matches = INDEX.filter(function (item) {
      return (item.title + " " + item.text + " " + item.keys).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">No matches in this preview. Try “adoption”, “treatment”, or “donate”.</p>';
      return;
    }
    searchResults.innerHTML = matches
      .map(function (item) {
        return (
          '<a class="search-result" role="option" href="' + item.href + '">' +
          "<strong>" + item.title + "</strong>" +
          "<span>" + item.text + "</span></a>"
        );
      })
      .join("");
  }

  if (searchButton && searchPanel && searchInput) {
    searchButton.addEventListener("click", function () {
      var hidden = searchPanel.hasAttribute("hidden");
      if (hidden) {
        searchPanel.removeAttribute("hidden");
        searchButton.setAttribute("aria-expanded", "true");
        searchInput.focus();
      } else {
        searchPanel.setAttribute("hidden", "");
        searchButton.setAttribute("aria-expanded", "false");
      }
    });
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
    searchResults.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        searchPanel.setAttribute("hidden", "");
        searchButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Contact form (preview only) ---------- */
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("form-name");
      var email = document.getElementById("form-email");
      var message = document.getElementById("form-message");
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        note.textContent = "Please fill in your name, email, and message.";
        return;
      }
      note.textContent = "Thank you — your message has been received. (Preview form: this demo submits nothing.)";
      form.reset();
    });
  }
})();
