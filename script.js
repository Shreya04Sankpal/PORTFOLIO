
// TYPEWRITER EFFECT
const roles = ["Computer Engineering Student", "Python Developer", "Tech Enthusiast"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingText = document.querySelector('.typewriter-text');

function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 75 : 150;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1000);
});

// SCROLL REVEAL (INTERSECTION OBSERVER)
const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// MOBILE MENU TOGGLE
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// CONTACT FORM RESET
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message Cast into the Ocean! 🌊');
        contactForm.reset();
    });
}

// ── Resume Toggle ──────────────────────
function toggleResume() {
  const card    = document.getElementById('resumeCard');
  const btn     = document.getElementById('resumeToggleBtn');
  const arrow   = document.getElementById('resumeArrow');
  const isOpen  = card.classList.contains('open');

  if (isOpen) {
    card.classList.remove('open');
    btn.classList.remove('active');
    arrow.classList.remove('rotated');
  } else {
    card.classList.add('open');
    btn.classList.add('active');
    arrow.classList.add('rotated');
    // Smooth scroll to card after it opens
    setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
}

// ── Lightbox Open ──────────────────────
function openLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

// ── Lightbox Close ─────────────────────
function closeLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  // close lb download menu too
  closeAllDownloadMenus();
}

// Close lightbox on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});

// Mobile tap-to-flip for cert cards
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', function () {
    // Only activate tap-flip on touch devices
    if (window.matchMedia('(hover: none)').matches) {
      this.classList.toggle('flipped');
    }
  });
});

// ══════════════════════════════════════════════
// RESUME DOWNLOAD — PDF / PNG / JPG
// ══════════════════════════════════════════════
function downloadResume(format) {
  closeAllDownloadMenus();

  const imgSrc = 'resume.png';
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function () {
    const canvas = document.createElement('canvas');
    canvas.width  = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    if (format === 'png') {
      const link = document.createElement('a');
      link.download = 'Shreya_Sankpal_Resume.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } else if (format === 'jpg') {
      // JPG needs white background (no transparency)
      const bgCanvas = document.createElement('canvas');
      bgCanvas.width  = img.naturalWidth;
      bgCanvas.height = img.naturalHeight;
      const bgCtx = bgCanvas.getContext('2d');
      bgCtx.fillStyle = '#ffffff';
      bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
      bgCtx.drawImage(img, 0, 0);
      const link = document.createElement('a');
      link.download = 'Shreya_Sankpal_Resume.jpg';
      link.href = bgCanvas.toDataURL('image/jpeg', 0.95);
      link.click();
    } else if (format === 'pdf') {
      // Convert PNG to PDF using jsPDF via CDN (lazy load)
      if (typeof window.jspdf === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.onload = () => generatePDF(canvas, img);
        document.head.appendChild(script);
      } else {
        generatePDF(canvas, img);
      }
    }
  };
  img.onerror = () => alert('Could not load resume image. Please try PNG or JPG format.');
  img.src = imgSrc;
}

function generatePDF(canvas, img) {
  const { jsPDF } = window.jspdf;
  // A4 dimensions in mm
  const pdfW = 210, pdfH = 297;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const a4Ratio  = pdfW / pdfH;
  let finalW = pdfW, finalH = pdfH;
  if (imgRatio > a4Ratio) {
    finalH = pdfW / imgRatio;
  } else {
    finalW = pdfH * imgRatio;
  }
  const pdf = new jsPDF({ orientation: finalW > finalH ? 'landscape' : 'portrait', unit: 'mm', format: 'a4' });
  const offsetX = (pdfW - finalW) / 2;
  const offsetY = (pdfH - finalH) / 2;
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', offsetX, offsetY, finalW, finalH);
  pdf.save('Shreya_Sankpal_Resume.pdf');
}

// ── Download dropdown toggles ──
function toggleDownloadMenu() {
  const menu    = document.getElementById('downloadMenu');
  const chevron = document.getElementById('dlChevron');
  const isOpen  = menu.classList.contains('open');
  closeAllDownloadMenus();
  if (!isOpen) {
    menu.classList.add('open');
    chevron.classList.add('open');
  }
}

function toggleLbDownloadMenu() {
  const menu    = document.getElementById('lbDownloadMenu');
  const chevron = document.getElementById('lbDlChevron');
  const isOpen  = menu.classList.contains('open');
  closeAllDownloadMenus();
  if (!isOpen) {
    menu.classList.add('open');
    chevron.classList.add('open');
  }
}

function closeAllDownloadMenus() {
  document.querySelectorAll('.download-menu').forEach(m => m.classList.remove('open'));
  document.querySelectorAll('.dl-chevron').forEach(c => c.classList.remove('open'));
}

// Close download dropdown when clicking outside
document.addEventListener('click', function (e) {
  if (!e.target.closest('.download-wrapper')) {
    closeAllDownloadMenus();
  }
});

// ══════════════════════════════════════════════
// SKILLS & TOOLS — Counter, Animations, Filter
// ══════════════════════════════════════════════

// — Skill Counter —
const skillCounterEl = document.getElementById('skillCounter');
const TOTAL_SKILLS = 23; // 6 Core + 5 AI + 3 Cloud + 4 Dev + 3 Certified + 2 legacy skills
let skillCounterDone = false;

function animateSkillCounter(target) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    skillCounterEl.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 35);
}

// — Title underline —
const skTitleUnderline = document.querySelector('.sk-title-underline');

const skHeaderObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    if (entry.target.id === 'skillCounter' && !skillCounterDone) {
      skillCounterDone = true;
      animateSkillCounter(TOTAL_SKILLS);
    }
    if (entry.target.classList.contains('sk-title-underline')) {
      entry.target.classList.add('drawn');
    }
    skHeaderObs.unobserve(entry.target);
  });
}, { threshold: 0.4 });

if (skillCounterEl) skHeaderObs.observe(skillCounterEl);
if (skTitleUnderline) skHeaderObs.observe(skTitleUnderline);

// — Card Animations via IntersectionObserver —
// Each group has its own observer for staggered timing

function makeSkGroupObserver(animClass, staggerMs) {
  return new IntersectionObserver((entries, obs) => {
    // Collect all intersecting cards
    const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
    if (visible.length === 0) return;

    // Sort by data-skidx to preserve visual order
    visible.sort((a, b) => (+a.dataset.skidx || 0) - (+b.dataset.skidx || 0));

    visible.forEach((card, i) => {
      const delay = i * staggerMs;
      setTimeout(() => {
        card.classList.add('sk-visible');
      }, delay);
      obs.unobserve(card);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
}

// Group-specific observers
const cascadeObs   = makeSkGroupObserver('sk-cascade',    50);
const pulseObs     = makeSkGroupObserver('sk-pulse',      80);
const slideLeftObs = makeSkGroupObserver('sk-slide-left', 70);
const flipRevObs   = makeSkGroupObserver('sk-flip-reveal',90);

document.querySelectorAll('.sk-cascade').forEach(c    => cascadeObs.observe(c));
document.querySelectorAll('.sk-pulse').forEach(c       => pulseObs.observe(c));
document.querySelectorAll('.sk-slide-left').forEach(c  => slideLeftObs.observe(c));
document.querySelectorAll('.sk-flip-reveal').forEach(c => flipRevObs.observe(c));

// — Skill Filter Bar —
function filterSkills(category, btn) {
  document.querySelectorAll('.sk-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.sk-card').forEach(card => {
    let match;
    if (category === 'all') {
      match = true;
    } else if (category === 'certified') {
      // Only show cards with the gold badge
      match = card.dataset.skcert === 'gold';
    } else {
      match = card.dataset.skcat === category;
    }
    card.classList.toggle('sk-hidden', !match);
  });
}

// ══════════════════════════════════════════════
// CUSTOM CURSOR + RANDOM PET
// ══════════════════════════════════════════════
(function () {
  const ring = document.getElementById('cursor-ring');
  const dot  = document.getElementById('cursor-dot');
  const petContainer = document.getElementById('pet-container');
  if (!ring || !dot || !petContainer) return; // safety check

  // 1. RANDOM PET INJECTION
  const petsHtml = [
    // 0: Fluffy White Cat
    `<div class="pet pet-cat">
      <div class="c-tail"></div>
      <div class="c-paw c-paw-l"></div>
      <div class="c-paw c-paw-r"></div>
      <div class="c-body">
        <div class="c-belly"></div>
        <div class="c-ear c-ear-l"></div>
        <div class="c-ear c-ear-r"></div>
        <div class="c-eye c-eye-l"></div>
        <div class="c-eye c-eye-r"></div>
        <div class="c-blush c-blush-l"></div>
        <div class="c-blush c-blush-r"></div>
        <div class="c-nose"></div>
        <div class="c-mouth c-mouth-l"></div>
        <div class="c-mouth c-mouth-r"></div>
        <div class="c-whisker c-whisker-1"></div>
        <div class="c-whisker c-whisker-2"></div>
        <div class="c-whisker c-whisker-3"></div>
        <div class="c-whisker c-whisker-4"></div>
      </div>
    </div>`,
    
    // 1: Chubby White Puppy
    `<div class="pet pet-dog">
      <div class="d-tail"></div>
      <div class="d-paw d-paw-l"></div>
      <div class="d-paw d-paw-r"></div>
      <div class="d-body">
        <div class="d-spot"></div>
        <div class="d-head">
          <div class="d-ear d-ear-l"></div>
          <div class="d-ear d-ear-r"></div>
          <div class="d-eye d-eye-l"></div>
          <div class="d-eye d-eye-r"></div>
          <div class="d-blush d-blush-l"></div>
          <div class="d-blush d-blush-r"></div>
          <div class="d-tongue"></div>
          <div class="d-nose"></div>
        </div>
      </div>
    </div>`,

    // 2: Tiny White Bunny
    `<div class="pet pet-bunny">
      <div class="b-tail"></div>
      <div class="b-body">
        <div class="b-ear b-ear-l"></div>
        <div class="b-ear b-ear-r"></div>
        <div class="b-eye b-eye-l"></div>
        <div class="b-eye b-eye-r"></div>
        <div class="b-blush b-blush-l"></div>
        <div class="b-blush b-blush-r"></div>
        <div class="b-nose"></div>
        <div class="b-mouth"></div>
      </div>
    </div>`,

    // 3: Round White Bear Cub
    `<div class="pet pet-bear">
      <div class="br-arm br-arm-l"></div>
      <div class="br-arm br-arm-r"></div>
      <div class="br-body">
        <div class="br-belly"></div>
        <div class="br-ear br-ear-l"></div>
        <div class="br-ear br-ear-r"></div>
        <div class="br-eye br-eye-l"></div>
        <div class="br-eye br-eye-r"></div>
        <div class="br-snout">
          <div class="br-nose"></div>
        </div>
        <div class="br-blush br-blush-l"></div>
        <div class="br-blush br-blush-r"></div>
      </div>
    </div>`,

    // 4: Fluffy White Chick
    `<div class="pet pet-chick">
      <div class="k-foot k-foot-l"></div>
      <div class="k-foot k-foot-r"></div>
      <div class="k-body">
        <div class="k-wing k-wing-l"></div>
        <div class="k-wing k-wing-r"></div>
        <div class="k-crest k-crest-1"></div>
        <div class="k-crest k-crest-2"></div>
        <div class="k-crest k-crest-3"></div>
        <div class="k-eye k-eye-l"></div>
        <div class="k-eye k-eye-r"></div>
        <div class="k-beak-bot"></div>
        <div class="k-beak-top"></div>
        <div class="k-blush k-blush-l"></div>
        <div class="k-blush k-blush-r"></div>
      </div>
    </div>`
  ];

  const randomIdx = Math.floor(Math.random() * petsHtml.length);
  petContainer.innerHTML = petsHtml[randomIdx];

  // 2. CURSOR & DOM LOGIC
  let mouseX = window.innerWidth  / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX, cursorY = mouseY;
  let petX    = mouseX, petY    = mouseY;
  let prevPetX = mouseX;
  let prevPetY = mouseY;
  let petFlipped = false;
  let idleTimer = null;

  // ENTC Easter egg
  let typedKeys = '';
  document.addEventListener('keydown', (e) => {
    typedKeys += e.key.toLowerCase();
    if (typedKeys.length > 4) typedKeys = typedKeys.slice(-4);
    if (typedKeys === 'entc') {
      petContainer.classList.add('egg-jump');
      setTimeout(() => petContainer.classList.remove('egg-jump'), 500);
    }
  });

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';

    petContainer.classList.remove('idle');
    petContainer.classList.add('moving');
    
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      petContainer.classList.remove('moving');
      petContainer.classList.add('idle');
    }, 1500);
  });

  const hoverTargets = document.querySelectorAll(
    'a, button, .nc-card, .sk-card, .cert-card, .contact-item, ' +
    '.download-main-btn, .skill-card, label'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  document.addEventListener('mousedown', () => {
    ring.classList.remove('clicking');
    void ring.offsetWidth;
    ring.classList.add('clicking');
  });
  document.addEventListener('mouseup', () => ring.classList.remove('clicking'));

  function lerp(a, b, t) { return a + (b - a) * t; }

  function animate() {
    cursorX = lerp(cursorX, mouseX, 0.12);
    cursorY = lerp(cursorY, mouseY, 0.12);
    ring.style.left = cursorX + 'px';
    ring.style.top  = cursorY + 'px';

    prevPetX = petX;
    prevPetY = petY;
    petX = lerp(petX, mouseX, 0.04);
    petY = lerp(petY, mouseY, 0.04);
    petContainer.style.left = petX + 'px';
    petContainer.style.top  = petY + 'px';

    const dx = petX - prevPetX;
    const dy = petY - prevPetY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    
    if (Math.abs(dx) > 0.08) {
      const shouldFlip = dx < 0;
      if (shouldFlip !== petFlipped) {
        petFlipped = shouldFlip;
        petContainer.classList.toggle('flip', shouldFlip);
      }
    }

    if (dist > 8) {
      petContainer.style.animationDuration = '0.5s'; // faster
    } else if (dist < 2) {
      petContainer.style.animationDuration = '1.5s'; // slower
    } else {
      petContainer.style.animationDuration = '1s';
    }

    requestAnimationFrame(animate);
  }

  // 3. PET TOGGLE LOGIC
  const petToggleBtn = document.getElementById('pet-toggle-btn');
  if (petToggleBtn) {
    // Check saved state
    const isPetDisabled = localStorage.getItem('shreya_pet_disabled') === 'true';
    if (isPetDisabled) {
      petContainer.classList.add('pet-disabled');
      petToggleBtn.innerHTML = '✧';
      petToggleBtn.style.opacity = '0.5';
    }

    petToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isDisabled = petContainer.classList.toggle('pet-disabled');
      localStorage.setItem('shreya_pet_disabled', isDisabled);
      petToggleBtn.innerHTML = isDisabled ? '✧' : '✦';
      petToggleBtn.style.opacity = isDisabled ? '0.5' : '1';
    });
  }

  animate();
})();
