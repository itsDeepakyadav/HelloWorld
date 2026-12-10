const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav-links");
const toast = document.querySelector(".toast");
const productSelect = document.querySelector("#product-select");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    productSelect.value = product;
    showToast(`${product} selected`);
    document.querySelector("#order").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const product = new FormData(form).get("product");
  form.querySelector(".form-message").textContent =
    `Thank you! Sai Dairy will call you soon about ${product}.`;
  form.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
