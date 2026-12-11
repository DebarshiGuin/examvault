(() => {
  'use strict';
  function openTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.matches('.semester-block, .syllabus-subject')) return;
    if (target.matches('details')) target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange', openTarget);
  openTarget();
})();
