const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const img = (id, width = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

const state = {
  cart: 0,
  activeFilter: 'all',
  selectedVehicle: {
    year: '2024',
    make: 'BMW',
    model: 'M4 Competition',
    engine: 'S58 3.0L Twin Turbo'
  }
};

const products = [
  {
    title: 'Carbon Ceramic Brake Rotor Kit',
    category: 'brakes',
    sku: 'BRK-CC-921',
    rating: '4.9 ★',
    price: '$899',
    image: img('13119000', 1100),
    desc: 'Track-focused rotor and pad package with low-dust street compound.'
  },
  {
    title: 'Competition Timing Service Set',
    category: 'engine',
    sku: 'ENG-TCK-442',
    rating: '4.8 ★',
    price: '$429',
    image: img('5121547', 1100),
    desc: 'Water pump, timing hardware, seals and reinforced belt assembly.'
  },
  {
    title: 'Twin-Scroll Turbo Hardware Pack',
    category: 'turbo',
    sku: 'TRB-BST-708',
    rating: '5.0 ★',
    price: '$1,249',
    image: img('12765661', 1100),
    desc: 'Boost-safe hardware kit with gaskets, studs and thermal accessories.'
  },
  {
    title: 'High-Flow Intake Conversion',
    category: 'engine',
    sku: 'INT-HF-330',
    rating: '4.7 ★',
    price: '$319',
    image: img('5308205', 1100),
    desc: 'Dyno-inspired intake route with heat shielding and silicone couplers.'
  },
  {
    title: 'DOHC Valve Cover Seal Kit',
    category: 'service',
    sku: 'SRV-DOHC-118',
    rating: '4.8 ★',
    price: '$129',
    image: img('13118988', 1100),
    desc: 'OEM-grade seals and fasteners for leak-free engine maintenance.'
  },
  {
    title: 'Race Cooling Expansion Pack',
    category: 'service',
    sku: 'CLG-RCE-640',
    rating: '4.9 ★',
    price: '$559',
    image: img('9545747', 1100),
    desc: 'Performance cooling bundle for repeated high-load driving cycles.'
  }
];

const viewerFrames = [
  img('5121547', 1400),
  img('13119000', 1400),
  img('12765661', 1400),
  img('5308205', 1400),
  img('13118988', 1400),
  img('9545747', 1400)
];
let viewerIndex = 0;

function vehicleName() {
  const { year, make, model } = state.selectedVehicle;
  return `${year} ${make} ${model}`;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateVehicleUI(shouldNotify = false) {
  $('#activeVehicle').textContent = vehicleName();
  $('#fitBannerVehicle').textContent = vehicleName();
  if (shouldNotify) showToast(`Garage updated: ${vehicleName()}`);
}

function addToCart(productName = 'Competition Service Kit') {
  state.cart += 1;
  $('#cartCount').textContent = state.cart;
  showToast(`${productName} added to cart`);
}

function renderProducts() {
  const grid = $('#productGrid');
  const template = $('#productTemplate');
  const query = $('#searchInput').value.trim().toLowerCase();
  const filtered = products.filter(product => {
    const matchesFilter = state.activeFilter === 'all' || product.category === state.activeFilter;
    const matchesQuery = !query || `${product.title} ${product.desc} ${product.sku}`.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  grid.innerHTML = '';
  filtered.forEach(product => {
    const node = template.content.cloneNode(true);
    const card = $('.product-card', node);
    const image = $('img', node);
    image.src = product.image;
    image.alt = product.title;
    image.onerror = () => {
      image.src = `assets/local/${product.category === 'turbo' ? 'turbo' : product.category === 'brakes' ? 'brake-rotor' : 'engine'}.svg`;
      image.style.objectFit = 'contain';
      image.style.padding = '46px';
      image.style.background = 'radial-gradient(circle at 50% 40%, rgba(0,240,255,.22), #0b0d10 70%)';
    };
    $('.sku', node).textContent = product.sku;
    $('.rating', node).textContent = product.rating;
    $('h3', node).textContent = product.title;
    $('p', node).textContent = product.desc;
    $('.product-foot strong', node).textContent = product.price;
    $('.quick-add', node).addEventListener('click', () => addToCart(product.title));
    $('.chip-btn', node).addEventListener('click', () => {
      document.querySelector('#pdp').scrollIntoView({ behavior: 'smooth' });
      showToast(`Opening ${product.title} detail view`);
    });
    grid.appendChild(node);
    requestAnimationFrame(() => card.classList.add('visible'));
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">No matching verified parts found. Try another keyword or category.</div>`;
  }
}

function setViewerFrame(index) {
  viewerIndex = (index + viewerFrames.length) % viewerFrames.length;
  const viewerImage = $('#viewerImage');
  viewerImage.style.opacity = '0';
  setTimeout(() => {
    viewerImage.src = viewerFrames[viewerIndex];
    $('#viewerFrameText').textContent = `Frame ${String(viewerIndex + 1).padStart(2, '0')} / ${String(viewerFrames.length).padStart(2, '0')}`;
    viewerImage.style.opacity = '1';
  }, 90);
}

function initViewer() {
  const viewer = $('#partViewer');
  let startX = 0;
  let dragging = false;
  let lastStep = 0;

  const start = x => {
    dragging = true;
    startX = x;
    lastStep = 0;
    $('#swipeHint').classList.add('hidden');
    viewer.classList.remove('zoom');
  };
  const move = x => {
    if (!dragging) return;
    const delta = x - startX;
    const step = Math.trunc(delta / 46);
    if (step !== lastStep) {
      setViewerFrame(viewerIndex + Math.sign(step - lastStep));
      lastStep = step;
    }
  };
  const end = () => { dragging = false; };

  viewer.addEventListener('pointerdown', event => {
    viewer.setPointerCapture(event.pointerId);
    start(event.clientX);
  });
  viewer.addEventListener('pointermove', event => move(event.clientX));
  viewer.addEventListener('pointerup', end);
  viewer.addEventListener('pointercancel', end);
  viewer.addEventListener('dblclick', () => {
    viewer.classList.toggle('zoom');
    $('#swipeHint').classList.add('hidden');
  });

  $('#prevFrame').addEventListener('click', () => setViewerFrame(viewerIndex - 1));
  $('#nextFrame').addEventListener('click', () => setViewerFrame(viewerIndex + 1));
  $('#zoomViewer').addEventListener('click', () => viewer.classList.toggle('zoom'));
}

const garageSteps = [
  { key: 'year', label: 'Select year', options: ['2026', '2025', '2024', '2023', '2022', '2021'] },
  { key: 'make', label: 'Select make', options: ['BMW', 'Toyota', 'Nissan', 'Honda', 'Ford', 'Mercedes'] },
  { key: 'model', label: 'Select model', options: ['M4 Competition', 'Supra GR', 'GT-R R35', 'Civic Type R', 'Mustang GT', 'AMG C63'] },
  { key: 'engine', label: 'Select engine', options: ['S58 3.0L Twin Turbo', 'B58 3.0L Turbo', 'VR38DETT 3.8L', 'K20C1 2.0L Turbo', '5.0L Coyote V8', 'M177 4.0L BiTurbo'] }
];
let garageIndex = 0;

function openGarageSheet() {
  garageIndex = 0;
  renderGarageStep();
  $('#garageSheet').classList.add('open');
  $('#garageSheet').setAttribute('aria-hidden', 'false');
  document.body.classList.add('sheet-open');
}

function closeGarageSheet() {
  $('#garageSheet').classList.remove('open');
  $('#garageSheet').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sheet-open');
}

function renderGarageStep() {
  const step = garageSteps[garageIndex];
  $('#garageTitle').textContent = step.label;
  $('#garageProgress').style.width = `${((garageIndex + 1) / garageSteps.length) * 100}%`;
  const container = $('#garageStep');
  container.innerHTML = `<div class="garage-options"></div>`;
  const options = $('.garage-options', container);
  step.options.forEach(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `${option}<small>${garageIndex === 0 ? 'Model year' : garageIndex === 1 ? 'Vehicle brand' : garageIndex === 2 ? 'Compatible platform' : 'Engine variant'}</small>`;
    button.addEventListener('click', () => {
      state.selectedVehicle[step.key] = option;
      garageIndex += 1;
      if (garageIndex >= garageSteps.length) {
        closeGarageSheet();
        updateVehicleUI(true);
        renderProducts();
      } else {
        renderGarageStep();
      }
    });
    options.appendChild(button);
  });
}

function initLocationDemo() {
  const output = $('#locationOutput');
  const handler = () => {
    if (!('geolocation' in navigator)) {
      output.textContent = 'Geolocation is not available in this browser.';
      showToast('Location not supported in this browser');
      return;
    }
    output.textContent = 'Checking your location permission...';
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      output.textContent = `Nearby fitment-center search ready. Your demo coordinates: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}.`;
      showToast('Live location captured successfully');
    }, () => {
      output.textContent = 'Location permission was blocked or unavailable. The UI still works as a demo.';
      showToast('Location permission blocked');
    }, { enableHighAccuracy: true, timeout: 9000, maximumAge: 0 });
  };
  $('#locationBtn').addEventListener('click', handler);
  $('#locationBtnBottom').addEventListener('click', handler);
}

function initInteractions() {
  $('#menuBtn').addEventListener('click', () => $('#mobileMenu').classList.toggle('open'));
  $$('#mobileMenu a').forEach(link => link.addEventListener('click', () => $('#mobileMenu').classList.remove('open')));

  $('#openGarage').addEventListener('click', openGarageSheet);
  $('#openGarageHero').addEventListener('click', openGarageSheet);
  $$('[data-close-sheet]').forEach(el => el.addEventListener('click', closeGarageSheet));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeGarageSheet(); });

  $('#stickyAdd').addEventListener('click', () => addToCart());

  $('#searchInput').addEventListener('input', renderProducts);
  $$('#filterTabs button').forEach(button => {
    button.addEventListener('click', () => {
      $$('#filterTabs button').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      state.activeFilter = button.dataset.filter;
      renderProducts();
    });
  });

  $$('.laser-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      showToast(`${category} category selected`);
      document.querySelector('#catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function initScrollEffects() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => observer.observe(el));

  const sticky = $('.sticky-add');
  const chips = $$('.part-chip');
  window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    const heroProgress = Math.min(scroll / 720, 1);
    chips.forEach((chip, index) => {
      const direction = index % 2 ? 1 : -1;
      chip.style.transform = `translate(${direction * heroProgress * (70 + index * 15)}px, ${heroProgress * (40 + index * 20)}px) rotate(${direction * heroProgress * 12}deg)`;
    });
    sticky.classList.toggle('show', scroll > 980);
  }, { passive: true });

  const glow = $('.cursor-glow');
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

function initImageFallbacks() {
  $$('img').forEach(image => {
    image.addEventListener('error', () => {
      if (image.dataset.fallbackApplied) return;
      image.dataset.fallbackApplied = 'true';
      image.src = 'assets/local/engine.svg';
      image.style.objectFit = 'contain';
      image.style.padding = '40px';
      image.style.background = 'radial-gradient(circle at 50% 42%, rgba(0,240,255,.20), #090b0d 70%)';
    });
  });
}

function boot() {
  initImageFallbacks();
  renderProducts();
  initViewer();
  initInteractions();
  initScrollEffects();
  initLocationDemo();
  updateVehicleUI(false);
  $('#cartCount').textContent = state.cart;
}

document.addEventListener('DOMContentLoaded', boot);
