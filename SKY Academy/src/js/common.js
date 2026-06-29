const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector(".menu-toggle");
const overlay = document.querySelector(".mobile-overlay");

if (menuToggle && sidebar) {
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay?.classList.toggle("visible");
  });
}

if (overlay) {
  overlay.addEventListener("click", () => {
    sidebar?.classList.remove("open");
    overlay.classList.remove("visible");
  });
}

const isLoginPage = window.location.pathname.endsWith("login.html");
const storedUser = JSON.parse(localStorage.getItem("skyline-static-user") || "null");

if (!storedUser && !isLoginPage) {
  window.location.href = "login.html";
}

if (storedUser && !isLoginPage) {
  const greeting = document.getElementById("greeting");
  const accountName = document.getElementById("accountName");
  const accountEmail = document.getElementById("accountEmail");
  const accountRole = document.getElementById("accountRole");
  const avatar = document.getElementById("avatar");
  const logoutBtn = document.getElementById("logoutBtn");

  if (greeting) greeting.textContent = `Hello ${storedUser.name} 👋`;
  if (accountName) accountName.textContent = storedUser.name;
  if (accountEmail) accountEmail.textContent = storedUser.email;
  if (accountRole) accountRole.textContent = storedUser.role;
  if (avatar) avatar.textContent = storedUser.name.charAt(0).toUpperCase();

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("skyline-static-user");
      window.location.href = "login.html";
    });
  }
}
