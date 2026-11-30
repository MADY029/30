import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { PN, PT, SavedProgramState, T } from '../data/programData';

interface ProgramDrawerProps {
  isOpen: boolean;
  isSmallScreen: boolean;
  savedState: SavedProgramState | null;
  onClose: () => void;
  onStartQuiz: (name: string) => void;
  onOpenResult: () => void;
  onOpenAccess: () => void;
}

export function ProgramDrawer({
  isOpen,
  isSmallScreen,
  savedState,
  onClose,
  onStartQuiz,
  onOpenResult,
  onOpenAccess,
}: ProgramDrawerProps) {
  const [name, setName] = useState(
    savedState?.name && savedState.name !== 'toi' ? savedState.name : ''
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden={!isOpen}
        className="fixed inset-0 z-35 transition-opacity duration-300"
        style={{
          background: 'rgba(42, 29, 36, 0.24)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      />

      <aside
        aria-label="Programme 30 jours"
        className="fixed top-0 right-0 bottom-0 z-40 flex flex-col justify-between border-l border-[var(--ink-15)]"
        style={{
          width: isSmallScreen ? 'min(88vw, 380px)' : 'calc(387 * var(--w))',
          minWidth: isSmallScreen ? undefined : '330px',
          background: 'var(--drawer)',
          padding: isSmallScreen
            ? '22px 20px'
            : 'calc(28 * var(--w)) calc(28 * var(--w)) calc(28 * var(--w)) calc(32 * var(--w))',
          transform: isOpen ? 'translateX(0)' : 'translateX(101%)',
          transition: 'transform 0.45s cubic-bezier(0.1, 0.85, 0.2, 1)',
        }}
      >
        <div className="flex flex-col h-full overflow-y-auto pr-1">
          <div className="flex items-center justify-between pb-5 border-b border-[var(--ink-15)]">
            <h2
              className="font-display uppercase text-[var(--ink)] tracking-wide"
              style={{ fontSize: isSmallScreen ? '24px' : 'max(22px, calc(26 * var(--w)))' }}
            >
              Programme 30 jours
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="w-8 h-8 flex items-center justify-center text-[var(--ink)] hover:opacity-70 transition-opacity"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 py-6 space-y-6">
            <div className="bg-[var(--surface)] border border-[var(--ink-15)] border-l-2 border-l-[var(--accent)] p-4 flex items-center gap-3.5">
              <span className="font-display text-3xl leading-none text-[var(--accent)]">
                {PN}
              </span>
              <span className="text-sm leading-snug text-[var(--ink)]">{PT}</span>
            </div>

            {savedState ? (
              <div className="space-y-4 anim-item">
                <div className="bg-[var(--surface)] border border-[var(--ink-15)] p-5 space-y-2">
                  <p className="uppercase tracking-[0.12em] text-[11px] text-[var(--accent)] font-medium">
                    Diagnostic enregistré
                  </p>
                  <p className="font-medium text-base text-[var(--ink)]">
                    {T[savedState.k].galleryTitle}
                  </p>
                  <p className="text-sm text-[var(--ink-60)]">
                    « {T[savedState.k].l} »
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResult();
                  }}
                  className="w-full h-12 bg-[var(--ink)] text-[var(--page)] uppercase tracking-[0.12em] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[var(--accent)] transition-colors"
                >
                  <span>Voir mon diagnostic & Jour 1</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAccess();
                  }}
                  className="w-full h-11 border border-[var(--ink-35)] bg-[var(--page)] uppercase tracking-[0.1em] text-xs flex items-center justify-center hover:border-[var(--ink)] transition-colors"
                >
                  Accéder à mes 30 jours
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                  9 questions (5 min) pour recevoir ton programme de 30 jours écrit pour ta situation.
                </p>

                <div>
                  <label
                    htmlFor="drawer-name"
                    className="block uppercase tracking-[0.1em] text-[11px] text-[var(--ink)] mb-2 font-medium"
                  >
                    Ton prénom (facultatif)
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ton prénom"
                    autoComplete="given-name"
                    className="w-full h-12 bg-[var(--page)] border border-[var(--ink-35)] px-4 outline-none focus:border-[var(--accent)] transition-colors text-sm"
                  />
                </div>

                <ul className="space-y-2 text-xs text-[var(--ink-60)] pt-1">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Diagnostic + Jour 1 gratuits</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>5 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Pensé pour les femmes, ouvert à tous</span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--ink-15)] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--ink-60)]">Parcours sur mesure</span>
              <span className="text-[var(--ink)] font-medium uppercase tracking-[0.08em]">
                30 jours pas à pas
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartQuiz(name.trim());
              }}
              className="w-full h-12 bg-[var(--accent)] hover:bg-[var(--ink)] text-[var(--page)] uppercase tracking-[0.12em] font-medium text-base flex items-center justify-center gap-2 transition-colors"
            >
              <span>{savedState ? 'Refaire le questionnaire' : 'Commencer le questionnaire'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
