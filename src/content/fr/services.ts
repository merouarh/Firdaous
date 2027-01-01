import type { SiteContent } from "../types";

export const services: SiteContent["services"] = {
  kinesitherapie: {
    name: "Kinésithérapie",
    short: "Retrouver du mouvement, de la force et de l’aisance après une douleur, une blessure ou une opération.",
    lead: "Une prise en charge par le mouvement et par la main, construite autour de ce que vous avez besoin de refaire au quotidien.",
    description: [
      "La kinésithérapie accompagne les personnes dont la mobilité est limitée par une douleur, une raideur, une blessure ou les suites d’une intervention. Elle associe le travail manuel du praticien et des mouvements adaptés à vos capacités.",
      "Au Cabinet El-Firdaous, la prise en charge commence par un échange et une évaluation. Le rythme et le contenu des séances sont ensuite ajustés à votre situation et à votre évolution.",
    ],
    needs: ["Douleurs du dos, du cou ou des épaules", "Raideur d’une articulation", "Suites d’une fracture ou d’une entorse", "Récupération après une opération", "Perte de force après une immobilisation"],
    objectives: ["Travailler la mobilité des articulations concernées", "Renforcer progressivement les muscles", "Retrouver des gestes utiles : marcher, se baisser, porter", "Apprendre à ménager la zone fragile"],
    session: ["Vous décrivez votre gêne et ce qu’elle vous empêche de faire.", "Le praticien évalue vos mouvements et votre confort.", "La séance associe travail manuel et mouvements guidés.", "Vous faites le point ensemble avant la séance suivante."],
    faq: [
      { q: "Dois-je apporter mes examens médicaux ?", a: "Oui, si vous en avez. Radiographies, IRM, comptes rendus ou courrier de votre médecin aident le praticien à comprendre votre situation." },
      { q: "Les séances sont-elles douloureuses ?", a: "Le travail est adapté à ce que vous tolérez. Dites au praticien ce que vous ressentez pendant la séance : il ajuste en conséquence." },
    ],
    metaTitle: "Kinésithérapie à Chlef",
    metaDescription: "Kinésithérapie à Chlef au Cabinet El-Firdaous : évaluation, soins manuels et rééducation progressive pour le dos, les articulations et les suites d’opération.",
  },
  osteopathie: {
    name: "Ostéopathie",
    short: "Une approche manuelle et globale des tensions et des gênes de mobilité du corps.",
    lead: "Des mains attentives, une écoute de l’ensemble du corps et des gestes ajustés à votre confort.",
    description: [
      "L’ostéopathie est une approche manuelle. Elle s’intéresse à la mobilité des différentes parties du corps et à la façon dont elles fonctionnent ensemble.",
      "Elle ne remplace pas un diagnostic ni un traitement médical. Si votre situation demande un avis médical, le praticien vous invite à consulter votre médecin.",
    ],
    needs: ["Tensions du dos ou du cou", "Sensation de blocage ou de raideur", "Gênes liées à une position prolongée", "Inconfort lors de certains mouvements"],
    objectives: ["Rechercher plus d’aisance dans le mouvement", "Diminuer les tensions ressenties", "Mieux comprendre ce qui entretient la gêne"],
    session: ["Un échange sur vos antécédents et votre gêne actuelle.", "Une observation de votre posture et de vos mouvements.", "Des gestes manuels, expliqués avant d’être réalisés.", "Des recommandations simples pour les jours suivants."],
    faq: [
      { q: "Quelle est la différence avec la kinésithérapie ?", a: "L’ostéopathie est une approche manuelle globale. La kinésithérapie s’appuie davantage sur la rééducation et l’exercice progressif. L’évaluation permet de vous orienter." },
      { q: "Y a-t-il des situations à signaler avant la séance ?", a: "Oui : grossesse, opération récente, fracture, ostéoporose, traitement en cours ou maladie connue. Signalez-les dès la prise de contact." },
    ],
    metaTitle: "Ostéopathie à Chlef",
    metaDescription: "Ostéopathie à Chlef au Cabinet El-Firdaous : une approche manuelle et globale des tensions et des gênes de mobilité, précédée d’une évaluation.",
  },
  "reeducation-sportive": {
    name: "Rééducation sportive",
    short: "Reprendre le sport par étapes après une blessure, sans brûler les paliers.",
    lead: "De la blessure au retour sur le terrain, une progression claire, étape après étape.",
    description: [
      "La rééducation sportive s’adresse aux personnes qui pratiquent une activité physique, en club ou pour le plaisir, et qui doivent récupérer après une blessure.",
      "Le travail avance par étapes : retrouver la mobilité, reprendre de la force, puis réintroduire les gestes propres à votre sport. Le passage d’une étape à l’autre dépend de votre évolution, pas d’un calendrier fixe.",
    ],
    needs: ["Entorses de la cheville ou du genou", "Lésions et fatigue musculaires", "Douleurs tendineuses", "Reprise après une opération liée au sport"],
    objectives: ["Retrouver l’amplitude du mouvement", "Reconstruire la force et l’équilibre", "Préparer un retour progressif à l’activité", "Repérer les gestes qui surchargent la zone blessée"],
    session: ["Le praticien fait le point sur la blessure et votre pratique.", "Il évalue la mobilité, la force et l’équilibre.", "Vous réalisez des exercices progressifs et encadrés.", "La charge est réévaluée au fil des séances."],
    faq: [
      { q: "Quand pourrai-je reprendre le sport ?", a: "Cela dépend de la blessure et de votre évolution. Le praticien en discute avec vous au fil des séances, en lien avec l’avis de votre médecin." },
      { q: "Puis-je continuer à m’entraîner pendant la rééducation ?", a: "Parfois, en adaptant l’activité. Posez la question lors de l’évaluation plutôt que de reprendre seul." },
    ],
    metaTitle: "Rééducation sportive à Chlef",
    metaDescription: "Rééducation sportive à Chlef : entorse, lésion musculaire, douleur tendineuse. Une reprise du sport progressive et encadrée au Cabinet El-Firdaous.",
  },
  "massage-curatif": {
    name: "Massage curatif",
    short: "Un massage ciblé sur les zones tendues ou douloureuses, intégré à votre prise en charge.",
    lead: "Un travail précis sur les tissus, là où la tension gêne le mouvement.",
    description: [
      "Le massage curatif, ou massage thérapeutique, se concentre sur une zone précise. Il vise à assouplir les tissus et à rendre le mouvement plus confortable.",
      "Il peut accompagner une rééducation. Le praticien adapte la pression et la durée à votre ressenti et à votre état de santé.",
    ],
    needs: ["Contractures et tensions musculaires", "Raideur du dos, du cou ou des épaules", "Muscles fatigués par l’effort ou le travail", "Gêne après une période d’immobilisation"],
    objectives: ["Assouplir la zone traitée", "Diminuer la sensation de tension", "Préparer ou compléter le travail de rééducation"],
    session: ["Vous indiquez la zone gênante et vos antécédents.", "Le praticien vérifie que le massage est approprié.", "Le massage est réalisé avec une pression ajustée.", "Vous échangez sur votre ressenti et la suite."],
    faq: [
      { q: "Le massage curatif est-il différent du massage relaxant ?", a: "Oui. Le massage curatif cible une zone et un besoin précis. Le massage relaxant recherche la détente de l’ensemble du corps." },
      { q: "Existe-t-il des contre-indications ?", a: "Oui, par exemple une fièvre, une plaie, une inflammation aiguë ou un antécédent de phlébite. Signalez tout problème de santé avant la séance." },
    ],
    metaTitle: "Massage thérapeutique à Chlef",
    metaDescription: "Massage curatif et thérapeutique à Chlef : un travail ciblé sur les contractures et les tensions musculaires, au Cabinet El-Firdaous.",
  },
  "massage-relaxant": {
    name: "Massage relaxant",
    short: "Un temps calme pour relâcher les tensions du quotidien.",
    lead: "Ralentir, respirer et laisser le corps se détendre.",
    description: [
      "Le massage relaxant recherche la détente. Les gestes sont lents, réguliers et enveloppants.",
      "C’est une séance de bien-être : elle ne vise pas à soigner une maladie. En cas de douleur persistante, une évaluation en kinésithérapie est plus adaptée.",
    ],
    needs: ["Fatigue générale", "Tensions liées au stress", "Besoin d’une pause et de détente", "Muscles lourds après une semaine chargée"],
    objectives: ["Favoriser la détente", "Relâcher les tensions superficielles", "Prendre un temps pour soi"],
    session: ["Un court échange pour connaître vos attentes.", "Une vérification des précautions éventuelles.", "Un massage aux gestes lents et continus.", "Quelques minutes pour se relever tranquillement."],
    faq: [
      { q: "Puis-je choisir la pression ?", a: "Oui. Dites-le au début ou pendant la séance : le praticien s’adapte." },
      { q: "Faut-il un problème de santé pour venir ?", a: "Non. Le massage relaxant répond à un besoin de détente. Signalez toutefois tout problème de santé connu." },
    ],
    metaTitle: "Massage relaxant à Chlef",
    metaDescription: "Massage relaxant à Chlef au Cabinet El-Firdaous : des gestes lents pour relâcher les tensions du quotidien. Journées dédiées aux femmes et aux hommes.",
  },
  "reeducation-rhumatismale-neurologique": {
    name: "Rééducation des pathologies rhumatismales et neurologiques",
    compactName: "Rééducation neurologique et rhumatismale",
    short: "Préserver les gestes et l’autonomie lorsque la maladie touche les articulations ou le système nerveux.",
    lead: "Un accompagnement patient et régulier, centré sur les gestes qui comptent pour vous.",
    description: [
      "Certaines maladies des articulations et du système nerveux modifient la façon de bouger. La rééducation accompagne la personne dans la durée, à son rythme, en complément du suivi médical.",
      "Les objectifs sont concrets : se lever, marcher, tenir un objet, garder l’équilibre. Ils sont définis avec vous et, si vous le souhaitez, avec vos proches.",
    ],
    needs: ["Arthrose et raideurs articulaires", "Maladies rhumatismales suivies par un médecin", "Suites d’un accident vasculaire cérébral", "Troubles de l’équilibre ou de la marche d’origine neurologique"],
    objectives: ["Entretenir la mobilité des articulations", "Travailler la marche et l’équilibre", "Soutenir l’autonomie dans les gestes quotidiens", "Adapter l’effort à la fatigue"],
    session: ["Un échange avec vous et, si besoin, un proche.", "Une évaluation des gestes et de l’équilibre.", "Des mouvements guidés, avec des pauses.", "Un suivi régulier pour ajuster les objectifs."],
    faq: [
      { q: "Un proche peut-il m’accompagner ?", a: "Contactez le cabinet avant votre venue : l’équipe vous indiquera comment organiser l’accompagnement, selon les journées réservées aux femmes et aux hommes." },
      { q: "La rééducation remplace-t-elle mon traitement ?", a: "Non. Elle complète le suivi de votre médecin. Ne modifiez jamais un traitement sans son avis." },
    ],
    metaTitle: "Rééducation neurologique et rhumatismale à Chlef",
    metaDescription: "Rééducation fonctionnelle à Chlef pour les pathologies rhumatismales et neurologiques : mobilité, marche, équilibre et autonomie au quotidien.",
  },
};
