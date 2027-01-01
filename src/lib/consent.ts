/** Cookie choices, kept in localStorage and shared through a tiny store. */
export type Consent = { map: boolean; analytics: boolean };
type State = { consent: Consent | null; open: boolean; ready: boolean };

const KEY = "cef-consent";
const server: State = { consent: null, open: false, ready: false };
let state = server;
const listeners = new Set<() => void>();
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

function load() {
  let consent: Consent | null = null;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (raw && typeof raw === "object") consent = { map: raw.map === true, analytics: raw.analytics === true };
  } catch {
    // Storage blocked or corrupted: ask again.
  }
  set({ consent, open: consent === null, ready: true });
}

export const consentStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    if (!state.ready) load();
    return () => void listeners.delete(listener);
  },
  get: () => state,
  getServer: () => server,
  save(consent: Consent) {
    try {
      localStorage.setItem(KEY, JSON.stringify(consent));
    } catch {
      // The choice still applies for this visit.
    }
    set({ consent, open: false });
  },
  reopen: () => set({ open: true }),
};
