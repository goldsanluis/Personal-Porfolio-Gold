/* ════════════════════════════════
   script.js — Gold's Portfolio
   All interactive behaviour lives here
════════════════════════════════ */

// ── 1. PAGE LOADER
// Hides the loading screen once the page fully loads
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1500);
});


// ── 2. CUSTOM CURSOR
// Moves a gold dot + ring that follows the mouse
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0;   // mouse position
let rx = 0, ry = 0;   // ring position (lags behind for smooth feel)

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  // Dot snaps directly to mouse
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';

  // Ring follows with a slight delay (lerp)
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();


// ── 3. CURSOR HOVER EFFECT
// Makes the cursor grow when hovering over clickable elements
document.querySelectorAll('a, button, .interest-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width      = '18px';
    cursor.style.height     = '18px';
    cursor.style.background = 'var(--g4)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width      = '10px';
    cursor.style.height     = '10px';
    cursor.style.background = 'var(--g3)';
  });
});


// ── 4. SKILL BAR SCROLL ANIMATION
// Skill bars animate in when the user scrolls to the skills section
const bars = document.querySelectorAll('.bar-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const w = entry.target.dataset.w;
      entry.target.style.width = (parseFloat(w) * 100) + '%';
      entry.target.classList.add('animate');
    }
  });
}, { threshold: 0.3 });

bars.forEach(bar => {
  bar.style.width = '0%';   // start at 0 before animating
  skillObserver.observe(bar);
});
