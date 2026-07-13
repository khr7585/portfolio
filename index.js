const drawer = document.getElementById("contactDrawer");
const overlay = document.getElementById("contactOverlay");
const closeBtn = document.getElementById("drawerClose");
const triggers = [document.getElementById("contactTrigger")].filter(Boolean);

function openDrawer() {
  drawer.classList.add("active");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  drawer.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

triggers.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openDrawer();
  }),
);
closeBtn.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "Sending...";
  status.className = "form-status";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      status.textContent = "Message sent — I'll get back to you soon!";
      status.className = "form-status success";
      form.reset();
    } else {
      throw new Error();
    }
  } catch {
    status.textContent = "Something went wrong. Try emailing directly.";
    status.className = "form-status error";
  }
});
