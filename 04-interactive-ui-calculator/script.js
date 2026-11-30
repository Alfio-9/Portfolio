(() => {
  // --- WIDGET 1: Real-Time Quote & ROI Calculator ---
  const pagesRange = document.getElementById('pagesRange');
  const pagesOutput = document.getElementById('pagesOutput');
  const trafficRange = document.getElementById('trafficRange');
  const trafficOutput = document.getElementById('trafficOutput');
  const tierBtns = document.querySelectorAll('.tier-btn');
  const addonInputs = document.querySelectorAll('.addon-input');
  const currBtns = document.querySelectorAll('.curr-btn');

  const totalPriceEl = document.getElementById('totalPrice');
  const deliveryDaysEl = document.getElementById('deliveryDays');
  const convLiftEl = document.getElementById('convLift');
  const extraLeadsEl = document.getElementById('extraLeads');
  const brkSectionsEl = document.getElementById('brkSections');
  const brkBasePriceEl = document.getElementById('brkBasePrice');
  const brkAddonsPriceEl = document.getElementById('brkAddonsPrice');
  const brkSavingsEl = document.getElementById('brkSavings');
  const copyQuoteBtn = document.getElementById('copyQuoteBtn');

  let currencySymbol = '$';
  let currencyRate = 1;
  let activeMultiplier = 1.35;
  let baseDays = 3;

  const formatMoney = (usdAmount) => {
    const converted = Math.round(usdAmount * currencyRate);
    return `${currencySymbol}${converted.toLocaleString('en-US')}`;
  };

  const updateCalculator = () => {
    const sections = parseInt(pagesRange.value, 10);
    const visitors = parseInt(trafficRange.value, 10);

    pagesOutput.textContent = `${sections} ${sections === 1 ? 'section' : 'sections'}`;
    trafficOutput.textContent = `${visitors.toLocaleString('en-US')} / mo`;

    // Base price calculation ($20 per section * complexity multiplier)
    const rawBaseUSD = Math.round(sections * 20 * activeMultiplier);

    // Add-ons calculation
    let addonsUSD = 0;
    let liftBonus = 1.2; // base lift %
    let expressSelected = false;

    addonInputs.forEach((input) => {
      const addonBase = parseInt(input.value, 10);
      const smallTag = input.closest('.addon-check').querySelector('[data-addon-price]');
      if (smallTag) {
        smallTag.textContent = `+${formatMoney(addonBase)}`;
      }
      if (input.checked) {
        addonsUSD += addonBase;
        liftBonus += parseFloat(input.dataset.lift || '0');
        if (addonBase === 30) {
          expressSelected = true;
        }
      }
    });

    const totalUSD = rawBaseUSD + addonsUSD;
    const estDays = Math.max(1, expressSelected ? Math.ceil((baseDays + Math.floor(sections / 3)) * 0.5) : baseDays + Math.floor(sections / 3));
    const projectedLeads = Math.round((visitors * (liftBonus / 100)) * 0.95);

    totalPriceEl.textContent = formatMoney(totalUSD);
    deliveryDaysEl.textContent = `${estDays} ${estDays === 1 ? 'Day' : 'Days'}`;
    convLiftEl.textContent = `+${liftBonus.toFixed(2)}%`;
    extraLeadsEl.textContent = `+${projectedLeads.toLocaleString('en-US')} leads / mo`;

    brkSectionsEl.textContent = String(sections);
    brkBasePriceEl.textContent = formatMoney(rawBaseUSD);
    brkAddonsPriceEl.textContent = formatMoney(addonsUSD);
    brkSavingsEl.textContent = `${formatMoney(240)} / yr saved`;
  };

  pagesRange.addEventListener('input', updateCalculator);
  trafficRange.addEventListener('input', updateCalculator);

  tierBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tierBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeMultiplier = parseFloat(btn.dataset.multiplier);
      baseDays = parseInt(btn.dataset.days, 10);
      updateCalculator();
    });
  });

  addonInputs.forEach((input) => {
    input.addEventListener('change', updateCalculator);
  });

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currencySymbol = btn.dataset.symbol;
      currencyRate = parseFloat(btn.dataset.rate);
      updateCalculator();
      updatePricingTable();
    });
  });

  copyQuoteBtn.addEventListener('click', () => {
    const summaryText = `Estimate: ${totalPriceEl.textContent} (${pagesOutput.textContent}, ${deliveryDaysEl.textContent} turnaround, ${convLiftEl.textContent} conversion lift)`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText);
    }
    const original = copyQuoteBtn.textContent;
    copyQuoteBtn.textContent = '✓ Estimate Copied to Clipboard!';
    setTimeout(() => {
      copyQuoteBtn.textContent = original;
    }, 2000);
  });

  // --- WIDGET 2: Pricing Matrix with Annual Toggle & Seat Slider ---
  const billingSwitch = document.getElementById('billingSwitch');
  const lblMonthly = document.getElementById('lblMonthly');
  const lblAnnual = document.getElementById('lblAnnual');
  const seatSlider = document.getElementById('seatSlider');
  const seatCountLabel = document.getElementById('seatCountLabel');
  const priceNums = document.querySelectorAll('.price-num');
  const billedNotes = document.querySelectorAll('[data-billed-note]');

  let isAnnual = false;

  const updatePricingTable = () => {
    const seats = parseInt(seatSlider.value, 10);
    seatCountLabel.textContent = `${seats} ${seats === 1 ? 'user' : 'users'}`;

    priceNums.forEach((el) => {
      const base = parseInt(el.dataset.base, 10);
      const perSeat = parseInt(el.dataset.seat, 10);
      const monthlyTotal = base + seats * perSeat;
      const finalUSD = isAnnual ? Math.round(monthlyTotal * 0.8) : monthlyTotal;
      el.textContent = formatMoney(finalUSD);
    });

    billedNotes.forEach((note) => {
      note.textContent = `${isAnnual ? 'Billed annually (20% off)' : 'Billed monthly'} · Includes ${seats} ${seats === 1 ? 'seat' : 'seats'}`;
    });
  };

  billingSwitch.addEventListener('click', () => {
    isAnnual = !isAnnual;
    billingSwitch.setAttribute('aria-checked', String(isAnnual));
    lblMonthly.classList.toggle('active', !isAnnual);
    lblAnnual.classList.toggle('active', isAnnual);
    updatePricingTable();
  });

  seatSlider.addEventListener('input', updatePricingTable);

  // --- WIDGET 3: Filterable Bento Component Catalog ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const miniCards = document.querySelectorAll('.mini-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      miniCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // --- WIDGET 4: Accessible FAQ Accordion ---
  const accTriggers = document.querySelectorAll('.acc-trigger');

  accTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.acc-item');
      const panel = item.querySelector('.acc-panel');
      const isOpen = item.classList.contains('is-open');

      // Close other items for a clean single-open accordion
      document.querySelectorAll('.acc-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.acc-panel').hidden = true;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });

  // Initial calculation render
  updateCalculator();
  updatePricingTable();
})();
