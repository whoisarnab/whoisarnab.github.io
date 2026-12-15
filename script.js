const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Update these numbers whenever your totals change.
const portfolioStats = {
  dsaSolved: 0, 
  projectsBuilt: 3,
  achievements: 3,
  certifications: 1
};

const statValues = {
  dsa: Math.max(0, Number(portfolioStats.dsaSolved) || 0),
  projects: Math.max(0, Number(portfolioStats.projectsBuilt) || 0),
  achievements: Math.max(0, Number(portfolioStats.achievements) || 0),
  certifications: Math.max(0, Number(portfolioStats.certifications) || 0)
};

function animateCounter(element, target) {
  const duration = 1100;
  const startTime = performance.now();
  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

document.querySelectorAll('[data-stat]').forEach((element) => {
  const key = element.dataset.stat;
  if (Object.prototype.hasOwnProperty.call(statValues, key)) {
    animateCounter(element, statValues[key]);
  }
});

// Highlight the section currently being viewed.
const sectionLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const observedSections = sectionLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionLinks.forEach(link => link.toggleAttribute('aria-current', link.hash === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-25% 0px -60% 0px' });
  observedSections.forEach(section => sectionObserver.observe(section));
}
