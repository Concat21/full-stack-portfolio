const navButton = document.querySelector(".nav-toggle");
const nav = document.querySelector(".header nav");
navButton.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = new FormData(e.currentTarget).get("name");
  document.querySelector("#feedback").textContent = `Thanks ${name}. Your demo enquiry has been recorded on this page only.`;
  e.currentTarget.reset();
});