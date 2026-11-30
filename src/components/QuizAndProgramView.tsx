import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock } from 'lucide-react';
import {
  B_QUESTIONS,
  buildDayViewModel,
  dur,
  lj,
  nop,
  PAY_URL,
  ql,
  QuizAnswer,
  SavedProgramState,
  T,
  THEME_ORDER,
  ThemeKey,
} from '../data/programData';

export type ProgramStage = 'quiz' | 'result' | 'access';

interface QuizAndProgramViewProps {
  stage: ProgramStage;
  isSmallScreen: boolean;
  initialName: string;
  preselectedTheme: ThemeKey | null;
  savedState: SavedProgramState | null;
  onSaveProgram: (state: SavedProgramState) => void;
  onChangeStage: (stage: ProgramStage) => void;
  onBackToGallery: () => void;
  onLoadSample: () => void;
}

export function QuizAndProgramView({
  stage,
  isSmallScreen,
  initialName,
  preselectedTheme,
  savedState,
  onSaveProgram,
  onChangeStage,
  onBackToGallery,
  onLoadSample,
}: QuizAndProgramViewProps) {
  const scrollRef = useRef<HTMLElement>(null);

  const [step, setStep] = useState<number>(() => (preselectedTheme ? 1 : 0));
  const [userName, setUserName] = useState<string>(initialName || savedState?.name || '');
  const [themeKey, setThemeKey] = useState<ThemeKey>(
    preselectedTheme || savedState?.k || 'k1'
  );
  const [answers, setAnswers] = useState<QuizAnswer[]>(() => {
    const base: QuizAnswer[] = Array.from({ length: 9 }, () => ({ c: [], d: '' }));
    if (preselectedTheme) {
      base[0] = { c: [T[preselectedTheme].l], d: '' };
    }
    return base;
  });

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [detailText, setDetailText] = useState<string>('');

  useEffect(() => {
    if (stage === 'quiz') {
      const startStep = preselectedTheme ? 1 : 0;
      setStep(startStep);
      const nextAnswers = Array.from({ length: 9 }, () => ({ c: [] as string[], d: '' }));
      if (preselectedTheme) {
        setThemeKey(preselectedTheme);
        nextAnswers[0] = { c: [T[preselectedTheme].l], d: '' };
      }
      setAnswers(nextAnswers);
      setSelectedOptions(nextAnswers[startStep].c);
      setDetailText(nextAnswers[startStep].d);
      setUserName(initialName || savedState?.name || '');
    }
  }, [stage, preselectedTheme, initialName]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [stage, step]);

  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [countdown, setCountdown] = useState<string>('--:--:--');
  const [unlockedCount, setUnlockedCount] = useState<number>(1);

  useEffect(() => {
    if (stage !== 'access') return;
    let startTs = 0;
    try {
      startTs = Number(localStorage.getItem('elanStart') || '0');
    } catch {
      startTs = 0;
    }
    const todayMidnight = new Date();
    todayMidnight.setHours(0, 0, 0, 0);
    if (!startTs) {
      startTs = todayMidnight.getTime();
      try {
        localStorage.setItem('elanStart', String(startTs));
      } catch {
        // ignore storage errors
      }
    }
    const un = Math.min(
      30,
      Math.max(1, Math.round((todayMidnight.getTime() - startTs) / 86400000) + 1)
    );
    setUnlockedCount(un);
    setSelectedDay(un);

    const tick = () => {
      const ms = todayMidnight.getTime() + 86400000 - Date.now();
      if (ms <= 0) {
        setCountdown('00:00:00');
        return;
      }
      const q = Math.floor(ms / 1000);
      const h = Math.floor(q / 3600);
      const m = Math.floor((q % 3600) / 60);
      const s = q % 60;
      setCountdown([h, m, s].map((x) => (x < 10 ? `0${x}` : String(x))).join(':'));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  const currentQ = useMemo(() => {
    const displayName = userName.trim() || 'toi';
    if (step === 0) {
      return {
        t: `Enchantée ${displayName}. Quelle phrase te ressemble le plus en ce moment ?`,
        h: 'Choisis-en une seule : ce sera le thème principal de ton programme.',
        o: THEME_ORDER.map((k) => T[k].l),
        m: 1,
      };
    }
    if (step === 2) {
      const th = T[themeKey];
      return {
        t: th.q,
        h: 'Choisis jusqu’à 3 réponses.',
        o: th.o,
        m: 3,
      };
    }
    const b = B_QUESTIONS[step];
    return {
      t: b?.t || '',
      h: b?.h || '',
      o: b?.o || [],
      m: b?.m || 1,
    };
  }, [step, userName, themeKey]);

  const isOpenQuestion = currentQ.o.length === 0;
  const canContinue = isOpenQuestion
    ? detailText.trim().length >= 3
    : selectedOptions.length > 0;

  const toggleOption = (option: string) => {
    const max = currentQ.m || 1;
    if (max === 1) {
      setSelectedOptions([option]);
      return;
    }
    setSelectedOptions((prev) => {
      if (prev.includes(option)) {
        return prev.filter((x) => x !== option);
      }
      if (prev.length < max) {
        return [...prev, option];
      }
      return prev;
    });
  };

  const handleNextStep = () => {
    const updated = answers.slice();
    updated[step] = { c: selectedOptions.slice(), d: detailText.trim() };

    let nextTheme = themeKey;
    if (step === 0) {
      const matched = THEME_ORDER.find((x) => T[x].l === selectedOptions[0]);
      if (matched) {
        nextTheme = matched;
        setThemeKey(matched);
      }
    }

    setAnswers(updated);

    if (step < 8) {
      const nextStep = step + 1;
      setStep(nextStep);
      setSelectedOptions(updated[nextStep]?.c || []);
      setDetailText(updated[nextStep]?.d || '');
    } else {
      const finalState: SavedProgramState = {
        A: updated,
        k: nextTheme,
        name: userName.trim() || 'toi',
      };
      onSaveProgram(finalState);
      onChangeStage('result');
    }
  };

  const handlePrevStep = () => {
    if (step === 0) {
      onBackToGallery();
      return;
    }
    const prevStep = step - 1;
    setStep(prevStep);
    setSelectedOptions(answers[prevStep]?.c || []);
    setDetailText(answers[prevStep]?.d || '');
  };

  const activeState = savedState;
  const day1Model = activeState ? buildDayViewModel(1, activeState) : null;
  const activeDayModel = activeState
    ? buildDayViewModel(selectedDay, activeState)
    : null;

  return (
    <section
      ref={scrollRef}
      className="fixed inset-0 z-20 ed-scroll transition-opacity duration-300"
      style={{
        background: 'var(--page)',
        padding: isSmallScreen
          ? '76px 20px 80px'
          : 'calc(96 * var(--w)) calc(48 * var(--w)) calc(96 * var(--w))',
      }}
    >
      <div className="max-w-[920px] mx-auto mb-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <button
            type="button"
            onClick={stage === 'quiz' ? handlePrevStep : onBackToGallery}
            className="inline-flex items-center gap-2 uppercase tracking-[0.12em] text-[var(--ink-60)] hover:text-[var(--ink)] transition-colors min-h-[28px]"
            style={{ fontSize: '11px', fontWeight: 400 }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {stage === 'quiz'
                ? step === 0
                  ? 'Retour à la galerie'
                  : 'Question précédente'
                : 'Retour à la galerie'}
            </span>
          </button>

          {stage === 'quiz' && (
            <span className="uppercase tracking-[0.12em] text-[var(--ink-60)] text-xs">
              Question 0{step + 1} / 09
            </span>
          )}
          {stage === 'result' && (
            <span className="uppercase tracking-[0.12em] text-[var(--ink-60)] text-xs">
              Diagnostic & Jour 1
            </span>
          )}
          {stage === 'access' && (
            <span className="uppercase tracking-[0.12em] text-[var(--ink-60)] text-xs">
              Programme 30 jours · Accès membre
            </span>
          )}
        </div>

        {stage === 'quiz' && (
          <div className="h-[4px] w-full bg-[var(--ink-15)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-400 ease-out"
              style={{ width: `${((step + 1) / 9) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* STAGE 1: 9-QUESTION DIAGNOSTIC */}
      {stage === 'quiz' && (
        <div className="max-w-[740px] mx-auto">
          {step === 0 && !initialName && (
            <div className="mb-8 pb-6 border-b border-[var(--ink-15)]">
              <label
                htmlFor="quiz-name-input"
                className="block uppercase tracking-[0.12em] text-[var(--ink-60)] mb-2 text-[11px]"
              >
                Comment tu t’appelles ? (facultatif)
              </label>
              <input
                id="quiz-name-input"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Ton prénom"
                autoComplete="given-name"
                className="w-full sm:w-72 bg-[var(--page)] border border-[var(--ink-35)] px-4 h-12 outline-none focus:border-[var(--ink)] transition-colors"
              />
            </div>
          )}

          <h2
            className="font-display uppercase text-[var(--ink)] tracking-[0.005em]"
            style={{
              fontSize: isSmallScreen ? '28px' : '38px',
              lineHeight: 1.05,
              textWrap: 'balance',
            }}
          >
            {currentQ.t}
          </h2>
          <p className="text-[var(--ink-60)] mt-2.5 mb-7 text-[15px] leading-relaxed font-light">
            {currentQ.h}
          </p>

          {!isOpenQuestion && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
              {currentQ.o.map((opt) => {
                const isSelected = selectedOptions.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleOption(opt)}
                    className="text-left p-4 border transition-colors flex items-start justify-between gap-3"
                    style={{
                      borderColor: isSelected ? 'var(--accent)' : 'var(--ink-15)',
                      background: isSelected ? 'var(--chip-on)' : 'var(--page)',
                    }}
                  >
                    <span className="text-[15px] leading-snug font-normal">{opt}</span>
                    <span
                      className="w-5 h-5 shrink-0 border flex items-center justify-center mt-0.5 transition-colors"
                      style={{
                        borderColor: isSelected ? 'var(--accent)' : 'var(--ink-35)',
                        background: isSelected ? 'var(--accent)' : 'transparent',
                        color: 'var(--page)',
                      }}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mb-6">
            <textarea
              rows={isOpenQuestion ? 5 : 2}
              value={detailText}
              onChange={(e) => setDetailText(e.target.value)}
              placeholder={
                isOpenQuestion
                  ? 'Écris avec tes mots, comme si tu me parlais…'
                  : 'Tu veux préciser ou ajouter autre chose ? (facultatif)'
              }
              className="w-full bg-[var(--page)] border border-[var(--ink-35)] p-4 outline-none focus:border-[var(--ink)] transition-colors resize-y text-[15px]"
            />
          </div>

          <button
            type="button"
            disabled={!canContinue}
            onClick={handleNextStep}
            className="w-full h-14 bg-[var(--ink)] text-[var(--page)] uppercase tracking-[0.12em] font-medium text-base flex items-center justify-center gap-2.5 disabled:opacity-35 disabled:cursor-default hover:bg-[var(--accent)] transition-colors"
          >
            <span>{step < 8 ? 'Continuer' : 'Découvrir mon diagnostic'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STAGE 2: PERSONALIZED RESULT & CHECKOUT */}
      {stage === 'result' && activeState && day1Model && (
        <div className="max-w-[920px] mx-auto space-y-8">
          <div>
            <p className="uppercase tracking-[0.12em] text-[var(--accent)] font-medium text-[11px] mb-2">
              Ton diagnostic personnalisé
            </p>
            <h1
              className="font-display uppercase text-[var(--ink)]"
              style={{
                fontSize: isSmallScreen ? '32px' : '44px',
                lineHeight: 1.02,
                textWrap: 'balance',
              }}
            >
              {activeState.name !== 'toi'
                ? `${activeState.name.charAt(0).toUpperCase() + activeState.name.slice(1)}, voilà ce que je comprends de toi.`
                : 'Voilà ce que je comprends de toi.'}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 border border-[var(--ink-15)] bg-[var(--page)] p-7 space-y-4 text-[15px] leading-relaxed font-light">
              <h2 className="font-display uppercase text-xl tracking-wide mb-2">
                Ce que je comprends de toi
              </h2>
              <p>
                Tu me dis que ça dure depuis{' '}
                <strong className="font-medium">
                  {dur(activeState.A[1]?.c?.[0] || 'quelque temps')}
                </strong>{' '}
                : « {nop(T[activeState.k].l)} ». {T[activeState.k].d}
                {activeState.A[0]?.d
                  ? ` Tu l’as précisé toi-même : « ${activeState.A[0].d} ».`
                  : ''}
              </p>
              <p>
                Dans ton cas : {ql(activeState.A[2]?.c || [])}.
                {activeState.A[2]?.d ? ` Tu as ajouté : « ${activeState.A[2].d} ».` : ''}
              </p>
              <p>
                Juste avant de t’arrêter, tu te dis ou tu fais :{' '}
                {ql(activeState.A[4]?.c || [])}. Tu as déjà essayé :{' '}
                {lj(activeState.A[3]?.c || [])}. Si ça n’a pas fonctionné, ce n’est pas
                un manque de volonté : rien de tout ça ne visait ce moment précis.
              </p>
              <p>
                Aujourd’hui, ça t’enlève surtout :{' '}
                <strong className="font-medium">
                  {lj(activeState.A[5]?.c || [])}
                </strong>
                .{activeState.A[5]?.d ? ` Tu as ajouté : « ${activeState.A[5].d} ».` : ''}
              </p>
              {activeState.A[7]?.d && (
                <p>
                  Tu m’as raconté : « {activeState.A[7].d} ». C’est exactement le genre de
                  moment sur lequel on va travailler.
                </p>
              )}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[var(--sand)] p-6 border border-[var(--ink-15)] border-l-2 border-l-[var(--accent)]">
                <p className="uppercase tracking-[0.12em] text-[11px] text-[var(--accent)] font-medium mb-2">
                  Dans 30 jours
                </p>
                <p className="text-lg leading-snug text-[var(--ink)] font-normal">
                  « {activeState.A[8]?.d || 'J’ai changé mon quotidien.'} »
                </p>
              </div>

              <div className="border border-[var(--ink-15)] bg-[var(--page)] p-6 space-y-2.5 text-sm leading-relaxed font-light">
                <h3 className="font-display uppercase text-lg">
                  Pourquoi ce programme est adapté à toi
                </h3>
                <ul className="space-y-1.5 text-[var(--ink-60)]">
                  <li>· Tu te reconnais dans « {nop(T[activeState.k].l)} »</li>
                  <li>· Il part de ton déclencheur : {ql(activeState.A[4]?.c || [])}</li>
                  <li>
                    · Il s’adapte à ton temps :{' '}
                    {(activeState.A[6]?.c?.[0] || '10 à 15 minutes').toLowerCase()} par jour
                  </li>
                  <li>· Il avance pas à pas, avec des exercices concrets chaque jour</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full Day 1 Card */}
          <div className="pt-4">
            <h3 className="font-display uppercase text-2xl mb-4">
              Jour 1 · {day1Model.title}
            </h3>
            <div className="border border-[var(--ink-15)] bg-[var(--page)] p-7 grid grid-cols-1 md:grid-cols-2 gap-8 font-light">
              <div className="space-y-4 text-[15px] leading-relaxed">
                <div>
                  <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                    Objectif du jour
                  </h4>
                  <p>{day1Model.objectif}</p>
                </div>
                <div>
                  <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                    {day1Model.regardLabel}
                  </h4>
                  <p className="text-[var(--ink-60)]">{day1Model.regardText}</p>
                </div>
                <div>
                  <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                    Un exemple
                  </h4>
                  <p className="text-[var(--ink-60)]">{day1Model.exemple}</p>
                </div>
              </div>

              <div className="space-y-4 text-[15px] leading-relaxed">
                <div>
                  <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-2 font-medium">
                    Ta mission ({day1Model.durationLabel})
                  </h4>
                  <ol className="space-y-2 list-decimal pl-5">
                    {day1Model.steps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                    Si c’est difficile
                  </h4>
                  <p className="text-[var(--ink-60)]">{day1Model.hardText}</p>
                </div>
                <div>
                  <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                    Question du soir
                  </h4>
                  <p className="font-normal">{day1Model.eveningQuestion}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Jour 2 Cut-off Teaser */}
          <div className="cut-fade pt-2">
            <h3 className="font-display uppercase text-2xl mb-2">
              Jour 2 · Le moment où tu t’arrêtes
            </h3>
            <p className="text-[15px] leading-relaxed text-[var(--ink-60)] font-light">
              Hier, tu as fait ton premier pas. Aujourd’hui, on s’attaque à ce que tu m’as
              décrit : {ql(activeState.A[4]?.c || [])}. C’est là que tout se joue. La
              plupart des femmes essaient de se motiver plus fort. Toi, tu vas faire
              l’inverse : préparer ce moment à l’avance, en gardant en tête ce qu’il
              t’enlève : <strong className="font-medium">{lj(activeState.A[5]?.c || [])}</strong>.
              Voici la méthode en 3 étapes, avec ton exemple à toi…
            </p>
          </div>

          {/* 30 € Checkout Box — Strictly at the peak Aha! Moment */}
          <div className="bg-[var(--sand)] border-2 border-[var(--accent)] p-8 md:p-10 max-w-[640px] mx-auto text-center shadow-[0_14px_40px_rgba(42,29,36,0.10)]">
            <p className="uppercase tracking-[0.16em] text-[11px] text-[var(--accent)] font-medium mb-2">
              Ton programme complet · 30 jours sur mesure
            </p>
            <h2 className="font-display uppercase text-3xl mb-3 text-[var(--ink)]">
              Tu as déjà fait le premier pas.
            </h2>
            <p className="text-[15px] leading-relaxed mb-2 font-light">
              Et si on te demandait <strong className="font-medium">1 € par jour</strong>,
              pendant 30 jours, pour avancer enfin sur ce qui te pèse depuis{' '}
              {dur(activeState.A[1]?.c?.[0] || 'quelque temps')} ? Tu dirais oui ?
            </p>
            <p className="text-sm text-[var(--ink-60)] mb-6">
              Ce que tu reçois vaut bien plus que ça :
            </p>

            <ul className="text-left space-y-2.5 max-w-md mx-auto mb-8 text-sm font-light">
              {[
                'Tes 30 jours écrits à partir de tes réponses',
                `Une mission par jour, adaptée à tes ${(activeState.A[6]?.c?.[0] || '10 à 15 minutes').toLowerCase()}`,
                'Des exercices concrets, des exemples et une question du soir chaque jour',
                'Un bilan chaque semaine',
                'Les conseils de personnes passées par là',
                'À toi pour toujours, accès immédiat',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[var(--page)]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="font-display text-5xl leading-none mb-1 text-[var(--accent)]">30 €</div>
            <p className="text-xs text-[var(--ink-60)] mb-6">
              Paiement unique, sans abonnement · Paiement sécurisé Stripe
            </p>

            <a
              href={PAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-14 bg-[var(--ink)] hover:bg-[var(--accent)] text-[var(--page)] uppercase tracking-[0.12em] font-medium text-base flex items-center justify-center transition-colors"
            >
              Débloquer la suite de mon programme →
            </a>

            <div className="mt-5 pt-4 border-t border-[var(--ink-15)] flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--ink-60)]">
              <button
                type="button"
                onClick={() => {
                  window.location.hash = '#acces';
                  onChangeStage('access');
                }}
                className="underline hover:text-[var(--accent)] transition-colors"
              >
                Déjà débloqué ? Ouvrir mes 30 jours
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: 30-DAY UNLOCKED PROGRAM (#acces) */}
      {stage === 'access' && !activeState && (
        <div className="max-w-[620px] mx-auto border border-[var(--ink-15)] bg-[var(--page)] p-8 space-y-5">
          <h2 className="font-display uppercase text-3xl">
            Ton programme est personnalisé
          </h2>
          <p className="text-[var(--ink-60)] leading-relaxed font-light">
            Pour ouvrir ton programme sur cet appareil, réponds d’abord aux questions :
            ça prend environ 5 minutes.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onChangeStage('quiz')}
              className="bg-[var(--ink)] text-[var(--page)] uppercase tracking-[0.12em] font-medium px-6 h-12 hover:opacity-90 transition-opacity"
            >
              Répondre aux questions
            </button>
            <button
              type="button"
              onClick={onLoadSample}
              className="border border-[var(--ink-35)] uppercase tracking-[0.1em] px-5 h-12 text-xs hover:border-[var(--ink)] transition-colors"
            >
              Charger un exemple complet
            </button>
          </div>
        </div>
      )}

      {stage === 'access' && activeState && (
        <div className="max-w-[960px] mx-auto space-y-7">
          <div>
            <h1
              className="font-display uppercase text-[var(--ink)]"
              style={{ fontSize: isSmallScreen ? '32px' : '44px', lineHeight: 1.02 }}
            >
              Merci{activeState.name && activeState.name !== 'toi' ? ` ${activeState.name}` : ''}.
              Ton programme est prêt.
            </h1>
            <p className="text-[var(--ink-60)] mt-2 text-[15px] font-light">
              Ton paiement est confirmé et ton accès est immédiat. Il est à toi pour toujours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 border border-[var(--ink-15)] bg-[var(--page)] p-6 space-y-2.5 text-sm leading-relaxed font-light">
              <h3 className="font-display uppercase text-lg mb-1">Comment ça marche</h3>
              <p className="text-[var(--ink-60)]">
                · <strong className="font-medium text-[var(--ink)]">Une mission par jour</strong> :
                chaque nouveau jour s’ouvre à minuit, pour avancer à ton rythme sans te disperser.
              </p>
              <p className="text-[var(--ink-60)]">
                · <strong className="font-medium text-[var(--ink)]">Un bilan chaque semaine</strong> :
                ce qui a marché, ce qui a été dur, ta priorité suivante.
              </p>
              <p className="text-[var(--ink-60)]">
                · <strong className="font-medium text-[var(--ink)]">Si tu rates un jour</strong> :
                tu reprends le lendemain. La constance compte plus que la perfection.
              </p>
            </div>

            <div className="md:col-span-5 bg-[var(--sand)] border border-[var(--ink-15)] p-6 flex flex-col justify-between">
              {unlockedCount < 30 ? (
                <div>
                  <p className="uppercase tracking-[0.12em] text-[11px] text-[var(--ink-60)] mb-1">
                    Prochain jour · Jour {unlockedCount + 1}
                  </p>
                  <div className="font-display text-4xl leading-none tracking-wide my-2">
                    {countdown}
                  </div>
                  <p className="text-xs text-[var(--ink-60)]">
                    Le jour {unlockedCount + 1} s’ouvre à minuit.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="uppercase tracking-[0.12em] text-[11px] text-[var(--ink-60)] mb-1">
                    Parcours complet
                  </p>
                  <p className="text-lg">Les 30 jours sont ouverts.</p>
                </div>
              )}
              <p className="text-xs text-[var(--ink-60)] mt-4 pt-3 border-t border-[var(--ink-15)]">
                S1 : Comprendre · S2 : Habitudes · S3 : Moments difficiles · S4 : Ancrer
              </p>
            </div>
          </div>

          <div className="border border-[var(--ink-15)] bg-[var(--page)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display uppercase text-lg">Tes 30 jours</h3>
              <span className="text-xs text-[var(--ink-60)]">
                Jour {selectedDay} / 30 sélectionné
              </span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-2">
              {Array.from({ length: 30 }, (_, idx) => {
                const d = idx + 1;
                const isSelected = selectedDay === d;
                const isLocked = d > unlockedCount;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDay(d)}
                    className="h-10 text-xs border flex items-center justify-center transition-colors font-medium"
                    style={{
                      borderColor: isSelected ? 'var(--accent)' : 'var(--ink-15)',
                      background: isSelected ? 'var(--accent)' : 'var(--page)',
                      color: isSelected ? 'var(--page)' : 'var(--ink)',
                      opacity: isLocked && !isSelected ? 0.45 : 1,
                    }}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDay > unlockedCount ? (
            <div className="border border-[var(--ink-15)] bg-[var(--page)] p-8 text-center space-y-2">
              <Lock className="w-5 h-5 mx-auto text-[var(--ink-60)] mb-2" />
              <h3 className="font-display uppercase text-2xl">Jour {selectedDay}</h3>
              <p className="text-[var(--ink-60)] text-sm max-w-md mx-auto font-light">
                Ce jour s’ouvre{' '}
                {selectedDay - unlockedCount === 1
                  ? 'demain à minuit'
                  : `dans ${selectedDay - unlockedCount} jours`}
                . Un jour à la fois : c’est comme ça qu’on avance durablement.
              </p>
            </div>
          ) : activeDayModel ? (
            <div>
              <h3 className="font-display uppercase text-2xl mb-4">
                Jour {activeDayModel.day} · {activeDayModel.title}
              </h3>
              <div className="border border-[var(--ink-15)] bg-[var(--page)] p-7 grid grid-cols-1 md:grid-cols-2 gap-8 font-light">
                <div className="space-y-4 text-[15px] leading-relaxed">
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                      Objectif du jour
                    </h4>
                    <p>{activeDayModel.objectif}</p>
                  </div>
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                      {activeDayModel.regardLabel}
                    </h4>
                    <p className="text-[var(--ink-60)]">{activeDayModel.regardText}</p>
                    {activeDayModel.apNote && (
                      <p className="mt-2.5 text-[var(--ink)] bg-[var(--sand)] p-3 border border-[var(--ink-15)] text-sm">
                        {activeDayModel.apNote}
                      </p>
                    )}
                  </div>
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                      Un exemple
                    </h4>
                    <p className="text-[var(--ink-60)]">{activeDayModel.exemple}</p>
                  </div>
                </div>

                <div className="space-y-4 text-[15px] leading-relaxed">
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-2 font-medium">
                      Ta mission ({activeDayModel.durationLabel})
                    </h4>
                    <ol className="space-y-2 list-decimal pl-5">
                      {activeDayModel.steps.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                      Si c’est difficile
                    </h4>
                    <p className="text-[var(--ink-60)]">{activeDayModel.hardText}</p>
                  </div>
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                      Ce que tu y gagnes
                    </h4>
                    <p className="text-[var(--ink-60)]">{activeDayModel.gainsText}</p>
                  </div>
                  <div>
                    <h4 className="uppercase tracking-[0.1em] text-[11px] text-[var(--ink-60)] mb-1 font-medium">
                      Question du soir
                    </h4>
                    <p className="font-normal">{activeDayModel.eveningQuestion}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
