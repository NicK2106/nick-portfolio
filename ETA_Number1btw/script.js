// Navigation menu
const menuButton = document.getElementById('menuButton');
const mainNav = document.getElementById('mainNav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    mainNav.classList.toggle('nav-open');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mainNav.classList.remove('nav-open'));
  });
}

// Highlight the current navigation section.
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.main-nav a')];

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach(section => sectionObserver.observe(section));
}

// Hero video sound toggle.
const video = document.querySelector('.hero-video');
const soundToggle = document.getElementById('soundToggle');

if (video && soundToggle) {
  soundToggle.addEventListener('click', () => {
    video.muted = !video.muted;
    soundToggle.innerHTML = video.muted
      ? 'SOUND OFF <span>♪</span>'
      : 'SOUND ON <span>♫</span>';
  });
}

// Scroll reveal for headings, profile, project cards, and contact content.
const revealItems = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach(item => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealItems.forEach(item => revealObserver.observe(item));
}

// Custom cursor: subtle dot + ring, with VIEW label over project artwork.
// It is disabled automatically on touch devices and reduced-motion settings.
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const cursorLabel = document.querySelector('.cursor-label');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cursor && cursorDot && cursorRing && finePointer && !reduceMotion) {
  let ringX = window.innerWidth / 2;
  let ringY = window.innerHeight / 2;
  let pointerX = ringX;
  let pointerY = ringY;
  let rafPending = false;

  const moveCursor = event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursorDot.style.transform = `translate(${pointerX}px, ${pointerY}px) translate(-50%, -50%)`;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        ringX += (pointerX - ringX) * 0.28;
        ringY += (pointerY - ringY) * 0.28;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
        rafPending = false;
        if (Math.abs(pointerX - ringX) > 0.5 || Math.abs(pointerY - ringY) > 0.5) {
          requestAnimationFrame(function follow() {
            ringX += (pointerX - ringX) * 0.28;
            ringY += (pointerY - ringY) * 0.28;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
            if (Math.abs(pointerX - ringX) > 0.5 || Math.abs(pointerY - ringY) > 0.5) {
              requestAnimationFrame(follow);
            }
          });
        }
      });
    }
  };

  document.addEventListener('pointermove', moveCursor);
  document.addEventListener('pointerenter', () => cursor.classList.add('is-active'));
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));

  document.querySelectorAll('.project-art').forEach(item => {
    item.addEventListener('pointerenter', () => {
      cursor.classList.add('is-view');
      cursorLabel.textContent = 'VIEW';
    });
    item.addEventListener('pointerleave', () => {
      cursor.classList.remove('is-view');
      cursorLabel.textContent = '';
    });
  });

  document.querySelectorAll('a, button').forEach(item => {
    if (item.classList.contains('project-art')) return;
    item.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
    item.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
  });
}

// Scroll polish: fade the hero as it naturally leaves the viewport and
// update a thin reading-progress line. The page remains a single document.
const heroSection = document.querySelector('.hero');
const progressBar = document.getElementById('scrollProgress');
let scrollFramePending = false;
const updatePageMotion = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = `${maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0}%`;
  if (heroSection && !reduceMotion) {
    const fadeDistance = Math.max(1, heroSection.offsetHeight * 0.72);
    const fade = Math.min(1, Math.max(0, scrollTop / fadeDistance));
    const heroContent = heroSection.querySelector('.hero-center');
    if (heroContent) {
      heroContent.style.opacity = String(1 - fade);
      heroContent.style.transform = `translateY(${-fade * 22}px)`;
    }
  }
  scrollFramePending = false;
};
window.addEventListener('scroll', () => {
  if (!scrollFramePending) {
    window.requestAnimationFrame(updatePageMotion);
    scrollFramePending = true;
  }
}, { passive: true });
updatePageMotion();

// Project filters keep the existing grid; they only show/hide categories.
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('#projectGrid .project');
const workCount = document.getElementById('workCount');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const chosen = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let visibleCount = 0;
    projectCards.forEach(card => {
      const visible = chosen === 'all' || card.dataset.category === chosen;
      card.classList.toggle('is-filtered', !visible);
      if (visible) visibleCount++;
    });
    if (workCount) workCount.textContent = `${String(visibleCount).padStart(2, '0')} PROJECT${visibleCount === 1 ? '' : 'S'}`;
  });
});

// Click any project to view its full image. Cards can also support MP4 later.
const artworkModal = document.getElementById('artworkModal');
const modalMedia = document.getElementById('modalMedia');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalClose = artworkModal?.querySelector('.modal-close');
let lastFocusedArtwork = null;
const closeArtworkPreview = () => {
  if (!artworkModal) return;
  artworkModal.classList.remove('is-open');
  artworkModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (modalMedia) modalMedia.replaceChildren();
  if (lastFocusedArtwork) lastFocusedArtwork.focus();
};

document.querySelectorAll('.project-art[data-kind]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    if (!artworkModal || !modalMedia) return;
    lastFocusedArtwork = card;
    modalMedia.replaceChildren();
    const source = card.getAttribute('href');
    if (card.dataset.kind === 'video') {
      const player = document.createElement('video');
      player.src = source;
      player.controls = true;
      player.autoplay = true;
      player.playsInline = true;
      player.preload = 'metadata';
      modalMedia.append(player);
    } else {
      const image = document.createElement('img');
      image.src = source;
      image.alt = card.dataset.title || 'Project artwork';
      image.decoding = 'async';
      modalMedia.append(image);
    }
    if (modalTitle) modalTitle.textContent = card.dataset.title || 'Selected work';
    if (modalCategory) modalCategory.textContent = card.dataset.categoryLabel || 'SELECTED WORK';
    if (modalDescription) modalDescription.textContent = card.dataset.description || '';
    artworkModal.classList.add('is-open');
    artworkModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalClose?.focus();
  });
});
modalClose?.addEventListener('click', closeArtworkPreview);
artworkModal?.addEventListener('click', event => {
  if (event.target === artworkModal) closeArtworkPreview();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && artworkModal?.classList.contains('is-open')) closeArtworkPreview();
});
