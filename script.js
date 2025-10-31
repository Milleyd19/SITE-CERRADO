// script.js

// menu mobile toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  if (nav.style.display === 'flex') {
    nav.style.display = '';
  } else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '0';
  }
});

// smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile menu if open
      if (window.innerWidth < 900 && nav) nav.style.display = '';
    }
  });
});

// accordion behavior
document.querySelectorAll('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const open = panel.style.display === 'block';
    // close all
    document.querySelectorAll('.acc-panel').forEach(p => p.style.display = 'none');
    if (!open) panel.style.display = 'block';
  });
});

// lightbox
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbClose = document.getElementById('lb-close');

gallery && gallery.addEventListener('click', (e) => {
  const img = e.target.closest('img');
  if (!img) return;
  lbImg.src = img.src;
  lbImg.alt = img.alt || '';
  lbCaption.textContent = img.alt || '';
  lightbox.classList.add('show');
  lightbox.setAttribute('aria-hidden','false');
});

lbClose && lbClose.addEventListener('click', () => {
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden','true');
  lbImg.src = '';
});

// close lightbox by clicking background
lightbox && lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden','true');
    lbImg.src = '';
  }
});

// set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();