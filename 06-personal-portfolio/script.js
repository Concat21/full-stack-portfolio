// Update these values with your real contact details before publishing.
const profile = {
  github: "https://github.com/Concat21",
  linkedin: "", // Example: https://www.linkedin.com/in/your-profile/
  email: ""     // Example: name@example.com
};
const githubLink = document.querySelector("#github-link");
githubLink.href = profile.github;
const linkedinLink = document.querySelector("#linkedin-link");
if (profile.linkedin) {
  linkedinLink.href = profile.linkedin;
  linkedinLink.textContent = "LinkedIn ↗";
} else {
  linkedinLink.removeAttribute("href");
}
if (profile.email) {
  document.querySelector('.contact-links a[href^="mailto:"]').href = `mailto:${profile.email}`;
  document.querySelector('.contact-links a[href^="mailto:"]').textContent = profile.email;
}
const navButton = document.querySelector(".nav-toggle");
const nav = document.querySelector(".header nav");
navButton.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
document.querySelector("#year").textContent = new Date().getFullYear();