import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { getGalleryArtworkAssets } from '../art/galleryArt';
import { DAY_PLATES, T, THEME_ORDER, ThemeKey } from '../data/programData';

interface SearchPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDay: (plateIndex: number) => void;
  onStartQuizWithTheme: (themeKey: ThemeKey | null) => void;
}

export function SearchPalette({
  isOpen,
  onClose,
  onSelectDay,
  onStartQuizWithTheme,
}: SearchPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { dataUrls } = getGalleryArtworkAssets();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();

  const matchingThemes = useMemo(() => {
    if (!q) return THEME_ORDER;
    return THEME_ORDER.filter(
      (k) =>
        T[k].l.toLowerCase().includes(q) ||
        T[k].galleryTitle.toLowerCase().includes(q) ||
        T[k].d.toLowerCase().includes(q)
    );
  }, [q]);

  const matchingDays = useMemo(() => {
    if (!q) return DAY_PLATES.slice(0, 8);
    return DAY_PLATES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        `jour ${p.numberLabel}`.includes(q) ||
        `jour ${p.day}`.includes(q)
    );
  }, [q]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      style={{ background: 'rgba(42, 29, 36, 0.26)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[var(--page)] border border-[var(--ink-35)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b border-[var(--ink-15)]">
          <Search className="w-4 h-4 text-[var(--ink-60)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un thème ou un jour (1 à 30)…"
            className="flex-1 bg-transparent outline-none text-sm text-[var(--ink)] placeholder:text-[var(--ink-60)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="p-1 text-[var(--ink-60)] hover:text-[var(--ink)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto divide-y divide-[var(--ink-15)]">
          {matchingThemes.length > 0 && (
            <div className="p-3 bg-[var(--sand)]">
              <p className="uppercase tracking-[0.12em] text-[10px] text-[var(--accent)] font-medium px-2 mb-1.5">
                Thèmes du questionnaire
              </p>
              {matchingThemes.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartQuizWithTheme(k);
                  }}
                  className="w-full text-left px-2 py-2 text-sm hover:bg-[var(--chip-on)] transition-colors"
                >
                  {T[k].l}
                </button>
              ))}
            </div>
          )}

          {matchingDays.map((plate) => {
            const idx = plate.day - 1;
            return (
              <button
                key={plate.day}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectDay(idx);
                }}
                className="w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-[var(--sand)] transition-colors"
              >
                <div
                  className="w-10 h-13 shrink-0 border border-[var(--ink-15)]"
                  style={{
                    backgroundImage: `url(${dataUrls[idx]})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="uppercase text-[11px] tracking-[0.1em] text-[var(--ink-60)]">
                    Jour {plate.numberLabel} · {plate.weekLabel}
                  </div>
                  <div className="text-sm text-[var(--ink)] truncate mt-0.5 font-medium">
                    {plate.title}
                  </div>
                </div>
              </button>
            );
          })}

          {matchingThemes.length === 0 && matchingDays.length === 0 && (
            <div className="p-6 text-center text-sm text-[var(--ink-60)]">
              Aucun résultat pour « {query} ».
            </div>
          )}
        </div>

        <div className="px-4 py-3 bg-[var(--sand)] border-t border-[var(--ink-15)] flex items-center justify-between">
          <span className="text-xs text-[var(--ink-60)]">
            Prête à commencer ?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartQuizWithTheme(null);
            }}
            className="uppercase tracking-[0.1em] text-xs underline text-[var(--accent)] font-medium"
          >
            Faire les 9 questions →
          </button>
        </div>
      </div>
    </div>
  );
}
