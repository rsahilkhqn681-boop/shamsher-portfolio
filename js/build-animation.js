/* Cursor build animation: a few cursors draw dashed boxes around each block
   of the page, and the block fades in as its box is drawn.
   Vanilla JS, no dependencies. Skipped for prefers-reduced-motion. */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var layer = document.querySelector('.pf-layer');
  var ctl = document.querySelector('.pf-ctl');
  var targets = Array.prototype.slice.call(document.querySelectorAll('[data-build]'));

  function showAll() {
    targets.forEach(function (el) { el.classList.add('is-built'); });
  }

  if (!layer || !targets.length || reduced) {
    showAll();
    if (ctl) ctl.classList.remove('is-on');
    return;
  }

  var COLORS = ['#e0222f', '#ffffff', '#ff7a45'];
  var running = false;
  var cursors = COLORS.map(function (color) {
    var el = document.createElement('div');
    el.className = 'pf-cur';
    el.style.color = color;
    el.style.opacity = '0';
    el.style.transform = 'translate(-40px, -40px)';
    el.innerHTML = '<svg width="18" height="24" viewBox="0 0 16 22" aria-hidden="true">' +
      '<path d="M1 1 L1 17 L5.2 13 L8.2 20 L10.8 18.9 L7.8 12 L13.5 12 Z" ' +
      'fill="currentColor" stroke="#000" stroke-width="1"></path></svg>';
    layer.appendChild(el);
    return el;
  });

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function move(cursor, x, y, ms) {
    cursor.style.transitionDuration = ms + 'ms, 400ms';
    cursor.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    return wait(ms);
  }

  function inView(rect) {
    return rect.top >= 0 && rect.bottom <= window.innerHeight;
  }

  async function buildBlock(el, index) {
    var cursor = cursors[index % cursors.length];
    var rect = el.getBoundingClientRect();

    if (!inView(rect)) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      await wait(450);
      rect = el.getBoundingClientRect();
    }

    cursor.style.opacity = '1';
    await move(cursor, Math.max(6, rect.left - 8), Math.max(6, rect.top - 8), 600);

    var box = document.createElement('div');
    box.className = 'pf-box';
    box.style.left = Math.max(6, rect.left - 8) + 'px';
    box.style.top = Math.max(6, rect.top - 8) + 'px';
    box.style.opacity = '1';
    layer.appendChild(box);

    await wait(20);
    box.style.width = (rect.width + 16) + 'px';
    box.style.height = (rect.height + 16) + 'px';
    await wait(450);

    el.classList.add('is-built');
    await wait(140);

    box.style.opacity = '0';
    await wait(220);
    if (box.parentNode) box.parentNode.removeChild(box);
  }

  async function run() {
    if (running) return;
    running = true;
    if (ctl) ctl.classList.remove('is-on');
    targets.forEach(function (el) { el.classList.remove('is-built'); });
    window.scrollTo({ top: 0, behavior: 'auto' });
    await wait(150);

    try {
      for (var i = 0; i < targets.length; i++) {
        await buildBlock(targets[i], i);
      }
      cursors.forEach(function (c) { c.style.opacity = '0'; });
      if (ctl) ctl.classList.add('is-on');
    } catch (err) {
      showAll();
    } finally {
      running = false;
    }
  }

  var replay = document.getElementById('replay');
  if (replay) replay.addEventListener('click', run);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
