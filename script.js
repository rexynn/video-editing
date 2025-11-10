// Smooth scroll for navbar links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Hero button scroll animation
document.getElementById('viewWorkBtn').addEventListener('click', () => {
  document.querySelector('#work').scrollIntoView({ behavior: 'smooth' });
});

// Subtle fade-in animation for sections
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
});

document.querySelectorAll('.about, .work, .contact').forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  .hidden { opacity: 0; transform: translateY(40px); transition: all 1s ease; }
  .fade-in { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
