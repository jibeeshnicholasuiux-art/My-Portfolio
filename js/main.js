/**
 * Jibeesh Portfolio - Interactive JavaScript
 * Handles navigation, tab switching, and playful interactive easter eggs
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initCreatureInteractions();
  initStoryScrollSpy();
  initImageLightbox();
});

/**
 * Navigation Bar Tabs & Active State
 */
function initNavigation() {
  const pills = document.querySelectorAll('.nav-pill');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      // Remove active state from all
      pills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });

      // Activate clicked pill
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      const targetTab = pill.getAttribute('data-tab');
      console.log(`Navigated to section: ${targetTab}`);

      // Smooth scroll if matching section ID exists
      const targetSection = document.getElementById(targetTab);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // "Explore my work" CTA button
  const exploreBtn = document.getElementById('exploreWorkBtn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', (e) => {
      const workPill = document.querySelector('.nav-pill[data-tab="work"]');
      if (workPill) {
        workPill.click();
      }
    });
  }

  // "Let's talk" CTA button in header
  const letsTalkBtn = document.getElementById('letsTalkBtn');
  if (letsTalkBtn) {
    letsTalkBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // "Back to top" button in footer - returns directly to landing page (top of page)
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Update pills without triggering any secondary scroll
      pills.forEach((p) => {
        const isWork = p.getAttribute('data-tab') === 'work';
        p.classList.toggle('active', isWork);
        p.setAttribute('aria-selected', isWork ? 'true' : 'false');
      });

      // Clear any hash anchor from the URL
      if (window.location.hash) {
        history.pushState(null, null, window.location.pathname);
      }
    });
  }

  // Update active pill on scroll
  const sections = document.querySelectorAll('section[id], footer[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    if (current === 'work' || current === 'about') {
      pills.forEach((p) => {
        const isCurrent = p.getAttribute('data-tab') === current;
        p.classList.toggle('active', isCurrent);
        p.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
    }
  }, { passive: true });
}

/**
 * Creative Cloud Creature Interactions & "Feed me code" Easter Egg
 */
function initCreatureInteractions() {
  const feedBtn = document.getElementById('feedCodeBtn');
  const creatureWrapper = document.getElementById('creatureWrapper');
  const creatureImg = document.getElementById('cloudCreature');
  const speechBubble = document.getElementById('speechBubble');

  if (!feedBtn || !creatureImg || !speechBubble) return;

  const codeSnippets = [
    'console.log("hello!");',
    '<div>✨</div>',
    'const passion = true;',
    'npm run build-future',
    '{ design: "soul" }',
    'git commit -m "fed"',
    '<AI stories={true} />',
    'transform: dream(100%);',
    'while(curious) explore();',
    'display: flex; ✨',
    'import { magic } from "ai";',
    'button.style.love = "100%";'
  ];

  const speechResponses = [
    'Yum! Clean code ✨',
    'Nom nom, delicious! 💻',
    'More CSS please! 🌸',
    'AI & Storytelling fed! ⚡',
    'Mmm, tasty syntax! 🍬',
    'Code keeps me smiling! 💖',
    'Designed with love! 🎨'
  ];

  let feedCount = 0;
  let bubbleTimeout = null;

  // Clicking the cloud directly
  creatureWrapper.addEventListener('click', () => {
    triggerCloudWiggle();
    showSpeech('Hello there! 👋');
  });

  // Clicking "Feed me code"
  feedBtn.addEventListener('click', (e) => {
    feedCount++;
    triggerCloudWiggle();

    // Spawn 2-3 code particles flying from button to cloud
    const count = 3;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        spawnCodeParticle(feedBtn, creatureImg, getRandomItem(codeSnippets));
      }, i * 120);
    }

    // Show speech reaction
    const responseText = feedCount === 1 
      ? 'Yum! First snack! 💖' 
      : getRandomItem(speechResponses);
    
    setTimeout(() => {
      showSpeech(responseText);
    }, 400);
  });

  function triggerCloudWiggle() {
    creatureImg.classList.remove('wiggle');
    // Force DOM reflow to restart CSS animation
    void creatureImg.offsetWidth;
    creatureImg.classList.add('wiggle');

    setTimeout(() => {
      creatureImg.classList.remove('wiggle');
    }, 600);
  }

  function showSpeech(text) {
    if (bubbleTimeout) clearTimeout(bubbleTimeout);

    speechBubble.textContent = text;
    speechBubble.classList.add('visible');

    bubbleTimeout = setTimeout(() => {
      speechBubble.classList.remove('visible');
    }, 2400);
  }

  function spawnCodeParticle(sourceElem, targetElem, text) {
    const particle = document.createElement('div');
    particle.className = 'code-particle';
    particle.textContent = text;
    document.body.appendChild(particle);

    const sourceRect = sourceElem.getBoundingClientRect();
    const targetRect = targetElem.getBoundingClientRect();

    // Starting position (at button)
    const startX = sourceRect.left + sourceRect.width / 2 + (Math.random() * 40 - 20);
    const startY = sourceRect.top + sourceRect.height / 2;

    // Target position (towards creature center)
    const targetX = targetRect.left + targetRect.width / 2 + (Math.random() * 50 - 25);
    const targetY = targetRect.top + targetRect.height / 2 + (Math.random() * 30 - 15);

    particle.style.left = `${startX}px`;
    particle.style.top = `${startY}px`;
    particle.style.transform = `translate(-50%, -50%) scale(0.6) rotate(${Math.random() * 20 - 10}deg)`;

    // Trigger animation to fly up into cloud
    requestAnimationFrame(() => {
      particle.style.transform = `translate(${targetX - startX}px, ${targetY - startY}px) scale(1) rotate(${Math.random() * 30 - 15}deg)`;
      particle.style.opacity = '0';
    });

    setTimeout(() => {
      particle.remove();
    }, 1200);
  }

  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
}

/**
 * Sticky Table of Contents Scroll-Spy for Project Detail View
 */
function initStoryScrollSpy() {
  const storyLinks = document.querySelectorAll('.story-nav-link');
  const storySections = document.querySelectorAll('.story-section-block');

  if (storyLinks.length === 0 || storySections.length === 0) return;

  // Smooth click scroll
  storyLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetElem = document.querySelector(targetId);
        if (targetElem) {
          e.preventDefault();
          targetElem.scrollIntoView({ behavior: 'smooth' });
          storyLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });

  // Active state on scroll
  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 200;

    storySections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = '#' + section.getAttribute('id');
      }
    });

    if (currentId) {
      storyLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === currentId);
      });
    }
  }, { passive: true });
}

/**
 * Image Lightbox Modal Viewer
 */
function initImageLightbox() {
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxCloseBtn');

  if (!lightbox || !lightboxImg) return;

  const triggers = document.querySelectorAll('[data-lightbox-src]');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox-src');
      const caption = trigger.getAttribute('data-caption') || '';
      const imgElem = trigger.querySelector('img');

      lightboxImg.src = src;
      lightboxImg.alt = imgElem ? imgElem.alt : caption;
      if (lightboxCaption) {
        lightboxCaption.textContent = caption;
      }

      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!lightbox.classList.contains('active')) {
        lightboxImg.src = '';
      }
    }, 250);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-dialog')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}


