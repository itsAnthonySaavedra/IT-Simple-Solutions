/**
 * main.js
 * 
 * Refactored using S.O.L.I.D. principles.
 * Each class has a single responsibility.
 */

class AmbientGlowEngine {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener('mousemove', (event) => this.updateMousePosition(event));
  }

  updateMousePosition(event) {
    const horizontalMousePosition = `${event.clientX}px`;
    const verticalMousePosition = `${event.clientY}px`;
    document.documentElement.style.setProperty('--mouse-x', horizontalMousePosition);
    document.documentElement.style.setProperty('--mouse-y', verticalMousePosition);
  }
}

class ScrollRevealObserver {
  constructor() {
    this.observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    this.observer = new IntersectionObserver((entries, obs) => this.handleIntersection(entries, obs), this.observerOptions);
    this.observeElements();
  }

  handleIntersection(entries, observerInstance) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerInstance.unobserve(entry.target);
      }
    });
  }

  observeElements() {
    document.querySelectorAll('.reveal-text, .bento-item').forEach(element => {
      this.observer.observe(element);
    });
  }
}

class MagneticInteractions {
  constructor() {
    this.initializeMagneticButtons();
    this.initialize3DCardTilt();
  }

  initializeMagneticButtons() {
    document.querySelectorAll('.magnetic-btn').forEach(button => {
      button.addEventListener('mousemove', (event) => {
        const boundingRectangle = button.getBoundingClientRect();
        const offsetX = event.clientX - boundingRectangle.left - boundingRectangle.width / 2;
        const offsetY = event.clientY - boundingRectangle.top - boundingRectangle.height / 2;
        button.style.transform = `translate(${offsetX * 0.2}px, ${offsetY * 0.2}px)`;
      });

      button.addEventListener('mouseleave', () => {
        button.style.transform = `translate(0px, 0px)`;
      });
    });
  }

  initialize3DCardTilt() {
    document.querySelectorAll('.bento-item').forEach(cardElement => {
      const glareElement = this.createGlareElement();
      cardElement.appendChild(glareElement);

      cardElement.addEventListener('mousemove', (event) => this.handleCardHover(event, cardElement, glareElement));
      cardElement.addEventListener('mouseleave', () => this.handleCardLeave(cardElement, glareElement));
    });
  }

  createGlareElement() {
    const glare = document.createElement('div');
    glare.style.position = 'absolute';
    glare.style.top = '0';
    glare.style.left = '0';
    glare.style.width = '100%';
    glare.style.height = '100%';
    glare.style.background = 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1), transparent)';
    glare.style.opacity = '0';
    glare.style.pointerEvents = 'none';
    glare.style.zIndex = '10';
    glare.style.transition = 'opacity 0.3s';
    return glare;
  }

  handleCardHover(event, cardElement, glareElement) {
    const boundingRectangle = cardElement.getBoundingClientRect();
    const relativeMouseX = event.clientX - boundingRectangle.left; 
    const relativeMouseY = event.clientY - boundingRectangle.top;  
    
    const cardCenterX = boundingRectangle.width / 2;
    const cardCenterY = boundingRectangle.height / 2;
    
    const tiltDegreesX = ((relativeMouseY - cardCenterY) / cardCenterY) * -5;
    const tiltDegreesY = ((relativeMouseX - cardCenterX) / cardCenterX) * 5;  
    
    cardElement.style.transform = `perspective(1000px) rotateX(${tiltDegreesX}deg) rotateY(${tiltDegreesY}deg) scale3d(1.02, 1.02, 1.02)`;
    
    glareElement.style.opacity = '1';
    glareElement.style.background = `radial-gradient(circle at ${relativeMouseX}px ${relativeMouseY}px, rgba(255,255,255,0.15), transparent 50%)`;
  }

  handleCardLeave(cardElement, glareElement) {
    cardElement.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    glareElement.style.opacity = '0';
  }
}

class PageTransitionController {
  constructor() {
    this.transitionOverlay = document.getElementById('page-transition');
    if (this.transitionOverlay) {
      this.initializeTransitions();
    }
  }

  initializeTransitions() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.transitionOverlay.classList.add('loaded');
      }, 50);
    });

    document.querySelectorAll('a').forEach(anchorLink => {
      if (anchorLink.hostname === window.location.hostname && !anchorLink.hash && anchorLink.target !== '_blank') {
        anchorLink.addEventListener('click', (event) => this.handleNavigation(event, anchorLink));
      }
    });
  }

  handleNavigation(event, anchorLink) {
    const targetUrl = anchorLink.getAttribute('href');
    if(targetUrl === '#') return;
    
    event.preventDefault();
    this.transitionOverlay.classList.remove('loaded');
    
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 500); 
  }
}

class NavigationController {
  constructor() {
    this.headerElement = document.getElementById('main-header');
    if (this.headerElement) {
      this.initializeMobileMenu();
      this.initializeScrollEffects();
    }
  }

  initializeMobileMenu() {
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<span></span><span></span>';
    this.headerElement.appendChild(menuToggle);

    const mobileMenuOverlay = document.createElement('div');
    mobileMenuOverlay.id = 'mobile-menu';
    mobileMenuOverlay.innerHTML = `
      <a href="index.html">Home</a>
      <a href="products.html">Products</a>
      <a href="contact.html">Contact</a>
      <a href="updates.html">Updates</a>
    `;
    document.body.appendChild(mobileMenuOverlay);

    menuToggle.addEventListener('click', () => {
      mobileMenuOverlay.classList.toggle('open');
      const spans = menuToggle.querySelectorAll('span');
      if (mobileMenuOverlay.classList.contains('open')) {
        spans[0].style.transform = 'translateY(4px) rotate(45deg)';
        spans[1].style.transform = 'translateY(-4px) rotate(-45deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.transform = 'none';
      }
    });
  }

  initializeScrollEffects() {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        this.headerElement.classList.add("scrolled");
      } else {
        this.headerElement.classList.remove("scrolled");
      }
    });
  }
}

class FormHandler {
  constructor() {
    this.quotationModal = document.getElementById('quotation-modal');
    this.quotationForm = document.getElementById('quotation-form');
    if (this.quotationModal) {
      this.bindEvents();
    }
  }

  bindEvents() {
    const closeButton = document.querySelector('.close-modal');
    
    document.querySelectorAll('.quotation-trigger').forEach(button => {
      button.addEventListener('click', () => this.quotationModal.classList.add('open'));
    });

    if (closeButton) {
      closeButton.addEventListener('click', () => this.quotationModal.classList.remove('open'));
    }

    this.quotationModal.addEventListener('click', (event) => {
      if (event.target === this.quotationModal) {
        this.quotationModal.classList.remove('open');
      }
    });

    if (this.quotationForm) {
      this.quotationForm.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Quotation Submitted Successfully!');
        this.quotationModal.classList.remove('open');
      });
    }
  }
}

class CinematicWebGLBackground {
  constructor() {
    this.scriptSource = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    this.injectLibrary();
  }

  injectLibrary() {
    const scriptElement = document.createElement('script');
    scriptElement.src = this.scriptSource;
    document.head.appendChild(scriptElement);
    scriptElement.onload = () => this.initializeScene();
  }

  initializeScene() {
    const webglCanvas = document.createElement('canvas');
    webglCanvas.id = 'webgl-canvas';
    document.body.appendChild(webglCanvas);

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ canvas: webglCanvas, alpha: true, antialias: true });
      
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const particleGeometry = new THREE.BufferGeometry();
      const TOTAL_PARTICLES = 1500;
      const particlePositionArray = new Float32Array(TOTAL_PARTICLES * 3);

      for(let i = 0; i < TOTAL_PARTICLES * 3; i++) {
        particlePositionArray[i] = (Math.random() - 0.5) * 15;
      }

      particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositionArray, 3));
      
      const particleMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
      });

      const particleMesh = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particleMesh);
      camera.position.z = 3;

      this.bindInteractivity(scene, camera, renderer, particleMesh);

    } catch(error) {
      console.warn("WebGL not supported or failed to initialize, falling back to pure CSS background.", error);
      webglCanvas.remove();
    }
  }

  bindInteractivity(scene, camera, renderer, particleMesh) {
    let currentMouseX = 0;
    let currentMouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0;

    const calculateWindowHalf = () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    });

    let windowHalf = calculateWindowHalf();

    document.addEventListener('mousemove', (event) => {
      currentMouseX = (event.clientX - windowHalf.x);
      currentMouseY = (event.clientY - windowHalf.y);
    });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      windowHalf = calculateWindowHalf();
    });

    const renderClock = new THREE.Clock();

    const animationLoop = () => {
      requestAnimationFrame(animationLoop);
      const elapsedTime = renderClock.getElapsedTime();

      particleMesh.rotation.y = elapsedTime * 0.05;
      particleMesh.rotation.x = elapsedTime * 0.02;

      targetCameraX = currentMouseX * 0.001;
      targetCameraY = currentMouseY * 0.001;

      camera.position.x += 0.05 * (targetCameraX - camera.position.x);
      camera.position.y += 0.05 * (-targetCameraY - camera.position.y);
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animationLoop();
  }
}

// System Boot
document.addEventListener('DOMContentLoaded', () => {
  new AmbientGlowEngine();
  new ScrollRevealObserver();
  new NavigationController();
  new MagneticInteractions();
  new FormHandler();
  new CinematicWebGLBackground();
  new PageTransitionController();
});
