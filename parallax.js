/* Paralaks latar: titik-titik dan cahaya bergerak dengan kecepatan berbeda saat halaman di-scroll.
   Hanya mengubah transform dua lapisan tetap, tidak menyentuh isi halaman. Mati otomatis kalau "kurangi gerakan" aktif. */
(function(){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var d = document, b = d.body;
  function layer(id){ var e = d.createElement('div'); e.id = id; e.className = 'par'; e.setAttribute('aria-hidden', 'true'); b.appendChild(e); return e; }
  var dots = layer('par-dots'), orbs = layer('par-orbs');
  d.documentElement.classList.add('par-on');
  var y = 0, queued = false;
  function frame(){
    queued = false;
    /* titik: bergeser pelan, diulang tiap 22px (sama dengan jarak antar titik) jadi tidak pernah kehabisan */
    dots.style.transform = 'translate3d(0,' + (-((y * 0.25) % 22)).toFixed(1) + 'px,0)';
    /* cahaya: melayang di sekitar posisinya, jadi tetap di layar sepanjang halaman */
    orbs.style.transform = 'translate3d(' + (40 * Math.cos(y / 900)).toFixed(1) + 'px,' + (70 * Math.sin(y / 700)).toFixed(1) + 'px,0)';
  }
  function onScroll(){ y = window.pageYOffset || 0; if (!queued){ queued = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
