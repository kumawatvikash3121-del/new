// Shared interactions and transitions across all four pages
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuButton.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });
}

// Reveal elements smoothly as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Product category filters.
const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    productCards.forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Product enquiry buttons show a quick confirmation.
const toast = document.querySelector(".toast");
let toastTimer;
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    if (!toast) return;
    toast.textContent = `${button.dataset.product} selected — contact us for price and availability.`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  });
});

// Contact form: prepare an email draft using the details entered.
// Replace this address with the shop's real email before publishing.
const STORE_EMAIL = "yourstore@example.com";
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Website enquiry: ${data.get("subject")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail or phone: ${data.get("contact")}\nEnquiry: ${data.get("subject")}\n\nMessage:\n${data.get("message")}`
    );
    if (STORE_EMAIL === "yourstore@example.com") {
      alert("Please add your store email in script.js (STORE_EMAIL) before using the enquiry form.");
      return;
    }
    window.location.href = `mailto:${STORE_EMAIL}?subject=${subject}&body=${body}`;
  });
}
