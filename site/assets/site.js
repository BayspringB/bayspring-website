// Small reveal-on-scroll observer + portfolio filter
(function(){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Portfolio filter chips
  document.querySelectorAll('[data-filter-bar]').forEach(bar=>{
    const items = document.querySelectorAll('[data-filter-item]');
    bar.addEventListener('click', (e)=>{
      const chip = e.target.closest('.chip');
      if(!chip) return;
      bar.querySelectorAll('.chip').forEach(c=>c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const f = chip.dataset.filter;
      items.forEach(it=>{
        const tags = (it.dataset.tags||'').split(/\s+/);
        it.style.display = (f === 'all' || tags.includes(f)) ? '' : 'none';
      });
    });
  });

  // Simple form noop — skipped for forms that submit to a real backend (e.g. Netlify Forms)
  document.querySelectorAll('[data-form]').forEach(form=>{
    if(form.hasAttribute('data-netlify')) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      if(btn){ btn.textContent = 'Sent ✓'; btn.disabled = true; }
    });
  });
})();
