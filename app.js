const pages = {
  home: document.getElementById("pageHome"),
  about: document.getElementById("pageAbout"),
  services: document.getElementById("pageServices"),
  contact: document.getElementById("pageContact"),
};

const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
const capModal = document.getElementById("capModalBackdrop");

function setRoute(routeName, serviceCategory = null) {
  const target = pages[routeName] ? routeName : "home";
  Object.entries(pages).forEach(([key, node]) => {
    node.hidden = key !== target;
  });

  document.querySelectorAll(".primary-nav .nav-link").forEach((link) => {
    const active = link.dataset.route === target;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (target === "services" && serviceCategory) {
    filterServices(serviceCategory);
  }

  primaryNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.querySelectorAll("[data-route]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    setRoute(el.dataset.route, el.dataset.serviceTab || null);
  });
});

navToggle.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Service category filter
function filterServices(cat) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const active = btn.dataset.filter === cat;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".detail-block").forEach((block) => {
    block.hidden = cat !== "all" && block.dataset.cat !== cat;
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => filterServices(btn.dataset.filter));
});

// Capability statement modal
function openCapModal() {
  capModal.hidden = false;
  document.getElementById("btnCloseCapModal").focus();
}

function closeCapModal() {
  capModal.hidden = true;
}

["btnOpenCapModal", "btnCapStatementHome", "btnCapFromContact"].forEach((id) => {
  const b = document.getElementById(id);
  if (b) b.addEventListener("click", openCapModal);
});

document.getElementById("btnCloseCapModal").addEventListener("click", closeCapModal);
document.getElementById("btnPrintCap").addEventListener("click", () => window.print());
capModal.addEventListener("click", (e) => {
  if (e.target === capModal) closeCapModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !capModal.hidden) closeCapModal();
});

// Accessible Consultation Form
const form = document.getElementById("consultationForm");
const errSummary = document.getElementById("formErrorSummary");
const okBanner = document.getElementById("formSuccessBanner");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errSummary.hidden = true;
  okBanner.hidden = true;

  const name = document.getElementById("fName").value.trim();
  const org = document.getElementById("fOrg").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const topic = document.getElementById("fTopic").value;
  const msg = document.getElementById("fMsg").value.trim();

  const errs = [];
  if (!name) errs.push("Full Name");
  if (!org) errs.push("Agency or Organization");
  if (!email || !email.includes("@")) errs.push("Valid Business Email");
  if (!msg) errs.push("Project Objectives or Timeline");

  if (errs.length) {
    errSummary.textContent = `Please complete required fields: ${errs.join(", ")}.`;
    errSummary.hidden = false;
    return;
  }

  okBanner.textContent = `Consultation request queued for ${org} (${topic}). Connect Wix Forms notification email upon transfer.`;
  okBanner.hidden = false;
  form.reset();
});
