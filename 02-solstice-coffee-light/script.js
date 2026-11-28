// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// Interactive Menu Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter;

    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    menuItems.forEach((item) => {
      const matches = category === 'all' || item.dataset.category === category;
      item.classList.toggle('is-hidden', !matches);
    });
  });
});

// Tasting Reservation Form Feedback
const tastingForm = document.getElementById('tastingForm');
const formFeedback = document.getElementById('formFeedback');

if (tastingForm && formFeedback) {
  tastingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const guestName = document.getElementById('guestName').value.trim();
    const seats = document.getElementById('guestSeats').value;

    formFeedback.textContent = `Spot reserved for ${guestName} (${seats} ${
      seats === '1' ? 'guest' : 'guests'
    }). See you Saturday at 10:00!`;
    tastingForm.reset();
  });
}
