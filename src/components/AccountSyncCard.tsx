import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  LogIn,
  LogOut,
  Mail,
  RefreshCw,
} from 'lucide-react';
import {
  registerWithEmail,
  resetUserPassword,
  signInWithEmail,
  signInWithGoogle,
  signOutFirebase,
} from '../services/firebaseClient';

interface AccountSyncCardProps {
  user: User | null;
  isOnline: boolean;
  syncing: boolean;
  lastSyncedAt: number | null;
  syncError: string | null;
  onSyncNow: () => Promise<void>;
}

export function AccountSyncCard({
  user,
  isOnline,
  syncing,
  lastSyncedAt,
  syncError,
  onSyncNow,
}: AccountSyncCardProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleGoogle = async () => {
    setBusy(true);
    setError(null);
    setInfoMsg(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error con Google Sign-In.');
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setError('Introduce un correo válido y una contraseña de al menos 6 caracteres.');
      return;
    }
    setBusy(true);
    setError(null);
    setInfoMsg(null);
    try {
      if (authMode === 'login') {
        await signInWithEmail(email, password);
      } else {
        await registerWithEmail(email, password);
      }
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error de autenticación.');
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setError('Escribe primero tu correo para enviarte el enlace de recuperación.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await resetUserPassword(email);
      setInfoMsg('Te hemos enviado un correo para restablecer tu contraseña.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo enviar el correo.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="lotus-card rounded-2xl p-4 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-[var(--orange-soft)] text-[#FF6600] flex items-center justify-center shrink-0">
            {isOnline ? <Cloud className="w-4 h-4" /> : <CloudOff className="w-4 h-4" />}
          </span>
          <div>
            <h3 className="text-sm font-black">Cuenta y Sincronización Online</h3>
            <p className="text-[11px] text-[var(--ink-50)]">
              Guarda tu progreso en Firebase para no perderlo entre dispositivos
            </p>
          </div>
        </div>
      </div>

      {user ? (
        <div className="space-y-3">
          <div className="rounded-2xl bg-[var(--inset)] p-3 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName ?? 'Usuario'}
                  className="w-10 h-10 rounded-full object-cover border border-[var(--border)] shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#FF6600] text-white font-black flex items-center justify-center shrink-0">
                  {(user.displayName || user.email || 'U')[0].toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-black truncate">
                  {user.displayName || 'Cuenta sincronizada'}
                </div>
                <div className="text-[11px] text-[var(--ink-50)] truncate">{user.email}</div>
                <div
                  className={`text-[10px] font-bold inline-flex items-center gap-1 mt-0.5 ${
                    syncError ? 'text-[#E53935]' : 'text-[#2F8D1B]'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {!isOnline
                    ? 'Offline · se subirá al reconectar'
                    : syncing
                      ? 'Sincronizando...'
                      : syncError
                        ? 'Sesión iniciada · error de sincronización'
                        : lastSyncedAt
                          ? `Sincronizado ${new Date(lastSyncedAt).toLocaleTimeString('es-ES', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}`
                          : 'Sesión iniciada · pendiente de sincronizar'}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!isOnline || syncing}
              onClick={() => void onSyncNow()}
              className="py-2.5 px-3 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-45"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              Sincronizar ahora
            </button>
            <button
              type="button"
              onClick={() => void signOutFirebase()}
              className="py-2.5 px-3 rounded-xl bg-[var(--inset)] text-[var(--ink-70)] text-xs font-black inline-flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Cerrar sesión
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          <button
            type="button"
            disabled={busy || !isOnline}
            onClick={() => void handleGoogle()}
            className="w-full py-2.5 px-4 rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[#FF6600] text-xs font-black inline-flex items-center justify-center gap-2 shadow-2xs transition disabled:opacity-45"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3a7.17 7.17 0 0 1-10.67-3.77H1.4v3.1A12 12 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.39 14.33A7.2 7.2 0 0 1 5.39 9.67v-3.1H1.4a12 12 0 0 0 0 10.86l3.99-3.1z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.4 6.57l3.99 3.1C6.34 6.82 8.95 4.75 12 4.75z"
              />
            </svg>
            Continuar con Google
          </button>

          {!showEmailForm ? (
            <button
              type="button"
              disabled={!isOnline}
              onClick={() => setShowEmailForm(true)}
              className="w-full py-2 px-4 rounded-xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)] inline-flex items-center justify-center gap-1.5 disabled:opacity-45"
            >
              <Mail className="w-3.5 h-3.5" />
              Entrar con correo y contraseña
            </button>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-2 pt-1">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[var(--inset)]">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`py-1.5 rounded-lg text-[11px] font-black ${
                    authMode === 'login' ? 'bg-[var(--surface)] shadow-2xs' : 'text-[var(--ink-50)]'
                  }`}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`py-1.5 rounded-lg text-[11px] font-black ${
                    authMode === 'register' ? 'bg-[var(--surface)] shadow-2xs' : 'text-[var(--ink-50)]'
                  }`}
                >
                  Crear cuenta
                </button>
              </div>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo electrónico"
                autoComplete="email"
                className="w-full px-3 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-medium focus:outline-none focus:border-[#FF6600]"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña (mín. 6 caracteres)"
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                className="w-full px-3 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-medium focus:outline-none focus:border-[#FF6600]"
              />

              <div className="flex items-center justify-between gap-2">
                {authMode === 'login' ? (
                  <button
                    type="button"
                    onClick={() => void handleForgotPassword()}
                    className="text-[11px] font-bold text-[var(--ink-50)] hover:text-[#FF6600]"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="submit"
                  disabled={busy || !isOnline}
                  className="px-4 py-2 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center gap-1.5 disabled:opacity-45"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  {authMode === 'login' ? 'Entrar' : 'Registrarme'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {(error || syncError) && (
        <div className="rounded-xl bg-[#E53935]/12 border border-[#E53935]/25 px-3 py-2 text-[11px] font-bold text-[#E53935]">
          {error || syncError}
        </div>
      )}
      {infoMsg && (
        <div className="rounded-xl bg-[#38BA3C]/12 border border-[#38BA3C]/25 px-3 py-2 text-[11px] font-bold text-[#2F8D1B]">
          {infoMsg}
        </div>
      )}
    </div>
  );
}
