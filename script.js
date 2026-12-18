const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("projectForm");
const status = document.getElementById("formStatus");

// IMPORTANT: Add your Formspree endpoint below to receive submissions.
// Example: https://formspree.io/f/xxxxxxxx
const FORMSPREE_ENDPOINT = "";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (!FORMSPREE_ENDPOINT) {
    status.textContent = "Form is ready, but submissions are not connected yet. Add your Formspree endpoint in script.js to receive enquiries.";
    status.classList.add("status-warning");
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.innerHTML = "Sending…";
  status.textContent = "";

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Submission failed");
    form.reset();
    status.textContent = "Thanks! Your project enquiry has been sent successfully.";
    status.classList.remove("status-warning");
  } catch (error) {
    status.textContent = "Sorry, your enquiry could not be sent. Please try again later.";
    status.classList.add("status-warning");
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send project enquiry <span>↗</span>';
  }
});
