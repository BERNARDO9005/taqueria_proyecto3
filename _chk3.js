
    /* 1. CONFIG */
    let CONFIG = {
      name: 'Taquería El Buen Taquito',
      tagline: 'Sabor de la calle, directo a tu casa',
      phone: '55 1234 5678',
      address: 'Av. Revolución 456, Col. Escandón, CDMX',
      hours: { open: '13:00', close: '23:00', days: [0, 1, 2, 3, 4, 5, 6] },
      deliveryFee: 2500,
      maxQtyPerLine: 20,
      whatsappNumber: '5215512345678',
      trackerStageSeconds: [0, 10, 20, 30]
    };

    /* 2. STATE */
    const DEFAULT_SLIDES = [
      { id: 's1', title: '¡Tacos al Pastor Tradicionales!', subtitle: 'Con piña miel, cebolla, cilantro y salsas de la casa.', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=70' },
      { id: 's2', title: 'Especialidades al Carbón', subtitle: 'Gringas doraditas con queso fundido y carne al pastor.', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=70' },
      { id: 's3', title: 'Aguas Frescas Artesanales', subtitle: 'Horchata y Jamaica 100% naturales para refrescarte.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=70' }
    ];

    const DEFAULT_CATALOG = [
      { id: 'taco-pastor', name: 'Tacos al Pastor', description: 'Carne de cerdo marinada con achiote y especias, piña, cilantro y cebolla. (por pieza)', price: 2800, category: 'Tacos', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=70', available: true, customizer: { tortilla: true, salsas: true, toppings: true, extraCheese: true } },
      { id: 'taco-bistec', name: 'Tacos de Bistec', description: 'Carne de res asada con toque de la casa. (por pieza)', price: 3200, category: 'Tacos', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=70', available: true, customizer: { tortilla: true, salsas: true, toppings: true, extraCheese: true } },
      { id: 'taco-suadero', name: 'Tacos de Suadero', description: 'Confitado tradicional en cazuela, jugoso y suave. (por pieza)', price: 3000, category: 'Tacos', image: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=800&q=70', available: true, customizer: { tortilla: true, salsas: true, toppings: true, extraCheese: true } },
      { id: 'gringa-pastor', name: 'Gringas al Pastor', description: 'Tortilla de harina grande, queso derretido, carne al pastor y piña.', price: 6500, category: 'Especialidades', image: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=800&q=70', available: true, customizer: { tortillaFixed: 'Tortilla de harina', salsas: true, toppings: true, extraCheese: true } },
      { id: 'torta-especial', name: 'Tortas Especiales', description: 'Telera dorada con mantequilla, aguacate, frijoles y carne a elegir.', price: 7500, category: 'Tortas', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=70', available: true, customizer: { meat: true, salsas: true, toppings: true, extraCheese: true } },
      { id: 'agua-horchata', name: 'Agua de Horchata', description: 'Agua fresca artesanal de arroz con canela.', price: 3500, category: 'Bebidas y Postres', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=70', available: true, customizer: {} },
      { id: 'agua-jamaica', name: 'Agua de Jamaica', description: 'Agua fresca artesanal de flor de jamaica natural.', price: 3500, category: 'Bebidas y Postres', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=70', available: true, customizer: {} },
      { id: 'refresco', name: 'Refresco Mexicano', description: 'Refresco embotellado de 355 ml, a elegir sabor.', price: 3000, category: 'Bebidas y Postres', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=70', available: true, customizer: { flavor: true } },
      { id: 'flan', name: 'Flan Napolitano', description: 'Postre casero tradicional con caramelo dorado.', price: 4500, category: 'Bebidas y Postres', image: 'https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?auto=format&fit=crop&w=800&q=70', available: true, customizer: {} }
    ];

    const STATE = {
      menu: [...DEFAULT_CATALOG], slides: [...DEFAULT_SLIDES], cart: [], activeOrder: null,
      customer: null, accountEditMode: false,
      searchQuery: '', activeCategory: 'Tacos', slideIndex: 0, slideTimer: null,
      customizerItem: null, editingCartIndex: null, deliveryType: 'delivery',
      paymentMethod: 'card', gpsCoords: null, trackerTimer: null, dialogCallback: null
    };

    /* 3. STORAGE */
    const STORAGE_KEYS = {
      CART: 'taqueria:v1:cart',
      PHOTOS: 'taqueria:v1:photos',
      MENU: 'taqueria:v1:menu',
      CONFIG: 'taqueria:v1:config',
      DELIVERY: 'taqueria:v1:delivery',
      ORDER: 'taqueria:v1:order',
      ORDERS: 'taqueria:v1:orders',
      CUSTOMER: 'taqueria:v1:customer',
      CUSTOMERS: 'taqueria:v1:customers'
    };

    let clientOrdersChannel = null;

    const Storage = {
      get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch(e) { return null; } },
      set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e) { if(e.name === 'QuotaExceededError') showToast('Memoria llena. Intenta subir fotos de menor tamaño.', 'error'); return false; } },
      remove(k) { try { localStorage.removeItem(k); } catch(e) {} }
    };

    /* 4. UTILS */
    const $ = (id) => document.getElementById(id);
    const $$ = (sel) => document.querySelectorAll(sel);
    const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
    const formatMoney = (c) => mxn.format((c || 0) / 100);
    const escapeHtml = (s) => String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;' }[m]));
    const SVG_TACO = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect width='200' height='200' fill='%230a1a3a'/><circle cx='100' cy='100' r='55' fill='%232563eb' opacity='0.28'/><circle cx='115' cy='90' r='35' fill='%23f97316' opacity='0.25'/><path d='M60 120 C60 80, 140 80, 140 120 Z' fill='%23f97316'/><circle cx='85' cy='105' r='5' fill='%2338bdf8'/><circle cx='115' cy='105' r='5' fill='%23fb923c'/><text x='100' y='155' font-family='sans-serif' font-size='12' fill='%23cbd5e1' text-anchor='middle'>El Buen Taquito</text></svg>";

    function validateLuhn(s) {
      const c = s.replace(/\D/g, '');
      if (c.length < 13 || c.length > 19) return false;
      let sum = 0, alt = false;
      for (let i = c.length - 1; i >= 0; i--) {
        let n = parseInt(c.charAt(i), 10);
        if (alt) { n *= 2; if (n > 9) n -= 9; }
        sum += n; alt = !alt;
      }
      return sum % 10 === 0;
    }

    function checkIsOpen() {
      const now = new Date();
      if (!CONFIG.hours.days.includes(now.getDay())) return false;
      const [oh, om] = CONFIG.hours.open.split(':').map(Number);
      const [ch, cm] = CONFIG.hours.close.split(':').map(Number);
      const cur = now.getHours() * 60 + now.getMinutes();
      return cur >= (oh * 60 + om) && cur < (ch * 60 + cm);
    }

    function showToast(msg, type = 'info') {
      const cont = $('toast-container');
      const t = document.createElement('div');
      const icons = { success: 'fa-circle-check text-success', error: 'fa-circle-exclamation text-error', info: 'fa-circle-info text-accent' };
      t.className = 'pointer-events-auto flex items-center gap-2 px-3 py-2 rounded-xl glass text-white text-xs shadow-xl transition-all duration-300 transform translate-y-2 opacity-0';
      t.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(msg)}</span>`;
      cont.appendChild(t);
      requestAnimationFrame(() => t.classList.remove('translate-y-2', 'opacity-0'));
      setTimeout(() => { t.classList.add('opacity-0', 'translate-y-2'); setTimeout(() => t.remove(), 300); }, 3500);
    }

    function openDialog({ title, message, confirmText = 'Aceptar', onConfirm }) {
      $('dialog-title').textContent = title;
      $('dialog-message').textContent = message;
      $('dialog-confirm').textContent = confirmText;
      STATE.dialogCallback = onConfirm;
      $('custom-dialog').classList.remove('hidden');
      lockScroll(true);
    }
    function closeDialog() {
      $('custom-dialog').classList.add('hidden');
      STATE.dialogCallback = null;
      lockScroll(false);
    }

    function lockScroll(lock) {
      if (lock) document.body.classList.add('modal-open');
      else {
        const any = ['modal-customizer', 'slideover-cart', 'modal-checkout', 'modal-tracker', 'modal-account', 'custom-dialog', 'welcome-screen']
          .some(id => $(id) && !$(id).classList.contains('hidden'));
        if (!any) document.body.classList.remove('modal-open');
      }
    }

    /* 5. RENDER & CATEGORIES */
    const BASE_CATEGORIES = ['Tacos', 'Especialidades', 'Tortas', 'Bebidas y Postres'];
    function getCategories() {
      const list = [...BASE_CATEGORIES];
      STATE.menu.forEach(it => {
        if (it.category && !list.includes(it.category)) {
          list.push(it.category);
        }
      });
      return list;
    }

    function renderStatusBadge() {
      const b = $('badge-status'), open = checkIsOpen();
      b.className = open ? 'text-[10px] px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1 bg-success/20 text-success border border-success/30' : 'text-[10px] px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1 bg-error/20 text-error border border-error/30';
      b.innerHTML = open ? '<span class="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span> Abierto' : '<span class="w-1.5 h-1.5 rounded-full bg-error"></span> Cerrado';
    }

    function renderCategoryChips() {
      const cats = getCategories();
      $('category-chips').innerHTML = cats.map(cat => {
        const a = STATE.activeCategory === cat;
        return `<button type="button" data-cat="${escapeHtml(cat)}" class="chip-cat whitespace-nowrap px-3.5 py-1 rounded-full text-xs font-semibold border transition-all ${a ? 'liquid-pill-active text-white' : 'bg-white/10 backdrop-blur-md border-white/15 text-text-muted hover:text-white hover:bg-white/20'}">${escapeHtml(cat)}</button>`;
      }).join('');
    }

    function renderCarousel() {
      const track = $('carousel-track'), dots = $('carousel-indicators'), slides = STATE.slides;
      if (!slides.length) return;
      track.innerHTML = slides.map((s, i) => `
        <div class="absolute inset-0 transition-opacity duration-500 ${i === STATE.slideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}">
          <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" onerror="this.onerror=null;this.src='${SVG_TACO}'" class="w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-bg-page via-bg-page/40 to-transparent flex flex-col justify-end p-4 sm:p-6">
            <span class="text-[9px] uppercase font-bold text-gold tracking-wider">Especial</span>
            <h2 class="text-sm sm:text-xl font-extrabold text-white leading-tight">${escapeHtml(s.title)}</h2>
            <p class="text-xs text-text-muted mt-0.5 line-clamp-1 max-w-sm">${escapeHtml(s.subtitle)}</p>
          </div>
        </div>`).join('');
      dots.innerHTML = slides.map((_, i) => `<button type="button" data-slide="${i}" class="w-2 h-2 rounded-full transition-all ${i === STATE.slideIndex ? 'bg-gold w-4' : 'bg-white/40'}"></button>`).join('');
    }

    function setSlide(i) {
      if (!STATE.slides.length) return;
      STATE.slideIndex = (i + STATE.slides.length) % STATE.slides.length;
      renderCarousel();
    }
    function startCarousel() { stopCarousel(); STATE.slideTimer = setInterval(() => setSlide(STATE.slideIndex + 1), 5000); }
    function stopCarousel() { if (STATE.slideTimer) { clearInterval(STATE.slideTimer); STATE.slideTimer = null; } }

    function renderMenu() {
      const container = $('menu-container'), q = STATE.searchQuery.toLowerCase().trim();
      const filtered = STATE.menu.filter(it => !q || it.name.toLowerCase().includes(q) || (it.description && it.description.toLowerCase().includes(q)));

      if (!filtered.length) {
        container.innerHTML = `<div class="text-center py-10 px-4 bg-bg-card/40 rounded-2xl border border-white/5 space-y-2"><i class="fa-solid fa-magnifying-glass text-xl text-text-muted"></i><p class="font-bold text-white text-xs">Sin resultados para "${escapeHtml(STATE.searchQuery)}"</p><button id="btn-reset-search" class="btn-p">Ver todo el menú</button></div>`;
        return;
      }

      const cats = getCategories();
      container.innerHTML = cats.map(cat => {
        const items = filtered.filter(it => it.category === cat);
        if (!items.length) return '';
        return `
          <section id="sec-${cat.replace(/\s+/g, '-').toLowerCase()}" class="menu-sec scroll-mt-36 sm:scroll-mt-28" data-category="${escapeHtml(cat)}">
            <div class="flex items-center gap-2 mb-2.5">
              <h3 class="text-base font-bold text-white">${escapeHtml(cat)}</h3>
              <span class="text-[10px] px-2 py-0.2 rounded-full bg-white/5 text-text-muted font-semibold">${items.length}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${items.map(it => {
                const isAvail = it.available !== false;
                return `
                <div class="card-item group liquid-card ${isAvail ? 'liquid-card-active cursor-pointer active:scale-[0.99]' : 'border-red-500/30 opacity-75 cursor-not-allowed'} rounded-2xl p-3 flex flex-row sm:flex-col justify-between gap-3 sm:gap-2 transition-all relative overflow-hidden" data-id="${escapeHtml(it.id)}" data-available="${isAvail}">
                  ${!isAvail ? `<span class="absolute top-2 right-2 sm:right-auto sm:left-2 z-10 bg-error/90 text-white font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow">Agotado</span>` : ''}
                  <div class="order-2 sm:order-1 relative w-24 h-24 sm:w-full sm:h-36 rounded-xl overflow-hidden bg-blue-950/60 border border-white/15 shrink-0 self-center sm:self-stretch">
                    <img src="${escapeHtml(it.image)}" alt="${escapeHtml(it.name)}" loading="lazy" onerror="this.onerror=null;this.src='${SVG_TACO}'" class="w-full h-full object-cover ${isAvail ? 'group-hover:scale-105' : 'grayscale'} transition-transform duration-300">
                    <span class="hidden sm:inline-block absolute top-2 right-2 bg-blue-950/65 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold text-gold border border-orange-400/40 shadow">${formatMoney(it.price)}</span>
                  </div>
                  <div class="order-1 sm:order-2 flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4 class="font-bold text-white text-xs sm:text-sm ${isAvail ? 'group-hover:text-gold' : 'text-text-muted'} transition-colors leading-snug">${escapeHtml(it.name)}</h4>
                      <p class="text-[11px] text-text-muted mt-1 line-clamp-2 leading-relaxed">${escapeHtml(it.description || '')}</p>
                    </div>
                    <div class="pt-2.5 flex items-center justify-between sm:border-t border-white/15 mt-2">
                      <span class="text-xs sm:text-sm font-extrabold text-gold font-mono">${formatMoney(it.price)}</span>
                      ${isAvail 
                        ? `<button type="button" class="btn-p py-1 px-2.5 text-xs"><i class="fa-solid fa-plus text-[9px]"></i> Agregar</button>`
                        : `<span class="text-[10px] font-bold text-error px-2 py-1"><i class="fa-solid fa-ban text-[9px] mr-1"></i>Agotado</span>`
                      }
                    </div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </section>`;
      }).join('');
    }

    function calculateCart() {
      let subtotal = 0; const valid = [];
      for (const line of STATE.cart) {
        const it = STATE.menu.find(m => m.id === line.itemId);
        if (!it) continue;
        let unit = it.price;
        if (line.options?.extraCheese) unit += 1500;
        const total = unit * line.quantity;
        subtotal += total;
        valid.push({ ...line, unitPrice: unit, totalPrice: total });
      }
      STATE.cart = valid;
      const deliveryFee = STATE.deliveryType === 'delivery' ? CONFIG.deliveryFee : 0;
      return { subtotal, deliveryFee, total: subtotal + deliveryFee };
    }

    function renderCartDrawer() {
      const container = $('cart-items-container'), { subtotal, deliveryFee, total } = calculateCart();
      const count = STATE.cart.reduce((s, it) => s + it.quantity, 0);

      $('cart-counter').textContent = count;
      $('cart-counter').classList.toggle('hidden', count === 0);
      $('cart-subtotal').textContent = formatMoney(subtotal);
      $('cart-delivery-fee').textContent = deliveryFee === 0 ? 'Gratis' : formatMoney(deliveryFee);
      $('cart-delivery-label').textContent = STATE.deliveryType === 'delivery'
        ? 'Costo de envío'
        : (STATE.deliveryType === 'table' ? 'Consumo en mesa' : 'Recoger en tienda');
      $('cart-total').textContent = formatMoney(total);
      $('checkout-pay-total').textContent = formatMoney(total);

      // Barra flotante inferior móvil tipo Rappi
      const floatBar = $('floating-cart-bar');
      if (floatBar) {
        if (count > 0) {
          floatBar.classList.remove('hidden');
          $('floating-cart-count').textContent = count;
          $('floating-cart-total').textContent = formatMoney(total);
          const tableNum = $('home-table-number')?.value || (Storage.get(STORAGE_KEYS.DELIVERY)?.tableNumber) || '1';
          $('floating-cart-mode').textContent = STATE.deliveryType === 'table'
            ? `En local • Mesa ${tableNum} (Sin envío)`
            : (STATE.deliveryType === 'pickup' ? 'Para llevar (Sin envío)' : `A domicilio (+${formatMoney(deliveryFee)})`);
        } else {
          floatBar.classList.add('hidden');
        }
      }

      const clearBtn = $('btn-clear-cart'), chkBtn = $('btn-start-checkout');

      if (!STATE.cart.length) {
        clearBtn.classList.add('hidden'); chkBtn.disabled = true;
        container.innerHTML = `<div class="text-center py-10 space-y-2"><div class="w-10 h-10 mx-auto rounded-full bg-white/5 flex items-center justify-center text-text-muted"><i class="fa-solid fa-basket-shopping text-sm"></i></div><p class="text-xs text-text-muted">Tu carrito está vacío.</p><button id="btn-back-to-menu" class="btn-p">Explorar Menú</button></div>`;
        return;
      }

      clearBtn.classList.remove('hidden'); chkBtn.disabled = false;
      container.innerHTML = STATE.cart.map((line, idx) => {
        const item = STATE.menu.find(m => m.id === line.itemId), name = item ? item.name : 'Platillo';
        const mods = [];
        if (line.options.tortilla) mods.push(`Tortilla: ${line.options.tortilla}`);
        if (line.options.meat) mods.push(`Carne: ${line.options.meat}`);
        if (line.options.flavor) mods.push(`Sabor: ${line.options.flavor}`);
        if (line.options.toppings) mods.push(line.options.toppings);
        if (line.options.salsas?.length) mods.push(`Salsas: ${line.options.salsas.join(', ')}`);
        if (line.options.extraCheese) mods.push('Extra queso (+$15)');

        return `
          <div class="p-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-xl space-y-1.5 text-xs shadow">
            <div class="flex justify-between items-start">
              <div><h4 class="font-bold text-white">${escapeHtml(name)}</h4><p class="text-gold font-semibold text-[11px]">${formatMoney(line.unitPrice)} c/u</p></div>
              <span class="font-bold text-white">${formatMoney(line.totalPrice)}</span>
            </div>
            ${mods.length ? `<p class="text-[10px] text-text-muted bg-blue-950/55 p-1.5 rounded-lg border border-white/10">${mods.map(escapeHtml).join(' • ')}</p>` : ''}
            ${line.notes ? `<p class="text-[10px] text-accent italic"><i class="fa-solid fa-pencil text-[8px] mr-1"></i>"${escapeHtml(line.notes)}"</p>` : ''}
            <div class="flex items-center justify-between pt-1 border-t border-white/10">
              <div class="flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-lg px-1.5 py-0.5">
                <button type="button" class="btn-cart-minus text-text-muted hover:text-white font-bold px-1" data-index="${idx}">-</button>
                <span class="w-3 text-center font-bold text-white text-xs">${line.quantity}</span>
                <button type="button" class="btn-cart-plus text-text-muted hover:text-white font-bold px-1" data-index="${idx}">+</button>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" class="btn-cart-edit text-accent hover:underline text-[11px]" data-index="${idx}">Editar</button>
                <button type="button" class="btn-cart-remove text-error hover:text-red-400 text-xs" data-index="${idx}"><i class="fa-solid fa-trash-can"></i></button>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    /* 6. CUSTOMIZER */
    function openCustomizer(itemId, editingIdx = null) {
      const it = STATE.menu.find(m => m.id === itemId);
      if (!it) return;
      STATE.customizerItem = it; STATE.editingCartIndex = editingIdx;

      $('customizer-title').textContent = it.name;
      $('customizer-base-price').textContent = `${formatMoney(it.price)} base`;

      let q = 1, opts = {}, notes = '';
      if (editingIdx !== null && STATE.cart[editingIdx]) {
        const l = STATE.cart[editingIdx];
        q = l.quantity; opts = l.options || {}; notes = l.notes || '';
      }
      $('customizer-qty').textContent = q;

      const cfg = it.customizer || {};
      let html = '';

      if (cfg.tortilla) {
        const sel = opts.tortilla || 'Maíz';
        html += `<div class="space-y-1"><span class="font-bold text-text-muted uppercase text-[9px]">Tortilla *</span><div class="grid grid-cols-2 gap-1.5">${['Maíz','Harina'].map(t => `<label class="flex items-center justify-center py-1.5 px-2 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/20 font-semibold text-xs"><input type="radio" name="opt-tortilla" value="${t}" ${sel === t ? 'checked':''} class="hidden">${t}</label>`).join('')}</div></div>`;
      } else if (cfg.tortillaFixed) {
        html += `<div class="p-2 rounded-xl bg-bg-page/50 border border-white/5 flex justify-between text-xs"><span class="text-text-muted">Tortilla:</span><span class="font-bold text-white">${escapeHtml(cfg.tortillaFixed)}</span></div>`;
      }

      if (cfg.meat) {
        const selMeat = opts.meat || '';
        html += `<div class="space-y-1"><span class="font-bold text-text-muted uppercase text-[9px]">Carne *</span><div class="grid grid-cols-3 gap-1.5">${['Pastor','Bistec','Suadero'].map(m => `<label class="flex items-center justify-center py-1.5 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/20 font-semibold text-xs text-center"><input type="radio" name="opt-meat" value="${m}" ${selMeat === m ? 'checked':''} class="hidden">${m}</label>`).join('')}</div><p id="err-cust-meat" class="text-error text-[10px] hidden">Elige la carne</p></div>`;
      }

      if (cfg.flavor) {
        const selFlav = opts.flavor || '';
        html += `<div class="space-y-1"><span class="font-bold text-text-muted uppercase text-[9px]">Sabor *</span><div class="grid grid-cols-2 sm:grid-cols-4 gap-1">${['Cola','Naranja','Toronja','Limón'].map(f => `<label class="flex items-center justify-center py-1.5 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/20 font-semibold text-xs text-center"><input type="radio" name="opt-flavor" value="${f}" ${selFlav === f ? 'checked':''} class="hidden">${f}</label>`).join('')}</div><p id="err-cust-flavor" class="text-error text-[10px] hidden">Elige un sabor</p></div>`;
      }

      if (cfg.toppings) {
        const selTop = opts.toppings || 'Con cebolla y cilantro';
        html += `<div class="space-y-1"><span class="font-bold text-text-muted uppercase text-[9px]">Verdura</span><div class="grid grid-cols-2 gap-1.5">${['Con cebolla y cilantro','Sin verdura'].map(top => `<label class="flex items-center justify-center py-1.5 px-2 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/20 font-semibold text-xs text-center"><input type="radio" name="opt-toppings" value="${top}" ${selTop === top ? 'checked':''} class="hidden">${top}</label>`).join('')}</div></div>`;
      }

      if (cfg.salsas) {
        const selS = opts.salsas || [], isSin = selS.includes('Sin salsa');
        html += `<div class="space-y-1"><span class="font-bold text-text-muted uppercase text-[9px]">Salsas</span><div class="grid grid-cols-2 gap-1.5">${['Verde','Roja','Picante de la casa'].map(s => `<label class="flex items-center gap-1.5 py-1.5 px-2.5 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/20 text-xs"><input type="checkbox" name="opt-salsa" value="${s}" ${!isSin && selS.includes(s) ? 'checked':''} class="salsa-chk rounded bg-slate-800 text-primary"> ${s}</label>`).join('')}<label class="flex items-center gap-1.5 py-1.5 px-2.5 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/20 text-xs col-span-2"><input type="checkbox" name="opt-salsa" value="Sin salsa" ${isSin ? 'checked':''} id="cust-sin-salsa" class="rounded bg-slate-800 text-primary"> Sin salsa</label></div></div>`;
      }

      if (cfg.extraCheese) {
        html += `<div class="pt-1.5 border-t border-white/5"><label class="flex items-center justify-between p-2 rounded-xl border border-white/10 bg-bg-page/70 cursor-pointer has-[:checked]:border-gold has-[:checked]:bg-gold/10"><div class="flex items-center gap-2"><input type="checkbox" id="cust-extra-cheese" ${opts.extraCheese ? 'checked':''} class="rounded bg-slate-800 text-gold"><span class="font-bold text-white text-xs">Extra queso</span></div><span class="font-bold text-gold text-xs">+ $15.00 c/u</span></label></div>`;
      }

      html += `<div class="space-y-1 pt-1.5 border-t border-white/5"><div class="flex justify-between items-center text-[10px] text-text-muted"><label for="cust-notes" class="font-bold uppercase text-[9px]">Instrucciones</label><span id="cust-notes-len">0/200</span></div><textarea id="cust-notes" maxlength="200" rows="2" placeholder="Ej. Bien doradito, salsas aparte..." class="in-fld resize-none">${escapeHtml(notes)}</textarea></div>`;

      const body = $('customizer-body');
      body.innerHTML = html;

      const sin = $('cust-sin-salsa'), chks = $$('.salsa-chk');
      if (sin) {
        sin.addEventListener('change', () => { if (sin.checked) chks.forEach(c => c.checked = false); });
        chks.forEach(c => { c.addEventListener('change', () => { if (c.checked && sin.checked) sin.checked = false; }); });
      }

      const notEl = $('cust-notes'), lenEl = $('cust-notes-len');
      if (notEl && lenEl) {
        lenEl.textContent = `${notEl.value.length}/200`;
        notEl.addEventListener('input', () => { lenEl.textContent = `${notEl.value.length}/200`; });
      }

      body.addEventListener('change', updateCustomizerLiveTotal);
      updateCustomizerLiveTotal();

      $('modal-customizer').classList.remove('hidden');
      lockScroll(true);
    }

    function updateCustomizerLiveTotal() {
      const it = STATE.customizerItem;
      if (!it) return;
      const q = parseInt($('customizer-qty').textContent, 10) || 1;
      let unit = it.price;
      if ($('cust-extra-cheese')?.checked) unit += 1500;
      $('customizer-live-total').textContent = formatMoney(unit * q);

      let ok = true;
      if (it.customizer?.meat) {
        const has = !!document.querySelector('input[name="opt-meat"]:checked');
        const err = $('err-cust-meat');
        if (!has) { ok = false; err?.classList.remove('hidden'); } else err?.classList.add('hidden');
      }
      if (it.customizer?.flavor) {
        const has = !!document.querySelector('input[name="opt-flavor"]:checked');
        const err = $('err-cust-flavor');
        if (!has) { ok = false; err?.classList.remove('hidden'); } else err?.classList.add('hidden');
      }
      $('btn-customizer-submit').disabled = !ok;
      $('customizer-submit-text').textContent = STATE.editingCartIndex !== null ? 'Guardar' : 'Agregar';
    }

    function closeCustomizer() {
      $('modal-customizer').classList.add('hidden');
      STATE.customizerItem = null; STATE.editingCartIndex = null; lockScroll(false);
    }

    function commitCustomizer() {
      const it = STATE.customizerItem;
      if (!it) return;
      const q = parseInt($('customizer-qty').textContent, 10) || 1, options = {};
      const cfg = it.customizer || {};
      if (cfg.tortilla) options.tortilla = document.querySelector('input[name="opt-tortilla"]:checked')?.value;
      else if (cfg.tortillaFixed) options.tortilla = cfg.tortillaFixed;
      if (cfg.meat) options.meat = document.querySelector('input[name="opt-meat"]:checked')?.value;
      if (cfg.flavor) options.flavor = document.querySelector('input[name="opt-flavor"]:checked')?.value;
      if (cfg.toppings) options.toppings = document.querySelector('input[name="opt-toppings"]:checked')?.value;
      if (cfg.salsas) {
        const s = []; $$('input[name="opt-salsa"]:checked').forEach(c => s.push(c.value));
        options.salsas = s;
      }
      if ($('cust-extra-cheese')?.checked) options.extraCheese = true;

      const notes = ($('cust-notes')?.value || '').trim();
      let unit = it.price;
      if (options.extraCheese) unit += 1500;
      const total = unit * q;

      if (STATE.editingCartIndex !== null) {
        STATE.cart[STATE.editingCartIndex] = { id: STATE.cart[STATE.editingCartIndex].id, itemId: it.id, quantity: q, options, notes, unitPrice: unit, totalPrice: total };
        showToast('Platillo actualizado', 'success');
      } else {
        const m = STATE.cart.findIndex(l => l.itemId === it.id && l.notes === notes && JSON.stringify(l.options) === JSON.stringify(options));
        if (m >= 0) {
          const nq = Math.min(STATE.cart[m].quantity + q, CONFIG.maxQtyPerLine);
          STATE.cart[m].quantity = nq; STATE.cart[m].totalPrice = STATE.cart[m].unitPrice * nq;
          showToast(`Cantidad actualizada: ${nq}`, 'success');
        } else {
          STATE.cart.push({ id: 'line-' + Date.now().toString(36), itemId: it.id, quantity: q, options, notes, unitPrice: unit, totalPrice: total });
          showToast('Agregado al carrito', 'success');
        }
      }
      Storage.set(STORAGE_KEYS.CART, STATE.cart);
      renderCartDrawer();
      closeCustomizer();
    }

    /* 7. CHECKOUT */
    function openCheckout() {
      if (!STATE.cart.length) return;
      closeCart();
      const saved = Storage.get(STORAGE_KEYS.DELIVERY) || {};
      const cust = STATE.customer || {};
      const addr = cust.address || {};
      $('del-name').value = saved.name || cust.name || '';
      $('del-phone').value = saved.phone || cust.phone || '';
      $('del-table-number').value = saved.tableNumber || '1';
      $('del-street').value = saved.street || addr.street || '';
      $('del-num-ext').value = saved.numExt || addr.numExt || '';
      $('del-num-int').value = saved.numInt || addr.numInt || '';
      $('del-colonia').value = saved.colonia || addr.colonia || '';
      $('del-notes').value = saved.notes || addr.notes || '';
      const gPrefill = Storage.get('taqueria:v1:google');
      if (gPrefill && !$('del-name').value) $('del-name').value = gPrefill.name || '';
      if (!STATE.gpsCoords && (saved.gps || cust.gps)) {
        STATE.gpsCoords = saved.gps || cust.gps;
      }

      setDeliveryType(STATE.deliveryType || saved.type || 'delivery');
      setPaymentMethod(STATE.paymentMethod || 'card');
      setCheckoutStep(1);
      syncLocationUI();
      $('modal-checkout').classList.remove('hidden');
      lockScroll(true);
    }
    function closeCheckout() { $('modal-checkout').classList.add('hidden'); lockScroll(false); }

    function updateTableModeBanner() {
      const banner = $('table-mode-banner');
      if (!banner) return;
      if (STATE.deliveryType === 'table') {
        const saved = Storage.get(STORAGE_KEYS.DELIVERY) || {};
        const tNum = $('home-table-number')?.value || $('del-table-number')?.value || saved.tableNumber || '1';
        if ($('home-table-number')) $('home-table-number').value = tNum;
        if ($('del-table-number')) $('del-table-number').value = tNum;
        $('table-mode-label').textContent = `Mesa ${tNum}`;
        banner.classList.remove('hidden');
      } else {
        banner.classList.add('hidden');
      }
    }

    function setDeliveryType(t) {
      STATE.deliveryType = t;
      const isDel = t === 'delivery';
      const isPick = t === 'pickup';
      const isTable = t === 'table';
      const activeCls = 'py-1.5 px-1 rounded-lg font-bold liquid-pill-active text-white flex items-center justify-center gap-1 text-[11px]';
      const idleCls = 'py-1.5 px-1 rounded-lg font-semibold text-text-muted hover:text-white flex items-center justify-center gap-1 text-[11px]';
      $('type-delivery').className = isDel ? activeCls : idleCls;
      $('type-pickup').className = isPick ? activeCls : idleCls;
      $('type-table').className = isTable ? activeCls : idleCls;

      // Sincronizar selector de modalidad al inicio
      const homeActive = 'py-1.5 px-2.5 rounded-lg font-bold liquid-pill-active text-white flex items-center justify-center gap-1.5 text-[11px] transition-all';
      const homeIdle = 'py-1.5 px-2.5 rounded-lg font-semibold text-text-muted hover:text-white flex items-center justify-center gap-1.5 text-[11px] transition-all';
      if ($('home-mode-table')) $('home-mode-table').className = isTable ? homeActive : homeIdle;
      if ($('home-mode-pickup')) $('home-mode-pickup').className = isPick ? homeActive : homeIdle;
      if ($('home-mode-delivery')) $('home-mode-delivery').className = isDel ? homeActive : homeIdle;

      $('delivery-address-section').classList.toggle('hidden', !isDel);
      $('pickup-info').classList.toggle('hidden', !isPick);
      $('table-info').classList.toggle('hidden', !isTable);
      $('pickup-store-address').textContent = CONFIG.address;
      $('del-phone-label').textContent = isTable ? 'Teléfono (Opcional en mesa)' : 'Teléfono (10 dígitos) *';
      updateTableModeBanner();
      renderCartDrawer();
    }

    function setPaymentMethod(m) {
      STATE.paymentMethod = m;
      const isCard = m === 'card';
      $('pay-method-card').className = isCard ? 'py-1.5 rounded-lg font-bold liquid-pill-active text-white flex items-center justify-center gap-1' : 'py-1.5 rounded-lg font-semibold text-text-muted hover:text-white flex items-center justify-center gap-1';
      $('pay-method-cash').className = !isCard ? 'py-1.5 rounded-lg font-bold liquid-pill-active text-white flex items-center justify-center gap-1' : 'py-1.5 rounded-lg font-semibold text-text-muted hover:text-white flex items-center justify-center gap-1';
      $('payment-card-form').classList.toggle('hidden', !isCard);
      $('payment-cash-form').classList.toggle('hidden', isCard);
      if (!isCard) updateCashChange();
    }

    function setCheckoutStep(step) {
      const s1 = $('step-delivery'), s2 = $('step-payment');
      const ind = $('checkout-step-indicator'), back = $('btn-checkout-back'), next = $('btn-checkout-next');
      if (step === 1) {
        s1.classList.remove('hidden'); s2.classList.add('hidden');
        ind.textContent = 'Paso 1 de 2: Entrega';
        back.classList.add('hidden');
        next.innerHTML = '<span>Ir a Forma de Pago</span><i class="fa-solid fa-arrow-right text-[10px]"></i>';
      } else {
        s1.classList.add('hidden'); s2.classList.remove('hidden');
        ind.textContent = 'Paso 2 de 2: Forma de Pago';
        back.classList.remove('hidden');
        next.innerHTML = '<i class="fa-solid fa-check text-[10px]"></i><span>Confirmar y Enviar Pedido</span>';
      }
    }

    function validateStep1() {
      let ok = true;
      const name = $('del-name'), phone = $('del-phone');
      const errN = $('err-del-name'), errP = $('err-del-phone'), errT = $('err-del-table');

      if (!name.value.trim()) { errN.textContent = 'El nombre es obligatorio'; errN.classList.remove('hidden'); ok = false; } else errN.classList.add('hidden');
      const pDigits = phone.value.replace(/\D/g, '');
      if (STATE.deliveryType === 'table') {
        if (pDigits.length > 0 && pDigits.length !== 10) { errP.textContent = 'Si ingresas teléfono, debe tener 10 dígitos'; errP.classList.remove('hidden'); ok = false; } else errP.classList.add('hidden');
      } else {
        if (pDigits.length !== 10) { errP.textContent = 'Debe contener 10 dígitos'; errP.classList.remove('hidden'); ok = false; } else errP.classList.add('hidden');
      }

      const tableVal = ($('del-table-number')?.value || '').trim();
      if (STATE.deliveryType === 'table') {
        const tNum = parseInt(tableVal, 10);
        if (!tableVal || isNaN(tNum) || tNum < 1) {
          errT.textContent = 'Ingresa un número de mesa válido'; errT.classList.remove('hidden'); ok = false;
        } else {
          errT.classList.add('hidden');
        }
      } else if (errT) {
        errT.classList.add('hidden');
      }

      if (STATE.deliveryType === 'delivery') {
        const st = $('del-street'), ne = $('del-num-ext'), col = $('del-colonia');
        const errSt = $('err-del-street'), errNe = $('err-del-num-ext'), errCol = $('err-del-colonia');
        if (!st.value.trim()) { errSt.textContent = 'Calle obligatoria'; errSt.classList.remove('hidden'); ok = false; } else errSt.classList.add('hidden');
        if (!ne.value.trim()) { errNe.textContent = 'No. Ext obligatorio'; errNe.classList.remove('hidden'); ok = false; } else errNe.classList.add('hidden');
        if (!col.value.trim()) { errCol.textContent = 'Colonia obligatoria'; errCol.classList.remove('hidden'); ok = false; } else errCol.classList.add('hidden');
      }

      if (ok) {
        Storage.set(STORAGE_KEYS.DELIVERY, {
          type: STATE.deliveryType, name: name.value.trim(), phone: pDigits,
          tableNumber: STATE.deliveryType === 'table' ? String(parseInt(tableVal, 10)) : '',
          street: $('del-street').value.trim(), numExt: $('del-num-ext').value.trim(),
          numInt: $('del-num-int').value.trim(), colonia: $('del-colonia').value.trim(),
          notes: $('del-notes').value.trim(),
          gps: STATE.gpsCoords || null
        });
        updateTableModeBanner();
      }
      return ok;
    }

    function updateCashChange() {
      const { total } = calculateCart();
      const val = parseFloat($('cash-amount').value) || 0;
      const cents = Math.round(val * 100);
      const diff = cents - total;
      const txt = $('cash-change-text'), err = $('err-cash-amount');
      if (diff >= 0) {
        txt.textContent = formatMoney(diff);
        txt.className = 'text-sm font-bold text-success';
        err.classList.add('hidden');
      } else {
        txt.textContent = '- ' + formatMoney(Math.abs(diff));
        txt.className = 'text-sm font-bold text-error';
      }
    }

    function submitCheckout() {
      const { total } = calculateCart();
      let cashPaid = 0;
      if (STATE.paymentMethod === 'card') {
        const num = $('card-number').value.replace(/\D/g, '');
        const holder = $('card-holder').value.trim();
        const exp = $('card-expiry').value.trim();
        const cvv = $('card-cvv').value.replace(/\D/g, '');
        const errN = $('err-card-number'), errH = $('err-card-holder'), errE = $('err-card-expiry'), errC = $('err-card-cvv');

        let cardOk = true;
        if (!validateLuhn(num)) { errN.textContent = 'Número de tarjeta inválido'; errN.classList.remove('hidden'); cardOk = false; } else errN.classList.add('hidden');
        if (!holder) { errH.textContent = 'Nombre de titular obligatorio'; errH.classList.remove('hidden'); cardOk = false; } else errH.classList.add('hidden');
        if (!/^\d{2}\/\d{2}$/.test(exp)) { errE.textContent = 'Formato MM/AA requerido'; errE.classList.remove('hidden'); cardOk = false; } else errE.classList.add('hidden');
        if (cvv.length < 3) { errC.textContent = 'CVV inválido'; errC.classList.remove('hidden'); cardOk = false; } else errC.classList.add('hidden');

        if (!cardOk) return;
        if (num === '4000000000000002') {
          showToast('Pago rechazado: Fondos insuficientes (Simulación)', 'error');
          return;
        }
      } else {
        const val = parseFloat($('cash-amount').value) || 0;
        const cents = Math.round(val * 100);
        if (cents < total) {
          const err = $('err-cash-amount');
          err.textContent = `El monto debe ser al menos ${formatMoney(total)}`;
          err.classList.remove('hidden');
          return;
        }
        cashPaid = cents;
      }

      const del = Storage.get(STORAGE_KEYS.DELIVERY) || {};
      if (STATE.gpsCoords && !del.gps) del.gps = STATE.gpsCoords;
      const orderId = 'TBT-' + Math.floor(1000 + Math.random() * 9000);
      const order = {
        id: orderId,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        stage: 1,
        status: 'new',
        customerId: STATE.customer?.phone || null,
        items: [...STATE.cart],
        deliveryType: STATE.deliveryType,
        paymentMethod: STATE.paymentMethod,
        cashPaid,
        cashChange: STATE.paymentMethod === 'cash' ? Math.max(0, cashPaid - total) : 0,
        total,
        deliveryInfo: del
      };

      STATE.activeOrder = order;
      Storage.set(STORAGE_KEYS.ORDER, order);

      // Guardar en la cola compartida de órdenes para la cocina (admin.html)
      const currentOrders = Storage.get(STORAGE_KEYS.ORDERS) || [];
      currentOrders.unshift(order);
      Storage.set(STORAGE_KEYS.ORDERS, currentOrders);

      // Notificar por BroadcastChannel en tiempo real
      if (clientOrdersChannel) {
        try {
          clientOrdersChannel.postMessage({ type: 'NEW_ORDER', order });
        } catch(e) {}
      }

      // Enviar a la nube (Firebase Realtime Database) si está configurado
      if (window.TaqueriaCloud && window.TaqueriaCloud.isEnabled()) {
        window.TaqueriaCloud.put(`orders/${order.id}`, order).catch(() => {});
        subscribeActiveOrderCloud(order.id);
      }

      STATE.cart = [];
      Storage.set(STORAGE_KEYS.CART, []);
      renderCartDrawer();
      closeCheckout();
      showToast('¡Pedido confirmado con éxito!', 'success');
      startTracker(order);
    }

    /* 8. TRACKER */
    function checkActiveOrder() {
      const saved = Storage.get(STORAGE_KEYS.ORDER);
      if (saved && saved.id) {
        STATE.activeOrder = saved;
        updateTrackerBanner();
        subscribeActiveOrderCloud(saved.id);
      }
    }

    function startTracker(order) {
      STATE.activeOrder = order;
      openTracker();
      updateTrackerBanner();
    }

    function openTracker() {
      if (!STATE.activeOrder) return;
      const ord = STATE.activeOrder;
      const typeLabel = ord.deliveryType === 'delivery'
        ? 'A Domicilio'
        : (ord.deliveryType === 'table' ? `Mesa ${ord.deliveryInfo?.tableNumber || '1'}` : 'Recoger en Tienda');
      const destLabel = ord.deliveryType === 'delivery'
        ? `${ord.deliveryInfo?.street || ''} ${ord.deliveryInfo?.numExt || ''}, ${ord.deliveryInfo?.colonia || ''}`
        : (ord.deliveryType === 'table' ? `Comer en el local • Mesa ${ord.deliveryInfo?.tableNumber || '1'}` : CONFIG.address);

      $('tracker-order-id').textContent = ord.id;
      $('tracker-type').textContent = typeLabel;
      $('tracker-destination').textContent = destLabel;
      $('tracker-payment').textContent = ord.paymentMethod === 'card' ? 'Tarjeta (Pagado)' : 'Efectivo contra entrega';
      $('tracker-total').textContent = formatMoney(ord.total);

      $('stage-3-title').textContent = ord.deliveryType === 'delivery'
        ? 'En Camino'
        : (ord.deliveryType === 'table' ? 'Listo para servir' : 'Listo para recoger');
      $('stage-3-desc').textContent = ord.deliveryType === 'delivery'
        ? 'El repartidor va hacia tu dirección.'
        : (ord.deliveryType === 'table' ? 'Tu orden va hacia tu mesa.' : 'Pasa a recoger a nuestra sucursal.');

      const mapsBtn = $('btn-maps-link');
      if (ord.deliveryType === 'table') {
        mapsBtn.classList.add('hidden');
      } else {
        mapsBtn.classList.remove('hidden');
        const gps = ord.deliveryInfo?.gps;
        if (ord.deliveryType === 'delivery' && gps && typeof gps.lat === 'number' && typeof gps.lng === 'number') {
          mapsBtn.href = `https://www.google.com/maps/search/?api=1&query=${gps.lat},${gps.lng}`;
        } else {
          const dest = encodeURIComponent(ord.deliveryType === 'delivery' ? `${ord.deliveryInfo.street} ${ord.deliveryInfo.numExt}, ${ord.deliveryInfo.colonia}` : CONFIG.address);
          mapsBtn.href = `https://www.google.com/maps/search/?api=1&query=${dest}`;
        }
      }

      if (CONFIG.whatsappNumber) {
        let msg = `*¡Hola! Nuevo pedido en ${CONFIG.name}*` + '\n';
        msg += `*Folio:* ${ord.id}\n`;
        msg += `*Tipo:* ${typeLabel}\n`;
        msg += `*Cliente:* ${ord.deliveryInfo?.name || 'Cliente'}${ord.deliveryInfo?.phone ? ' (' + ord.deliveryInfo.phone + ')' : ''}\n`;
        if (ord.deliveryType === 'delivery' && ord.deliveryInfo?.street) {
          msg += `*Dirección:* ${ord.deliveryInfo.street} ${ord.deliveryInfo.numExt || ''}, Col. ${ord.deliveryInfo.colonia || ''}\n`;
          if (ord.deliveryInfo.notes) msg += `*Ref:* ${ord.deliveryInfo.notes}\n`;
          if (ord.deliveryInfo.gps?.lat && ord.deliveryInfo.gps?.lng) {
            msg += `*Ubicación GPS:* https://maps.google.com/?q=${ord.deliveryInfo.gps.lat},${ord.deliveryInfo.gps.lng}\n`;
          }
        }
        msg += `*Pago:* ${ord.paymentMethod === 'card' ? 'Tarjeta' : 'Efectivo'}${ord.paymentMethod === 'cash' && ord.cashPaid ? ` (Paga con ${formatMoney(ord.cashPaid)})` : ''}\n`;
        msg += `*Total:* ${formatMoney(ord.total)}\n\n*Detalle del pedido:*\n`;
        ord.items.forEach(l => {
          const it = STATE.menu.find(m => m.id === l.itemId) || { name: 'Platillo' };
          const optParts = [];
          if (l.options?.tortilla) optParts.push(l.options.tortilla);
          if (l.options?.meat) optParts.push(l.options.meat);
          if (l.options?.flavor) optParts.push(l.options.flavor);
          if (l.options?.toppings) optParts.push(l.options.toppings);
          if (l.options?.salsas?.length) optParts.push(`Salsas: ${l.options.salsas.join(', ')}`);
          if (l.options?.extraCheese) optParts.push('+Queso extra');
          msg += `- ${l.quantity}x ${it.name} (${formatMoney(l.totalPrice)})`;
          if (optParts.length) msg += ` [${optParts.join(', ')}]`;
          if (l.notes) msg += ` | Nota: ${l.notes}`;
          msg += '\n';
        });
        const wa = $('btn-whatsapp-order');
        wa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
        wa.classList.remove('hidden');
      }

      $('modal-tracker').classList.remove('hidden');
      lockScroll(true);
      runTrackerLoop();
    }

    function closeTracker() { $('modal-tracker').classList.add('hidden'); lockScroll(false); }

    function runTrackerLoop() {
      if (STATE.trackerTimer) clearInterval(STATE.trackerTimer);
      function tick() {
        if (!STATE.activeOrder) return;
        const elapsed = Math.floor((Date.now() - STATE.activeOrder.createdAt) / 1000);
        const elapsedStr = elapsed < 60 ? `${elapsed}s` : `${Math.floor(elapsed / 60)}m ${elapsed % 60}s`;
        const el = $('tracker-elapsed');
        if (el) el.textContent = elapsedStr;

        const isCancelled = STATE.activeOrder.status === 'cancelled';
        const cancelBox = $('tracker-cancel-box');
        const liveBox = $('tracker-live-status-box');
        if (cancelBox && liveBox) {
          cancelBox.classList.toggle('hidden', !isCancelled);
          liveBox.classList.toggle('hidden', isCancelled);
        }

        // Estado real marcado por la cocina en admin.html
        let cur = STATE.activeOrder.stage || 1;
        if (isCancelled) cur = 0;

        $$('.timeline-step').forEach(st => {
          const n = parseInt(st.getAttribute('data-stage'), 10);
          const icon = st.querySelector('.step-icon'), num = st.querySelector('.num'), check = st.querySelector('.fa-check');
          const title = st.querySelector('.step-title');
          if (isCancelled) {
            icon.className = 'step-icon w-7 h-7 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center font-bold text-text-muted text-xs opacity-30';
            num.classList.remove('hidden'); check.classList.add('hidden');
            title.className = 'font-bold text-text-muted step-title opacity-30';
          } else if (n < cur) {
            icon.className = 'step-icon w-7 h-7 rounded-full bg-success/20 border-2 border-success text-success flex items-center justify-center font-bold text-xs';
            num.classList.add('hidden'); check.classList.remove('hidden');
            title.className = 'font-bold text-white step-title';
          } else if (n === cur) {
            icon.className = 'step-icon w-7 h-7 rounded-full bg-accent/20 border-2 border-accent text-accent flex items-center justify-center font-bold text-xs animate-pulse';
            num.classList.remove('hidden'); check.classList.add('hidden');
            title.className = 'font-bold text-accent step-title';
          } else {
            icon.className = 'step-icon w-7 h-7 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center font-bold text-text-muted text-xs';
            num.classList.remove('hidden'); check.classList.add('hidden');
            title.className = 'font-bold text-text-muted step-title';
          }
        });
        updateTrackerBanner(cur);
      }
      tick();
      STATE.trackerTimer = setInterval(tick, 1000);
    }

    function updateTrackerBanner(curStage = null) {
      const banner = $('tracker-banner');
      if (!STATE.activeOrder) { banner.classList.add('hidden'); return; }
      banner.classList.remove('hidden');
      if (STATE.activeOrder.status === 'cancelled') {
        $('tracker-banner-title').textContent = `${STATE.activeOrder.id} • Cancelado por cocina`;
        return;
      }
      const stage3Title = STATE.activeOrder.deliveryType === 'delivery'
        ? 'En camino'
        : (STATE.activeOrder.deliveryType === 'table' ? 'Listo p/ servir' : 'Listo p/ recoger');
      const titles = ['Confirmado', 'En comal', stage3Title, 'Entregado'];
      const st = curStage || STATE.activeOrder.stage || 1;
      $('tracker-banner-title').textContent = `${STATE.activeOrder.id} • ${titles[st - 1] || 'En proceso'}`;
    }

    function resetOrder() {
      if (STATE.trackerTimer) clearInterval(STATE.trackerTimer);
      if (cloudOrderSub) { cloudOrderSub.close(); cloudOrderSub = null; }
      STATE.activeOrder = null;
      Storage.remove(STORAGE_KEYS.ORDER);
      $('tracker-banner').classList.add('hidden');
      closeTracker();
      showToast('Listo para un nuevo pedido', 'info');
    }

    function buildMapsUrl(gps) {
      if (!gps || typeof gps.lat !== 'number' || typeof gps.lng !== 'number') return '';
      return `https://www.google.com/maps/search/?api=1&query=${gps.lat},${gps.lng}`;
    }

    function formatCustomerAddress(addr) {
      if (!addr) return '';
      const line1 = [addr.street, addr.numExt, addr.numInt ? `Int ${addr.numInt}` : ''].filter(Boolean).join(' ');
      const line2 = addr.colonia ? `Col. ${addr.colonia}` : '';
      return [line1, line2].filter(Boolean).join(', ');
    }

    function syncLocationUI() {
      const gps = STATE.gpsCoords;
      const hasGps = !!(gps && typeof gps.lat === 'number' && typeof gps.lng === 'number');
      const mapsUrl = hasGps ? buildMapsUrl(gps) : '';
      const coordsText = hasGps ? `${gps.lat.toFixed(5)}, ${gps.lng.toFixed(5)}` : '';

      // 1. Header dot
      const dot = $('account-gps-dot');
      if (dot) dot.classList.toggle('hidden', !hasGps);

      // 2. Home location access bar
      const iconWrap = $('home-gps-icon-wrap');
      const homeTitle = $('home-gps-title');
      const homeSub = $('home-gps-subtitle');
      const homeBtnLbl = $('home-gps-btn-label');
      const homeMaps = $('home-gps-maps-link');
      if (homeTitle && homeSub && homeBtnLbl) {
        if (hasGps) {
          const saved = Storage.get(STORAGE_KEYS.DELIVERY) || {};
          const addrLabel = gps.label || formatCustomerAddress(saved) || formatCustomerAddress(STATE.customer?.address);
          if (iconWrap) iconWrap.className = 'w-7 h-7 rounded-lg bg-success/20 text-success flex items-center justify-center shrink-0';
          homeTitle.textContent = addrLabel ? `Ubicación activa: ${addrLabel}` : `Ubicación GPS activa (${coordsText})`;
          homeSub.textContent = `Coordenadas listas para tu entrega (${coordsText})`;
          homeBtnLbl.textContent = 'Actualizar GPS';
          if (homeMaps) { homeMaps.href = mapsUrl; homeMaps.classList.remove('hidden'); }
        } else {
          if (iconWrap) iconWrap.className = 'w-7 h-7 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0';
          homeTitle.textContent = 'Ubicación para entregas: Sin activar';
          homeSub.textContent = 'Permite el acceso a tu ubicación para autocompletar tu dirección y agilizar tu pedido.';
          homeBtnLbl.textContent = 'Permitir ubicación';
          if (homeMaps) homeMaps.classList.add('hidden');
        }
      }

      // 3. Checkout GPS status
      const st = $('gps-status'), cLbl = $('gps-btn-label');
      if (st && cLbl) {
        if (hasGps) {
          cLbl.textContent = 'Ubicación GPS obtenida ✓';
          st.className = 'p-1.5 rounded-lg border bg-success/10 border-success/30 text-success text-[10px] block';
          st.innerHTML = `Coordenadas: ${coordsText} • <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="underline font-bold">Ver en Maps</a>`;
        } else {
          cLbl.textContent = 'Usar mi ubicación actual (GPS)';
          st.className = 'hidden p-1.5 rounded-lg border text-[10px]';
        }
      }

      // 4. Account modal GPS status & links
      const accSt = $('acc-gps-status'), accLbl = $('acc-gps-btn-label'), accMaps = $('acc-gps-maps-link');
      if (accSt && accLbl) {
        if (hasGps) {
          accLbl.textContent = 'Ubicación GPS activada ✓ (Actualizar)';
          accSt.className = 'p-1.5 rounded-lg border bg-success/10 border-success/30 text-success text-[10px] block';
          accSt.textContent = `Ubicación guardada: ${coordsText}${gps.label ? ' • ' + gps.label : ''}`;
          if (accMaps) { accMaps.href = mapsUrl; accMaps.classList.remove('hidden'); }
        } else {
          accLbl.textContent = 'Permitir acceso a mi ubicación (GPS)';
          accSt.className = 'hidden p-1.5 rounded-lg border text-[10px]';
          if (accMaps) accMaps.classList.add('hidden');
        }
      }

      // 5. Profile view GPS status
      const profGps = $('profile-gps-text'), profMaps = $('profile-maps-link');
      if (profGps) {
        profGps.textContent = hasGps ? `GPS activo: ${coordsText}` : 'Aún no has compartido tu ubicación GPS.';
      }
      if (profMaps) {
        if (hasGps) { profMaps.href = mapsUrl; profMaps.classList.remove('hidden'); }
        else profMaps.classList.add('hidden');
      }
    }

    async function reverseGeocodeCoords(lat, lng) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=es`,
          controller ? { signal: controller.signal } : undefined
        );
        if (!res.ok) return null;
        const data = await res.json();
        const a = data && data.address ? data.address : {};
        return {
          street: a.road || a.pedestrian || a.residential || '',
          numExt: a.house_number || '',
          colonia: a.suburb || a.neighbourhood || a.quarter || a.city_district || a.town || a.city || '',
          label: [a.road, a.house_number, a.suburb || a.neighbourhood].filter(Boolean).join(', ')
        };
      } catch (e) {
        return null;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    function applyAddressFields(geo, forceFill = false) {
      const pairs = [
        ['del-street', 'acc-street', geo?.street || ''],
        ['del-num-ext', 'acc-num-ext', geo?.numExt || ''],
        ['del-colonia', 'acc-colonia', geo?.colonia || 'Ubicación GPS']
      ];
      pairs.forEach(([delId, accId, val]) => {
        if (!val) return;
        const delEl = $(delId), accEl = $(accId);
        if (delEl && (forceFill || !delEl.value.trim())) delEl.value = val;
        if (accEl && (forceFill || !accEl.value.trim())) accEl.value = val;
      });
    }

    function persistGpsEverywhere(gps, geo) {
      const savedDel = Storage.get(STORAGE_KEYS.DELIVERY) || {};
      const nextDel = {
        ...savedDel,
        street: savedDel.street || geo?.street || '',
        numExt: savedDel.numExt || geo?.numExt || '',
        colonia: savedDel.colonia || geo?.colonia || 'Ubicación GPS',
        gps
      };
      Storage.set(STORAGE_KEYS.DELIVERY, nextDel);

      if (STATE.customer) {
        const curAddr = STATE.customer.address || {};
        STATE.customer = {
          ...STATE.customer,
          gps,
          address: {
            ...curAddr,
            street: curAddr.street || geo?.street || '',
            numExt: curAddr.numExt || geo?.numExt || '',
            colonia: curAddr.colonia || geo?.colonia || 'Ubicación GPS'
          },
          updatedAt: Date.now()
        };
        saveCustomerRecord(STATE.customer, false);
      }
    }

    function requestGPS(triggerBtn = null, triggerLabelEl = null, errorStatusEl = null) {
      if (!navigator.geolocation) { showToast('Tu navegador no soporta ubicación GPS', 'error'); return; }
      const btn = triggerBtn || $('btn-use-gps');
      const lbl = triggerLabelEl || $('gps-btn-label');
      const prevText = lbl ? lbl.textContent : '';
      if (btn) btn.disabled = true;
      if (lbl) lbl.textContent = 'Obteniendo ubicación...';

      navigator.geolocation.getCurrentPosition(
        async pos => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const gps = {
            lat,
            lng,
            accuracy: Math.round(pos.coords.accuracy || 0),
            mapsUrl: `https://maps.google.com/?q=${lat},${lng}`,
            updatedAt: Date.now()
          };
          STATE.gpsCoords = gps;
          if (btn) btn.disabled = false;
          syncLocationUI();

          const geo = await reverseGeocodeCoords(lat, lng);
          if (geo && geo.label) {
            gps.label = geo.label;
            STATE.gpsCoords = gps;
          }
          applyAddressFields(geo, false);
          persistGpsEverywhere(gps, geo);
          syncLocationUI();
          syncAccountUI();
          showToast('Ubicación activada correctamente', 'success');
        },
        err => {
          if (btn) btn.disabled = false;
          if (lbl && prevText) lbl.textContent = prevText;
          const msg = err && err.code === 1
            ? 'Permiso de ubicación denegado. Actívalo en el navegador o escribe tu dirección.'
            : 'No se pudo obtener tu ubicación GPS. Intenta de nuevo o escribe tu dirección.';
          const st = errorStatusEl || $('gps-status');
          if (st) {
            st.className = 'p-1.5 rounded-lg border bg-error/10 border-error/30 text-error text-[10px] block';
            st.textContent = msg;
          }
          showToast('No se pudo acceder a la ubicación', 'error');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    }

    /* 8B. REGISTRO Y PERFIL DE CLIENTE */
    function getLocalCustomersMap() {
      const map = Storage.get(STORAGE_KEYS.CUSTOMERS);
      return (map && typeof map === 'object' && !Array.isArray(map)) ? map : {};
    }

    function saveCustomerRecord(customer, notifyToast = true) {
      if (!customer || !customer.phone) return;
      const clean = { ...customer, updatedAt: Date.now() };
      STATE.customer = clean;
      Storage.set(STORAGE_KEYS.CUSTOMER, clean);

      const all = getLocalCustomersMap();
      all[clean.phone] = clean;
      Storage.set(STORAGE_KEYS.CUSTOMERS, all);

      // También sincronizar en DELIVERY para autocompletar checkout al instante
      const savedDel = Storage.get(STORAGE_KEYS.DELIVERY) || {};
      Storage.set(STORAGE_KEYS.DELIVERY, {
        ...savedDel,
        name: clean.name,
        phone: clean.phone,
        street: clean.address?.street || savedDel.street || '',
        numExt: clean.address?.numExt || savedDel.numExt || '',
        numInt: clean.address?.numInt || savedDel.numInt || '',
        colonia: clean.address?.colonia || savedDel.colonia || '',
        notes: clean.address?.notes || savedDel.notes || '',
        gps: clean.gps || STATE.gpsCoords || savedDel.gps || null
      });

      if (clientOrdersChannel) {
        try { clientOrdersChannel.postMessage({ type: 'CUSTOMER_UPDATED', customer: clean }); } catch (e) {}
      }
      if (window.TaqueriaCloud && window.TaqueriaCloud.isEnabled()) {
        window.TaqueriaCloud.put(`customers/${clean.phone}`, clean).catch(() => {});
      }
      syncAccountUI();
      if (notifyToast) showToast(`¡Bienvenido, ${clean.name.split(' ')[0]}! Datos guardados`, 'success');
    }

    function syncAccountUI() {
      const c = STATE.customer;
      const lbl = $('account-btn-label'), icon = $('account-btn-icon');
      if (lbl && icon) {
        if (c && c.name) {
          lbl.textContent = c.name.split(' ')[0];
          icon.className = 'fa-solid fa-circle-user text-gold text-xs';
        } else {
          lbl.textContent = 'Registrarse';
          icon.className = 'fa-solid fa-user-plus text-accent text-xs';
        }
      }

      if (window.__welcomeApplyGoogleBadge) window.__welcomeApplyGoogleBadge();
      const authView = $('account-auth-view'), profView = $('account-profile-view');
      if (!authView || !profView) return;
      if (c && !STATE.accountEditMode) {
        authView.classList.add('hidden');
        profView.classList.remove('hidden');
        $('profile-avatar').textContent = (c.name || 'C').trim().charAt(0).toUpperCase();
        $('profile-name').textContent = c.name || 'Cliente';
        $('profile-phone').textContent = c.phone || '';
        $('profile-email').textContent = c.email || 'Sin correo registrado';
        const addrStr = formatCustomerAddress(c.address);
        $('profile-address').textContent = addrStr ? `${addrStr}${c.address?.notes ? ' • ' + c.address.notes : ''}` : 'Sin dirección escrita aún';
      } else {
        authView.classList.remove('hidden');
        profView.classList.add('hidden');
      }
      syncLocationUI();
    }

    function setAccountAuthTab(tab) {
      const isReg = tab === 'register';
      const active = 'py-1.5 rounded-lg font-bold liquid-pill-active text-white flex items-center justify-center gap-1.5 text-[11px]';
      const idle = 'py-1.5 rounded-lg font-semibold text-text-muted hover:text-white flex items-center justify-center gap-1.5 text-[11px]';
      $('acc-tab-register').className = isReg ? active : idle;
      $('acc-tab-login').className = !isReg ? active : idle;
      $('form-account-register').classList.toggle('hidden', !isReg);
      $('form-account-login').classList.toggle('hidden', isReg);
      $('err-login').classList.add('hidden');
    }

    function populateAccountForm(c = null) {
      const src = c || STATE.customer || {};
      const addr = src.address || {};
      const savedDel = Storage.get(STORAGE_KEYS.DELIVERY) || {};
      $('acc-name').value = src.name || savedDel.name || '';
      $('acc-phone').value = src.phone || savedDel.phone || '';
      $('acc-email').value = src.email || '';
      $('acc-pin').value = src.pin || '';
      $('acc-street').value = addr.street || savedDel.street || '';
      $('acc-num-ext').value = addr.numExt || savedDel.numExt || '';
      $('acc-num-int').value = addr.numInt || savedDel.numInt || '';
      $('acc-colonia').value = addr.colonia || savedDel.colonia || '';
      $('acc-notes').value = addr.notes || savedDel.notes || '';
      $('acc-submit-label').textContent = c ? 'Guardar cambios' : 'Crear mi cuenta';
      ['err-acc-name', 'err-acc-phone', 'err-acc-email', 'err-acc-pin'].forEach(id => $(id)?.classList.add('hidden'));
    }

    function openAccountModal(defaultTab = 'register') {
      STATE.accountEditMode = false;
      populateAccountForm(STATE.customer);
      const gAcc = Storage.get('taqueria:v1:google');
      if (gAcc) {
        if (!$('acc-name').value) $('acc-name').value = gAcc.name || '';
        if (!$('acc-email').value) $('acc-email').value = gAcc.email || '';
      }
      setAccountAuthTab(defaultTab);
      syncAccountUI();
      $('modal-account').classList.remove('hidden');
      lockScroll(true);
    }

    function closeAccountModal() {
      STATE.accountEditMode = false;
      $('modal-account').classList.add('hidden');
      lockScroll(false);
    }

    function submitAccountRegister(e) {
      e.preventDefault();
      const name = $('acc-name').value.trim();
      const phone = $('acc-phone').value.replace(/\D/g, '');
      const email = $('acc-email').value.trim();
      const pin = $('acc-pin').value.replace(/\D/g, '');

      let ok = true;
      const errN = $('err-acc-name'), errP = $('err-acc-phone'), errE = $('err-acc-email'), errPin = $('err-acc-pin');
      if (!name) { errN.textContent = 'Ingresa tu nombre completo'; errN.classList.remove('hidden'); ok = false; } else errN.classList.add('hidden');
      if (phone.length !== 10) { errP.textContent = 'El teléfono debe tener 10 dígitos'; errP.classList.remove('hidden'); ok = false; } else errP.classList.add('hidden');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errE.textContent = 'Correo inválido'; errE.classList.remove('hidden'); ok = false; } else errE.classList.add('hidden');
      if (pin && pin.length !== 4) { errPin.textContent = 'El PIN debe ser de 4 dígitos o dejarse vacío'; errPin.classList.remove('hidden'); ok = false; } else errPin.classList.add('hidden');
      if (!$('acc-consent').checked) { showToast('Marca la casilla de autorización para guardar tu registro', 'error'); return; }
      if (!ok) return;

      const existing = STATE.customer && STATE.customer.phone === phone ? STATE.customer : getLocalCustomersMap()[phone];
      const customer = {
        id: phone,
        name,
        phone,
        email,
        pin: pin || '',
        consentAt: existing?.consentAt || Date.now(),
        createdAt: existing?.createdAt || Date.now(),
        updatedAt: Date.now(),
        gps: STATE.gpsCoords || existing?.gps || null,
        address: {
          street: $('acc-street').value.trim(),
          numExt: $('acc-num-ext').value.trim(),
          numInt: $('acc-num-int').value.trim(),
          colonia: $('acc-colonia').value.trim(),
          notes: $('acc-notes').value.trim()
        }
      };

      STATE.accountEditMode = false;
      saveCustomerRecord(customer, true);
      closeAccountModal();
    }

    async function submitAccountLogin(e) {
      e.preventDefault();
      const phone = $('login-phone').value.replace(/\D/g, '');
      const pin = $('login-pin').value.replace(/\D/g, '');
      const err = $('err-login');
      if (phone.length !== 10) {
        err.textContent = 'Ingresa tu teléfono de 10 dígitos';
        err.classList.remove('hidden');
        return;
      }

      let found = getLocalCustomersMap()[phone] || null;
      if (!found && window.TaqueriaCloud && window.TaqueriaCloud.isEnabled()) {
        const btn = $('btn-login-submit');
        btn.disabled = true;
        try {
          found = await window.TaqueriaCloud.get(`customers/${phone}`);
        } catch (ex) {}
        btn.disabled = false;
      }

      if (!found || !found.phone) {
        err.textContent = 'No encontramos una cuenta con ese teléfono. Regístrate en la otra pestaña.';
        err.classList.remove('hidden');
        return;
      }
      if (found.pin && found.pin !== pin) {
        err.textContent = 'El PIN es incorrecto.';
        err.classList.remove('hidden');
        return;
      }

      err.classList.add('hidden');
      if (found.gps) STATE.gpsCoords = found.gps;
      saveCustomerRecord(found, true);
      closeAccountModal();
    }

    function logoutCustomer() {
      STATE.customer = null;
      STATE.accountEditMode = false;
      Storage.remove(STORAGE_KEYS.CUSTOMER);
      syncAccountUI();
      showToast('Sesión cerrada', 'info');
    }

    /* 9. CONFIG & CATALOG LOADING */
    function applyConfigToDOM() {
      $('brand-name').textContent = CONFIG.name;
      $('brand-tagline').textContent = CONFIG.tagline;
      $('footer-brand').textContent = CONFIG.name;
      $('copyright-brand').textContent = CONFIG.name;
      $('footer-tagline').textContent = CONFIG.tagline;
      $('footer-phone').innerHTML = `<i class="fa-solid fa-phone mr-1 text-gold"></i> ${escapeHtml(CONFIG.phone)}`;
      $('footer-address').innerHTML = `<i class="fa-solid fa-location-dot mr-1 text-gold"></i> ${escapeHtml(CONFIG.address)}`;
      $('footer-hours').innerHTML = `<i class="fa-regular fa-clock mr-1 text-gold"></i> Lun - Dom: ${escapeHtml(CONFIG.hours.open)} a ${escapeHtml(CONFIG.hours.close)}`;
      if (CONFIG.whatsappNumber) {
        const wa = $('footer-whatsapp');
        wa.href = `https://wa.me/${CONFIG.whatsappNumber}`;
        wa.classList.remove('hidden');
      }
      renderStatusBadge();
      renderCartDrawer();
    }

    function loadMenu() {
      const savedMenu = Storage.get(STORAGE_KEYS.MENU);
      if (Array.isArray(savedMenu) && savedMenu.length > 0) {
        STATE.menu = savedMenu;
      } else {
        STATE.menu = DEFAULT_CATALOG.map(d => ({ ...d }));
        // Load photo overrides if any
        const s = Storage.get(STORAGE_KEYS.PHOTOS);
        if (s?.overrides) {
          STATE.menu = STATE.menu.map(it => s.overrides[it.id] ? { ...it, image: s.overrides[it.id] } : it);
        }
      }

      const s = Storage.get(STORAGE_KEYS.PHOTOS);
      if (s && Array.isArray(s.slides) && s.slides.length) STATE.slides = s.slides;

      const cfg = Storage.get(STORAGE_KEYS.CONFIG);
      if (cfg && typeof cfg === 'object') {
        CONFIG = { ...CONFIG, ...cfg, hours: { ...CONFIG.hours, ...(cfg.hours || {}) } };
      }
    }

    function openCart() { renderCartDrawer(); $('slideover-cart').classList.remove('hidden'); lockScroll(true); }
    function closeCart() { $('slideover-cart').classList.add('hidden'); lockScroll(false); }

    /* 10. EVENTS INITIALIZATION */
    function initEvents() {
      let sTimer = null;
      $('input-search').addEventListener('input', e => {
        clearTimeout(sTimer); sTimer = setTimeout(() => { STATE.searchQuery = e.target.value; renderMenu(); }, 200);
      });

      $('category-chips').addEventListener('click', e => {
        const b = e.target.closest('.chip-cat');
        if (!b) return;
        const cat = b.getAttribute('data-cat');
        STATE.activeCategory = cat; renderCategoryChips();
        $('sec-' + cat.replace(/\s+/g, '-').toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
      });

      window.addEventListener('scroll', () => {
        let cur = STATE.activeCategory;
        $$('.menu-sec').forEach(s => {
          if (s.getBoundingClientRect().top <= 140) cur = s.getAttribute('data-category');
        });
        if (cur && cur !== STATE.activeCategory) { STATE.activeCategory = cur; renderCategoryChips(); }
      }, { passive: true });

      $('menu-container').addEventListener('click', e => {
        if (e.target.id === 'btn-reset-search') {
          STATE.searchQuery = ''; $('input-search').value = ''; renderMenu(); return;
        }
        const card = e.target.closest('.card-item');
        if (card) {
          if (card.getAttribute('data-available') === 'false') {
            showToast('Este platillo está agotado temporalmente.', 'error');
            return;
          }
          openCustomizer(card.getAttribute('data-id'));
        }
      });

      $('carousel-prev').addEventListener('click', () => setSlide(STATE.slideIndex - 1));
      $('carousel-next').addEventListener('click', () => setSlide(STATE.slideIndex + 1));
      $('carousel-indicators').addEventListener('click', e => {
        const b = e.target.closest('button');
        if (b) setSlide(parseInt(b.getAttribute('data-slide'), 10));
      });

      const hero = $('hero');
      hero.addEventListener('mouseenter', stopCarousel); hero.addEventListener('mouseleave', startCarousel);
      hero.addEventListener('focusin', stopCarousel); hero.addEventListener('focusout', startCarousel);
      document.addEventListener('visibilitychange', () => document.hidden ? stopCarousel() : startCarousel());

      let tx = 0;
      hero.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
      hero.addEventListener('touchend', e => {
        const diff = tx - e.changedTouches[0].screenX;
        if (diff > 50) setSlide(STATE.slideIndex + 1); if (diff < -50) setSlide(STATE.slideIndex - 1);
      }, { passive: true });

      window.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' && !document.querySelector('input:focus, textarea:focus')) setSlide(STATE.slideIndex - 1);
        if (e.key === 'ArrowRight' && !document.querySelector('input:focus, textarea:focus')) setSlide(STATE.slideIndex + 1);
      });

      $('btn-qty-minus').addEventListener('click', () => {
        const q = $('customizer-qty'); let v = parseInt(q.textContent, 10) || 1;
        if (v > 1) { q.textContent = --v; updateCustomizerLiveTotal(); }
      });
      $('btn-qty-plus').addEventListener('click', () => {
        const q = $('customizer-qty'); let v = parseInt(q.textContent, 10) || 1;
        if (v < CONFIG.maxQtyPerLine) { q.textContent = ++v; updateCustomizerLiveTotal(); }
      });
      $('btn-close-customizer').addEventListener('click', closeCustomizer);
      $('btn-customizer-submit').addEventListener('click', commitCustomizer);

      $('btn-open-cart').addEventListener('click', openCart);
      $('btn-floating-cart')?.addEventListener('click', openCart);
      $('btn-close-cart').addEventListener('click', closeCart);
      $('btn-clear-cart').addEventListener('click', () => {
        openDialog({
          title: '¿Vaciar carrito?', message: 'Se eliminarán todos los productos agregados.', confirmText: 'Sí, vaciar',
          onConfirm: () => { STATE.cart = []; Storage.set(STORAGE_KEYS.CART, []); renderCartDrawer(); showToast('Carrito vaciado', 'info'); }
        });
      });

      $('cart-items-container').addEventListener('click', e => {
        if (e.target.id === 'btn-back-to-menu') { closeCart(); $('menu-container').scrollIntoView({ behavior: 'smooth' }); return; }
        const p = e.target.closest('.btn-cart-plus');
        if (p) {
          const i = parseInt(p.getAttribute('data-index'), 10);
          if (STATE.cart[i] && STATE.cart[i].quantity < CONFIG.maxQtyPerLine) { STATE.cart[i].quantity++; Storage.set(STORAGE_KEYS.CART, STATE.cart); renderCartDrawer(); }
          return;
        }
        const m = e.target.closest('.btn-cart-minus');
        if (m) {
          const i = parseInt(m.getAttribute('data-index'), 10);
          if (STATE.cart[i]) {
            if (STATE.cart[i].quantity > 1) STATE.cart[i].quantity--; else STATE.cart.splice(i, 1);
            Storage.set(STORAGE_KEYS.CART, STATE.cart); renderCartDrawer();
          }
          return;
        }
        const r = e.target.closest('.btn-cart-remove');
        if (r) {
          const i = parseInt(r.getAttribute('data-index'), 10);
          STATE.cart.splice(i, 1); Storage.set(STORAGE_KEYS.CART, STATE.cart); renderCartDrawer(); showToast('Platillo eliminado del carrito', 'info'); return;
        }
        const ed = e.target.closest('.btn-cart-edit');
        if (ed) {
          const i = parseInt(ed.getAttribute('data-index'), 10), l = STATE.cart[i];
          if (l) { closeCart(); openCustomizer(l.itemId, i); }
        }
      });

      $('btn-start-checkout').addEventListener('click', openCheckout);
      $('btn-close-checkout').addEventListener('click', closeCheckout);
      const persistServiceMode = (mode) => {
        setDeliveryType(mode);
        const saved = Storage.get(STORAGE_KEYS.DELIVERY) || {};
        saved.type = mode;
        if (mode === 'table') saved.tableNumber = $('home-table-number')?.value || saved.tableNumber || '1';
        Storage.set(STORAGE_KEYS.DELIVERY, saved);
      };
      $('home-mode-table')?.addEventListener('click', () => persistServiceMode('table'));
      $('home-mode-pickup')?.addEventListener('click', () => persistServiceMode('pickup'));
      $('home-mode-delivery')?.addEventListener('click', () => persistServiceMode('delivery'));
      $('home-table-number')?.addEventListener('input', () => {
        const val = String(Math.max(1, parseInt($('home-table-number').value || '1', 10) || 1));
        if ($('del-table-number')) $('del-table-number').value = val;
        const saved = Storage.get(STORAGE_KEYS.DELIVERY) || {};
        saved.tableNumber = val;
        Storage.set(STORAGE_KEYS.DELIVERY, saved);
        updateTableModeBanner();
        renderCartDrawer();
      });
      $('type-delivery').addEventListener('click', () => persistServiceMode('delivery'));
      $('type-pickup').addEventListener('click', () => persistServiceMode('pickup'));
      $('type-table').addEventListener('click', () => persistServiceMode('table'));
      $('del-table-number')?.addEventListener('input', () => {
        if ($('home-table-number')) $('home-table-number').value = $('del-table-number').value;
        updateTableModeBanner();
        renderCartDrawer();
      });
      $('btn-use-gps').addEventListener('click', () => requestGPS($('btn-use-gps'), $('gps-btn-label'), $('gps-status')));
      $('btn-home-gps')?.addEventListener('click', () => requestGPS($('btn-home-gps'), $('home-gps-btn-label'), null));
      $('btn-acc-gps')?.addEventListener('click', () => requestGPS($('btn-acc-gps'), $('acc-gps-btn-label'), $('acc-gps-status')));
      $('btn-profile-gps')?.addEventListener('click', () => requestGPS($('btn-profile-gps'), $('profile-gps-btn-label'), null));

      $('btn-open-account')?.addEventListener('click', () => openAccountModal('register'));
      $('btn-close-account')?.addEventListener('click', closeAccountModal);
      $('acc-tab-register')?.addEventListener('click', () => setAccountAuthTab('register'));
      $('acc-tab-login')?.addEventListener('click', () => setAccountAuthTab('login'));
      $('form-account-register')?.addEventListener('submit', submitAccountRegister);
      $('form-account-login')?.addEventListener('submit', submitAccountLogin);
      $('btn-edit-profile')?.addEventListener('click', () => {
        STATE.accountEditMode = true;
        populateAccountForm(STATE.customer);
        setAccountAuthTab('register');
        syncAccountUI();
      });
      $('btn-logout-account')?.addEventListener('click', logoutCustomer);
      $('pay-method-card').addEventListener('click', () => setPaymentMethod('card'));
      $('pay-method-cash').addEventListener('click', () => setPaymentMethod('cash'));

      $('card-number').addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 16);
        e.target.value = v.match(/.{1,4}/g)?.join(' ') || v;
      });
      $('card-expiry').addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 4);
        if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
        e.target.value = v;
      });
      $('cash-amount').addEventListener('input', updateCashChange);
      $('quick-cash-buttons').addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        const v = b.getAttribute('data-val'), { total } = calculateCart();
        $('cash-amount').value = v === 'exact' ? (total / 100).toFixed(2) : v;
        updateCashChange();
      });

      $('btn-checkout-back').addEventListener('click', () => setCheckoutStep(1));
      $('btn-checkout-next').addEventListener('click', () => {
        const is1 = !$('step-delivery').classList.contains('hidden');
        if (is1) { if (validateStep1()) setCheckoutStep(2); } else submitCheckout();
      });

      $('btn-open-tracker').addEventListener('click', openTracker);
      $('btn-close-tracker').addEventListener('click', closeTracker);
      $('btn-new-order').addEventListener('click', resetOrder);

      $('dialog-confirm').addEventListener('click', () => { if (STATE.dialogCallback) STATE.dialogCallback(); closeDialog(); });
      $('dialog-cancel').addEventListener('click', closeDialog);

      /* Modal Backdrop Click and Escape handling */
      const modalList = [
        { id: 'modal-customizer', fn: closeCustomizer },
        { id: 'slideover-cart', fn: closeCart },
        { id: 'modal-checkout', fn: closeCheckout },
        { id: 'modal-tracker', fn: closeTracker },
        { id: 'modal-account', fn: closeAccountModal },
        { id: 'custom-dialog', fn: closeDialog }
      ];
      modalList.forEach(m => {
        const el = $(m.id);
        el.addEventListener('click', e => { if (e.target === el) m.fn(); });
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          for (let i = modalList.length - 1; i >= 0; i--) {
            const el = $(modalList[i].id);
            if (el && !el.classList.contains('hidden')) { modalList[i].fn(); break; }
          }
        }
      });
    }

    /* 11. INIT */
    let cloudStoreSub = null;
    let cloudOrderSub = null;

    function subscribeActiveOrderCloud(orderId) {
      if (cloudOrderSub) { cloudOrderSub.close(); cloudOrderSub = null; }
      if (!orderId || !window.TaqueriaCloud || !window.TaqueriaCloud.isEnabled()) return;
      cloudOrderSub = window.TaqueriaCloud.subscribe(`orders/${orderId}`, (remoteOrder) => {
        if (remoteOrder && remoteOrder.id) {
          applyOrderUpdate(remoteOrder);
        }
      });
    }

    function startClientStoreCloudSync() {
      if (cloudStoreSub) { cloudStoreSub.close(); cloudStoreSub = null; }
      if (!window.TaqueriaCloud || !window.TaqueriaCloud.isEnabled()) return;
      cloudStoreSub = window.TaqueriaCloud.subscribe('store', (storeData) => {
        if (!storeData || typeof storeData !== 'object') return;
        if (Array.isArray(storeData.menu) && storeData.menu.length > 0) {
          STATE.menu = storeData.menu;
          Storage.set(STORAGE_KEYS.MENU, storeData.menu);
        }
        if (storeData.photos && typeof storeData.photos === 'object') {
          Storage.set(STORAGE_KEYS.PHOTOS, storeData.photos);
          if (Array.isArray(storeData.photos.slides) && storeData.photos.slides.length) {
            STATE.slides = storeData.photos.slides;
            if (STATE.slideIndex >= STATE.slides.length) STATE.slideIndex = 0;
          }
        }
        if (storeData.config && typeof storeData.config === 'object') {
          CONFIG = { ...CONFIG, ...storeData.config, hours: { ...CONFIG.hours, ...(storeData.config.hours || {}) } };
          Storage.set(STORAGE_KEYS.CONFIG, CONFIG);
        }
        applyConfigToDOM();
        renderCategoryChips();
        renderMenu();
        renderCarousel();
      });
    }

    function applyOrderUpdate(updated) {
      if (!updated || !STATE.activeOrder || updated.id !== STATE.activeOrder.id) return;
      const oldStage = STATE.activeOrder.stage || 1;
      const oldStatus = STATE.activeOrder.status;
      STATE.activeOrder = { ...STATE.activeOrder, ...updated };
      Storage.set(STORAGE_KEYS.ORDER, STATE.activeOrder);

      if (STATE.activeOrder.status === 'cancelled' && oldStatus !== 'cancelled') {
        showToast('⚠️ Tu pedido fue cancelado por la taquería', 'error');
      } else {
        const stageTexts = {
          2: '🔥 ¡Tus tacos ya están en el comal!',
          3: STATE.activeOrder.deliveryType === 'delivery'
            ? '🛵 ¡Tu pedido va en camino a tu dirección!'
            : (STATE.activeOrder.deliveryType === 'table' ? '🍽️ ¡Tu pedido está listo y va hacia tu mesa!' : '🛎️ ¡Tu pedido está listo para recoger!'),
          4: '✅ ¡Tu pedido fue entregado! ¡Buen provecho!'
        };
        if (STATE.activeOrder.stage && STATE.activeOrder.stage !== oldStage && stageTexts[STATE.activeOrder.stage]) {
          showToast(stageTexts[STATE.activeOrder.stage], 'success');
        }
      }

      if ($('modal-tracker') && !$('modal-tracker').classList.contains('hidden')) {
        runTrackerLoop();
      } else {
        updateTrackerBanner();
      }
    }

    document.addEventListener('DOMContentLoaded', () => {
      loadMenu();

      const savedCart = Storage.get(STORAGE_KEYS.CART);
      if (Array.isArray(savedCart)) STATE.cart = savedCart;

      const savedCustomer = Storage.get(STORAGE_KEYS.CUSTOMER);
      if (savedCustomer && savedCustomer.phone) STATE.customer = savedCustomer;

      // Detectar parámetro ?mesa=N (QR en mesas) o preferencia guardada
      const params = new URLSearchParams(window.location.search);
      const mesaParam = params.get('mesa') || params.get('table');
      const savedDel = Storage.get(STORAGE_KEYS.DELIVERY) || {};
      if (savedDel.gps || STATE.customer?.gps) {
        STATE.gpsCoords = savedDel.gps || STATE.customer.gps;
      }
      if (mesaParam && /^\d+$/.test(mesaParam.trim())) {
        const tableNum = String(Math.max(1, parseInt(mesaParam.trim(), 10)));
        STATE.deliveryType = 'table';
        Storage.set(STORAGE_KEYS.DELIVERY, { ...savedDel, type: 'table', tableNumber: tableNum });
      } else if (savedDel.type === 'table' || savedDel.type === 'pickup' || savedDel.type === 'delivery') {
        STATE.deliveryType = savedDel.type;
      }

      applyConfigToDOM();
      renderCategoryChips();
      renderMenu();
      renderCarousel();
      setDeliveryType(STATE.deliveryType);
      syncAccountUI();
      checkActiveOrder();
      startCarousel();
      initEvents();
      startClientStoreCloudSync();

      // Canal de comunicación en tiempo real con la cocina (admin.html)
      try {
        clientOrdersChannel = new BroadcastChannel('taqueria_orders_sync');
        clientOrdersChannel.onmessage = (e) => {
          const msg = e.data;
          if (msg && msg.type === 'ORDER_UPDATED' && msg.order) {
            applyOrderUpdate(msg.order);
          } else if (msg && msg.type === 'ORDER_CANCELLED' && STATE.activeOrder && msg.orderId === STATE.activeOrder.id) {
            applyOrderUpdate({ id: msg.orderId, status: 'cancelled', stage: 0 });
          }
        };
      } catch(e) {}

      // Sincronización en tiempo real con admin.html (Storage Listener)
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEYS.MENU || e.key === STORAGE_KEYS.PHOTOS || e.key === STORAGE_KEYS.CONFIG) {
          loadMenu();
          applyConfigToDOM();
          renderCategoryChips();
          renderMenu();
          renderCarousel();
        }
        if (e.key === STORAGE_KEYS.ORDER) {
          const updated = Storage.get(STORAGE_KEYS.ORDER);
          if (updated) applyOrderUpdate(updated);
        }
      });
    });
  