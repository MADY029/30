export type ThemeKey = 'k1' | 'k8' | 'k2' | 'k3' | 'k4' | 'k5' | 'k6' | 'k7';

export interface ThemeDef {
  key: ThemeKey;
  index: number;
  code: string;
  galleryTitle: string;
  l: string;
  q: string;
  o: string[];
  d: string;
  m: string;
  why: string;
  ex: string;
  st: string[];
}

export interface DayPlate {
  day: number;
  numberLabel: string;
  weekLabel: string;
  title: string;
  summary: string;
  hook: string;
  subhook: string;
}

export interface QuizAnswer {
  c: string[];
  d: string;
}

export interface SavedProgramState {
  A: QuizAnswer[];
  k: ThemeKey;
  name: string;
}

export const PN = '150+';
export const PT = 'femmes ont déjà testé le programme';
export const PAY_URL = 'https://buy.stripe.com/5kQ5kCfzfahK1zx9YkdnW01';

export const THEME_ORDER: ThemeKey[] = ['k1', 'k8', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'];

export const T: Record<ThemeKey, ThemeDef> = {
  k1: {
    key: 'k1',
    index: 0,
    code: 'THÈME 01',
    galleryTitle: 'Tout commencer, rien finir',
    l: 'Je commence tout, je ne termine rien.',
    q: 'Qu’est-ce qui se passe en général au milieu d’un projet ?',
    o: [
      'Je perds l’intérêt',
      'Je me dis que ce n’est pas assez bien',
      'Une autre idée m’attire',
      'Je n’ai plus le temps ni l’énergie',
    ],
    d: 'Tu n’es pas paresseuse : tu as de l’élan au départ, mais personne ne t’a appris à tenir le milieu.',
    m: 'Choisir UNE chose à finir',
    why: 'Ton cerveau lâche quand il voit trop de choses ouvertes. En n’en gardant qu’une, tu retires la pression du choix et tu finis plus facilement.',
    ex: 'Imagine une femme avec 6 projets commencés. Elle n’en garde qu’un, le plus petit, et ose enfin dire « terminé ».',
    st: [
      'Écris toutes les choses que tu as commencées, sans te juger.',
      'Entoure celle qui te rendrait la plus fière si elle était finie.',
      'Écris la plus petite étape possible et fais-la aujourd’hui.',
    ],
  },
  k8: {
    key: 'k8',
    index: 1,
    code: 'THÈME 02',
    galleryTitle: 'Conseiller sans avancer',
    l: 'Je sais conseiller les autres, mais je n’arrive pas à avancer moi-même, alors que mes conseils sont bons.',
    q: 'Qu’est-ce qui change quand c’est pour toi ?',
    o: [
      'Je doute de ce que je sais pourtant',
      'Je me donne moins d’importance qu’aux autres',
      'Je trouve toujours une excuse',
      'Je vois la solution mais je ne passe pas à l’acte',
    ],
    d: 'Tu as déjà la lucidité. Ce qui manque, c’est de t’accorder la même place qu’à celles que tu aides.',
    m: 'T’appliquer ton propre conseil',
    why: 'Quand tu conseilles, tu te mets à distance et tu vois clair. On utilise cette force : tu écris le conseil que tu donnerais à une amie dans ta situation.',
    ex: 'Imagine qu’une amie te dise exactement ce que tu vis. Tu lui répondrais sûrement : « commence par une toute petite étape ». Voilà ton conseil.',
    st: [
      'Écris ta situation comme si c’était celle d’une amie.',
      'Écris le conseil que tu lui donnerais.',
      'Applique la première partie aujourd’hui, en version courte.',
    ],
  },
  k2: {
    key: 'k2',
    index: 2,
    code: 'THÈME 03',
    galleryTitle: 'Quotidien méconnaissable',
    l: 'Je ne reconnais plus mon quotidien.',
    q: 'Qu’est-ce qui a changé ?',
    o: [
      'Mon travail ou mes études',
      'Une relation ou une séparation',
      'Mon énergie ou ma santé',
      'Rien de précis, ça s’est fait doucement',
    ],
    d: 'Quand le quotidien ne te ressemble plus, on se sent perdue sans savoir par où reprendre.',
    m: 'Comparer ta journée réelle à ta journée idéale',
    why: 'Voir l’écart noir sur blanc le rend petit et concret. Un seul écart réduit change déjà l’ambiance de toute la journée.',
    ex: 'Imagine que tu écris « j’aimerais marcher le matin » alors que tu te lèves directement sur ton téléphone. L’écart est là, et il est réparable.',
    st: [
      'Écris ta journée idéale en 5 lignes.',
      'Écris ta journée réelle en 5 lignes.',
      'Entoure un seul écart à réduire cette semaine.',
    ],
  },
  k3: {
    key: 'k3',
    index: 3,
    code: 'THÈME 04',
    galleryTitle: 'Doute constant',
    l: 'Je doute constamment de moi.',
    q: 'Quand est-ce que tu doutes le plus de toi ?',
    o: [
      'Au moment de prendre une décision',
      'Face au regard des autres',
      'Quand je me compare sur les réseaux',
      'Quand je repense à mes erreurs',
    ],
    d: 'La confiance ne revient pas avec une grande phrase, elle revient avec des preuves que tu t’apportes toi-même.',
    m: 'Rassembler tes preuves',
    why: 'Quand on doute, on oublie tout ce qu’on a déjà réussi. Les écrire te les rend visibles quand le doute revient.',
    ex: 'Imagine que tu notes « j’ai géré seule un déménagement » et « j’ai osé dire non à mon chef ». Lues à la suite, elles racontent quelqu’un de capable.',
    st: [
      'Note 3 choses que tu as faites cette semaine.',
      'Note 2 choses que tu aurais crues impossibles il y a un an.',
      'Relis tout à voix haute, une fois.',
    ],
  },
  k4: {
    key: 'k4',
    index: 4,
    code: 'THÈME 05',
    galleryTitle: 'Journées débordées',
    l: 'Je suis débordée et je ne maîtrise plus mes journées.',
    q: 'Qu’est-ce qui te déborde le plus ?',
    o: [
      'Trop de choses à faire à la fois',
      'Les imprévus qui cassent mon plan',
      'Je n’arrive pas à dire non',
      'Je ne sais pas par quoi commencer',
    ],
    d: 'Être débordée n’est pas un manque de volonté : tout est au même niveau d’importance dans ta tête.',
    m: 'Vider ta tête et garder 3 priorités',
    why: 'Une liste mentale de 40 choses épuise avant même de commencer. La poser sur papier te rend de l’air, et 3 priorités rendent la journée jouable.',
    ex: 'Imagine une liste de 25 choses. Tu en barres 18 qui peuvent attendre, il en reste 7, et tu en choisis 3 pour cette semaine.',
    st: [
      'Écris tout ce qui t’occupe, sans trier.',
      'Barre ce qui n’est pas pour cette semaine.',
      'Garde 3 priorités maximum et entoure-les.',
    ],
  },
  k5: {
    key: 'k5',
    index: 5,
    code: 'THÈME 06',
    galleryTitle: 'Heures sur le téléphone',
    l: 'Je perds des heures sur mon téléphone.',
    q: 'Quand est-ce que tu prends ton téléphone sans l’avoir vraiment voulu ?',
    o: [
      'Quand je m’ennuie',
      'Pour fuir un stress ou une pensée',
      'Par réflexe, dès que j’ai une minute',
      'Le soir, au lieu de dormir',
    ],
    d: 'Ce n’est pas un manque de discipline : le téléphone comble souvent un vide ou un stress.',
    m: 'Une heure sans téléphone',
    why: 'En t’éloignant de l’objet, tu vois ce que tu cherches vraiment à fuir ou à combler. C’est la clé pour le remplacer.',
    ex: 'Imagine que tu poses ton téléphone dans la cuisine et que l’agacement monte au bout de 10 minutes. Cette sensation, c’est exactement ce qu’on va apprendre à traverser.',
    st: [
      'Pose ton téléphone dans une autre pièce pendant 1 heure.',
      'Note ce que tu ressens pendant les 10 premières minutes.',
      'Note ce que tu as fait à la place.',
    ],
  },
  k6: {
    key: 'k6',
    index: 6,
    code: 'THÈME 07',
    galleryTitle: 'Passer à autre chose',
    l: 'Je n’arrive pas à passer à autre chose.',
    q: 'Qu’est-ce qui te retient le plus de passer à autre chose ?',
    o: [
      'Une personne',
      'Une situation du passé',
      'Une décision que je regrette',
      'Je ne sais pas, c’est flou',
    ],
    d: 'Ce qu’on n’a pas pu dire ou finir reste en nous. Passer à autre chose ne se force pas, ça se prépare.',
    m: 'Dire ce qui n’a pas été dit',
    why: 'Mettre des mots sur ce qu’on garde enlève du poids, même quand personne ne les lit. C’est le premier geste pour tourner la page sans se forcer.',
    ex: 'Imagine que tu écris une lettre que tu n’enverras jamais. En la relisant, une phrase t’étonne : c’est souvent là que se trouve le nœud.',
    st: [
      'Écris sans filtre ce que tu aurais voulu dire ou faire.',
      'Ne l’envoie à personne.',
      'Ferme le carnet et fais quelque chose de doux pour toi.',
    ],
  },
  k7: {
    key: 'k7',
    index: 7,
    code: 'THÈME 08',
    galleryTitle: 'Gérer son argent',
    l: 'Je gagne de l’argent mais je n’arrive pas à le gérer.',
    q: 'Qu’est-ce qui décrit le mieux ta situation avec l’argent ?',
    o: [
      'Il part sans que je sache où',
      'Je n’arrive pas à épargner',
      'Je dépense pour me faire plaisir ou me rassurer',
      'J’évite de regarder mes comptes',
    ],
    d: 'Gagner de l’argent et le maîtriser sont deux compétences différentes. La seconde s’apprend, sans culpabilité.',
    m: 'Regarder où va ton argent',
    why: 'On ne gère pas ce qu’on évite de regarder. Poser les yeux sur tes dépenses, sans te juger, est le premier pas.',
    ex: 'Imagine que tu repères 3 abonnements oubliés et 2 achats impulsifs : d’un coup d’œil, tu vois déjà de quoi souffler le mois prochain.',
    st: [
      'Ouvre ton relevé du mois.',
      'Entoure 3 dépenses que tu ne referais pas.',
      'Note-les, sans te juger.',
    ],
  },
};

export const B_QUESTIONS: Array<{ t: string; h: string; o: string[]; m?: number } | null> = [
  null,
  {
    t: 'Depuis combien de temps tu ressens ça ?',
    h: 'Choisis la réponse la plus proche.',
    o: [
      'Moins d’un mois',
      'Entre 1 et 3 mois',
      'Entre 3 et 6 mois',
      'Entre 6 mois et 1 an',
      'Plus d’un an',
      'Plus de 3 ans',
    ],
  },
  null,
  {
    t: 'Qu’est-ce que tu as déjà essayé pour que ça change ?',
    h: 'Choisis jusqu’à 3 réponses. Si tu n’as rien essayé de concret, choisis la dernière.',
    m: 3,
    o: [
      'Utiliser des applis ou des to-do lists',
      'Se motiver avec des vidéos ou des livres',
      'En parler à quelqu’un',
      'Se forcer, serrer les dents',
      'Rien de vraiment concret',
    ],
  },
  {
    t: 'Juste avant d’abandonner ou de repousser, qu’est-ce que tu te dis ou que tu fais ?',
    h: 'Choisis jusqu’à 3 réponses.',
    m: 3,
    o: [
      'Je me dis que je le ferai demain',
      'Je pense à tout ce qui peut mal tourner',
      'Je me compare aux autres',
      'Je me sens fatiguée avant même de commencer',
      'Je fais autre chose sans m’en rendre compte',
    ],
  },
  {
    t: 'Qu’est-ce que cette situation t’enlève le plus aujourd’hui ?',
    h: 'Choisis jusqu’à 3 réponses.',
    m: 3,
    o: [
      'L’énergie',
      'La confiance en soi',
      'Les relations',
      'Le temps',
      'L’argent',
      'La paix intérieure',
    ],
  },
  {
    t: 'Chaque jour, combien de temps peux-tu consacrer à ton programme ?',
    h: 'Chaque jour, tu auras une mission concrète. Choisis un temps que tu pourras vraiment consacrer chaque jour, même les jours chargés : mieux vaut peu, mais chaque jour.',
    o: ['5 minutes', '10 à 15 minutes', '20 à 30 minutes', 'Plus de 30 minutes'],
  },
  {
    t: 'Raconte-moi un moment récent où tu as voulu avancer et où ça n’a pas marché. Que s’est-il passé ?',
    h: 'Écris librement, avec tes mots. Plus tu es précise, plus ton programme te ressemblera.',
    o: [],
  },
  {
    t: 'Dans 30 jours, qu’est-ce que tu voudrais pouvoir dire que tu ne peux pas dire aujourd’hui ?',
    h: 'Écris librement. Une phrase suffit.',
    o: [],
  },
];

export const AP: Record<ThemeKey, [string, string, string]> = {
  k1: [
    'Pour toi, c’est souvent au milieu d’un projet qu’arrive la pensée « ça ne vaut plus la peine ». C’est elle qu’on repère.',
    'Exemple : « Si j’ai envie d’ouvrir un nouveau projet, alors j’écris d’abord une ligne sur celui qui est déjà en cours. »',
    'Quand tu as lâché un projet, ce n’est pas un défaut de caractère. On prépare la reprise du plus petit morceau.',
  ],
  k8: [
    'Pour toi, la pensée qui arrive est souvent « mes conseils valent pour les autres, pas pour moi ». On la repère.',
    'Exemple : « Si je me surprends à donner un conseil, alors je me le dis aussi à moi, en une phrase. »',
    'Quand tu glisses, demande-toi ce que tu dirais à une amie. Cette voix, tu l’as déjà : utilise-la sur toi.',
  ],
  k2: [
    'Pour toi, la pensée est souvent « ce n’est plus ma vie comme avant ». On repère à quel moment elle arrive.',
    'Exemple : « Si je me réveille sans envie, alors je fais une seule chose qui me ressemble pendant 2 minutes. »',
    'Quand ton quotidien te paraît étranger, reviens à un petit rituel qui reste le tien, même une minute.',
  ],
  k3: [
    'Pour toi, c’est la pensée « je ne suis pas à la hauteur ». On l’écrit mot pour mot, pour voir si c’est un fait ou une impression.',
    'Exemple : « Si je doute de moi, alors je relis une de mes preuves de la semaine dernière. »',
    'Un jour raté ne prouve rien sur ta valeur. Tu l’ajoutes à tes preuves : tu as continué.',
  ],
  k4: [
    'Pour toi, c’est la pensée « je n’ai pas le temps » ou « tout est urgent ». On repère ce qui la déclenche.',
    'Exemple : « Si une nouvelle demande arrive, alors je la note et je décide le soir si elle entre dans mes 3 priorités. »',
    'Quand ta journée déborde, ta mission passe à 1 minute. Tu ne la supprimes pas, tu la réduis.',
  ],
  k5: [
    'Pour toi, le geste arrive avant la pensée : la main attrape le téléphone. On repère ce qu’il y avait juste avant.',
    'Exemple : « Si j’ai envie de regarder mon téléphone, alors je repose le téléphone face cachée et je compte jusqu’à 10. »',
    'Si tu repars dans le défilement, ne te punis pas : note le moment où tu l’as remarqué, et repose le téléphone.',
  ],
  k6: [
    'Pour toi, ce sont des pensées qui reviennent en boucle. On repère à quel moment elles s’invitent.',
    'Exemple : « Si cette pensée revient, alors je me dis “je la vois” et je fais une activité de 5 minutes. »',
    'Les retours d’émotion sont normaux. Si la douleur reste très forte, parles-en à une personne de confiance.',
  ],
  k7: [
    'Pour toi, c’est souvent la pensée « je regarderai plus tard » devant tes comptes. On repère à quel moment tu détournes les yeux.',
    'Exemple : « Si je reçois de l’argent, alors je mets tout de suite une petite somme de côté. »',
    'Un achat impulsif ne ruine pas ta semaine. Note-le, sans te juger, et reprends tes règles. Ce sont des repères généraux, pas un conseil financier personnalisé.',
  ],
};

export const HARD: Record<string, string> = {
  valeurs:
    'Si rien ne te vient, pense à un moment où tu t’es sentie fière : qu’est-ce qui comptait pour toi ?',
  'premier pas': 'Si c’est trop, réduis à 5 minutes. L’important est de commencer.',
  psychologie:
    'Si tu n’arrives pas à mettre des mots, écris seulement la première phrase qui te vient, même maladroite.',
  'coach de vie':
    'Si c’est trop, réduis à 1 minute. Un petit geste fait vaut mieux qu’un grand geste repoussé.',
  'coach mental': 'Si les mots ne viennent pas, écris une seule phrase, même imparfaite.',
  résilience:
    'Si tu as envie d’abandonner, fais seulement la version d’1 minute et reprends demain.',
  bilan:
    'Si tu as l’impression de n’avoir rien fait, note un seul geste, même minuscule.',
  habitudes:
    'Si ton matin est chargé, fais le rituel en 2 minutes, ou fais-le le soir.',
  organisation:
    'Si c’est le chaos, ne traite qu’un seul endroit, le plus petit.',
  relations:
    'Si tu n’oses pas, écris le message sans l’envoyer, et envoie-le demain.',
  discipline:
    'Si tu rates la mission, fais-la en 1 minute avant la fin de la journée.',
  identité:
    'Si les phrases te semblent fausses, écris « je deviens une femme qui… ».',
  système: 'Si tu hésites, choisis le geste le plus facile et garde-le.',
  'bien-être':
    'Si tu n’y arrives pas ce soir, écris une seule chose qui s’est bien passée.',
  planification:
    'Si c’est flou, note seulement la première action de la semaine.',
  écriture: 'Si tu bloques, commence par « Chère moi, aujourd’hui… » et laisse venir.',
  transmission:
    'Si tu hésites, écris une seule phrase qui t’aurait aidée au jour 1.',
};

export const QQ: Record<string, string> = {
  valeurs:
    'Qu’est-ce qui compte vraiment pour moi dans ce que j’ai fait aujourd’hui ?',
  'premier pas': 'Qu’est-ce que je remarque en faisant ce premier pas ?',
  psychologie: 'Qu’est-ce que j’ai remarqué sur moi aujourd’hui ?',
  'coach de vie':
    'Quel petit pas ai-je fait aujourd’hui, et comment me suis-je sentie après ?',
  'coach mental': 'Qu’est-ce qui compte vraiment pour moi dans tout ça ?',
  résilience: 'Que dirais-je à une amie qui vivrait ma journée ?',
  bilan: 'Qu’est-ce que je veux garder, et qu’est-ce que je veux changer ?',
  habitudes: 'À quel moment ce geste a-t-il été le plus facile ?',
  organisation: 'Qu’est-ce qui m’a le plus aidée à commencer aujourd’hui ?',
  relations: 'Qui m’a fait du bien cette semaine, et pourquoi ?',
  discipline: 'Qu’est-ce que j’ai fait malgré le manque d’envie ?',
  identité: 'Quelle preuve ai-je aujourd’hui que je deviens cette personne ?',
  système: 'Quel geste puis-je toujours faire, même les mauvais jours ?',
  'bien-être': 'Qu’est-ce qui m’a fait du bien aujourd’hui ?',
  planification: 'Quelle est la prochaine étape, et quand vais-je la faire ?',
  écriture: 'Qu’est-ce que je veux me rappeler plus tard ?',
  transmission: 'Qu’est-ce que j’aimerais dire à celle qui commence ?',
};

export const OX: Record<number, [string, string]> = {
  2: [
    'Repérer le moment exact où ton blocage se déclenche, sans chercher à le changer.',
    'Imagine qu’elle note : « j’ouvre mon dossier, je pense “pas maintenant”, je vais sur mon téléphone ». En trois lignes, elle voit son schéma.',
  ],
  3: [
    'Clarifier ce qui compte vraiment pour toi, pour que chaque mission ait un sens.',
    'Imagine qu’elle choisisse « liberté », « fierté » et « calme ». Quand l’envie manque, elle se demande : laquelle de ces trois valeurs ma mission sert-elle ?',
  ],
  4: [
    'Écrire une règle « si… alors… » prête à servir à ton moment de blocage.',
    'Imagine : « si je pose mon sac en rentrant, alors je fais 2 minutes de ma mission ». Le geste devient un automatisme.',
  ],
  5: [
    'Donner une direction claire à ces 30 jours, avec ta phrase de départ.',
    'Imagine qu’elle écrive : « je veux me sentir fière de moi le soir ». Elle sait alors pourquoi elle fait sa mission.',
  ],
  6: [
    'Préparer à l’avance ta réponse à un jour raté.',
    'Imagine qu’elle rate deux jours. Grâce à sa version d’1 minute, elle reprend le troisième jour sans se juger.',
  ],
  7: [
    'Faire le point sur la semaine pour décider quoi garder.',
    'Imagine qu’elle remarque qu’elle réussit mieux le matin. Elle déplace sa mission à ce moment-là.',
  ],
  8: [
    'Accrocher ta mission à un moment fixe de ta journée, pour qu’elle devienne un réflexe.',
    'Imagine : « après avoir bu mon café, j’ouvre mon carnet et j’écris une ligne ». Au bout de quelques semaines, le café déclenche le geste.',
  ],
  9: [
    'Réduire les frictions de ton environnement pour que commencer soit plus facile.',
    'Imagine qu’elle prépare son carnet la veille, ouvert sur la table. Le lendemain, il n’y a plus qu’à commencer.',
  ],
  10: [
    'Faire un pas si petit qu’il est impossible de le rater.',
    'Imagine qu’elle lance un minuteur de 2 minutes. À la sonnerie, elle a envie de continuer encore un peu.',
  ],
  11: [
    'Constituer un dossier de preuves que tu es capable d’avancer.',
    'Imagine qu’elle relise sa liste après une journée difficile : sept moments où elle a continué malgré tout. Le doute pèse moins lourd.',
  ],
  12: [
    'Voir noir sur blanc où part ton temps réel, sans te juger.',
    'Imagine qu’elle note chaque heure pendant une journée. Elle découvre 1 h 40 de défilement qu’elle croyait ne pas avoir.',
  ],
  13: [
    'Partager ton engagement avec une personne de confiance.',
    'Imagine qu’elle écrive à une amie : « je fais un programme de 30 jours, peux-tu me demander où j’en suis dans une semaine ? »',
  ],
  14: [
    'Faire le bilan de la semaine 2 et ajuster ton rituel.',
    'Imagine qu’elle voit que sa mission du soir est plus facile que celle du matin. Elle la déplace et la fait sans effort.',
  ],
  15: [
    'Repérer et reformuler les pensées qui te bloquent.',
    'Imagine « je n’y arriverai jamais » devenue « je n’y suis pas encore arrivée, et j’avance un peu chaque jour ».',
  ],
  16: [
    'Refuser ou reporter une chose pour libérer du temps pour toi.',
    'Imagine qu’elle réponde : « je ne peux pas cette semaine, mais regardons le mois prochain ». Elle garde sa soirée.',
  ],
  17: [
    'Séparer ta valeur de ce que tu produis.',
    'Imagine qu’elle liste : « je suis fiable, drôle, attentive ». Aucune de ces qualités ne dépend de sa liste de tâches.',
  ],
  18: [
    'Passer un jour sans envie avec la version minimale de ta mission.',
    'Imagine qu’elle n’a plus d’énergie. Elle fait 1 minute, coche la case et se dit : « ça compte ».',
  ],
  19: [
    'Préparer ta parade pour l’obstacle que tu connais déjà.',
    'Imagine : « mon obstacle, c’est la fatigue du soir. Si je suis fatiguée, alors je fais la version d’1 minute dans mon canapé ». L’obstacle est déjà prévu.',
  ],
  20: [
    'Aménager ton espace pour qu’il t’aide au lieu de te freiner.',
    'Imagine qu’elle éloigne son téléphone de son bureau et pose son carnet bien en vue. Le choix se fait presque tout seul.',
  ],
  21: [
    'Faire le bilan de la semaine 3 et célébrer ce qui a bougé.',
    'Imagine qu’elle note : « j’ai traversé un jour difficile sans lâcher ». Elle réalise que c’est exactement ce qu’elle voulait.',
  ],
  22: [
    'Relier tes actions à la personne que tu deviens.',
    'Imagine qu’elle écrive : « je suis une femme qui fait ce qu’elle dit ». Chaque mission le confirme un peu.',
  ],
  23: [
    'Construire ta version minimale pour les jours chargés.',
    'Imagine trois gestes de 2 minutes : écrire une ligne, relire sa phrase boussole, préparer son carnet pour demain. Même les mauvais jours, elle fait quelque chose.',
  ],
  24: [
    'Ramener ton attention sur ce qui va bien et te poser un instant.',
    'Imagine qu’elle écrive trois choses chaque soir. Après quelques jours, elle remarque plus facilement ce qui va bien.',
  ],
  25: [
    'Observer les changements dans ton quotidien et ton entourage.',
    'Imagine qu’une amie lui dise : « tu as l’air plus posée ». Elle n’y avait pas pensé.',
  ],
  26: [
    'Te donner une direction pour les 90 prochains jours.',
    'Imagine qu’elle découpe son objectif en trois étapes mensuelles, avec une première action pour lundi.',
  ],
  27: [
    'Reconnaître le chemin fait et t’offrir une récompense simple.',
    'Imagine qu’elle se prépare son thé préféré et lit 10 pages, sans culpabilité, parce qu’elle l’a mérité.',
  ],
  28: [
    'Écrire à la toi de dans 3 mois pour garder ta motivation.',
    'Imagine qu’elle relise sa lettre dans trois mois. Elle retrouve ses mots, sa raison et son envie.',
  ],
  29: [
    'Prévoir comment reprendre si tu glisses.',
    'Imagine qu’elle ait écrit : « si je rate une semaine, je reprends par la version d’1 minute ». Le jour venu, elle n’a rien à décider.',
  ],
  30: [
    'Boucler le programme et transmettre ce qui t’a aidée.',
    'Imagine qu’elle relise sa lettre du jour 28 et écrive deux phrases sincères pour la prochaine femme qui commence.',
  ],
};

export const OBJ: Record<ThemeKey, { o: string; a: string }> = {
  k1: { o: 'ton projet', a: 'avance sur ton projet' },
  k8: { o: 'ton propre conseil', a: 'applique ton conseil' },
  k2: { o: 'ta journée idéale', a: 'fais un geste de ta journée idéale' },
  k3: { o: 'ta confiance en toi', a: 'ajoute une preuve à ta liste' },
  k4: { o: 'tes 3 priorités', a: 'avance sur ta priorité n°1' },
  k5: { o: 'ton temps d’écran', a: 'respecte ta zone sans téléphone' },
  k6: {
    o: 'ce que tu veux laisser derrière toi',
    a: 'fais un geste pour tourner la page',
  },
  k7: { o: 'ton argent', a: 'note tes dépenses du jour' },
};

export const WD: Record<number, [string, string, string, string, string]> = {
  2: [
    'Le moment où tu t’arrêtes',
    'psychologie',
    'Un blocage n’est pas un défaut de caractère : c’est une chaîne en trois maillons. D’abord une situation (tu t’apprêtes à agir), puis une pensée automatique qui surgit en une seconde, puis une réaction (tu repousses, tu fuis, tu fais autre chose). En psychologie cognitivo-comportementale, on ne combat pas la réaction : on remonte la chaîne pour trouver la pensée. Tu m’as dit que juste avant de t’arrêter, tu te dis ou tu fais : {trig}. C’est ton point d’entrée. Aujourd’hui, tu joues l’enquêtrice : tu observes sans juger, comme si tu étudiais quelqu’un d’autre. Une pensée écrite perd déjà de sa force, parce que tu la regardes au lieu d’y obéir.',
    'Repense à un moment récent{inc} et écris la situation en une phrase factuelle : où, quand, qu’allais-tu faire.|Écris la pensée apparue juste après, mot pour mot, même si elle te paraît injuste ou exagérée.|Note l’émotion (peur, lassitude, honte…) et son intensité de 0 à 10.|Écris ce que tu as fait ensuite, puis ce que tu aurais voulu faire à la place.',
    'Tu sais maintenant où se joue ton blocage. C’est la partie la plus utile à connaître avant de changer quoi que ce soit.',
  ],
  3: [
    'Ce qui compte vraiment pour toi',
    'valeurs',
    'On avance plus longtemps pour une raison qui nous touche que pour un objectif de plus. En thérapie d’acceptation et d’engagement, on appelle ça une valeur : une direction qui compte pour toi (la liberté, la fierté, la sérénité, la loyauté, la créativité…), pas un but qu’on coche. Les objectifs s’épuisent, les valeurs orientent. Tu m’as dit que dans 30 jours tu voudrais pouvoir dire : « {wish} ». Derrière cette phrase, il y a une ou plusieurs valeurs. Les nommer te donne un critère simple les jours de doute : cette mission sert-elle ce qui compte pour moi ?',
    'Lis une liste de valeurs (liberté, fierté, sérénité, sécurité, créativité, justesse, autonomie, amour, courage, apprentissage…) et entoure celles qui te touchent.|Garde-en 3 et écris pour chacune une phrase : ce que ça veut dire concrètement pour {o}.|Relie ta phrase « {wish} » à l’une de ces valeurs.|Écris ta phrase boussole : « Je fais cela parce que ce qui compte pour moi, c’est… »',
    'Tu as une boussole. Quand l’envie manque, ce n’est plus ta motivation qui décide : ce sont tes valeurs.',
  ],
  4: [
    'La règle « si… alors… »',
    'coach de vie',
    'La motivation va et vient ; les décisions prises à l’avance restent. Les travaux de Peter Gollwitzer sur les « intentions d’implémentation » montrent qu’une phrase du type « si telle situation arrive, alors je fais telle action » augmente en moyenne les chances de passer à l’acte, parce que la décision est déjà prise quand le moment arrive. Tu m’as dit que tu peux consacrer {tm} par jour, et que ton blocage ressemble à : {trig}. On transforme ça en réponse toute prête. Au lieu de te battre contre ton moment de blocage, tu lui donnes un scénario : quand ce signal arrive, tu fais autre chose, petit et précis.',
    'Écris ton signal de blocage exact, tel que tu l’as repéré au jour 2.|Écris ta phrase : « Si [signal], alors je [action de 2 minutes en lien avec {o}] ».|Choisis une heure fixe pour ta mission du jour et note-la dans ton téléphone.|Fais l’action de 2 minutes dès aujourd’hui, même sans en avoir envie.',
    'Ta décision est prise à l’avance. Tu n’as plus à te convaincre chaque matin.',
  ],
  5: [
    'Ce que ça te coûte, ce que ça te rendra',
    'coach mental',
    'Pour changer, il faut sentir à la fois ce que le statu quo te coûte et ce que le changement t’apporte. En entretien motivationnel, on appelle ça la balance décisionnelle : tant que les deux plateaux restent flous, on reste où on est. Tu m’as dit que ta situation t’enlève surtout : {cost}. Et que tu voudrais pouvoir dire dans 30 jours : « {wish} ». Aujourd’hui, tu mets ces deux réalités noir sur blanc. Ce n’est pas pour te culpabiliser : c’est pour que ton envie de changer devienne concrète, avec des mots à toi.',
    'Écris ce que ça te coûte déjà, concrètement, sur trois plans : ton quotidien, tes relations, ta façon de te voir.|Écris ce que tu gagnerais si {wish}, sur les mêmes trois plans.|Décris en 4 lignes ta vie dans un an sans rien changer, puis en 4 lignes ta vie dans un an avec ces 30 jours derrière toi.|Entoure la phrase qui te touche le plus et recopie-la en haut de ton carnet.',
    'Tu as maintenant une raison qui vient de toi, pas d’une injonction. C’est elle qui te portera les jours difficiles.',
  ],
  6: [
    'Quand ça devient dur',
    'résilience',
    'Un jour, tu rateras une mission. Ce moment est décisif, pas à cause du jour raté, mais de ce que tu t’en dis. Les chercheurs ont décrit l’« effet quoi-qu’il-en-soit » : après un écart, on pense « c’est fichu, autant tout lâcher », et un petit raté devient un abandon. L’auto-compassion, travaillée par Kristin Neff, offre l’alternative : te parler comme à une amie, reconnaître que c’est difficile, puis repartir. Les études suggèrent qu’on reprend plus facilement après un écart quand on se critique moins. Ça demande du temps, de la constance et de la discipline ; un jour raté n’annule pas les autres.',
    'Écris la phrase dure que tu te dirais si tu ratais un jour. Écris-la telle quelle.|Réécris-la comme si tu parlais à une amie que tu aimes.|Prépare ta version d’1 minute de la mission, pour les jours chargés.|Décide à l’avance : « Si je rate un jour, alors je reprends le lendemain, sans rattraper ».',
    'Tu sais déjà comment tu reprendras si tu glisses. L’abandon n’a plus de prise.',
  ],
  7: [
    'Ton bilan de la semaine',
    'bilan',
    'Une semaine, c’est le bon rythme pour regarder le chemin sans te juger. Les psychologues parlent d’autorégulation : observer, ajuster, recommencer. Tu es partie de « {th} », avec comme blocage : {trig}. Le but du bilan n’est pas de noter ta performance, mais de repérer ce qui fonctionne pour toi (le moment de la journée, le type de mission) et ce qui frotte. Un tout petit progrès compte : on avance rarement en ligne droite. Prends dix minutes, avec ton carnet, et réponds honnêtement.',
    'Qu’est-ce qui a marché cette semaine, même un peu ? Cite des faits, pas des impressions.|Qu’est-ce qui a été difficile, et à quel moment de la journée ?|Qu’as-tu appris sur ton blocage ?|Quelle est ta priorité pour la semaine 2, en une phrase ?',
    'Tu ne repars pas de zéro : tu repars de ce que tu as appris sur toi.',
  ],
  8: [
    'Accrocher ta mission à un réflexe',
    'habitudes',
    'Une habitude naît quand un geste est lié à un repère qui existe déjà. B. J. Fogg, chercheur à Stanford, résume la méthode ainsi : « après [habitude existante], je [nouveau petit geste] ». Ton café, ton arrivée à la maison, le moment où tu t’assieds au bureau : autant d’ancres. Une étude souvent citée (Lally, 2009) a observé qu’il faut en moyenne environ deux mois pour qu’un geste devienne automatique, avec de grandes différences d’une personne à l’autre. Ce n’est donc pas un échec si ça te demande du temps : c’est normal. Aujourd’hui, tu choisis ton ancre.',
    'Liste 3 moments fixes de ta journée (café, douche, retour à la maison, coucher…).|Choisis celui où tu es le plus disponible et écris : « Après [moment], je {a} ».|Rends le geste visible : place ton carnet ou un rappel sur l’ancre elle-même.|Teste dès aujourd’hui et note si l’ancre fonctionne.',
    'Ta mission a maintenant une place dans ta journée. Elle n’a plus à lutter pour exister.',
  ],
  9: [
    'Réduire les frictions',
    'organisation',
    'Nous faisons ce qui est facile. Les travaux sur l’« architecture de choix » montrent que de petits obstacles (un objet loin, une étape en plus) pèsent plus qu’on le croit, et que les rendre plus simples change les comportements. En parallèle, une tâche non démarrée occupe l’esprit : des chercheurs ont observé qu’écrire un plan précis pour une tâche réduit les pensées qui tournent en boucle. Tu m’as dit que ça t’enlève : {cost}. Aujourd’hui, tu enlèves des frictions autour de {o} et tu vides ta tête sur papier.',
    'Écris tout ce qui tourne dans ta tête à propos de {o}, sans trier, en 5 minutes.|Repère les 3 petites étapes qui te freinent le plus avant de commencer (chercher un outil, ouvrir un fichier, décider par où commencer).|Pour chacune, enlève la friction : prépare à l’avance, rapproche, simplifie.|Prépare ce soir tout ce qu’il te faut pour demain.',
    'Demain, il n’y aura plus qu’à commencer. Le plus dur est déjà fait.',
  ],
  10: [
    'Le pas minuscule',
    'coach de vie',
    'Le plus dur n’est pas de continuer, mais de commencer. La règle des deux minutes, popularisée par James Clear, consiste à réduire n’importe quel geste à une version de deux minutes. En psychologie, on retrouve l’idée dans l’activation comportementale : l’action précède souvent la motivation, et non l’inverse. Une fois lancée, on continue plus facilement qu’on ne le croit, et même si tu t’arrêtes à 2 minutes, tu as renforcé ton image de personne qui agit. Aujourd’hui, tu appliques cette règle à {o}.',
    'Choisis la version la plus petite possible : 2 minutes.|Lance un minuteur et {a}.|À la sonnerie, tu as le droit de t’arrêter. Si l’envie de continuer vient, continue.|Note combien de temps tu as fait au final et ce que tu as ressenti.',
    'Tu as prouvé que démarrer est possible. Demain, ce sera un peu plus facile.',
  ],
  11: [
    'Ton dossier de preuves',
    'coach mental',
    'Pour passer à l’action, il faut croire qu’on en est capable. Albert Bandura a montré que le sentiment d’efficacité personnelle se construit surtout par des expériences de réussite vécues, même petites. Quand on doute, on retient mieux les échecs que les réussites : il faut donc consigner celles-ci. Tu vas créer un dossier de preuves que tu relis dans les moments de doute. Il ne s’agit pas de grands exploits : finir un dossier, tenir ta parole ou oser dire non comptent autant.',
    'Écris 7 moments de ta vie où tu as réussi quelque chose de difficile pour toi, grand ou petit.|Pour chacun, note ce que tu as fait précisément et la qualité qui s’est exprimée (courage, patience, ténacité…).|Ajoute 2 preuves récentes, tirées de ces 10 derniers jours de programme.|Relis ton dossier à voix haute et choisis la preuve la plus forte.',
    'Quand le doute reviendra, tu auras des faits à lui opposer, pas seulement des mots d’encouragement.',
  ],
  12: [
    'Où part ton temps réel',
    'organisation',
    'Nous surestimons souvent le temps dont nous disposons et sous-estimons ce qui le grignote. Une observation brute, sans jugement, est le premier outil de tout plan, qu’il s’agisse de temps, d’énergie ou d’argent. Tu m’as dit que tu peux consacrer {tm} par jour à ta mission. La question n’est pas « comment en trouver plus », mais « où est-ce que ça part déjà ». Aujourd’hui, tu tiens un petit journal de ta journée, heure par heure. Pas pour te culpabiliser : pour trouver des créneaux réels et des fuites que tu pourras réduire.',
    'Toutes les heures, note en une ligne ce que tu viens de faire et ton niveau d’énergie de 1 à 5.|Ce soir, souligne les moments où tu as perdu du temps sans le vouloir.|Repère 2 créneaux de {tm} réellement libres demain.|Choisis un créneau et fais-en ton rendez-vous avec {o}.',
    'Tu as maintenant un créneau réel, pas un créneau rêvé.',
  ],
  13: [
    'Demander du soutien',
    'relations',
    'On continue plus facilement quand quelqu’un d’autre connaît notre engagement. Les études sur le suivi (accountability) suggèrent qu’un point d’étape prévu avec quelqu’un aide à persévérer, surtout quand la personne soutient sans juger. Tu n’as pas à tout porter seule. Le choix de la personne compte : quelqu’un de calme, qui t’encourage sans te faire la leçon. Aujourd’hui, tu fais cette demande, simple et précise.',
    'Choisis une personne bienveillante, qui ne te met pas la pression.|Écris-lui un message précis : ce que tu fais, pendant combien de temps, et ce que tu aimerais d’elle (par exemple un message d’étape dans une semaine).|Envoie-le, ou prépare-le et envoie-le demain à une heure choisie.|Note ce que tu ressens après l’envoi.',
    'Tu n’es plus seule avec ton engagement. C’est un vrai appui, et il ne coûte qu’un message.',
  ],
  14: [
    'Bilan de la semaine 2',
    'bilan',
    'Tu as installé des repères : une ancre, une règle « si… alors… », un créneau, un dossier de preuves, un appui. Les psychologues du comportement insistent sur le réglage fin : ce qui marche pour une personne ne marche pas pour une autre. Regarde ce qui s’est installé, ce qui frotte encore, et ajuste sans te juger. Un ajustement judicieux vaut mieux qu’une volonté de fer.',
    'Quels gestes as-tu réalisés le plus souvent, et à quel moment ?|Lequel t’a le plus aidée, et pourquoi ?|Qu’est-ce que tu changes cette semaine (horaire, ancre, version plus courte) ?|Mets à jour ta phrase « si… alors… » si besoin.',
    'Tu réajustes ton système au lieu de te forcer. C’est ça, la discipline durable.',
  ],
  15: [
    'Les pensées pièges',
    'psychologie',
    'Notre esprit déforme parfois la réalité de manière prévisible. Aaron Beck, fondateur de la thérapie cognitive, a décrit des biais courants : le tout-ou-rien (« si ce n’est pas parfait, c’est nul »), la généralisation (« je n’y arrive jamais »), la lecture de pensée (« ils vont me juger »), le raisonnement émotionnel (« je le sens, donc c’est vrai »). Reformuler ces pensées ne consiste pas à se mentir, mais à les remettre à leur juste taille. Ta pensée type, juste avant de t’arrêter : {trig}. On l’examine comme une avocate examine une pièce.',
    'Écris 3 pensées entendues cette semaine dans ta tête à propos de {o}.|Pour chacune, repère le piège (tout-ou-rien, généralisation, lecture de pensée, raisonnement émotionnel).|Cherche un fait qui la contredit, même petit.|Écris une version plus juste, ni trop sévère ni trop optimiste, et relis-la.',
    'Tu as appris à discuter avec ta pensée au lieu de lui obéir.',
  ],
  16: [
    'Dire non pour protéger ton temps',
    'coach de vie',
    'Chaque oui donné à autre chose est un non à ce qui compte pour toi. Beaucoup de femmes disent oui par peur de décevoir ; or l’affirmation de soi est une compétence qui s’apprend. Une réponse claire, courte et polie suffit : on ne doit pas de justification détaillée. Protéger ton temps, c’est protéger {o}. Tu n’as pas à devenir dure : tu deviens fiable envers toi-même, ce qui est la base pour l’être envers les autres.',
    'Repère une demande ou un réflexe de « oui » automatique cette semaine.|Écris ta réponse en 2 phrases : un remerciement, un refus clair et, si tu veux, une alternative.|Entraîne-toi à la dire à voix haute une fois.|Envoie-la, ou prépare-la pour le prochain moment.',
    'Tu viens de te donner du temps pour {o}, sans te fâcher avec personne.',
  ],
  17: [
    'Ta valeur n’est pas ta productivité',
    'coach mental',
    'Beaucoup de blocages viennent d’une équation silencieuse : « je vaux ce j’accomplis ». Les psychologues parlent d’estime de soi contingente : quand elle dépend de la performance, chaque jour sans résultat devient une menace, et on finit par éviter justement ce qui compte. L’alternative n’est pas de renoncer à agir, mais de séparer ta valeur de tes résultats. Tu peux être exigeante avec ton travail et bienveillante avec toi-même. Aujourd’hui, tu défais cette équation.',
    'Écris 5 qualités qui ne dépendent pas de ce que tu accomplis (par exemple : loyale, drôle, curieuse).|Complète : « Même les jours où je n’avance pas, je reste… »|Prends 5 minutes pour faire une chose agréable sans objectif, et note ce que tu ressens.|Relis ta phrase boussole du jour 3 et ajoute une ligne sur l’idée d’avancer sans te juger.',
    'Ta valeur est acquise. Tu avances pour toi, pas pour la mériter.',
  ],
  18: [
    'Le jour sans envie',
    'discipline',
    'Il y aura des jours sans énergie. La discipline durable n’est pas de forcer, mais d’avoir une version minimale à faire ces jours-là. L’idée qu’il faut avoir envie pour commencer est un mythe : l’envie vient souvent après les premières minutes. Faire la version minimale protège la continuité, qui compte plus que l’intensité : un jour très court garde le fil, un jour sauté le casse plus facilement. Aujourd’hui, tu fais ta mission même sans envie, en version réduite.',
    'Écris ce qui te donne envie de ne pas faire ta mission aujourd’hui, sans te juger.|Fais la version d’1 minute : {a}.|Si l’envie vient, continue 5 minutes ; sinon, arrête-toi fièrement.|Note ce que tu ressens avant et après.',
    'Tu viens de montrer à ton cerveau que tu peux avancer sans envie. C’est la compétence la plus précieuse du programme.',
  ],
  19: [
    'Ta parade pour l’obstacle connu',
    'planification',
    'La psychologue Gabriele Oettingen a mis au point la méthode WOOP : Wish (souhait), Outcome (résultat espéré), Obstacle, Plan. Ses travaux montrent que rêver seulement du résultat n’aide pas : il faut regarder l’obstacle réel en face et préparer un plan « si… alors… ». Tu connais déjà ton obstacle : {trig}. Aujourd’hui, tu appliques WOOP à ta situation. C’est court et puissant, parce que ça remplace l’optimisme vague par un plan concret.',
    'W : écris ton souhait de ces 30 jours en une phrase : « {wish} ».|O : décris en 3 lignes le meilleur résultat et ce que tu ressentiras.|O : identifie l’obstacle intérieur le plus probable (celui du jour 2).|P : écris « Si [obstacle], alors je [action précise] » et place-la dans ton carnet.',
    'Ton obstacle est déjà prévu. Quand il arrivera, tu auras une réponse.',
  ],
  20: [
    'Ton environnement t’aide',
    'organisation',
    'Ton environnement façonne tes gestes plus que ta volonté. Les travaux sur les habitudes montrent que ce qui est visible et à portée de main est fait plus souvent, alors que ce qui demande un effort supplémentaire est repoussé. Tu peux donc travailler sur ton décor : rendre le bon geste évident et le mauvais geste difficile. Ton signal de blocage : {trig}. Aujourd’hui, tu aménages ton espace en conséquence.',
    'Repère ce qui, dans ton espace, déclenche ton blocage, et éloigne-le ou masque-le.|Place bien en vue ce qui sert {o} : carnet, rappel, objet.|Prépare un « coin mission » avec tout le nécessaire.|Demande à une personne de ton entourage de ne pas te déranger pendant ton créneau.',
    'Ton espace travaille maintenant pour toi, sans que tu aies à te forcer.',
  ],
  21: [
    'Bilan de la semaine 3',
    'bilan',
    'Cette semaine était la plus exigeante : tu as regardé tes pensées, posé des limites, traversé un jour sans envie et préparé ton obstacle. Les travaux sur le changement de comportement montrent que ces étapes difficiles sont celles qui rendent le changement durable. Prends le temps de voir ce qui a bougé dans ta façon de les traverser.',
    'Quel moment difficile as-tu traversé autrement que d’habitude ?|Quelle pensée piège as-tu repérée, et comment l’as-tu reformulée ?|Qu’est-ce qui t’aide le plus aujourd’hui ?|Quelle petite chose changes-tu pour la dernière semaine ?',
    'Tu as pris de l’avance sur ton blocage. Il reste à ancrer ce que tu as appris.',
  ],
  22: [
    'Ce que tu es devenue',
    'identité',
    'Les habitudes durables s’appuient sur l’identité, pas seulement sur les objectifs : « je fais cela » vient après « je suis quelqu’un qui… ». James Clear l’explique ainsi : chaque geste est un vote pour la personne que tu deviens. Après 3 semaines, tu as déjà des votes en ta faveur. Ton objectif : « {wish} ». Aujourd’hui, tu mets des mots sur la personne que tu es en train de devenir.',
    'Écris trois phrases « Je suis une femme qui… » déjà vraies grâce à ces 21 jours.|Ajoute une phrase qui décrit la personne que tu construis.|Relie chaque phrase à une preuve précise (un jour, un geste).|Relis-les à voix haute ce soir.',
    'Tu n’agis plus seulement pour atteindre un but : tu agis comme celle que tu es devenue.',
  ],
  23: [
    'Ta version minimale',
    'système',
    'Les systèmes durent grâce à leur version la plus simple. Un programme de trois gestes réalistes bat un grand plan trop ambitieux. Les cliniciens parlent de « dose minimale efficace » : le plus petit effort qui garde le geste vivant. Tu vas écrire ta version minimale, à utiliser quand ta journée est chargée, que tu es fatiguée ou découragée.',
    'Écris 3 gestes de moins de 2 minutes en lien avec {o}.|Associe chacun à un moment de ta journée.|Écris ta règle : « Les jours où tout va mal, je fais au moins… »|Place cette règle là où tu la verras chaque jour.',
    'Même les mauvais jours, tu garderas le fil.',
  ],
  24: [
    'Gratitude : voir ce qui va',
    'bien-être',
    'L’exercice « trois bonnes choses », étudié par Martin Seligman et ses collègues, consiste à noter chaque soir trois choses qui se sont bien passées et pourquoi. Des études suggèrent qu’après quelques jours, il aide à repérer plus facilement ce qui va. Il ne nie pas les difficultés : il rééquilibre un regard qui, par défaut, cherche surtout ce qui ne va pas. Dans un programme de changement, il aide à voir les progrès que le doute fait oublier.',
    'Écris ce soir 3 choses qui se sont bien passées aujourd’hui.|Pour chacune, écris pourquoi elle s’est bien passée et ce que tu y as contribué.|Remercie par écrit une personne qui t’a aidée cette semaine.|Refais-le les prochains soirs.',
    'Tu entraînes ton attention à voir tes avancées. C’est un muscle qui se développe.',
  ],
  25: [
    'Ce qui change autour de toi',
    'relations',
    'Quand on change, l’entourage change souvent lui aussi : certains remarquent avant toi, d’autres résistent. En psychologie systémique, on sait qu’un changement personnel agit sur l’entourage. Observer ces effets t’aide à les anticiper. Tu m’as dit que ça t’enlevait : {cost}. Aujourd’hui, tu observes ce qui bouge dans ce domaine et autour de toi.',
    'Écris 3 petits changements que tu remarques en toi depuis 3 semaines.|Écris 1 changement que tu remarques chez les autres (réactions, remarques, ambiance).|Remercie la personne qui t’a soutenue.|Décide d’un geste pour entretenir ce qui va bien (une conversation, un message).',
    'Tu vois que tes efforts ont des effets visibles, ce qui renforce l’envie de continuer.',
  ],
  26: [
    'Tes 90 prochains jours',
    'planification',
    'Un programme de 30 jours est un départ, pas une ligne d’arrivée. Pour continuer, il te faut une direction claire et un petit plan. Les travaux sur la fixation d’objectifs montrent qu’un objectif précis et réaliste, découpé en étapes, aide mieux qu’un souhait vague. Ton point de départ : « {wish} ». On le prolonge sur 90 jours.',
    'Écris ce que tu veux dans 90 jours, concrètement, en lien avec « {wish} ».|Découpe-le en trois étapes mensuelles.|Pour le mois 1, choisis une action par semaine.|Place la première action dans ton agenda, avec une date et une heure.',
    'Tu as maintenant une suite, et pas seulement un souvenir.',
  ],
  27: [
    'Te féliciter pour de vrai',
    'coach mental',
    'Reconnaître ses efforts n’est pas de la vanité : c’est un levier d’apprentissage. Le cerveau répète ce qui est suivi d’un moment agréable. Pour continuer sur la durée, célébrer le chemin compte autant que viser le but. Aujourd’hui, tu prends le temps de te féliciter, concrètement et sans minimiser.',
    'Liste 5 efforts de ce mois, même petits.|Choisis une récompense simple que tu t’offres vraiment (un moment, un repas, une sortie).|Dis à voix haute : « Je suis fière de moi pour… » et complète trois fois.|Écris-le dans ton carnet.',
    'Tu associes ton effort à un moment agréable. Ça donne envie de recommencer.',
  ],
  28: [
    'Ta lettre à toi-même',
    'écriture',
    'L’écriture expressive, étudiée par James Pennebaker, aide à donner du sens à ce qu’on traverse. Écrire à sa version future peut renforcer le lien avec ses objectifs et rappeler pourquoi on a commencé. Dans trois mois, tu auras sans doute besoin de te rappeler ce que tu ressens aujourd’hui. Tu vas écrire cette lettre avec sincérité.',
    'Écris à la toi de dans 3 mois : où tu en es aujourd’hui, ce que tu as traversé, ce qui a changé.|Dis-lui ce que tu veux qu’elle n’oublie pas, et ce que tu lui souhaites.|Parle-lui comme à une amie que tu aimes.|Garde cette lettre dans un endroit sûr, avec une date de relecture.',
    'Tu as laissé une trace de ce que tu as vécu. Elle t’aidera à reprendre quand le doute reviendra.',
  ],
  29: [
    'Ton plan si tu glisses',
    'résilience',
    'Les travaux sur la rechute dans le changement de comportement montrent que la plupart des gens glissent à un moment. La différence tient à la préparation : un plan de reprise simple, prévu à l’avance, évite le « c’est fichu ». Ton plan doit être concret, bienveillant et facile à suivre.',
    'Écris : « Si je rate plusieurs jours, alors je… » avec une action précise de reprise.|Choisis ta version la plus petite pour reprendre.|Écris la phrase bienveillante que tu te diras.|Prévois qui prévenir (une personne qui te soutient).',
    'Si un jour tu glisses, tu sauras exactement comment reprendre.',
  ],
  30: [
    'Boucler le programme',
    'transmission',
    'Tu es arrivée au bout de 30 jours. Pour ancrer ce que tu as appris, il est utile de faire un dernier bilan et de transmettre ce que tu as retenu, même à toi seule : expliquer ce qu’on a compris renforce la mémoire et le sentiment de compétence. Aujourd’hui, tu fermes la boucle : tu te relis, tu mesures le chemin et tu choisis la suite.',
    'Relis ta lettre du jour 28, ton dossier de preuves du jour 11 et ta phrase « {wish} ».|Écris en 5 lignes ce qui a changé pour {o}.|Écris les 3 choses qui t’ont le plus aidée, avec tes mots.|Écris un mot sincère à celle qui commence demain, ou à toi-même, et garde-le.',
    'Tu as fait ce que tu t’étais promis de faire. Garde ce programme : il est à toi pour toujours.',
  ],
};

function getWeekLabel(day: number): string {
  if (day <= 7) return 'SEMAINE 1 · COMPRENDRE';
  if (day <= 14) return 'SEMAINE 2 · HABITUDES';
  if (day <= 21) return 'SEMAINE 3 · TENIR';
  return 'SEMAINE 4 · ANCRER';
}

const DAY_HOOKS: Record<number, { hook: string; subhook: string }> = {
  1: {
    hook: 'Arrête d’attendre le bon moment si tu veux enfin voir ta journée bouger.',
    subhook: 'En quelques minutes ce soir, tu poses un premier pas réel à la place des grands plans.',
  },
  2: {
    hook: 'Pourquoi tu bloques toujours juste avant d’agir — et comment le désamorcer.',
    subhook: 'Ce n’est pas un manque de volonté : tout se joue dans une pensée automatique d’une seconde.',
  },
  3: {
    hook: 'Oublie les objectifs pour faire plaisir aux autres : voilà ce qui te fait tenir.',
    subhook: 'Quand tes actions rejoignent ce qui compte vraiment pour toi, tu n’as plus à te forcer.',
  },
  4: {
    hook: 'Quand l’imprévu casse ta journée, au lieu de tout lâcher, essaie plutôt ça.',
    subhook: 'Une règle simple décidée d’avance te fait agir même les jours où l’énergie manque.',
  },
  5: {
    hook: 'T’es-tu déjà demandé pourquoi tu restes dans un quotidien qui ne te ressemble plus ?',
    subhook: 'Mettre des mots justes sur ce que ça te coûte déjà rend le passage à l’acte évident.',
  },
  6: {
    hook: 'Personne ne t’a dit qu’un jour raté n’efface rien — sauf si tu réagis comme ça.',
    subhook: 'Tu sais reprendre dès le lendemain, sans culpabilité ni spirale d’abandon.',
  },
  7: {
    hook: 'Tu as l’impression de piétiner alors que tu avances déjà plus que tu ne le crois.',
    subhook: 'Un regard calme sur tes faits de la semaine suffit à ajuster ton rythme sans te juger.',
  },
  8: {
    hook: 'Le secret le mieux gardé pour ne plus oublier tes nouvelles habitudes dès que tout s’accélère.',
    subhook: 'Accroche ton geste à un réflexe que tu fais déjà chaque jour, et il tient tout seul.',
  },
  9: {
    hook: 'L’erreur silencieuse qui rend chaque tâche dix fois plus lourde avant même de commencer.',
    subhook: 'Enlève trois petites frictions ce soir et ta tête retrouve de l’air dès demain.',
  },
  10: {
    hook: 'Comment passer de « je n’ai pas le temps » à une action bouclée en 2 minutes.',
    subhook: 'Pas besoin d’une heure libre : il suffit de réduire le départ à sa plus petite taille.',
  },
  11: {
    hook: 'Si tu doutes constamment de toi, tu ne peux pas compter sur des phrases toutes faites.',
    subhook: 'Rassemble tes vraies preuves passées pour avoir du concret sous les yeux les jours de doute.',
  },
  12: {
    hook: 'On t’a fait croire que tu manquais de temps — regarde plutôt où il s’échappe en silence.',
    subhook: 'Sans tout bouleverser, tu récupères de vrais créneaux rien que pour ce qui compte.',
  },
  13: {
    hook: 'Pourquoi vouloir tout porter toute seule finit toujours par t’essouffler.',
    subhook: 'Un simple appui choisi avec calme change complètement ta capacité à tenir.',
  },
  14: {
    hook: 'Personne ne gagne à suivre une méthode rigide : voici comment adapter la tienne.',
    subhook: 'Tu gardes uniquement ce qui fonctionne dans ta vraie vie et tu allèges le reste.',
  },
  15: {
    hook: 'Le piège mental qui te fait croire que « si ce n’est pas parfait, c’est nul ».',
    subhook: 'Tu repères la petite voix critique et tu sais lui répondre au lieu de lui obéir.',
  },
  16: {
    hook: 'Pourquoi dire oui par peur de décevoir te vole tes propres journées.',
    subhook: 'Deux phrases courtes et sereines suffisent pour protéger ton temps sans blesser personne.',
  },
  17: {
    hook: 'Tu n’as pas besoin d’être productive tous les jours pour mériter d’avancer sereinement.',
    subhook: 'Dès que tu sépares ta valeur de ta liste de tâches, la pression retombe.',
  },
  18: {
    hook: 'Le réflexe d’une minute utilisé les jours où il n’y a plus aucune énergie.',
    subhook: 'Tu protèges ton fil sans forcer, et demain reste facile à reprendre.',
  },
  19: {
    hook: 'Avant même de compter sur ta motivation, prépare ta parade pour ton vrai point de chute.',
    subhook: 'Quand le même obstacle revient, ta réponse est déjà prête noir sur blanc.',
  },
  20: {
    hook: 'Tu as l’impression de lutter contre ton téléphone et ton espace toute la journée ?',
    subhook: 'Change deux repères autour de toi et ton décor commence à jouer dans ton sens.',
  },
  21: {
    hook: 'Ce qui change vraiment après trois semaines : tu ne réagis plus comme avant face aux imprévus.',
    subhook: 'Tu constates ce qui a bougé dans ta façon de traverser les moments difficiles.',
  },
  22: {
    hook: 'Ce n’est plus une simple liste de tâches : c’est celle que tu deviens chaque matin.',
    subhook: 'Chaque petit geste tenu confirme ton nouvel élan et le rend naturel.',
  },
  23: {
    hook: 'Les trois gestes de 2 minutes pour ne jamais tout lâcher quand ta semaine déborde.',
    subhook: 'Un socle minimal solide qui traverse la fatigue et les imprévus sans casser.',
  },
  24: {
    hook: 'La façon la plus douce de calmer un esprit qui ne voit plus que ce qui reste à faire.',
    subhook: 'Trois lignes le soir réapprennent à ton attention à remarquer ce qui va bien.',
  },
  25: {
    hook: 'Ce que personne ne te dit quand tu commences à changer : ton entourage le sent avant toi.',
    subhook: 'Tu observes l’effet apaisant de ton nouvel équilibre sur ton énergie et tes relations.',
  },
  26: {
    hook: 'Comment éviter de retomber dans tes anciens réflexes une fois les 30 jours terminés.',
    subhook: 'Tu prolonges ton élan sur 90 jours avec une direction claire et sans pression.',
  },
  27: {
    hook: 'Pourquoi passer tout de suite à la suite sans fêter tes efforts te coupe l’envie.',
    subhook: 'Reconnaître le chemin parcouru donne à ton cerveau l’envie naturelle de continuer.',
  },
  28: {
    hook: 'Ce que tu voudras absolument te rappeler dans trois mois quand un doute reviendra.',
    subhook: 'Une lettre sincère écrite aujourd’hui pour retrouver ton souffle au bon moment.',
  },
  29: {
    hook: 'Le piège qui fait croire que « tout est foutu » après une semaine chargée — et comment l’éviter.',
    subhook: 'Ton plan de reprise est prêt d’avance pour repartir en une minute, sans drame.',
  },
  30: {
    hook: 'Ce qui bascule pour de bon au bout de 30 jours quand tu te prouves que tu sais tenir.',
    subhook: 'Tu repars avec un système vécu, simple, et qui reste à toi pour toujours.',
  },
};

export const DAY_PLATES: DayPlate[] = Array.from({ length: 30 }, (_, idx) => {
  const day = idx + 1;
  const num = day < 10 ? `0${day}` : `${day}`;
  const h = DAY_HOOKS[day] || {
    hook: 'Arrête de compter uniquement sur la volonté pour changer ton quotidien.',
    subhook: 'Un petit pas sur mesure chaque jour, sans pression ni surcharge.',
  };
  if (day === 1) {
    return {
      day: 1,
      numberLabel: '01',
      weekLabel: 'SEMAINE 1 · COMPRENDRE',
      title: 'Ton point de départ',
      summary:
        'Choisir ton point de départ et poser un premier pas concret, adapté à ton thème et à ton temps quotidien.',
      hook: h.hook,
      subhook: h.subhook,
    };
  }
  const w = WD[day];
  const ox = OX[day];
  return {
    day,
    numberLabel: num,
    weekLabel: getWeekLabel(day),
    title: w ? w[0] : `Jour ${num}`,
    summary: ox ? ox[0] : 'Une mission concrète écrite à partir de tes réponses.',
    hook: h.hook,
    subhook: h.subhook,
  };
});

export function lc(s: string): string {
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
}

export function nop(s: string): string {
  return s.replace(/[.…]+$/, '');
}

export function dur(x: string): string {
  return /^Entre/.test(x) ? x.slice(6).replace(' et ', ' à ') : lc(x);
}

export function lj(a: string[]): string {
  const arr = a.map((x) => lc(x));
  return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' et ' + arr[arr.length - 1];
}

export function ql(a: string[]): string {
  const arr = a.map((x) => `« ${lc(x)} »`);
  return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' et ' + arr[arr.length - 1];
}

export function createSampleState(): SavedProgramState {
  return {
    k: 'k1',
    name: 'Camille',
    A: [
      { c: [T.k1.l], d: '' },
      { c: ['Entre 3 et 6 mois'], d: '' },
      { c: [T.k1.o[0], T.k1.o[3]], d: '' },
      { c: ['Se motiver avec des vidéos ou des livres', 'Se forcer, serrer les dents'], d: '' },
      { c: ['Je me dis que je le ferai demain', 'Je me sens fatiguée avant même de commencer'], d: '' },
      { c: ['L’énergie', 'Le temps'], d: '' },
      { c: ['10 à 15 minutes'], d: '' },
      {
        c: [],
        d: 'La semaine dernière, j’ai ouvert un nouveau projet alors que le précédent n’était pas fini.',
      },
      { c: [], d: 'J’ai terminé ce que j’avais commencé.' },
    ],
  };
}

export interface DayViewModel {
  day: number;
  title: string;
  objectif: string;
  regardLabel: string;
  regardText: string;
  apNote?: string;
  exemple: string;
  durationLabel: string;
  steps: string[];
  hardText: string;
  gainsText: string;
  honestNote?: string;
  eveningQuestion: string;
}

export function buildDayViewModel(
  day: number,
  state: SavedProgramState
): DayViewModel | null {
  const { A, k } = state;
  if (!A || A.length < 9 || !k) return null;
  const theme = T[k];
  const tm = lc(A[6]?.c?.[0] || '10 à 15 minutes');
  const trig = ql(A[4]?.c || ['je me dis que je le ferai demain']);
  const cost = lj(A[5]?.c || ['l’énergie']);
  const wish = A[8]?.d || 'avancer sereinement';
  const inc = A[7]?.d || '';

  if (day === 1) {
    return {
      day: 1,
      title: theme.m,
      objectif: `Poser ton point de départ : ${lc(theme.m)}.`,
      regardLabel: 'Pourquoi ça t’aide',
      regardText: `${theme.why} Et vu ce que ça t’enlève (${cost}), c’est un très bon endroit pour commencer.`,
      exemple: theme.ex,
      durationLabel: tm,
      steps: theme.st,
      hardText: HARD['premier pas'],
      gainsText:
        'Ce soir, tu auras fait quelque chose que tu repoussais. C’est ça, l’élan.',
      honestNote:
        'Tu ne réussiras peut-être pas tout du premier coup, et c’est normal. Ça demande du temps, de la constance et un peu de discipline. Un jour raté n’efface pas les autres : tu reprends le lendemain.',
      eveningQuestion: QQ['premier pas'],
    };
  }

  const w = WD[day];
  if (!w) return null;

  const ob = OBJ[k];
  const ap = AP[k];
  const th = nop(theme.l);
  const formatText = (x: string) =>
    x
      .replace(/\{o\}/g, ob.o)
      .replace(/\{a\}/g, ob.a)
      .replace(/\{trig\}/g, trig)
      .replace(/\{cost\}/g, cost)
      .replace(/\{wish\}/g, wish)
      .replace(/\{tm\}/g, tm)
      .replace(/\{th\}/g, th)
      .replace(/\{inc\}/g, inc ? ' (celui que tu m’as raconté, par exemple)' : '');

  const ox = OX[day] || ['', ''];
  const apNote = day === 2 ? ap[0] : day === 4 ? ap[1] : day === 6 ? ap[2] : undefined;

  return {
    day,
    title: w[0],
    objectif: ox[0],
    regardLabel: `Le regard : ${w[1]}`,
    regardText: formatText(w[2]),
    apNote,
    exemple: ox[1],
    durationLabel: tm,
    steps: w[3].split('|').map(formatText),
    hardText: HARD[w[1]] || HARD['premier pas'],
    gainsText: formatText(w[4]),
    eveningQuestion: QQ[w[1]] || QQ['premier pas'],
  };
}
