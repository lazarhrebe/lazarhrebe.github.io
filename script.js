document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with a project page, Roblox game link, or video URL.");
    }
  });
});
