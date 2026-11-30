import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { getGalleryArtworkAssets } from '../art/galleryArt';
import { DAY_PLATES, PN, PT, T, THEME_ORDER, ThemeKey } from '../data/programData';
import type { ProjectedRect } from './Gallery3D';

interface ListViewProps {
  isSmallScreen: boolean;
  onOpenPlate: (plateIndex: number, rect: ProjectedRect) => void;
  onStartQuiz: (name: string, themeKey: ThemeKey | null) => void;
  onBackToGallery: () => void;
}

export function ListView({
  isSmallScreen,
  onOpenPlate,
  onStartQuiz,
  onBackToGallery,
}: ListViewProps) {
  const { dataUrls } = getGalleryArtworkAssets();
  const [nameInput, setNameInput] = useState('');

  return (
    <section
      id="list"
      className="fixed inset-0 z-14 ed-scroll transition-opacity duration-300"
      style={{
        background: 'var(--page)',
        padding: isSmallScreen
          ? '78px 20px 80px'
          : 'calc(104 * var(--w)) calc(48 * var(--w)) calc(96 * var(--w))',
      }}
    >
      <div className="max-w-[1240px] mx-auto space-y-14">
        {/* Hero + Quick Start Split (matching reference landing strategy) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[var(--sand)] border border-[var(--ink-15)] p-8 md:p-10 flex flex-col justify-center">
            <p className="uppercase tracking-[0.14em] text-xs text-[var(--accent)] font-medium mb-3">
              30 jours pour changer ton quotidien
            </p>
            <h1
              className="font-display uppercase text-[var(--ink)] tracking-[0.01em]"
              style={{
                fontSize: isSmallScreen ? '42px' : 'calc(62 * var(--w))',
                lineHeight: 0.94,
                textWrap: 'balance',
              }}
            >
              Tu sais quoi faire.
              <br />
              On le fait ensemble.
            </h1>
            <p className="text-[var(--ink)] mt-5 max-w-xl text-base leading-relaxed font-light">
              9 questions en 5 minutes pour recevoir ton programme de 30 jours écrit pour ta situation. Pensé pour les femmes, ouvert à tous.
            </p>
          </div>

          <div className="lg:col-span-5 border border-[var(--ink-15)] bg-[var(--page)] p-7 md:p-8 flex flex-col justify-between">
            <div>
              <div className="bg-[var(--sand)] border-l-2 border-l-[var(--accent)] p-4 flex items-center gap-3.5 mb-5">
                <span className="font-display text-4xl leading-none text-[var(--accent)]">
                  {PN}
                </span>
                <span className="text-sm leading-snug text-[var(--ink)]">{PT}</span>
              </div>

              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                  <span>Diagnostic + Jour 1 offerts</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                  <span>5 à 30 min par jour, à ton rythme</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                  <span>Écrit à partir de tes 9 réponses</span>
                </li>
              </ul>

              <label
                htmlFor="list-name"
                className="block text-sm uppercase tracking-[0.08em] mb-2"
              >
                Ton prénom (facultatif)
              </label>
              <input
                id="list-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Ton prénom"
                autoComplete="given-name"
                className="w-full h-12 border border-[var(--ink-35)] bg-[var(--page)] px-4 mb-3 outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onStartQuiz(nameInput.trim(), null)}
                className="w-full h-12 bg-[var(--accent)] hover:bg-[var(--ink)] text-[var(--page)] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <span>Commencer le questionnaire</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onBackToGallery}
                className="w-full h-10 border border-[var(--ink-35)] uppercase tracking-[0.1em] text-xs hover:border-[var(--ink)] transition-colors"
              >
                Revenir dans la galerie 3D
              </button>
            </div>
          </div>
        </div>

        {/* 8 Situations / Themes */}
        <div>
          <p className="uppercase tracking-[0.12em] text-xs text-[var(--ink-60)] mb-3">
            Tu te reconnais ? Clique pour démarrer :
          </p>
          <div className="flex flex-wrap gap-2.5">
            {THEME_ORDER.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => onStartQuiz(nameInput.trim(), k)}
                className="border border-[var(--ink-35)] bg-[var(--page)] hover:bg-[var(--chip-on)] hover:border-[var(--accent)] px-4 py-2.5 text-sm transition-colors text-left"
              >
                {T[k].l}
              </button>
            ))}
          </div>
        </div>

        {/* Comment ça marche */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[var(--ink-15)]">
          <div className="border border-[var(--ink-15)] p-6">
            <h3 className="font-display uppercase text-lg mb-1.5">1 · Réponds (5 min)</h3>
            <p className="text-[var(--ink-60)] text-sm leading-relaxed">
              9 questions simples avec tes mots.
            </p>
          </div>
          <div className="border border-[var(--ink-15)] p-6">
            <h3 className="font-display uppercase text-lg mb-1.5">
              2 · Reçois ton diagnostic
            </h3>
            <p className="text-[var(--ink-60)] text-sm leading-relaxed">
              Avec ton Jour 1 complet, offert tout de suite.
            </p>
          </div>
          <div className="border border-[var(--ink-15)] p-6">
            <h3 className="font-display uppercase text-lg mb-1.5">
              3 · Avance 30 jours
            </h3>
            <p className="text-[var(--ink-60)] text-sm leading-relaxed">
              Une action claire par jour, de 5 à 30 min.
            </p>
          </div>
        </div>

        {/* All 30 Numbered Plates Grid */}
        <div className="pt-6 border-t border-[var(--ink-15)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <p className="uppercase tracking-[0.12em] text-xs text-[var(--accent)] font-medium mb-1">
                Parcours complet
              </p>
              <h2 className="font-display uppercase text-3xl text-[var(--ink)]">
                Les 30 jours (01 → 30)
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-60)]">
              Clique sur un chiffre pour voir le thème du jour
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-x-5 gap-y-8">
            {DAY_PLATES.map((plate, idx) => (
              <button
                key={plate.day}
                type="button"
                onClick={(e) => {
                  const imgEl = e.currentTarget.querySelector('.collection-card-img');
                  const rect = imgEl
                    ? imgEl.getBoundingClientRect()
                    : e.currentTarget.getBoundingClientRect();
                  onOpenPlate(idx, {
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    height: rect.height,
                  });
                }}
                className="collection-card text-left group"
              >
                <div
                  className="collection-card-img w-full mb-2.5"
                  style={{
                    aspectRatio: '3 / 4.08',
                    backgroundImage: `url(${dataUrls[idx]})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    boxShadow: '0 0 0 4px var(--frame), 0 6px 16px rgba(42,29,36,0.10)',
                  }}
                />
                <div className="uppercase tracking-[0.08em] text-xs font-medium text-[var(--ink)] group-hover:underline">
                  Jour {plate.numberLabel}
                </div>
                <div className="text-xs text-[var(--ink-60)] truncate">
                  {plate.title}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ + Legal */}
        <div className="pt-8 border-t border-[var(--ink-15)] grid grid-cols-1 md:grid-cols-3 gap-5">
          <details className="border border-[var(--ink-15)] p-5">
            <summary className="cursor-pointer font-medium text-sm">
              Combien de temps par jour ?
            </summary>
            <p className="text-sm text-[var(--ink-60)] mt-2.5">
              Entre 5 et 30 minutes, selon ce que tu choisis dans le questionnaire.
            </p>
          </details>
          <details className="border border-[var(--ink-15)] p-5">
            <summary className="cursor-pointer font-medium text-sm">
              Et si je rate un jour ?
            </summary>
            <p className="text-sm text-[var(--ink-60)] mt-2.5">
              Rien n’est perdu : tu reprends le lendemain, à ton rythme.
            </p>
          </details>
          <details className="border border-[var(--ink-15)] p-5">
            <summary className="cursor-pointer font-medium text-sm">
              Est-ce que tout est personnalisé ?
            </summary>
            <p className="text-sm text-[var(--ink-60)] mt-2.5">
              Oui : ton diagnostic et tes 30 journées s’adaptent à tes 9 réponses et au temps dont tu disposes chaque jour.
            </p>
          </details>
        </div>

        <p className="text-center text-xs text-[var(--ink-60)] pb-6">
          Programme d’accompagnement personnel. Il ne remplace pas un avis médical,
          psychologique ou financier personnalisé.
        </p>
      </div>
    </section>
  );
}
