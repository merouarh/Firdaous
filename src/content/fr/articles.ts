import type { SiteContent } from "../types";

export const articles: SiteContent["articles"] = {
  "posture-au-quotidien": {
    title: "Posture : bouger souvent vaut mieux que se tenir droit",
    topic: "Posture",
    excerpt: "Il n’existe pas de position parfaite. Ce qui fatigue le corps, c’est surtout de ne jamais en changer.",
    metaDescription: "Travail assis, écran, téléphone : des repères simples pour soulager le dos et le cou en variant ses positions au quotidien.",
    sections: [
      { heading: "La meilleure position est la prochaine", paragraphs: ["On entend souvent qu’il faut se tenir droit. En réalité, même une bonne position devient inconfortable quand on la garde trop longtemps. Les muscles ont besoin d’alterner effort et repos.", "Changer de position régulièrement est donc plus utile que de chercher à rester immobile et droit."] },
      { heading: "Aménager son poste de travail", paragraphs: ["Quelques réglages simples rendent la position assise moins fatigante."], list: ["Le haut de l’écran à peu près à hauteur des yeux", "Les avant-bras soutenus, les épaules relâchées", "Les pieds à plat au sol ou sur un support", "Le téléphone remonté vers le visage plutôt que la tête penchée"] },
      { heading: "Créer des occasions de bouger", paragraphs: ["Levez-vous pour téléphoner, marchez pendant une pause, buvez un verre d’eau dans une autre pièce. Ces petits déplacements comptent.", "Si une douleur persiste malgré ces changements, une évaluation permet d’en comprendre l’origine."] },
    ],
  },
  "sante-du-dos": {
    title: "Mal de dos : pourquoi rester actif est souvent utile",
    topic: "Santé du dos",
    excerpt: "Le repos prolongé n’est plus le premier réflexe. Voici ce qu’il faut savoir, et les signes qui doivent alerter.",
    metaDescription: "Mal de dos : pourquoi rester actif aide souvent, comment porter une charge, et quels signes demandent un avis médical rapide.",
    sections: [
      { heading: "Un problème fréquent", paragraphs: ["La plupart des gens ont mal au dos un jour ou l’autre. Dans de nombreux cas, la douleur s’atténue avec le temps.", "Rester longtemps au lit tend à raidir le dos et à affaiblir les muscles. Lorsque c’est possible, garder une activité douce est généralement préférable."] },
      { heading: "Porter sans se crisper", paragraphs: ["Il ne s’agit pas d’avoir peur de porter, mais de s’organiser."], list: ["Rapprocher la charge du corps", "Utiliser les jambes autant que le dos", "Répartir le poids en plusieurs trajets", "Éviter de porter et de se tourner en même temps"] },
      { heading: "Les signes qui doivent alerter", paragraphs: ["Consultez un médecin sans attendre dans les situations suivantes."], list: ["Perte de force ou de sensibilité dans une jambe", "Troubles pour uriner ou aller à la selle", "Fièvre associée à la douleur", "Douleur après une chute ou un accident"] },
    ],
  },
  "mobilite-articulaire": {
    title: "Garder des articulations mobiles",
    topic: "Mobilité articulaire",
    excerpt: "Une articulation qui bouge peu s’enraidit. Des mouvements simples et réguliers aident à entretenir l’amplitude.",
    metaDescription: "Pourquoi les articulations s’enraidissent et comment entretenir leur mobilité par des mouvements doux et réguliers.",
    sections: [
      { heading: "Pourquoi les articulations s’enraidissent", paragraphs: ["Une immobilisation, une douleur ou simplement des journées sédentaires réduisent l’amplitude utilisée. Peu à peu, le corps s’habitue à ce cadre plus étroit.", "Bouger doucement et souvent aide à conserver l’amplitude disponible."] },
      { heading: "Des principes simples", paragraphs: ["Le mouvement doit rester confortable."], list: ["Commencer par de petites amplitudes", "Avancer lentement, sans à-coups", "Respirer normalement", "S’arrêter si une douleur vive apparaît"] },
      { heading: "Après une blessure ou une opération", paragraphs: ["Les mouvements autorisés dépendent de la cicatrisation et des consignes de votre chirurgien ou de votre médecin.", "Dans ce cas, n’improvisez pas : suivez un programme établi avec un professionnel."] },
    ],
  },
  "recuperation-sportive": {
    title: "Récupérer après l’effort",
    topic: "Récupération sportive",
    excerpt: "Progresser, c’est aussi laisser au corps le temps de s’adapter entre deux séances.",
    metaDescription: "Sommeil, progressivité, courbatures ou blessure : les repères essentiels pour bien récupérer après le sport.",
    sections: [
      { heading: "La récupération fait partie de l’entraînement", paragraphs: ["Pendant l’effort, les tissus sont sollicités. C’est ensuite, au repos, qu’ils s’adaptent. Sans ce temps, la fatigue s’accumule.", "Le sommeil, une alimentation suffisante et l’hydratation restent les bases, avant tout accessoire."] },
      { heading: "Courbature ou blessure ?", paragraphs: ["Une courbature apparaît souvent le lendemain, des deux côtés, et s’atténue en quelques jours.", "Une douleur soudaine, localisée, avec un gonflement ou une perte de force évoque plutôt une blessure. Mieux vaut alors arrêter et demander un avis."] },
      { heading: "Reprendre progressivement", paragraphs: ["Après un arrêt, le cœur et la motivation reviennent souvent plus vite que les tendons."], list: ["Reprendre en dessous de son niveau habituel", "Augmenter un seul paramètre à la fois : durée, intensité ou fréquence", "Prévoir des jours plus légers"] },
    ],
  },
  "bien-s-etirer": {
    title: "S’étirer : ce que cela apporte, et ses limites",
    topic: "Étirements",
    excerpt: "Les étirements entretiennent la souplesse. Ils ne sont ni obligatoires, ni une protection absolue contre les blessures.",
    metaDescription: "À quoi servent les étirements, quand les pratiquer et comment s’étirer en douceur, sans forcer sur les articulations.",
    sections: [
      { heading: "À quoi servent les étirements", paragraphs: ["Pratiqués régulièrement, ils peuvent améliorer la souplesse et procurer une sensation de détente.", "Ils ne suffisent pas, à eux seuls, à éviter les blessures : la force et la progressivité comptent tout autant."] },
      { heading: "S’étirer en douceur", paragraphs: ["Quelques repères généraux pour une personne sans blessure."], list: ["S’étirer de préférence quand le corps est déjà chaud", "Chercher une tension légère, jamais une douleur", "Rester immobile plutôt que de donner des à-coups", "Continuer à respirer calmement"] },
      { heading: "Quand s’abstenir", paragraphs: ["Évitez d’étirer un muscle qui vient d’être blessé ou une articulation instable. Après une blessure, demandez d’abord une évaluation."] },
    ],
  },
  "bouger-chaque-jour": {
    title: "Bouger chaque jour, à tout âge",
    topic: "Mouvement au quotidien",
    excerpt: "Marcher, monter les escaliers, jardiner : les gestes ordinaires entretiennent la force et l’équilibre.",
    metaDescription: "Des idées simples pour intégrer le mouvement au quotidien et entretenir force, équilibre et autonomie à tout âge.",
    sections: [
      { heading: "Un peu vaut mieux que rien", paragraphs: ["Il n’est pas nécessaire de faire du sport intensif pour en tirer un bénéfice. Quelques minutes, répétées dans la journée, représentent déjà un changement."] },
      { heading: "Des occasions toutes simples", paragraphs: ["Choisissez ce qui s’intègre facilement à votre journée."], list: ["Faire à pied les petits trajets", "Prendre l’escalier quand c’est possible", "Se lever plusieurs fois pendant les longues périodes assises", "Jardiner, cuisiner, jouer avec les enfants"] },
      { heading: "L’équilibre, un allié de l’autonomie", paragraphs: ["Avec l’âge, l’équilibre et la force des jambes méritent une attention particulière : ils aident à se déplacer avec assurance.", "Si vous avez déjà chuté ou si vous avez une maladie chronique, demandez conseil à votre médecin ou à un kinésithérapeute avant de commencer une nouvelle activité."] },
    ],
  },
  "comprendre-la-reeducation": {
    title: "Comprendre la rééducation pour mieux y participer",
    topic: "Rééducation",
    excerpt: "La rééducation est un travail à deux. Savoir à quoi s’attendre aide à tenir dans la durée.",
    metaDescription: "Comment se déroule une rééducation, pourquoi les progrès ne sont pas linéaires et comment y participer activement.",
    sections: [
      { heading: "Vous êtes acteur de votre rééducation", paragraphs: ["Le praticien évalue, guide et ajuste. De votre côté, votre régularité et vos retours orientent le travail.", "Dites ce qui vous gêne, ce que vous craignez et ce que vous aimeriez refaire."] },
      { heading: "Des progrès rarement linéaires", paragraphs: ["Il y a des semaines faciles et d’autres moins. Une journée plus sensible ne signifie pas que vous êtes revenu au point de départ.", "Notez ce que vous arrivez à faire : c’est souvent plus parlant que la douleur du jour."] },
      { heading: "Bien préparer ses séances", paragraphs: ["Quelques habitudes facilitent le suivi."], list: ["Apporter ses examens et courriers médicaux", "Porter une tenue souple", "Signaler tout nouveau traitement ou symptôme", "Prévenir le cabinet en cas d’empêchement"] },
    ],
  },
};
