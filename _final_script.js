  <script>
    /* ============================================================
       BLOQUE NUEVO (Parte A + C) — Portada, Google Identity Services,
       y animaciones de alto impacto. NO modifica la lógica original:
       reutiliza requestGPS, showToast, openAccountModal, STATE, etc.
       ============================================================ */
    (function () {
      'use strict';

      /* GOOGLE_CLIENT_ID:
         1) Ve a https://console.cloud.google.com/apis/credentials
         2) "Crear credenciales" -> "ID de cliente de OAuth" -> tipo "Aplicación web"
         3) En "Orígenes JavaScript autorizados" agrega tu dominio (o http://localhost)
         4) Copia el ID (termina en .apps.googleusercontent.com) y pégalo aquí.
         NOTA: Google Sign-In y el GPS del navegador solo funcionan con https://
         o http://localhost. Si abres el archivo con file:// quedan desactivados. */
      const GOOGLE_CLIENT_ID = "TU_CLIENT_ID.apps.googleusercontent.com";
      const GOOGLE_READY = /^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(GOOGLE_CLIENT_ID);
      const K = { GOOGLE: 'taqueria:v1:google', WELCOME: 'taqueria:v1:welcome' };

      const $id = (i) => document.getElementById(i);
      const readJSON = (k) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
      const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

      const welcomeEl = $id('welcome-screen');
      let googleUser = readJSON(K.GOOGLE) || null;
      let gsiBooted = false;

      /* ---------- Portada: abrir / cerrar ---------- */
      function setInert(on) {
        ['header', 'main', 'footer'].forEach(sel => {
          const el = document.querySelector(sel);
          if (!el) return;
          if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
        });
      }
      function refreshWelcomeSessionUI() {
        const so = $id('btn-google-signout');
        if (so) so.classList.toggle('hidden', !googleUser);
      }
      function openWelcome() {
        if (!welcomeEl) return;
        welcomeEl.classList.remove('closing');
        welcomeEl.classList.remove('hidden');
        setInert(true);
        document.body.classList.add('modal-open');
        refreshWelcomeSessionUI();
        bootGoogle();
        setTimeout(() => {
          const b = $id('btn-welcome-google');
          const g = $id('btn-welcome-guest');
          if (b && !b.disabled) b.focus(); else if (g) g.focus();
        }, 300);
      }
      function closeWelcome(mode) {
        if (!welcomeEl) return;
        if (mode) writeJSON(K.WELCOME, { mode: mode, at: Date.now() });
        setInert(false);
        welcomeEl.classList.add('closing');
        setTimeout(() => {
          welcomeEl.classList.add('hidden');
          welcomeEl.classList.remove('closing');
          document.body.classList.remove('modal-open');
        }, 480);
      }

      /* ---------- Insignia de Google en el header (sin romper syncAccountUI) ---------- */
      function applyGoogleBadge() {
        const lbl = $id('account-btn-label'), icon = $id('account-btn-icon'), btn = $id('btn-open-account');
        if (!lbl || !icon || !btn) return;
        let avatar = document.getElementById('google-avatar-img');
        if (googleUser && !STATE.customer) {
          lbl.textContent = (googleUser.name || 'Google').split(' ')[0];
          icon.className = 'fa-solid fa-circle-user text-gold text-xs';
          if (googleUser.picture) {
            if (!avatar) {
              avatar = document.createElement('img');
              avatar.id = 'google-avatar-img';
              avatar.alt = '';
              avatar.className = 'google-avatar';
              btn.insertBefore(avatar, icon);
            }
            avatar.src = googleUser.picture;
          }
        } else if (avatar) {
          avatar.remove();
        }
      }
      window.__welcomeApplyGoogleBadge = applyGoogleBadge;

      /* ---------- Google Identity Services ---------- */
      function showGoogleNotice(msg) {
        const n = $id('welcome-google-notice');
        if (n) { n.textContent = msg; n.classList.remove('hidden'); }
        const b = $id('btn-welcome-google');
        if (b) { b.disabled = true; b.classList.add('opacity-60'); }
      }
      function decodeJwtPayload(jwt) {
        try {
          const part = String(jwt || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
          const bin = atob(part);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          return JSON.parse(new TextDecoder().decode(bytes));
        } catch (e) { return null; }
      }
      function handleGoogleCredential(response) {
        const payload = decodeJwtPayload(response && response.credential);
        if (!payload || !payload.sub) {
          showGoogleNotice('No pudimos leer tu sesión de Google. Puedes continuar sin registro.');
          return;
        }
        googleUser = {
          name: payload.name || payload.given_name || '',
          email: payload.email || '',
          picture: payload.picture || '',
          sub: payload.sub,
          at: Date.now()
        };
        writeJSON(K.GOOGLE, googleUser);
        applyGoogleBadge();
        refreshWelcomeSessionUI();
        closeWelcome('google');
      }
      function initGsi() {
        try {
          window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: handleGoogleCredential });
          const host = $id('gsi-button-host'), wrap = $id('btn-welcome-google');
          if (host && wrap) {
            const w = Math.max(260, Math.round(wrap.getBoundingClientRect().width) || 300);
            window.google.accounts.id.renderButton(host, {
              type: 'standard', theme: 'filled_black', size: 'large', shape: 'pill',
              text: 'continue_with', logo_alignment: 'left', width: w
            });
          }
        } catch (e) {
          showGoogleNotice('El acceso con Google no está disponible ahora. Continúa sin registro.');
        }
      }
      function bootGoogle() {
        if (gsiBooted) return;
        gsiBooted = true;
        if (!GOOGLE_READY) {
          showGoogleNotice('El acceso con Google aún no está configurado (falta el Client ID). Puedes continuar sin registro.');
          return;
        }
        if (window.location.protocol === 'file:') {
          showGoogleNotice('Abre la página con https:// o http://localhost para usar Google y el GPS.');
          return;
        }
        if (window.google && window.google.accounts && window.google.accounts.id) { initGsi(); return; }
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true; s.defer = true;
        s.onload = function () {
          if (window.google && window.google.accounts) initGsi();
          else showGoogleNotice('El acceso con Google no respondió. Continúa sin registro.');
        };
        s.onerror = function () {
          showGoogleNotice('No se pudo cargar el acceso con Google (revisa tu conexión). Continúa sin registro.');
        };
        document.head.appendChild(s);
      }

      /* ---------- Parte C: cascada del menú (IntersectionObserver + MutationObserver) ---------- */
      const cardIO = ('IntersectionObserver' in window)
        ? new IntersectionObserver((entries) => {
            entries.forEach(en => {
              if (en.isIntersecting) { en.target.classList.add('revealed'); cardIO.unobserve(en.target); }
            });
          }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
        : null;
      function observeMenuCards() {
        document.querySelectorAll('.card-item:not([data-reveal-obs])').forEach(card => {
          card.setAttribute('data-reveal-obs', '1');
          if (cardIO) cardIO.observe(card); else card.classList.add('revealed');
        });
      }
      const menuMO = new MutationObserver(() => { requestAnimationFrame(observeMenuCards); });
      const menuContainer = $id('menu-container');
      if (menuContainer) menuMO.observe(menuContainer, { childList: true, subtree: true });

      /* ---------- Parte C: luz que sigue el cursor + inclinación 3D (solo escritorio) ---------- */
      try {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          document.addEventListener('pointermove', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            const card = t.closest('.card-item');
            if (!card) return;
            const r = card.getBoundingClientRect();
            const px = e.clientX - r.left, py = e.clientY - r.top;
            card.style.setProperty('--x', px + 'px');
            card.style.setProperty('--y', py + 'px');
            const max = 5;
            card.style.setProperty('--ry', (((px / r.width) - 0.5) * 2 * max).toFixed(2) + 'deg');
            card.style.setProperty('--rx', (-((py / r.height) - 0.5) * 2 * max).toFixed(2) + 'deg');
          }, { passive: true });
          document.addEventListener('pointerout', (e) => {
            const t = e.target;
            if (!t || !t.closest) return;
            const card = t.closest('.card-item');
            if (card && !(e.relatedTarget && card.contains(e.relatedTarget))) {
              card.style.setProperty('--rx', '0deg');
              card.style.setProperty('--ry', '0deg');
            }
          }, { passive: true });
        }
      } catch (e) {}

      /* ---------- Parte C: rebote del contador, pulso naranja e ícono volador ---------- */
      let flyOrigin = null;
      document.addEventListener('click', (e) => {
        const t = e.target;
        if (!t || !t.closest) return;
        const b = t.closest('#btn-customizer-submit');
        if (b) { const r = b.getBoundingClientRect(); if (r.width) flyOrigin = r; }
      }, true);
      function flyToCart() {
        const floatBar = $id('floating-cart-bar');
        const targetEl = (floatBar && !floatBar.classList.contains('hidden')) ? $id('btn-floating-cart') : $id('btn-open-cart');
        const or = flyOrigin || ($id('btn-customizer-submit') ? $id('btn-customizer-submit').getBoundingClientRect() : null);
        if (!targetEl || !or || !or.width) return;
        const tr = targetEl.getBoundingClientRect();
        const fly = document.createElement('div');
        fly.className = 'fly-taco';
        fly.innerHTML = '<i class="fa-solid fa-basket-shopping"></i>';
        fly.style.left = (or.left + or.width / 2 - 16) + 'px';
        fly.style.top = (or.top + or.height / 2 - 16) + 'px';
        document.body.appendChild(fly);
        const dx = (tr.left + tr.width / 2) - (or.left + or.width / 2);
        const dy = (tr.top + tr.height / 2) - (or.top + or.height / 2);
        const anim = fly.animate([
          { transform: 'translate(0px, 0px) scale(1)', opacity: 1 },
          { transform: 'translate(' + (dx * 0.5) + 'px, ' + (dy - 90) + 'px) scale(1.3)', opacity: 1, offset: 0.55 },
          { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(0.35)', opacity: 0.1 }
        ], { duration: 720, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)' });
        anim.onfinish = () => fly.remove();
        anim.onerror = () => fly.remove();
      }
      const cartCounter = $id('cart-counter');
      let lastCartCount = cartCounter ? (parseInt(cartCounter.textContent, 10) || 0) : 0;
      if (cartCounter) {
        new MutationObserver(() => {
          const n = parseInt(cartCounter.textContent, 10) || 0;
          if (n > lastCartCount) {
            cartCounter.classList.remove('cart-bounce');
            void cartCounter.offsetWidth;
            cartCounter.classList.add('cart-bounce');
            ['#btn-open-cart', '#btn-floating-cart'].forEach(id => {
              const el = $id(id.replace('#', ''));
              if (!el) return;
              el.classList.remove('cart-pulse');
              void el.offsetWidth;
              el.classList.add('cart-pulse');
              setTimeout(() => el.classList.remove('cart-pulse'), 2400);
            });
            flyToCart();
          }
          lastCartCount = n;
        }).observe(cartCounter, { childList: true, subtree: true, characterData: true });
      }

      /* ---------- Eventos de la portada ---------- */
      function initWelcomeEvents() {
        $id('btn-welcome-open')?.addEventListener('click', openWelcome);
        $id('btn-welcome-guest')?.addEventListener('click', () => closeWelcome('guest'));
        $id('btn-welcome-account')?.addEventListener('click', () => {
          closeWelcome('account');
          setTimeout(() => { if (typeof openAccountModal === 'function') openAccountModal('login'); }, 520);
        });
        $id('btn-google-signout')?.addEventListener('click', () => {
          googleUser = null;
          try { localStorage.removeItem(K.GOOGLE); } catch (e) {}
          applyGoogleBadge();
          refreshWelcomeSessionUI();
          if (typeof showToast === 'function') showToast('Sesión de Google cerrada', 'info');
        });

        const gpsBtn = $id('btn-welcome-gps');
        if (gpsBtn) {
          gpsBtn.addEventListener('click', () => {
            const lbl = $id('welcome-gps-label'), st = $id('welcome-gps-status');
            if (typeof requestGPS === 'function') requestGPS(gpsBtn, lbl, st);
            const t0 = Date.now();
            const prevAt = (STATE.gpsCoords && STATE.gpsCoords.updatedAt) || 0;
            const iv = setInterval(() => {
              const gps = STATE.gpsCoords;
              if (gps && gps.updatedAt && gps.updatedAt > Math.max(prevAt, t0 - 1500)) {
                clearInterval(iv);
                if (st) {
                  st.className = 'p-1.5 rounded-lg border bg-success/10 border-success/30 text-success text-[10px] block';
                  st.textContent = 'Ubicación activada ✓ Lista para calcular tu entrega.';
                }
              } else if (Date.now() - t0 > 15000) {
                clearInterval(iv);
              }
            }, 600);
          });
        }
      }

      /* ---------- Arranque ---------- */
      function init() {
        applyGoogleBadge();
        refreshWelcomeSessionUI();
        initWelcomeEvents();
        observeMenuCards();
        if (welcomeEl && !welcomeEl.classList.contains('hidden')) bootGoogle();
      }
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
      else init();
    })();
  </script>
