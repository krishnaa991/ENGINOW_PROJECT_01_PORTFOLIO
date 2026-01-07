// Smooth scroll
document.querySelectorAll('nav a').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Dark Mode
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or respect OS preference
const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
if (currentTheme === 'light') {
  body.classList.add('light');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click',()=>{
  body.classList.toggle('light');
  
  // Update button text and save preference
  if (body.classList.contains('light')) {
    themeToggle.innerHTML = '☀️';
    localStorage.setItem('theme', 'light');
  } else {
    themeToggle.innerHTML = '🌙';
    localStorage.setItem('theme', 'dark');
  }
});

// Add animation to project cards on load
window.addEventListener('load', () => {
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 300 * index);
  });
});

// Contact Form Validation
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

form.addEventListener('submit', e => {
  e.preventDefault();
  
  if (!nameInput.value || !emailInput.value || !messageInput.value) {
    alert("Please fill all fields");
    return;
  }
  
  // Simple email validation
  const emailRegex = /^[\w\+\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(emailInput.value)) {
    alert("Please enter a valid email address");
    return;
  }
  
  // Show success message
  const successMessage = document.querySelector('.success');
  successMessage.classList.remove('hidden');
  
  // Reset form
  form.reset();
  
  // Hide success message after 5 seconds
  setTimeout(() => {
    successMessage.classList.add('hidden');
  }, 5000);
});
