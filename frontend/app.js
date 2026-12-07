
/* ==========================================
   SOCIAL BOOST
   Creator Community Platform
   Frontend JavaScript v1.0
========================================== */

"use strict";

// ==========================================
// 1. ELEMENT SELECTOR
// ==========================================

const $ = (selector) => document.querySelector(selector);

const sidebar = $("#sidebar");
const menuToggle = $("#menu-toggle");
const exploreButton = $("#explore-button");

// ==========================================
// 2. APPLICATION CONFIGURATION
// ==========================================

const APP = {
  name: "SOCIAL BOOST",
  version: "1.0.0",
  mode: "DEMO",
  platforms: [
    "TikTok",
    "YouTube",
    "Instagram",
    "Facebook"
  ]
};

// ==========================================
// 3. DEMO CREATOR DATA
// ==========================================

const demoCreators = [
  {
    name: "Creator Studio",
    category: "Entertainment",
    platform: "TikTok",
    description: "Konten hiburan dan kreativitas",
    initials: "CS"
  },
  {
    name: "Digital Creator",
    category: "Education",
    platform: "YouTube",
    description: "Berbagi ilmu dan tutorial",
    initials: "DC"
  },
  {
    name: "Creative Space",
    category: "Lifestyle",
    platform: "Instagram",
    description: "Inspirasi dan kreativitas",
    initials: "CR"
  },
  {
    name: "Community Hub",
    category: "Community",
    platform: "Facebook",
    description: "Berbagi informasi komunitas",
    initials: "CH"
  }
];

// ==========================================
// 4. TOAST NOTIFICATION
// ==========================================

function showToast(message) {

  let toast = $("#sb-toast");

  if (!toast) {

    toast = document.createElement("div");

    toast.id = "sb-toast";

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "25px",
      left: "50%",
      transform: "translateX(-50%)",
      padding: "13px 20px",
      background: "#252344",
      color: "#ffffff",
      border: "1px solid #7959cc",
      borderRadius: "12px",
      zIndex: "9999",
      maxWidth: "90%",
      fontSize: "13px",
      boxShadow: "0 8px 30px rgba(0,0,0,.4)",
      textAlign: "center"
    });

    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.style.display = "none";
  }, 2800);
}

// ==========================================
// 5. MOBILE SIDEBAR
// ==========================================

function openSidebar() {

  if (!sidebar) return;

  sidebar.classList.add("open");

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "true");
  }
}

function closeSidebar() {

  if (!sidebar) return;

  sidebar.classList.remove("open");

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }
}

function toggleSidebar() {

  if (!sidebar) return;

  if (sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", toggleSidebar);

  menuToggle.setAttribute("aria-label", "Toggle navigation");
  menuToggle.setAttribute("aria-expanded", "false");
}

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    closeSidebar();
  }

});

window.addEventListener("resize", () => {

  if (window.innerWidth > 700) {
    closeSidebar();
  }

});

// ==========================================
// 6. NAVIGATION SYSTEM
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    closeSidebar();

  });

});

// ==========================================
// 7. DEMO CREATOR DIRECTORY
// ==========================================

function createCreatorDirectory() {

  const section = $("#explore");

  if (!section) return;

  if ($("#creator-directory")) return;

  const directory = document.createElement("div");

  directory.id = "creator-directory";

  directory.style.marginTop = "18px";

  directory.innerHTML = `
    <div style="
      display:flex;
      gap:10px;
      flex-wrap:wrap;
      margin-bottom:16px;
    ">

      <input
        id="creator-search"
        type="search"
        placeholder="Cari nama atau kategori kreator..."
        aria-label="Cari kreator"
        style="
          flex:1;
          min-width:180px;
          padding:13px;
          border-radius:10px;
          border:1px solid #303550;
          background:#171b30;
          color:white;
          outline:none;
        "
      >

      <select
        id="platform-filter"
        aria-label="Filter platform"
        style="
          padding:12px;
          border-radius:10px;
          border:1px solid #303550;
          background:#171b30;
          color:white;
        "
      >
        <option value="all">Semua Platform</option>
        <option value="TikTok">TikTok</option>
        <option value="YouTube">YouTube</option>
        <option value="Instagram">Instagram</option>
        <option value="Facebook">Facebook</option>
      </select>

    </div>

    <div
      id="creator-results"
      style="
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
        gap:12px;
      "
    ></div>

    <p style="
      color:#929ab5;
      font-size:10px;
      margin-top:13px;
    ">
      Data ilustrasi. Bukan profil pengguna terdaftar.
    </p>
  `;

  section.appendChild(directory);

  const searchInput = $("#creator-search");
  const platformFilter = $("#platform-filter");

  searchInput.addEventListener("input", renderCreators);
  platformFilter.addEventListener("change", renderCreators);

  renderCreators();
}

// ==========================================
// 8. RENDER CREATORS
// ==========================================

function renderCreators() {

  const results = $("#creator-results");

  if (!results) return;

  const search = ($("#creator-search")?.value || "")
    .toLowerCase()
    .trim();

  const platform = $("#platform-filter")?.value || "all";

  const filtered = demoCreators.filter((creator) => {

    const matchesSearch =
      creator.name.toLowerCase().includes(search) ||
      creator.category.toLowerCase().includes(search) ||
      creator.description.toLowerCase().includes(search);

    const matchesPlatform =
      platform === "all" || creator.platform === platform;

    return matchesSearch && matchesPlatform;

  });

  results.replaceChildren();

  if (filtered.length === 0) {

    const empty = document.createElement("div");

    empty.textContent = "Kreator tidak ditemukan.";

    empty.style.color = "#929ab5";

    results.appendChild(empty);

    return;
  }

  filtered.forEach((creator) => {

    const card = document.createElement("article");

    Object.assign(card.style, {
      padding: "18px",
      borderRadius: "14px",
      background: "#171b30",
      border: "1px solid rgba(255,255,255,.08)"
    });

    const avatar = document.createElement("div");

    avatar.textContent = creator.initials;

    Object.assign(avatar.style, {
      width: "42px",
      height: "42px",
      display: "grid",
      placeItems: "center",
      borderRadius: "12px",
      background: "linear-gradient(135deg,#9365ff,#4c91ff)",
      color: "white",
      fontWeight: "800",
      marginBottom: "12px"
    });

    const title = document.createElement("h4");

    title.textContent = creator.name;

    title.style.marginBottom = "4px";

    const description = document.createElement("p");

    description.textContent = creator.description;

    description.style.cssText =
      "color:#929ab5;font-size:11px;margin-bottom:10px";

    const platformLabel = document.createElement("span");

    platformLabel.textContent =
      creator.platform + " · " + creator.category;

    platformLabel.style.cssText =
      "color:#b49aff;font-size:10px";

    card.append(
      avatar,
      title,
      description,
      platformLabel
    );

    results.appendChild(card);

  });

}

// ==========================================
// 9. EXPLORE BUTTON
// ==========================================

if (exploreButton) {

  exploreButton.addEventListener("click", () => {

    createCreatorDirectory();

    const directory = $("#creator-directory");

    if (directory) {
      directory.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    showToast("Direktori kreator demo dibuka.");

  });

}

// ==========================================
// 10. NOTIFICATION BUTTON
// ==========================================

const notificationButton = $(".notification");

if (notificationButton) {

  notificationButton.addEventListener("click", () => {

    showToast("Belum ada notifikasi baru.");

  });

}

// ==========================================
// 11. DEMO DASHBOARD DATA
// ==========================================

function initializeDashboard() {

  const demoStats = {
    points: 0,
    tasks: 0,
    accounts: 0,
    rank: "-"
  };

  const elements = {
    points: $("#total-points"),
    tasks: $("#total-tasks"),
    accounts: $("#total-accounts"),
    rank: $("#my-rank")
  };

  if (elements.points) {
    elements.points.textContent = demoStats.points;
  }

  if (elements.tasks) {
    elements.tasks.textContent = demoStats.tasks;
  }

  if (elements.accounts) {
    elements.accounts.textContent = demoStats.accounts;
  }

  if (elements.rank) {
    elements.rank.textContent = demoStats.rank;
  }

}

// ==========================================
// 12. SOCIAL ACCOUNT INFORMATION
// ==========================================

function initializeSocialAccounts() {

  const cards = document.querySelectorAll(".platform-card");

  cards.forEach((card) => {

    card.setAttribute("tabindex", "0");

    card.setAttribute("role", "button");

    const platformName = card.querySelector("h4")?.textContent;

    const action = () => {

      showToast(
        "Integrasi " + platformName +
        " akan tersedia melalui proses resmi."
      );

    };

    card.addEventListener("click", action);

    card.addEventListener("keydown", (event) => {

      if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        action();

      }

    });

  });

}

// ==========================================
// 13. APPLICATION START
// ==========================================

function initializeApp() {

  console.log(APP.name + " v" + APP.version);

  console.log("Mode:", APP.mode);

  initializeDashboard();

  initializeSocialAccounts();

  console.log("SOCIAL BOOST initialized successfully.");

}

// ==========================================
// 14. START APPLICATION
// ==========================================

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeApp
  );

} else {

  initializeApp();

}
