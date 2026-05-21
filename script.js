// HEADER SCROLL
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// MOBILE MENU
const burger = document.getElementById('burger');
const headerRight = document.getElementById('headerRight');
if (burger && headerRight) {
  burger.addEventListener('click', () => {
    headerRight.classList.toggle('open');
    const spans = burger.querySelectorAll('span');
    if (headerRight.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
  headerRight.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      headerRight.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

// FADE-IN ON SCROLL
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      fadeObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => fadeObs.observe(el));

// SHOPS FILTER
const shopFilters = document.querySelectorAll('.shops-filter-btn');
const shopsGrid = document.getElementById('shopsGrid');
if (shopFilters.length && shopsGrid) {
  shopFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      shopFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      shopsGrid.querySelectorAll('.shop-card').forEach(c => {
        if (f === 'all' || c.dataset.city === f) {
          c.style.display = '';
          c.style.animation = 'fadeInUp .4s ease both';
        } else {
          c.style.display = 'none';
        }
      });
    });
  });
}

// CONTACT FORM
const formBtn = document.getElementById('formBtn');
if (formBtn) {
  formBtn.addEventListener('click', () => {
    const name = document.getElementById('formName').value.trim();
    const phone = document.getElementById('formPhone').value.trim();
    if (!name || !phone) {
      alert('Укажите имя и телефон.');
      return;
    }
    formBtn.disabled = true;
    formBtn.textContent = 'Отправлено';
    formBtn.style.background = 'var(--leaf)';
    document.getElementById('formSuccess').style.display = 'block';
  });
}
