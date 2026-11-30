import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, User } from 'lucide-react';
import { Gallery3D, Gallery3DHandle, ProjectedRect } from './components/Gallery3D';
import { ListView } from './components/ListView';
import { ProgramDrawer } from './components/ProgramDrawer';
import { ProgramStage, QuizAndProgramView } from './components/QuizAndProgramView';
import { SearchPalette } from './components/SearchPalette';
import { ThemeDetailView } from './components/ThemeDetailView';
import {
  createSampleState,
  SavedProgramState,
  ThemeKey,
} from './data/programData';

type ViewMode = 'gallery' | 'list' | 'detail' | 'program';

const SMALL_SCREEN_QUERY =
  '(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)';

export default function App() {
  const galleryRef = useRef<Gallery3DHandle>(null);

  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia(SMALL_SCREEN_QUERY).matches : false
  );
  const [isPortrait, setIsPortrait] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false
  );
  const [isLandscapePhone, setIsLandscapePhone] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(orientation: landscape) and (max-height: 500px)').matches
      : false
  );
  const [isDesktopPortrait, setIsDesktopPortrait] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.innerWidth >= 820 && window.innerWidth <= window.innerHeight
      : false
  );

  useEffect(() => {
    const updateMedia = () => {
      setIsSmallScreen(window.matchMedia(SMALL_SCREEN_QUERY).matches);
      setIsPortrait(window.innerHeight > window.innerWidth);
      setIsLandscapePhone(
        window.matchMedia('(orientation: landscape) and (max-height: 500px)').matches
      );
      setIsDesktopPortrait(
        window.innerWidth >= 820 && window.innerWidth <= window.innerHeight
      );
    };
    updateMedia();
    window.addEventListener('resize', updateMedia);
    return () => window.removeEventListener('resize', updateMedia);
  }, []);

  const [savedProgram, setSavedProgram] = useState<SavedProgramState | null>(() => {
    try {
      const raw = localStorage.getItem('elan');
      if (raw) {
        const parsed = JSON.parse(raw) as SavedProgramState;
        if (parsed && Array.isArray(parsed.A) && parsed.k) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const handleSaveProgram = useCallback((state: SavedProgramState) => {
    setSavedProgram(state);
    try {
      localStorage.setItem('elan', JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, []);

  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    typeof window !== 'undefined' && window.location.hash === '#acces'
      ? 'program'
      : 'gallery'
  );
  const [programStage, setProgramStage] = useState<ProgramStage>(() =>
    typeof window !== 'undefined' && window.location.hash === '#acces'
      ? 'access'
      : 'quiz'
  );

  const [selectedPlateIdx, setSelectedPlateIdx] = useState<number>(0);
  const [lastViewedPlateIdx, setLastViewedPlateIdx] = useState<number>(0);
  const [flyerRect, setFlyerRect] = useState<ProjectedRect | null>(null);

  const [focusedPlateIdx, setFocusedPlateIdx] = useState<number | null>(null);
  const [hoverPill, setHoverPill] = useState<{
    visible: boolean;
    x: number;
    y: number;
  }>({ visible: false, x: 0, y: 0 });
  const [entranceReady, setEntranceReady] = useState<boolean>(false);

  const [quizName, setQuizName] = useState<string>('');
  const [quizThemeKey, setQuizThemeKey] = useState<ThemeKey | null>(null);

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#acces') {
        setProgramStage('access');
        setViewMode('program');
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openPlate = useCallback((plateIndex: number, rect: ProjectedRect | null) => {
    setSelectedPlateIdx(plateIndex);
    setLastViewedPlateIdx(plateIndex);
    setFlyerRect(rect);
    setViewMode('detail');
    setHoverPill({ visible: false, x: 0, y: 0 });
  }, []);

  const backToGallery = useCallback(
    (focusLast = true) => {
      const wasInOverlay = viewMode !== 'gallery';
      if (window.location.hash === '#acces') {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      setViewMode('gallery');
      if (wasInOverlay && focusLast) {
        galleryRef.current?.focusExhibitByIndex(lastViewedPlateIdx);
      }
    },
    [viewMode, lastViewedPlateIdx]
  );

  const startDiagnostic = useCallback((name: string, themeKey: ThemeKey | null) => {
    setQuizName(name);
    setQuizThemeKey(themeKey);
    setProgramStage('quiz');
    setViewMode('program');
  }, []);

  const isOverlayOpen = viewMode !== 'gallery' || drawerOpen || searchOpen;
  const isNavSolid = viewMode !== 'gallery';

  return (
    <div className="relative w-full h-full overflow-hidden bg-[var(--wall)] text-[var(--ink)]">
      {/* 1. TOP NAVIGATION (Strictly Anton + sunlit gallery palette) */}
      <header
        className="fixed top-0 left-0 right-0 z-30 flex items-center transition-colors duration-300"
        style={{
          height: isSmallScreen ? '52px' : 'calc(58 * var(--u))',
          padding: isSmallScreen ? '0 16px' : '0 calc(27 * var(--u))',
          background: isNavSolid ? 'var(--page)' : 'transparent',
          borderBottom: isNavSolid ? '1px solid var(--ink-15)' : '1px solid transparent',
        }}
      >
        <button
          type="button"
          onClick={() => backToGallery(viewMode !== 'gallery')}
          className="font-display uppercase tracking-[0.04em] whitespace-nowrap shrink-0 anim-nav"
          style={{
            fontSize: isSmallScreen ? '18px' : 'max(18px, calc(20 * var(--u)))',
            marginRight: isSmallScreen ? 'auto' : 'calc(36 * var(--u))',
            animationDelay: entranceReady ? '600ms' : '0ms',
          }}
        >
          Programme 30 jours
        </button>

        {!isSmallScreen && (
          <nav
            className="flex items-center uppercase tracking-[0.08em]"
            style={{
              gap: 'calc(22 * var(--u))',
              fontSize: 'max(12px, calc(13 * var(--u)))',
              fontWeight: 400,
            }}
          >
            <button
              type="button"
              onClick={() => backToGallery(viewMode !== 'gallery')}
              className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 anim-nav"
              style={{
                opacity: viewMode === 'gallery' ? 1 : 0.65,
                minHeight: '24px',
                animationDelay: '650ms',
              }}
            >
              Galerie
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 anim-nav"
              style={{
                opacity: viewMode === 'list' ? 1 : 0.65,
                minHeight: '24px',
                animationDelay: '700ms',
              }}
            >
              Les 30 jours
            </button>
            <button
              type="button"
              onClick={() => startDiagnostic('', null)}
              className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 anim-nav"
              style={{
                opacity: viewMode === 'program' && programStage === 'quiz' ? 1 : 0.65,
                minHeight: '24px',
                animationDelay: '750ms',
              }}
            >
              Questionnaire
            </button>
            {savedProgram && (
              <button
                type="button"
                onClick={() => {
                  setProgramStage('access');
                  setViewMode('program');
                }}
                className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 anim-nav"
                style={{
                  opacity: viewMode === 'program' && programStage === 'access' ? 1 : 0.65,
                  minHeight: '24px',
                  animationDelay: '800ms',
                }}
              >
                Mon accès
              </button>
            )}
          </nav>
        )}

        <div
          className="flex items-center ml-auto shrink-0"
          style={{ gap: isSmallScreen ? '10px' : 'calc(14 * var(--u))' }}
        >
          {!isSmallScreen && (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center justify-between rounded-full border border-[var(--ink-35)] hover:border-[var(--ink)] transition-colors anim-nav"
              style={{
                width: 'calc(172 * var(--u))',
                height: 'max(26px, calc(27 * var(--u)))',
                padding: '0 calc(6 * var(--u)) 0 calc(11 * var(--u))',
                animationDelay: '850ms',
              }}
            >
              <span className="flex items-center gap-1.5 text-[var(--ink-60)] truncate">
                <Search className="w-3 h-3 shrink-0" />
                <span style={{ fontSize: 'max(11px, calc(12 * var(--u)))', fontWeight: 300 }}>
                  Rechercher…
                </span>
              </span>
              <kbd
                className="border border-[var(--ink-15)] rounded px-1 text-[var(--ink-60)]"
                style={{ fontSize: 'max(9px, calc(9 * var(--u)))' }}
              >
                ⌘K
              </kbd>
            </button>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Commencer le programme 30 jours"
            className="relative flex items-center justify-center gap-2 rounded-full border border-[var(--ink)] bg-[var(--ink)] text-[var(--page)] hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-colors anim-nav px-3.5"
            style={{
              height: isSmallScreen ? '32px' : 'max(26px, calc(28 * var(--u)))',
              minWidth: isSmallScreen ? '32px' : undefined,
              animationDelay: '900ms',
            }}
          >
            <User className="w-3.5 h-3.5" />
            {!isSmallScreen && (
              <span
                className="uppercase tracking-[0.08em] whitespace-nowrap font-medium"
                style={{ fontSize: 'max(11px, calc(10.5 * var(--u)))' }}
              >
                {savedProgram ? 'Mon programme' : 'Je commence'}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* 2. 3D CURVED GALLERY (DAYS 01..30) */}
      <Gallery3D
        ref={galleryRef}
        isOverlayOpen={isOverlayOpen}
        isSmallScreen={isSmallScreen}
        isPortrait={isPortrait}
        onFocusChange={setFocusedPlateIdx}
        onOpenPlate={(idx, rect) => openPlate(idx, rect)}
        onHoverPillChange={setHoverPill}
        onReady={() => setEntranceReady(true)}
      />

      {/* 3. GALLERY HUD OVERLAY */}
      <div
        className="fixed inset-0 z-20 pointer-events-none transition-all duration-300"
        style={{
          opacity: viewMode === 'gallery' ? 1 : 0,
          visibility: viewMode === 'gallery' ? 'visible' : 'hidden',
        }}
      >
        {/* Left Navigation Arrows */}
        <div
          className="absolute pointer-events-auto flex"
          style={
            isSmallScreen
              ? isLandscapePhone
                ? { right: '16px', bottom: '18px', gap: '10px', flexDirection: 'row' }
                : { left: '16px', bottom: '24px', gap: '10px', flexDirection: 'row' }
              : {
                  left: 'calc(27 * var(--u))',
                  top: 'calc(262 * var(--u))',
                  gap: 'calc(10 * var(--u))',
                  flexDirection: 'column',
                }
          }
        >
          <button
            type="button"
            aria-label="Jour précédent"
            onClick={() => galleryRef.current?.step(-1)}
            className="gallery-arrow-btn"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Jour suivant"
            onClick={() => galleryRef.current?.step(1)}
            className="gallery-arrow-btn"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Hint */}
        {!isLandscapePhone && (
          <div
            className="absolute uppercase text-[var(--ink)]"
            style={
              isSmallScreen
                ? {
                    top: '62px',
                    left: '16px',
                    right: '16px',
                    textAlign: 'left',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    lineHeight: 1.5,
                    fontWeight: 400,
                  }
                : {
                    right: 'calc(27 * var(--u))',
                    bottom: 'calc(229 * var(--u))',
                    textAlign: 'right',
                    fontSize: 'max(11px, calc(10.5 * var(--u)))',
                    letterSpacing: '0.12em',
                    lineHeight: 1.65,
                    fontWeight: 400,
                  }
            }
          >
            <span className="mask-clip">
              <span
                className={entranceReady ? 'inline-block anim-rise' : 'inline-block'}
                style={{ animationDelay: '250ms' }}
              >
                {focusedPlateIdx !== null
                  ? 'Cliquez pour ouvrir ce jour'
                  : 'Scrollez ou glissez (1 → 30)'}
              </span>
            </span>
            <span className="mask-clip">
              <span
                className={entranceReady ? 'inline-block anim-rise' : 'inline-block'}
                style={{ animationDelay: '310ms' }}
              >
                {focusedPlateIdx !== null
                  ? 'Échap pour reculer'
                  : 'Cliquez sur un jour'}
              </span>
            </span>
          </div>
        )}

        {/* Segmented Toggle: GALERIE | LISTE */}
        <div
          className="absolute pointer-events-auto flex items-center rounded-full border border-[var(--ink-35)] bg-[var(--wall)]/85"
          style={
            isSmallScreen
              ? isLandscapePhone
                ? { right: '16px', top: '60px', padding: '2px', gap: '2px' }
                : { right: '16px', bottom: '30px', padding: '2px', gap: '2px' }
              : {
                  right: 'calc(29 * var(--u))',
                  bottom: 'calc(174 * var(--u))',
                  padding: 'calc(2 * var(--u))',
                  gap: 'calc(2 * var(--u))',
                }
          }
        >
          <button
            type="button"
            onClick={() => backToGallery(false)}
            className="uppercase tracking-[0.12em] rounded-full transition-colors whitespace-nowrap font-medium"
            style={{
              fontSize: isSmallScreen ? '11px' : 'max(11px, calc(10 * var(--u)))',
              height: isSmallScreen ? '26px' : 'max(24px, calc(22 * var(--u)))',
              padding: isSmallScreen ? '0 12px' : '0 calc(14 * var(--u))',
              background: viewMode === 'gallery' ? 'var(--ink)' : 'transparent',
              color: viewMode === 'gallery' ? 'var(--wall)' : 'var(--ink)',
            }}
          >
            Galerie
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className="uppercase tracking-[0.12em] rounded-full transition-colors whitespace-nowrap font-medium"
            style={{
              fontSize: isSmallScreen ? '11px' : 'max(11px, calc(10 * var(--u)))',
              height: isSmallScreen ? '26px' : 'max(24px, calc(22 * var(--u)))',
              padding: isSmallScreen ? '0 12px' : '0 calc(14 * var(--u))',
              background: viewMode === 'list' ? 'var(--ink)' : 'transparent',
              color: viewMode === 'list' ? 'var(--wall)' : 'var(--ink)',
            }}
          >
            Liste
          </button>
        </div>

        {/* Bottom-Left Monumental Caption + Non-overlapping CTA */}
        <div
          className="absolute flex flex-col items-start"
          style={
            isSmallScreen
              ? {
                  left: '14px',
                  right: '14px',
                  bottom: isLandscapePhone ? '18px' : '90px',
                }
              : {
                  left: 'calc(27 * var(--u))',
                  bottom: 'calc(28 * var(--u))',
                  maxWidth: 'calc(920 * var(--u))',
                }
          }
        >
          <div
            className="mask-clip"
            style={{
              margin: isSmallScreen ? '0 0 6px 2px' : '0 0 calc(8 * var(--u)) calc(2 * var(--u))',
            }}
          >
            <span
              className={`uppercase text-[var(--accent)] inline-block ${
                entranceReady ? 'anim-rise' : ''
              }`}
              style={{
                fontSize: isSmallScreen ? '11px' : 'max(11px, calc(12 * var(--u)))',
                letterSpacing: '0.14em',
                fontWeight: 500,
                animationDelay: '370ms',
              }}
            >
              30 jours pour changer ton quotidien
            </span>
          </div>

          <div className="mask-clip">
            <h1
              className={`font-display uppercase text-[var(--ink)] m-0 ${
                entranceReady ? 'anim-rise' : ''
              }`}
              style={
                isSmallScreen
                  ? isLandscapePhone
                    ? {
                        fontSize: 'min(12vw, 22vh)',
                        lineHeight: 0.9,
                        letterSpacing: '0.01em',
                        whiteSpace: 'nowrap',
                        animationDelay: '430ms',
                      }
                    : {
                        fontSize: 'min(17vw, 13vh)',
                        lineHeight: 0.88,
                        letterSpacing: '0.01em',
                        animationDelay: '430ms',
                      }
                  : {
                      fontSize: isDesktopPortrait ? 'calc(102 * var(--u))' : 'calc(120 * var(--u))',
                      lineHeight: 0.9,
                      letterSpacing: '0.015em',
                      whiteSpace: 'nowrap',
                      animationDelay: '430ms',
                    }
              }
            >
              {isSmallScreen && !isLandscapePhone ? (
                <>
                  TU SAIS
                  <br />
                  QUOI FAIRE.
                </>
              ) : (
                'TU SAIS QUOI FAIRE.'
              )}
            </h1>
          </div>

          <div
            className="mask-clip pointer-events-auto"
            style={{
              marginTop: isSmallScreen ? '14px' : 'calc(18 * var(--u))',
            }}
          >
            <div
              className={`flex flex-wrap items-center gap-3.5 ${
                entranceReady ? 'anim-rise' : ''
              }`}
              style={{ animationDelay: '490ms' }}
            >
              <button
                type="button"
                onClick={() => startDiagnostic('', null)}
                className="rounded-full bg-[var(--accent)] hover:bg-[var(--ink)] text-[var(--page)] uppercase tracking-[0.12em] font-medium whitespace-nowrap inline-flex items-center gap-2 transition-colors shadow-[0_8px_22px_rgba(232,90,52,0.28)]"
                style={{
                  fontSize: isSmallScreen ? '12px' : 'max(11.5px, calc(11.5 * var(--u)))',
                  padding: isSmallScreen ? '10px 18px' : 'calc(9 * var(--u)) calc(18 * var(--u))',
                }}
              >
                <span>Commencer le questionnaire →</span>
              </button>
              <span
                className="uppercase tracking-[0.12em] text-[var(--ink-60)] whitespace-nowrap"
                style={{
                  fontSize: isSmallScreen ? '11px' : 'max(10.5px, calc(10.5 * var(--u)))',
                  fontWeight: 400,
                }}
              >
                9 questions · 5 min · Sur mesure
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. HOVER CURSOR PILL */}
      <button
        type="button"
        onClick={() => {
          if (focusedPlateIdx !== null) {
            openPlate(focusedPlateIdx, null);
          }
        }}
        className="fixed z-25 rounded-full uppercase text-[var(--page)] whitespace-nowrap transition-opacity duration-120 font-medium"
        style={{
          background: 'var(--ink)',
          fontSize: 'max(11px, calc(10.5 * var(--u)))',
          letterSpacing: '0.14em',
          boxShadow: '0 8px 20px rgba(42, 29, 36, 0.25)',
          padding: isSmallScreen ? '8px 14px' : 'calc(7 * var(--u)) calc(14 * var(--u))',
          left: `${hoverPill.x}px`,
          top: `${hoverPill.y}px`,
          transform: 'translate(-50%, -50%)',
          opacity: hoverPill.visible && viewMode === 'gallery' ? 1 : 0,
          pointerEvents:
            hoverPill.visible && viewMode === 'gallery' && isSmallScreen ? 'auto' : 'none',
        }}
      >
        Voir ce jour
      </button>

      {/* 5. DAY PREVIEW PAGE */}
      {viewMode === 'detail' && (
        <ThemeDetailView
          plateIndex={selectedPlateIdx}
          flyerRect={flyerRect}
          isSmallScreen={isSmallScreen}
          initialName={quizName || (savedProgram?.name !== 'toi' ? savedProgram?.name || '' : '')}
          onStartDiagnostic={(name, tKey) => startDiagnostic(name, tKey)}
          onSelectAnotherPlate={(idx, rect) => openPlate(idx, rect)}
          onBackToGallery={() => backToGallery(true)}
        />
      )}

      {/* 6. LIST & FULL LANDING OVERVIEW */}
      {viewMode === 'list' && (
        <ListView
          isSmallScreen={isSmallScreen}
          onOpenPlate={(idx, rect) => openPlate(idx, rect)}
          onStartQuiz={(name, tKey) => startDiagnostic(name, tKey)}
          onBackToGallery={() => backToGallery(false)}
        />
      )}

      {/* 7. 9-QUESTION DIAGNOSTIC / RESULT / 30-DAY ACCESS */}
      {viewMode === 'program' && (
        <QuizAndProgramView
          stage={programStage}
          isSmallScreen={isSmallScreen}
          initialName={quizName}
          preselectedTheme={quizThemeKey}
          savedState={savedProgram}
          onSaveProgram={handleSaveProgram}
          onChangeStage={setProgramStage}
          onBackToGallery={() => backToGallery(false)}
          onLoadSample={() => {
            const sample = createSampleState();
            handleSaveProgram(sample);
            setProgramStage('access');
          }}
        />
      )}

      {/* 8. SLIDE-OVER DRAWER */}
      <ProgramDrawer
        isOpen={drawerOpen}
        isSmallScreen={isSmallScreen}
        savedState={savedProgram}
        onClose={() => setDrawerOpen(false)}
        onStartQuiz={(name) => startDiagnostic(name, null)}
        onOpenResult={() => {
          setProgramStage('result');
          setViewMode('program');
        }}
        onOpenAccess={() => {
          window.location.hash = '#acces';
          setProgramStage('access');
          setViewMode('program');
        }}
      />

      {/* 9. SEARCH PALETTE (⌘K) */}
      <SearchPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectDay={(idx) => openPlate(idx, null)}
        onStartQuizWithTheme={(tKey) => startDiagnostic('', tKey)}
      />
    </div>
  );
}
