const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      if (!reducedMotion.matches) entry.target.classList.add('case-reveal');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  const revealTargets = [
    '.project-case', '.case', '.sec-head', '.svc', '.steps > li', '.catalog-intro',
    '.contact-grid > *', '.contact .wrap > :first-child', '.catalog-entry',
    '.avatar', '.about-text', '.faq details', '.stack', '.support .wrap > div',
    '.work-group-title', 'footer .wrap'
  ];
  document.querySelectorAll(revealTargets.join(', ')).forEach((element) => observer.observe(element));
}

const showcase = document.querySelector('[data-showcase]');
if (showcase) {
  let activeScreen;
  let frame;
  let bounds;

  function resetTilt() {
    cancelAnimationFrame(frame);
    if (!activeScreen) return;
    ['--tilt-x', '--tilt-y', '--phone-x', '--phone-y'].forEach((property) => {
      activeScreen.style.removeProperty(property);
    });
    activeScreen = undefined;
  }

  showcase.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
    const screen = event.target.closest('.work-screen');
    if (screen !== activeScreen) {
      resetTilt();
      if (!screen) return;
      activeScreen = screen;
      bounds = screen.getBoundingClientRect();
    }

    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const x = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
      const y = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));
      screen.style.setProperty('--tilt-x', `${-10 * y}deg`);
      screen.style.setProperty('--tilt-y', `${12 * x}deg`);
      screen.style.setProperty('--phone-x', `${16 * x}px`);
      screen.style.setProperty('--phone-y', `${12 * y}px`);
    });
  });
  showcase.addEventListener('pointerleave', resetTilt);
  showcase.addEventListener('click', resetTilt);
  window.addEventListener('resize', resetTilt);
  window.addEventListener('scroll', resetTilt, { passive: true });
}
