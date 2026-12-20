// Small plain script for the landing page: hero video, timecode, and the video player.
(function () {
  // keep the #1 bar exactly under the menu
  var nav = document.querySelector('.cmg-nav');
  function navH() { if (nav) document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px'); }
  navH(); addEventListener('resize', navH);

  // smaller hero video on phones
  // hero video: load only the size this screen needs, after the page shows
  var hv = document.getElementById('hero-vid');
  if (hv) {
    var small = matchMedia('(max-width: 768px)').matches;
    if (small) hv.poster = 'assets/world/set-tour-mobile-poster.jpg';
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) {
      var go = function () {
        hv.src = small ? 'assets/world/set-tour-mobile.mp4' : 'assets/world/set-tour.mp4';
        var p = hv.play(); if (p && p.catch) p.catch(function () {});
      };
      if (document.readyState === 'complete') setTimeout(go, 300); else addEventListener('load', function () { setTimeout(go, 300); });
    }
  }

  // running timecode in the lower third
  var tc = document.querySelector('.cmg-l3-bottom .tc');
  if (tc) {
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    setInterval(function () {
      var d = new Date();
      tc.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) + ':' + pad(Math.floor(d.getMilliseconds() / 1000 * 30));
    }, 1000 / 30);
  }

  // video player (same look as before)
  var lb = null;
  function close() { if (lb) { lb.remove(); lb = null; document.body.style.overflow = ''; } }
  function open(src, code) {
    close();
    lb = document.createElement('div');
    lb.className = 'cmg-lb'; lb.setAttribute('role', 'dialog');
    lb.innerHTML = '<div class="cmg-lb-monitor"><div class="cmg-lb-top"><span class="cmg-rec"></span><span></span><button class="cmg-lb-close" type="button">CLOSE ✕</button></div><video autoplay controls playsinline></video></div>';
    lb.querySelector('.cmg-lb-top span:nth-child(2)').textContent = code + ' · MASTER';
    lb.querySelector('video').src = src;
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('cmg-lb-close')) close(); });
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';
  }
  addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  // #1 popup: the Top 10 list beside the commercial
  function openNo1() {
    close();
    var tpl = document.getElementById('no1-tpl');
    lb = document.createElement('div');
    lb.className = 'cmg-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Bullseye Blower is number one');
    lb.innerHTML = '<div class="cmg-lb-monitor no1-mon"><div class="cmg-lb-top"><span class="cmg-rec"></span><span>#1 NATIONALLY · BULLSEYE BLOWER</span><button class="cmg-lb-close" type="button">CLOSE ✕</button></div></div>';
    lb.firstChild.appendChild(tpl.content.cloneNode(true));
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('cmg-lb-close')) { close(); return; }
      var pb = e.target.closest('.no1-poster');
      if (pb) {
        var v = document.createElement('video');
        v.src = pb.getAttribute('data-src'); v.controls = true; v.autoplay = true; v.playsInline = true;
        pb.replaceWith(v);
      }
    });
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-play]');
    if (el) { e.preventDefault(); open(el.getAttribute('data-play'), el.getAttribute('data-code') || ''); return; }
    var n = e.target.closest('[data-no1]');
    if (n && !e.target.closest('.cmg-lb')) { e.preventDefault(); openNo1(); }
  });
})();
