const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

const recipientEmail = "info@electricalgadgetsolutions.com";
const forms = document.querySelectorAll(".mailto-form");

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fields = [...form.querySelectorAll("input, select, textarea")];
    const lines = fields.map((field) => {
      const label = field.name || field.id;
      return `${label}: ${field.value}`;
    });

    const subject = form.dataset.subject || "Website Form Submission";
    const body = encodeURIComponent(lines.join("\n"));
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;

    const status = form.querySelector(".form-status");
    if (status) {
      status.textContent = "Opening your email app to complete submission...";
    }

    window.location.href = mailtoUrl;
  });
});

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  const msgEl = document.getElementById('toast-msg');
  if (msgEl) msgEl.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function handleNewsletter() {
  const input = document.getElementById('newsletter-email');
  if (input && input.value && input.value.includes('@')) {
    showToast('📬 You\'re subscribed to hardware updates!');
    input.value = '';
  } else if (input) {
    input.focus();
  }
}

// Preorder specialized handler if using local form instead of mailto:
function handlePreorder(e) {
  e.preventDefault();
  const email = document.getElementById('email');
  const emailVal = email ? email.value : '';
  showToast(`✅ Priority slot reserved for ${emailVal}!`);
  e.target.reset();
}

// Intersection observer for nav active state (only if elements exist)
const sections = document.querySelectorAll('section[id], main[id]');
const navLinks = document.querySelectorAll('.site-nav a');
if (sections.length > 0 && navLinks.length > 0) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href) {
            const isMatch = href.includes('#' + entry.target.id);
            if (isMatch) link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.2 });
  sections.forEach(s => io.observe(s));
}
