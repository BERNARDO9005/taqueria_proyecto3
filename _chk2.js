
    /* Oculta la portada sin parpadeo si ya existe una elección guardada y
       bloquea el scroll/marca inert mientras está visible. */
    (function () {
      try {
        var w = document.getElementById('welcome-screen');
        var show = true;
        try { if (localStorage.getItem('taqueria:v1:welcome')) show = false; } catch (e) {}
        try {
          if (/[?&](mesa|table)=\d+/i.test(location.search)) {
            var g = document.getElementById('welcome-gps-block');
            if (g) g.classList.add('hidden');
          }
        } catch (e) {}
        if (show) {
          document.body.classList.add('modal-open');
          var h = document.querySelector('header'), m = document.querySelector('main');
          if (h) h.setAttribute('inert', '');
          if (m) m.setAttribute('inert', '');
        } else if (w) {
          w.classList.add('hidden');
        }
      } catch (e) {}
    })();
  