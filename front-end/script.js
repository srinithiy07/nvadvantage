// mobile menu
const burger = document.querySelector('.burger');
const navlinks = document.querySelector('.navlinks');
burger.addEventListener('click', () => {
  const open = navlinks.style.display === 'flex';
  navlinks.style.display = open ? 'none' : 'flex';
  navlinks.style.flexDirection = 'column';
  navlinks.style.position = 'absolute';
  navlinks.style.top = '78px';
  navlinks.style.left = '0';
  navlinks.style.right = '0';
  navlinks.style.background = 'var(--bg-2)';
  navlinks.style.padding = '20px 32px';
  navlinks.style.borderBottom = '1.5px solid var(--line)';
  navlinks.style.gap = '18px';
});

// active nav link for the current page
const currentPage = document.body.dataset.page;
if (currentPage) {
  document.querySelectorAll('.navlinks a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === currentPage);
  });
}

// reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// count-up stat numbers
const numGrid = document.getElementById('numGrid');
if (numGrid) {
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.count').forEach(c => {
          const target = parseInt(c.dataset.target, 10);
          const valEl = c.querySelector('.val');
          const duration = 1400;
          const start = performance.now();
          function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            valEl.textContent = Math.round(eased * target);
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
        countIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  countIO.observe(numGrid);
}

// event countdown
const eventCard = document.getElementById('eventCard');
const eventCountdown = document.getElementById('eventCountdown');
if (eventCard && eventCountdown) {
  const eventStale = document.getElementById('eventStale');
  const targetDate = new Date(eventCard.dataset.eventDate);
  const pad = n => String(n).padStart(2, '0');
  let timer;
  function tick() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      eventCountdown.style.display = 'none';
      if (eventStale) eventStale.hidden = false;
      clearInterval(timer);
      return;
    }
    eventCountdown.querySelector('[data-unit="days"]').textContent = pad(Math.floor(diff / 86400000));
    eventCountdown.querySelector('[data-unit="hours"]').textContent = pad(Math.floor(diff % 86400000 / 3600000));
    eventCountdown.querySelector('[data-unit="mins"]').textContent = pad(Math.floor(diff % 3600000 / 60000));
    eventCountdown.querySelector('[data-unit="secs"]').textContent = pad(Math.floor(diff % 60000 / 1000));
  }
  tick();
  timer = setInterval(tick, 1000);
}
