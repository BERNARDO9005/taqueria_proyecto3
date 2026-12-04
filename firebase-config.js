/**
 * Configuración de Conexión en la Nube (Firebase Realtime Database)
 * ---------------------------------------------------------------
 * Para conectar los celulares de tus clientes (4G/5G/WiFi) con la cocina (admin.html):
 * 1. Crea un proyecto gratis en https://console.firebase.google.com/
 * 2. Entra a "Compilación" -> "Realtime Database" -> "Crear base de datos".
 * 3. Comienza en "Modo de prueba" (permite leer/escribir durante pruebas).
 * 4. Copia la URL de tu base de datos (ej. https://tu-proyecto-default-rtdb.firebaseio.com)
 *    y pégala abajo dentro de databaseURL.
 */
window.TAQUERIA_CLOUD = {
  databaseURL: ''
};

(function () {
  const LOCAL_URL_KEY = 'taqueria:v1:firebase_url';

  function normalizeUrl(u) {
    const raw = (u || '').trim().replace(/\/+$/, '');
    if (!raw) return '';
    if (!/^https?:\/\//i.test(raw)) return '';
    return raw;
  }

  function getDatabaseUrl() {
    const fromFile = normalizeUrl(window.TAQUERIA_CLOUD && window.TAQUERIA_CLOUD.databaseURL);
    if (fromFile) return fromFile;
    try {
      return normalizeUrl(localStorage.getItem(LOCAL_URL_KEY));
    } catch (e) {
      return '';
    }
  }

  function setLocalDatabaseUrl(url) {
    const clean = normalizeUrl(url);
    try {
      if (clean) localStorage.setItem(LOCAL_URL_KEY, clean);
      else localStorage.removeItem(LOCAL_URL_KEY);
    } catch (e) {}
    return clean;
  }

  function buildEndpoint(path) {
    const base = getDatabaseUrl();
    if (!base) return '';
    const cleanPath = String(path || '').replace(/^\/+|\/+$/g, '');
    return cleanPath ? `${base}/taqueria/${cleanPath}.json` : `${base}/taqueria.json`;
  }

  async function request(method, path, body) {
    const url = buildEndpoint(path);
    if (!url) return null;
    const opts = { method, headers: { 'Content-Type': 'application/json' } };
    if (body !== undefined) opts.body = JSON.stringify(body);
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    if (method === 'DELETE') return true;
    return res.json();
  }

  function applyRtdbPatch(root, path, data, isPatch) {
    const cleanPath = String(path || '/').replace(/^\/+|\/+$/g, '');
    if (!cleanPath) {
      if (isPatch && data && typeof data === 'object' && root && typeof root === 'object') {
        return Object.assign({}, root, data);
      }
      return data;
    }

    const parts = cleanPath.split('/');
    const base = (root && typeof root === 'object' && !Array.isArray(root)) ? { ...root } : {};
    let curr = base;
    for (let i = 0; i < parts.length - 1; i++) {
      const k = parts[i];
      if (!curr[k] || typeof curr[k] !== 'object') curr[k] = {};
      else curr[k] = Array.isArray(curr[k]) ? [...curr[k]] : { ...curr[k] };
      curr = curr[k];
    }

    const lastKey = parts[parts.length - 1];
    if (isPatch && data && typeof data === 'object' && curr[lastKey] && typeof curr[lastKey] === 'object') {
      curr[lastKey] = { ...curr[lastKey], ...data };
    } else if (!isPatch && (data === null || data === undefined)) {
      delete curr[lastKey];
    } else {
      curr[lastKey] = data;
    }
    return base;
  }

  function subscribe(path, onUpdate, onStatus) {
    const url = buildEndpoint(path);
    if (!url) {
      if (onStatus) onStatus('offline');
      return { close() {} };
    }

    let state = null;
    let closed = false;
    let es = null;

    if (onStatus) onStatus('connecting');

    try {
      es = new EventSource(url);
    } catch (e) {
      if (onStatus) onStatus('error');
      return { close() {} };
    }

    const handleEvent = (isPatch) => (ev) => {
      if (closed) return;
      try {
        const payload = JSON.parse(ev.data);
        if (!payload) return;
        state = applyRtdbPatch(state, payload.path || '/', payload.data, isPatch);
        if (onStatus) onStatus('connected');
        if (onUpdate) onUpdate(state, { path: payload.path || '/', data: payload.data, isPatch });
      } catch (e) {}
    };

    es.onopen = () => {
      if (!closed && onStatus) onStatus('connected');
    };
    es.addEventListener('put', handleEvent(false));
    es.addEventListener('patch', handleEvent(true));
    es.addEventListener('cancel', () => {
      if (!closed && onStatus) onStatus('error');
    });
    es.addEventListener('auth_revoked', () => {
      if (!closed && onStatus) onStatus('error');
    });
    es.onerror = () => {
      if (!closed && onStatus) onStatus('error');
    };

    return {
      close() {
        closed = true;
        if (es) es.close();
      }
    };
  }

  function sanitizeConfigForCloud(cfg) {
    if (!cfg || typeof cfg !== 'object') return {};
    const copy = { ...cfg };
    delete copy.adminPin;
    return copy;
  }

  window.TaqueriaCloud = {
    getDatabaseUrl,
    setLocalDatabaseUrl,
    isEnabled: () => !!getDatabaseUrl(),
    get: (path) => request('GET', path),
    put: (path, data) => request('PUT', path, data),
    patch: (path, data) => request('PATCH', path, data),
    del: (path) => request('DELETE', path),
    subscribe,
    sanitizeConfigForCloud
  };
})();
