import { useEffect, useRef } from 'react';

type BackCallback = () => boolean | void;

const modalHandlers: Array<{ id: number; fn: BackCallback }> = [];
let rootHandler: BackCallback | null = null;
let nextHandlerId = 1;
let initialized = false;

function ensureGuardState(): void {
  if (typeof window === 'undefined' || !window.history) return;
  try {
    const st = window.history.state as { __coGuard?: boolean } | null;
    if (!st || !st.__coGuard) {
      window.history.pushState({ __coGuard: true, ts: Date.now() }, '');
    }
  } catch {
    // Ignore restricted history contexts
  }
}

export function initBackNavigationGuard(): () => void {
  if (typeof window === 'undefined' || initialized) return () => {};
  initialized = true;

  try {
    window.history.replaceState({ __coRoot: true }, '');
    window.history.pushState({ __coGuard: true, ts: Date.now() }, '');
  } catch {
    // Ignore
  }

  // Reinforce guard on user gesture (satisfies Chrome Android's History Manipulation policy)
  const onFirstGesture = () => {
    ensureGuardState();
  };

  const onPopState = () => {
    // Always re-arm the guard state so Android Back NEVER exits the app unexpectedly
    ensureGuardState();

    // 1. Run topmost active modal/overlay handler first (LIFO)
    for (let i = modalHandlers.length - 1; i >= 0; i--) {
      const handled = modalHandlers[i].fn();
      if (handled !== false) return;
    }

    // 2. Fall back to the App-level navigation stack
    if (rootHandler) {
      rootHandler();
    }
  };

  window.addEventListener('popstate', onPopState);
  window.addEventListener('pointerdown', onFirstGesture, { passive: true });
  window.addEventListener('keydown', onFirstGesture, { passive: true });

  return () => {
    initialized = false;
    window.removeEventListener('popstate', onPopState);
    window.removeEventListener('pointerdown', onFirstGesture);
    window.removeEventListener('keydown', onFirstGesture);
  };
}

export function setRootBackHandler(fn: BackCallback | null): void {
  rootHandler = fn;
}

/**
 * Registers a LIFO Back-button handler while `active` is true.
 * Pressing the Android hardware/gesture Back button closes the topmost active modal first.
 */
export function useBackHandler(active: boolean, onBack: () => void): void {
  const cbRef = useRef(onBack);
  cbRef.current = onBack;

  useEffect(() => {
    if (!active) return;
    ensureGuardState();
    const id = nextHandlerId++;
    modalHandlers.push({
      id,
      fn: () => {
        cbRef.current();
        return true;
      },
    });
    return () => {
      const idx = modalHandlers.findIndex((h) => h.id === id);
      if (idx !== -1) modalHandlers.splice(idx, 1);
    };
  }, [active]);
}
