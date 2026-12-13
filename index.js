const drawer = document.getElementById("contactDrawer");
const overlay = document.getElementById("contactOverlay");
const closeBtn = document.getElementById("drawerClose");
const trigger = document.getElementById("contactTrigger");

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

trigger?.addEventListener("click", (e) => {
  e.preventDefault();
  openDrawer();
});
closeBtn.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector("button[type='submit']");
  const originalText = btn.textContent;
  btn.textContent = "sending...";
  btn.disabled = true;
  formStatus.textContent = "";
  formStatus.className = "form-status";

  try {
    const res = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      formStatus.textContent = "Message sent! I'll reply within 24 hours.";
      formStatus.classList.add("success");
      contactForm.reset();
    } else {
      formStatus.textContent = "Something went wrong. Please try again.";
      formStatus.classList.add("error");
    }
  } catch {
    formStatus.textContent = "Network error. Please try again.";
    formStatus.classList.add("error");
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
});
