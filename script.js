// ===== Floating Navbar (Mobile) =====
const menuToggle = document.querySelector(".menu-toggle");
let floatingNav = null;

menuToggle.addEventListener("click", () => {
  if (floatingNav) {
    floatingNav.remove();
    floatingNav = null;
    return;
  }

  floatingNav = document.createElement("div");
  floatingNav.classList.add("floating-nav");
  floatingNav.innerHTML = `
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  `;
  document.body.appendChild(floatingNav);

  floatingNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      floatingNav.remove();
      floatingNav = null;
    });
  });
});

// ===== Make Navbar Solid on Scroll =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('button');

// Create a status <p> below button dynamically
let formStatus = document.createElement('p');
formStatus.id = "form-status";
formStatus.style.marginTop = "10px";
formStatus.style.fontWeight = "500";
contactForm.appendChild(formStatus);

contactForm.addEventListener('submit', function(event) {
  event.preventDefault();

  // Fill hidden time field
  document.getElementById('time').value = new Date().toLocaleString();

  // Get form values
  const name = document.getElementById('from_name').value;
  const email = document.getElementById('from_email').value;
  const message = document.getElementById('message').value;
  const title = document.getElementById('title').value;
  const time = document.getElementById('time').value;

  // Update UI
  submitBtn.value = "Sending...";
  formStatus.textContent = "Sending your message...";
  formStatus.style.color = "#fff";

  emailjs.send('default_service', 'template_fz9d1yu', {
    title: title,
    from_name: name,
    from_email: email,
    message: message,
    time: time
  })
  .then(() => {
    submitBtn.value = "Send Email";
    formStatus.textContent = "✅ Message sent successfully!";
    formStatus.style.color = "limegreen";
    contactForm.reset();
  })
  .catch((err) => {
    submitBtn.value = "Send Email";
    formStatus.textContent = "❌ Failed to send message. Please try again.";
    formStatus.style.color = "orangered";
    console.error("EmailJS Error:", err);
  });
});


// ===== Floating Download Button Visibility =====
const floatingDownload = document.getElementById("floating-download");
const aboutSection = document.getElementById("about");

window.addEventListener("scroll", () => {
  const rect = aboutSection.getBoundingClientRect();
  const inView = rect.top < window.innerHeight && rect.bottom > 0;

  if (inView) {
    floatingDownload.classList.add("visible");
  } else {
    floatingDownload.classList.remove("visible");
  }
});
