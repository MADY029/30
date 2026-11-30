import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getGalleryArtworkAssets, getPlatePalette } from '../art/galleryArt';
import { DAY_PLATES, ThemeKey } from '../data/programData';
import type { ProjectedRect } from './Gallery3D';

interface ThemeDetailViewProps {
  plateIndex: number;
  flyerRect: ProjectedRect | null;
  isSmallScreen: boolean;
  initialName: string;
  onStartDiagnostic: (name: string, themeKey: ThemeKey | null) => void;
  onSelectAnotherPlate: (plateIndex: number, rect: ProjectedRect) => void;
  onBackToGallery: () => void;
}

export function ThemeDetailView({
  plateIndex,
  flyerRect,
  isSmallScreen,
  initialName,
  onStartDiagnostic,
  onSelectAnotherPlate,
  onBackToGallery,
}: ThemeDetailViewProps) {
  const plate = DAY_PLATES[plateIndex] || DAY_PLATES[0];
  const pal = getPlatePalette(plateIndex);
  const { dataUrls } = getGalleryArtworkAssets();

  const [imageReady, setImageReady] = useState(!flyerRect);
  const [detailsVisible, setDetailsVisible] = useState(false);

  const targetImageRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [plateIndex]);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setDetailsVisible(false);

    if (!flyerRect || reduced || !targetImageRef.current) {
      setImageReady(true);
      const t = window.setTimeout(() => setDetailsVisible(true), reduced ? 0 : 120);
      return () => clearTimeout(t);
    }

    setImageReady(false);
    const dest = targetImageRef.current.getBoundingClientRect();
    const flyer = document.createElement('div');
    flyer.style.position = 'fixed';
    flyer.style.left = `${flyerRect.left}px`;
    flyer.style.top = `${flyerRect.top}px`;
    flyer.style.width = `${flyerRect.width}px`;
    flyer.style.height = `${flyerRect.height}px`;
    flyer.style.zIndex = '60';
    flyer.style.pointerEvents = 'none';
    flyer.style.backgroundImage = `url(${dataUrls[plateIndex]})`;
    flyer.style.backgroundSize = 'cover';
    flyer.style.backgroundPosition = 'center';
    flyer.style.transformOrigin = 'top left';
    flyer.style.boxShadow = '0 14px 36px rgba(42, 29, 36, 0.18)';
    document.body.appendChild(flyer);

    const dx = dest.left - flyerRect.left;
    const dy = dest.top - flyerRect.top;
    const sx = dest.width / flyerRect.width;
    const sy = dest.height / flyerRect.height;

    const anim = flyer.animate(
      [
        { transform: 'translate(0px, 0px) scale(1, 1)' },
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
      ],
      {
        duration: 300,
        easing: 'cubic-bezier(0.25, 0.75, 0.25, 1)',
        fill: 'forwards',
      }
    );

    anim.onfinish = () => {
      setImageReady(true);
      flyer.remove();
    };

    const detailsTimer = window.setTimeout(() => {
      setDetailsVisible(true);
    }, 340);

    return () => {
      anim.cancel();
      flyer.remove();
      clearTimeout(detailsTimer);
    };
  }, [plateIndex, flyerRect, dataUrls]);

  const relatedIndices = [1, 2, 3, 4].map((offset) => (plateIndex + offset) % DAY_PLATES.length);

  return (
    <section
      ref={scrollContainerRef}
      id="page"
      className="fixed inset-0 z-20 ed-scroll transition-colors duration-300"
      style={{
        background: `linear-gradient(180deg, ${pal.softTint} 0%, var(--page) 46%, var(--page) 100%)`,
      }}
    >
      <div
        className="mx-auto"
        style={{
          paddingTop: isSmallScreen ? '72px' : 'calc(92 * var(--w))',
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{
            padding: isSmallScreen
              ? '0 20px 20px'
              : '0 calc(48 * var(--w)) calc(26 * var(--w)) calc(184 * var(--w))',
          }}
        >
          <button
            type="button"
            onClick={onBackToGallery}
            className="inline-flex items-center gap-2 uppercase tracking-[0.12em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors min-h-[28px]"
            style={{ fontSize: 'max(11.5px, calc(11.5 * var(--w)))', fontWeight: 500 }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour à la galerie</span>
          </button>
          <span
            className="uppercase tracking-[0.12em] px-3 py-1 rounded-full"
            style={{
              fontSize: 'max(10.5px, calc(10.5 * var(--w)))',
              fontWeight: 500,
              background: pal.bg,
              color: pal.fg,
            }}
          >
            Jour {plate.numberLabel} / 30
          </span>
        </div>

        <div
          className={isSmallScreen ? 'px-5 max-w-[680px] mx-auto' : 'grid items-center'}
          style={
            isSmallScreen
              ? undefined
              : {
                  gridTemplateColumns: 'calc(660 * var(--w)) calc(620 * var(--w))',
                }
          }
        >
          {/* Left Vivid Numbered Plate */}
          <div
            style={
              isSmallScreen
                ? { marginBottom: '28px' }
                : {
                    paddingLeft: 'calc(184 * var(--w))',
                    width: 'calc(544 * var(--w))',
                  }
            }
          >
            <div
              ref={targetImageRef}
              className="mx-auto"
              style={{
                width: isSmallScreen ? 'min(100%, 340px)' : 'calc(350 * var(--w))',
                aspectRatio: '3 / 4.08',
                backgroundImage: `url(${dataUrls[plateIndex]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: imageReady ? 1 : 0,
                boxShadow: isSmallScreen
                  ? '0 0 0 8px var(--frame), 0 18px 40px rgba(42,29,36,0.14)'
                  : '0 0 0 calc(9 * var(--w)) var(--frame), 0 calc(16 * var(--w)) calc(42 * var(--w)) rgba(42,29,36,0.14)',
              }}
            />
          </div>

          {/* Right Column: PURE EDITORIAL HOOK + SUBTLE PAYOFF + 1 ACTION */}
          <div
            className="space-y-6"
            style={{
              opacity: detailsVisible ? 1 : 0,
              transition: 'opacity 0.25s ease',
              paddingBottom: isSmallScreen ? '24px' : 'calc(24 * var(--w))',
            }}
          >
            <div className="space-y-3">
              <p
                className="uppercase tracking-[0.14em]"
                style={{
                  fontSize: 'max(11.5px, calc(11.5 * var(--w)))',
                  color: 'var(--accent)',
                }}
              >
                {plate.weekLabel} · {plate.title}
              </p>

              <h1
                className="font-display uppercase text-[var(--ink)]"
                style={{
                  fontSize: isSmallScreen ? '34px' : 'calc(44 * var(--w))',
                  lineHeight: 1.06,
                  margin: 0,
                  textWrap: 'balance',
                }}
              >
                « {plate.hook} »
              </h1>
            </div>

            <div
              className="p-5 border border-[var(--ink-15)] shadow-[0_8px_24px_rgba(42,29,36,0.06)]"
              style={{
                background: pal.softTint,
                borderLeft: `5px solid ${pal.bg}`,
              }}
            >
              <p
                className="text-[var(--ink)] leading-snug"
                style={{
                  fontSize: isSmallScreen ? '17px' : 'calc(18.5 * var(--w))',
                }}
              >
                {plate.subhook}
              </p>
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => onStartDiagnostic(initialName, null)}
                className="w-full rounded-full uppercase tracking-[0.12em] text-[var(--page)] bg-[var(--accent)] hover:bg-[var(--ink)] transition-colors flex items-center justify-center gap-2.5 px-7 shadow-[0_10px_28px_rgba(232,90,52,0.28)]"
                style={{
                  height: isSmallScreen ? '54px' : 'calc(56 * var(--w))',
                  fontSize: isSmallScreen ? '15px' : 'calc(15.5 * var(--w))',
                }}
              >
                <span>Commencer le questionnaire (5 min)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-xs uppercase tracking-[0.1em] text-[var(--ink-60)]">
                Diagnostic personnalisé + Jour 1 offerts · Pensé pour les femmes, ouvert à tous
              </p>
            </div>
          </div>
        </div>

        {/* Next Vivid Days Strip */}
        <div
          style={{
            marginTop: isSmallScreen ? '36px' : 'calc(64 * var(--w))',
            background: 'var(--sand)',
            padding: isSmallScreen
              ? '32px 20px 60px'
              : 'calc(40 * var(--w)) calc(48 * var(--w)) calc(76 * var(--w)) calc(184 * var(--w))',
          }}
        >
          <h2
            className="font-display uppercase text-[var(--ink)]"
            style={{
              fontSize: isSmallScreen ? '26px' : 'calc(34 * var(--w))',
              marginBottom: isSmallScreen ? '22px' : 'calc(28 * var(--w))',
            }}
          >
            Les jours suivants
          </h2>

          <div
            className={
              isSmallScreen
                ? 'flex gap-4 overflow-x-auto snap-x pb-3'
                : 'flex items-start'
            }
            style={isSmallScreen ? undefined : { gap: 'calc(56 * var(--w))' }}
          >
            {relatedIndices.map((idx) => {
              const rel = DAY_PLATES[idx];
              return (
                <button
                  key={rel.day}
                  type="button"
                  onClick={(e) => {
                    const imgEl = e.currentTarget.querySelector('.collection-card-img');
                    const rect = imgEl
                      ? imgEl.getBoundingClientRect()
                      : e.currentTarget.getBoundingClientRect();
                    onSelectAnotherPlate(idx, {
                      left: rect.left,
                      top: rect.top,
                      width: rect.width,
                      height: rect.height,
                    });
                  }}
                  className="collection-card text-left shrink-0 snap-start"
                  style={{ width: isSmallScreen ? '156px' : 'calc(168 * var(--w))' }}
                >
                  <div
                    className="collection-card-img w-full mb-3.5"
                    style={{
                      aspectRatio: '3 / 4.08',
                      backgroundImage: `url(${dataUrls[idx]})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      boxShadow: isSmallScreen
                        ? '0 0 0 5px var(--frame), 0 8px 20px rgba(42,29,36,0.10)'
                        : '0 0 0 calc(5 * var(--w)) var(--frame), 0 calc(6 * var(--w)) calc(18 * var(--w)) rgba(42,29,36,0.10)',
                    }}
                  />
                  <div
                    className="uppercase tracking-[0.06em] text-[var(--ink)]"
                    style={{ fontSize: isSmallScreen ? '14px' : 'calc(14 * var(--w))', fontWeight: 500 }}
                  >
                    Jour {rel.numberLabel}
                  </div>
                  <div
                    className="text-[var(--ink-60)] mt-0.5"
                    style={{ fontSize: isSmallScreen ? '13px' : 'calc(13.5 * var(--w))', fontWeight: 300 }}
                  >
                    {rel.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
