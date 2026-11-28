const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

let order = [];
const orderText = document.getElementById("orderText");
const orderTotal = document.getElementById("orderTotal");

function updateOrder() {
  const count = order.reduce((sum, item) => sum + item.quantity, 0);
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0);
  orderText.textContent = `Your order: ${count} item${count === 1 ? "" : "s"}`;
  orderTotal.textContent = `Total: Rs. ${total.toLocaleString("en-PK")}`;
}

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.item;
    const price = Number(button.dataset.price);
    const existing = order.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else order.push({ name, price, quantity: 1 });
    updateOrder();
    button.innerHTML = 'Added <span>✓</span>';
    setTimeout(() => button.innerHTML = 'Add to order <span>＋</span>', 900);
  });
});

document.getElementById("clearOrder").addEventListener("click", () => {
  order = [];
  updateOrder();
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  document.getElementById("formNote").textContent =
    `Thanks, ${name}! Your message is ready. Connect this form to a backend or email service to receive submissions.`;
  event.target.reset();
});
