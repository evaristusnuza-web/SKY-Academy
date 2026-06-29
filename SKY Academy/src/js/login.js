const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const tabs = document.querySelectorAll(".tab");
const tabLinks = document.querySelectorAll("[data-tab-link]");

const setTab = (tab) => {
  tabs.forEach((item) => item.classList.toggle("active", item.dataset.tab === tab));
  loginForm.classList.toggle("hidden", tab !== "login");
  registerForm.classList.toggle("hidden", tab !== "register");
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setTab(tab.dataset.tab));
});

tabLinks.forEach((link) => {
  link.addEventListener("click", () => setTab(link.dataset.tabLink));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const user = {
    name: formData.get("name"),
    email: formData.get("email"),
    role: formData.get("role"),
  };
  localStorage.setItem("skyline-static-user", JSON.stringify(user));
  window.location.href = "index.html";
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const user = {
    name: formData.get("name"),
    email: formData.get("email"),
    role: "Student",
  };
  localStorage.setItem("skyline-static-user", JSON.stringify(user));
  window.location.href = "index.html";
});
