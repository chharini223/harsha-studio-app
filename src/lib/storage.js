/**
 * Local storage shim.
 *
 * The app was originally built for Claude's artifact preview, which provides
 * a `window.storage` API backed by a real server-side key/value store shared
 * across everyone viewing the artifact. That backend does not exist outside
 * of Claude.ai, so this shim reproduces the same get/set/delete/list
 * interface using the browser's localStorage instead.
 *
 * IMPORTANT LIMITATION: localStorage is per-browser, per-device. "Shared"
 * data here is only shared across tabs on the SAME browser — not across
 * different visitors, devices, or your admin panel on another machine.
 * That means: an order placed by a customer on their phone will NOT show
 * up in your admin panel unless it's the exact same browser.
 *
 * This is fine for local development and testing. Before taking real
 * orders from real customers, swap this shim for a real backend — e.g.
 * Supabase (easiest to pair with Vercel + Capacitor) or Firebase.
 */

const PREFIX = "hds_storage_";

function storageKey(key, shared) {
  return `${PREFIX}${shared ? "shared" : "personal"}__${key}`;
}

export const storage = {
  async get(key, shared = false) {
    const raw = localStorage.getItem(storageKey(key, shared));
    if (raw === null) return null;
    return { key, value: raw, shared };
  },

  async set(key, value, shared = false) {
    localStorage.setItem(storageKey(key, shared), value);
    return { key, value, shared };
  },

  async delete(key, shared = false) {
    localStorage.removeItem(storageKey(key, shared));
    return { key, deleted: true, shared };
  },

  async list(prefix = "", shared = false) {
    const fullPrefix = storageKey(prefix, shared);
    const nsPrefix = `${PREFIX}${shared ? "shared" : "personal"}__`;
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(fullPrefix)) {
        keys.push(k.slice(nsPrefix.length));
      }
    }
    return { keys, prefix, shared };
  },
};
