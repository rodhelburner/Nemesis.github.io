(() => {
  const loader = document.querySelector(".page-loader");
  if (loader) {
    const hideLoader = () => window.setTimeout(() => loader.classList.add("loaded"), 350);
    if (document.readyState === "complete") hideLoader();
    else window.addEventListener("load", hideLoader, { once: true });
    window.setTimeout(() => loader.classList.add("loaded"), 2400);
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (menuToggle && nav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
    };
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  const archiveSearch = document.querySelector("#archive-search");
  const archiveItems = [...document.querySelectorAll(".archive-item")];
  const archiveEmpty = document.querySelector("#archive-empty");
  if (archiveSearch && archiveItems.length) {
    archiveSearch.addEventListener("input", () => {
      const term = archiveSearch.value.trim().toLocaleLowerCase();
      let shown = 0;
      archiveItems.forEach((item) => {
        const matches = item.textContent.toLocaleLowerCase().includes(term);
        item.hidden = !matches;
        if (matches) shown += 1;
      });
      if (archiveEmpty) archiveEmpty.hidden = shown !== 0;
    });
  }

  const archiveModal = document.querySelector("#archive-modal");
  if (archiveModal) {
    const closeButton = archiveModal.querySelector(".modal-close");
    const close = () => {
      archiveModal.hidden = true;
      document.body.classList.remove("menu-open");
    };
    archiveItems.forEach((item) => item.addEventListener("click", (event) => {
      event.preventDefault();
      archiveModal.querySelector("#modal-category").textContent = item.dataset.category;
      archiveModal.querySelector("#modal-title").textContent = item.dataset.title;
      archiveModal.querySelector("#modal-description").textContent = item.dataset.description;
      archiveModal.hidden = false;
      document.body.classList.add("menu-open");
      closeButton.focus();
    }));
    closeButton.addEventListener("click", close);
    archiveModal.addEventListener("click", (event) => {
      if (event.target === archiveModal) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !archiveModal.hidden) close();
    });
  }

  const caseList = document.querySelector("#case-list");
  const caseRows = [...document.querySelectorAll(".case-row")];
  const caseFilter = document.querySelector("#case-filter");
  const caseCount = document.querySelector("#case-count");
  const caseEmpty = document.querySelector("#case-empty");
  const caseModal = document.querySelector("#case-modal");
  if (caseList && caseFilter) {
    const filterCases = () => {
      let shown = 0;
      caseRows.forEach((row) => {
        const matches = caseFilter.value === "ALL" || row.dataset.status === caseFilter.value;
        row.hidden = !matches;
        if (matches) shown += 1;
      });
      caseCount.textContent = `${String(shown).padStart(2, "0")} ${shown === 1 ? "RECORD" : "RECORDS"}`;
      caseEmpty.hidden = shown !== 0;
    };
    caseFilter.addEventListener("change", filterCases);
    filterCases();
  }
  if (caseModal && caseRows.length) {
    const closeButton = caseModal.querySelector(".modal-close");
    const close = () => {
      caseModal.hidden = true;
      document.body.classList.remove("menu-open");
    };
    caseRows.forEach((row) => row.addEventListener("click", () => {
      caseModal.querySelector("#case-modal-title").textContent = row.dataset.id;
      ["subject", "violation", "evidence", "decision", "date", "status"].forEach((field) => {
        caseModal.querySelector(`[data-field="${field}"]`).textContent = row.dataset[field];
      });
      caseModal.hidden = false;
      document.body.classList.add("menu-open");
      closeButton.focus();
    }));
    closeButton.addEventListener("click", close);
    caseModal.addEventListener("click", (event) => {
      if (event.target === caseModal) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !caseModal.hidden) close();
    });
  }
})();
