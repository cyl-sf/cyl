// script.js

(function () {
  'use strict';

  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  // 降级方案：不支持 IntersectionObserver 时直接显示
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('show');
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  };

  const observerCallback = function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
})();