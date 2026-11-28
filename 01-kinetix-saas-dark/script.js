// Mobile navigation drawer toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  // Close mobile menu when clicking a link
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// Monthly / Annual pricing toggle
const billingButtons = document.querySelectorAll('.billing-btn');
const priceAmounts = document.querySelectorAll('.price-amount');

billingButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.billing;

    billingButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    priceAmounts.forEach((el) => {
      const nextPrice = el.dataset[mode];
      if (nextPrice) {
        el.textContent = nextPrice;
      }
    });
  });
});
