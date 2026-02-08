// Dashboard Interactivity

// Elements
const themeBtn = document.getElementById("themeBtn");
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".section");
const createAssignmentBtn = document.getElementById("createAssignmentBtn");
const createAssignmentModal = document.getElementById("createAssignmentModal");
const modalCloseButtons = document.querySelectorAll(".modal-close, .modal-close-btn");
const userBtn = document.querySelector(".user-btn");
const dropdown = document.querySelector(".dropdown");

// Theme Toggle
function setTheme(mode) {
  document.body.classList.toggle("light", mode === "light");
  localStorage.setItem("theme", mode);
  themeBtn.textContent = mode === "light" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});

// Navigation - Section Switching
navItems.forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Remove active class from all nav items and sections
    navItems.forEach(nav => nav.classList.remove("active"));
    sections.forEach(section => section.classList.remove("active"));
    
    // Add active class to clicked nav item
    item.classList.add("active");
    
    // Show corresponding section
    const sectionId = item.getAttribute("data-section");
    const section = document.getElementById(sectionId);
    if (section) {
      section.classList.add("active");
    }
  });
});

// Modal Management
function openModal(modal) {
  modal.classList.add("open");
}

function closeModal(modal) {
  modal.classList.remove("open");
}

createAssignmentBtn.addEventListener("click", () => {
  openModal(createAssignmentModal);
});

modalCloseButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const modal = e.target.closest(".modal");
    if (modal) {
      closeModal(modal);
    }
  });
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    closeModal(e.target);
  }
});

// User Dropdown Menu
userBtn.addEventListener("click", () => {
  dropdown.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".user-menu")) {
    dropdown.classList.remove("show");
  }
});

// Filter functionality
const classFilter = document.getElementById("classFilter");
const languageFilter = document.getElementById("languageFilter");
const statusFilter = document.getElementById("statusFilter");

if (classFilter && languageFilter && statusFilter) {
  [classFilter, languageFilter, statusFilter].forEach(filter => {
    filter.addEventListener("change", () => {
      // Filter logic here
      console.log("Filters applied:", {
        class: classFilter.value,
        language: languageFilter.value,
        status: statusFilter.value
      });
    });
  });
}

// Grading Panel Interactions
const assignmentSelect = document.getElementById("assignmentSelect");
const submissionItems = document.querySelectorAll(".submission-item");

if (assignmentSelect) {
  assignmentSelect.addEventListener("change", () => {
    console.log("Assignment selected:", assignmentSelect.value);
    // Load submissions for selected assignment
  });
}

// Submission Item Click Handlers
submissionItems.forEach(item => {
  const reviewBtn = item.querySelector("button:nth-child(1)");
  const gradeBtn = item.querySelector("button:nth-child(3)");
  
  if (reviewBtn) {
    reviewBtn.addEventListener("click", () => {
      showNotification("📄 Opening code review window...");
      // Load code review interface
    });
  }
  
  if (gradeBtn) {
    gradeBtn.addEventListener("click", () => {
      showNotification("✏️ Ready to grade this submission");
      // Populate grading panel with this submission
    });
  }
});

// Notification System
function showNotification(message, duration = 3000) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.classList.add("show");
  }, 10);
  
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => notification.remove(), 300);
  }, duration);
}

// Grade Save Handler
const gradeForms = document.querySelectorAll(".grade-form");
gradeForms.forEach(form => {
  const saveBtn = form.querySelector("button");
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const score = form.querySelector("#score").value;
      const feedback = form.querySelector("#feedback").value;
      showNotification(`✅ Grade saved! Score: ${score}/100`);
    });
  }
});

// AI Tools - Plagiarism Detection
const plagiarismButtons = document.querySelectorAll(".card:has(h3:contains('Plagiarism'))");
document.querySelectorAll(".ai-tools-grid .card").forEach((card, index) => {
  const button = card.querySelector("button");
  const results = card.querySelector(".ai-results");
  
  if (button && results) {
    button.addEventListener("click", () => {
      results.style.display = results.style.display === "none" ? "block" : "none";
      showNotification("🔍 AI analysis in progress...");
    });
  }
});

// Profile Settings - Password Change
const currentPassword = document.getElementById("currentPassword");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

if (currentPassword) {
  const settingsButtons = document.querySelectorAll(".settings-grid .btn.btn-primary");
  settingsButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (card) {
        const title = card.querySelector("h3").textContent;
        showNotification(`✅ ${title} updated successfully!`);
      }
    });
  });
}

// Create Class Button
const createClassBtn = document.getElementById("createClassBtn");
if (createClassBtn) {
  createClassBtn.addEventListener("click", () => {
    showNotification("📝 Class creation form would appear here");
    // Open class creation modal
  });
}

// Create Rubric Button
const createRubricBtn = document.getElementById("createRubricBtn");
if (createRubricBtn) {
  createRubricBtn.addEventListener("click", () => {
    showNotification("✏️ Rubric creation form would appear here");
    // Open rubric creation modal
  });
}

// Class Card Interactions
document.querySelectorAll(".class-card").forEach(card => {
  card.querySelectorAll(".btn-small").forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.textContent.trim();
      showNotification(`→ ${action}`);
    });
  });
});

// Rubric Card Interactions
document.querySelectorAll(".rubric-card").forEach(card => {
  card.querySelectorAll(".btn-small").forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.textContent.trim();
      showNotification(`→ ${action}`);
    });
  });
});

// Report Generation Buttons
document.querySelectorAll(".report-options .btn.btn-primary").forEach(btn => {
  btn.addEventListener("click", () => {
    showNotification("📊 Generating report... This may take a moment.");
    setTimeout(() => {
      showNotification("✅ Report ready! Download starting...");
    }, 2000);
  });
});

// Assignment Table Interactions
document.querySelectorAll(".table-row .btn-action").forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.textContent.trim();
    const title = btn.closest(".table-row").querySelector(".col-title strong").textContent;
    showNotification(`${action} ${title}`);
  });
});

// Local Storage for Dashboard State
function saveDashboardState() {
  const activeSection = document.querySelector(".section.active");
  if (activeSection) {
    localStorage.setItem("activeDashboardSection", activeSection.id);
  }
}

function loadDashboardState() {
  const savedSection = localStorage.getItem("activeDashboardSection");
  if (savedSection) {
    const section = document.getElementById(savedSection);
    const navItem = document.querySelector(`[data-section="${savedSection}"]`);
    
    if (section && navItem) {
      navItems.forEach(nav => nav.classList.remove("active"));
      sections.forEach(sec => sec.classList.remove("active"));
      
      navItem.classList.add("active");
      section.classList.add("active");
    }
  }
}

// Initialize on page load
window.addEventListener("load", () => {
  loadDashboardState();
});

// Save state when section changes
navItems.forEach(item => {
  item.addEventListener("click", saveDashboardState);
});

// Interactive features for testing
function initializeInteractiveFeatures() {
  // Test data manipulation
  console.log("🎓 EasyGrade Instructor Dashboard Loaded");
  console.log("📊 Interactive features initialized");
  
  // Simulate real-time updates
  setInterval(() => {
    // This would be replaced with actual WebSocket updates
    // console.log("Checking for updates...");
  }, 30000); // Every 30 seconds
}

initializeInteractiveFeatures();

// Export functions for external use if needed
window.dashboardFunctions = {
  showNotification,
  openModal,
  closeModal,
  saveDashboardState,
  loadDashboardState
};
