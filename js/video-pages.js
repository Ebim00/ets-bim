(function () {
  'use strict';
  var toggle = document.getElementById('theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('bim-theme', next); } catch (e) {}
  });
  var burger = document.getElementById('nav-burger');
  var nav = document.getElementById('nav');
  function closeMenu() {
    nav.classList.remove('is-open'); burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Menü öffnen');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open'); burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
    nav.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeMenu(); });
  }
  var header = document.getElementById('header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var apiPromise;
  var orientationLocked = false;
  function loadPlayerAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(function(resolve, reject) {
      var timer = window.setTimeout(function() { reject(new Error('Player API timeout')); }, 15000);
      var previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function() {
        window.clearTimeout(timer);
        resolve(window.YT);
        if (typeof previous === 'function') previous();
      };
      var script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = function() { window.clearTimeout(timer); reject(new Error('Player API unavailable')); };
      document.head.appendChild(script);
    });
    return apiPromise;
  }
  async function landscape() {
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    var orientation = window.screen && window.screen.orientation;
    if (!orientation || typeof orientation.lock !== 'function') return;
    try {
      await orientation.lock('landscape');
      if (document.fullscreenElement) orientationLocked = true;
      else if (typeof orientation.unlock === 'function') orientation.unlock();
    } catch (e) { /* Gerätevorgaben respektieren; das Video bleibt bedienbar. */ }
  }
  document.addEventListener('fullscreenchange', function() {
    var full = document.fullscreenElement;
    if (full && full.closest('.video-stage')) landscape();
    else if (!full && orientationLocked) {
      try { window.screen.orientation.unlock(); } catch (e) {}
      orientationLocked = false;
    }
  });
  document.querySelectorAll('[data-youtube-id]').forEach(function(button, index) {
    button.addEventListener('click', function() {
      var id = button.getAttribute('data-youtube-id');
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      var stage = button.closest('.video-stage');
      var controls = stage.parentElement.querySelector('[data-video-controls]');
      var status = controls.querySelector('.video-player-status');
      var seekButtons = controls.querySelectorAll('[data-seek]');
      var fullscreen = controls.querySelector('[data-video-fullscreen]');
      var frame = document.createElement('iframe');
      var params = new URLSearchParams({ rel: '0', autoplay: '1', controls: '1', fs: '1', disablekb: '0', playsinline: '1', hl: 'de', enablejsapi: '1' });
      if (/^https?:$/.test(window.location.protocol)) params.set('origin', window.location.origin);
      frame.id = 'youtube-player-' + index;
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?' + params.toString();
      frame.title = button.getAttribute('data-video-title');
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.setAttribute('tabindex', '0');
      var exitFullscreen = document.createElement('button');
      exitFullscreen.type = 'button';
      exitFullscreen.className = 'video-fullscreen-exit mono';
      exitFullscreen.textContent = 'Vollbild verlassen ⛶';
      exitFullscreen.addEventListener('click', function() {
        if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
          Promise.resolve(document.exitFullscreen()).catch(function() {});
        }
      });
      controls.hidden = false;
      status.textContent = 'Video wird geladen …';
      button.replaceWith(frame); frame.focus();
      stage.appendChild(exitFullscreen);
      fullscreen.disabled = false;
      fullscreen.addEventListener('click', async function() {
        try {
          if (typeof stage.requestFullscreen === 'function') {
            await stage.requestFullscreen();
          } else if (typeof frame.webkitRequestFullscreen === 'function') frame.webkitRequestFullscreen();
          else status.textContent = 'Nutze die Vollbildtaste im YouTube-Player.';
        } catch (e) { status.textContent = 'Nutze die Vollbildtaste im YouTube-Player.'; }
      });
      loadPlayerAPI().then(function(YT) {
        new YT.Player(frame, { events: {
          onReady: function(event) {
            var player = event.target;
            status.textContent = '';
            seekButtons.forEach(function(seek) {
              seek.disabled = false;
              seek.addEventListener('click', function() {
                var target = Math.max(0, player.getCurrentTime() + Number(seek.getAttribute('data-seek')));
                var duration = player.getDuration();
                player.seekTo(duration > 0 ? Math.min(duration, target) : target, true);
              });
            });
          },
          onError: function() {
            seekButtons.forEach(function(seek) { seek.disabled = true; });
            status.textContent = 'Das Video kann gerade nicht geladen werden. Lade die Seite erneut oder nutze den YouTube-Link unter dem Player.';
          }
        } });
      }).catch(function() {
        status.textContent = 'Nutze die Steuerung direkt im YouTube-Player; die zusätzlichen Spultasten sind gerade nicht verfügbar.';
      });
    });
  });
})();
