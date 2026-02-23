// ============================
// PAGE NAVIGATION (SPA LOGIC)
// ============================

function goTo(pageId) {
  // 1. Get all pages
  const pages = document.querySelectorAll(".page");

  // 2. Hide all pages
  pages.forEach(page => {
    page.classList.remove("active");
  });

  // 3. Find the target page
  const targetPage = document.getElementById(pageId);

  if (!targetPage) {
    console.error(`Page with id "${pageId}" not found`);
    return;
  }

  // 4. Show the target page
  targetPage.classList.add("active");

  // 5. Reset scroll position (mobile feel)
  targetPage.scrollTop = 0;
}


// ============================
// GET ELEMENT REFERENCES
// ============================

// Buttons
const getStartedBtn = document.getElementById("getStartedBtn");
const registerBtn   = document.getElementById("registerBtn");
const loginBtn      = document.getElementById("loginBtn");

// Text links
const goToLogin    = document.getElementById("goToLogin");
const goToRegister = document.getElementById("goToRegister");


// ============================
// ADD EVENT LISTENERS
// ============================

// Get Started → Register
if (getStartedBtn) {
  getStartedBtn.addEventListener("click", () => {
    goTo("register");
  });
}

// Register → Login
if (registerBtn) {
  registerBtn.addEventListener("click", () => {
    goTo("login");
  });
}

// Login → Dashboard
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    goTo("dashboard");
  });
}

// "Sign in" text → Login
if (goToLogin) {
  goToLogin.addEventListener("click", () => {
    goTo("login");
  });
}

// "Sign up" text → Register
if (goToRegister) {
  goToRegister.addEventListener("click", () => {
    goTo("register");
  });
}


// ============================
// PREVENT FORM RELOAD
// ============================

document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
  });
});
