// AOS Animation Initialization
AOS.init({ duration: 800, once: true });

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// Validation Functions
function validateAlpha(s) { 
  return /^[A-Za-z\s]+$/.test(s.trim()); 
}

function validatePhone(p) { 
  return /^\d{11}$/.test(p); 
}

function validateEmail(e) { 
  return /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(e); 
}

// Reservation Form Handler
const resForm = document.getElementById('reservationForm');
if (resForm) {
  resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName');
    const phone = document.getElementById('resPhone');
    const email = document.getElementById('resEmail');
    let valid = true;
    
    [name, phone, email].forEach(f => f.classList.remove('is-invalid'));
    
    if (!validateAlpha(name.value)) { 
      name.classList.add('is-invalid'); 
      valid = false; 
    }
    if (!validatePhone(phone.value)) { 
      phone.classList.add('is-invalid'); 
      valid = false; 
    }
    if (!validateEmail(email.value)) { 
      email.classList.add('is-invalid'); 
      valid = false; 
    }
    
    const msg = document.getElementById('resMessage');
    if (valid) { 
      msg.innerHTML = '<div class="alert alert-success">Reservation confirmed! We\'ll contact you soon.</div>'; 
      resForm.reset(); 
      setTimeout(() => msg.innerHTML = '', 4000); 
    } else { 
      msg.innerHTML = '<div class="alert alert-danger">Please fix errors: Name (alphabets only), 11-digit phone, valid email.</div>'; 
    }
  });
}

// Feedback Form Handler
const fbForm = document.getElementById('feedbackForm');
if (fbForm) {
  fbForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fbName');
    const email = document.getElementById('fbEmail');
    let valid = true;
    
    name.classList.remove('is-invalid');
    email.classList.remove('is-invalid');
    
    if (!validateAlpha(name.value)) { 
      name.classList.add('is-invalid'); 
      valid = false; 
    }
    if (!validateEmail(email.value)) { 
      email.classList.add('is-invalid'); 
      valid = false; 
    }
    
    const msg = document.getElementById('fbMessageSuccess');
    if (valid) { 
      msg.innerHTML = '<div class="alert alert-success">Thank you for your valuable feedback!</div>'; 
      fbForm.reset(); 
      setTimeout(() => msg.innerHTML = '', 4000); 
    } else { 
      msg.innerHTML = '<div class="alert alert-danger">Please fix errors: Name (alphabets only), valid email.</div>'; 
    }
  });
}

// Active Link Highlight
function setActiveLink() {
  const currentPage = window.location.pathname.split('/').pop();
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Smooth Scroll (for same page links)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Run on page load
document.addEventListener('DOMContentLoaded', setActiveLink);