import type { SiteContent } from "../types";

export const legal: SiteContent["legal"] = {
  "privacy-policy": {
    title: "Politique de confidentialité",
    metaDescription: "Comment le Cabinet El-Firdaous traite les informations personnelles des visiteurs de son site.",
    intro: "Cette page explique quelles informations sont utilisées lorsque vous visitez ce site ou contactez le cabinet.",
    sections: [
      { heading: "Responsable du traitement", paragraphs: ["Cabinet El-Firdaous, Cité Bensouna, à côté de l’Hôpital des Sœurs Bedj, Chlef, Algérie.", "Représentant légal : [nom à confirmer par le cabinet]. Adresse e-mail de contact : [à confirmer par le cabinet]."] },
      { heading: "Informations concernées", paragraphs: ["Ce site ne possède pas de base de données et ne demande pas la création d’un compte.", "Le formulaire de contact prépare un message sur votre appareil, puis ouvre WhatsApp. Rien n’est transmis au cabinet tant que vous n’avez pas envoyé ce message vous-même. Le site n’en garde aucune copie."] },
      { heading: "Informations de santé", paragraphs: ["N’envoyez pas de détails médicaux, d’examens ou d’ordonnances par le formulaire ou dans votre premier message. Vous en parlerez directement avec le praticien."] },
      { heading: "Services tiers", paragraphs: ["Certains services ont leurs propres règles de confidentialité :"], list: ["WhatsApp, lorsque vous choisissez d’écrire au cabinet", "Google Maps, seulement si vous affichez la carte", "Facebook, si vous suivez le lien vers la page du cabinet", "Un outil de mesure d’audience, seulement s’il est activé et si vous l’acceptez"] },
      { heading: "Hébergement", paragraphs: ["Comme tout site, l’hébergeur peut conserver des journaux techniques, dont l’adresse IP, pour des raisons de sécurité. Hébergeur : [à confirmer]. Durée de conservation : [à confirmer]."] },
      { heading: "Vos droits", paragraphs: ["La loi algérienne n° 18-07 relative à la protection des personnes physiques dans le traitement des données à caractère personnel vous reconnaît notamment un droit d’accès, de rectification et d’opposition.", "Pour exercer ces droits, contactez le cabinet au 0554 16 79 02. Formalités auprès de l’autorité nationale (ANPDP) : [situation à confirmer par le cabinet]."] },
    ],
  },
  "legal-notice": {
    title: "Mentions légales",
    metaDescription: "Éditeur, hébergeur et informations légales du site du Cabinet El-Firdaous à Chlef.",
    intro: "Les informations signalées ci-dessous doivent être complétées par le cabinet avant la mise en ligne du site.",
    sections: [
      { heading: "Éditeur du site", paragraphs: ["Cabinet El-Firdaous, Cité Bensouna, à côté de l’Hôpital des Sœurs Bedj, Chlef, Algérie. Téléphone : 0554 16 79 02."], list: ["Forme juridique : [à confirmer]", "Numéro d’agrément ou d’autorisation d’exercice : [à confirmer]", "Identifiant fiscal : [à confirmer]", "Responsable de la publication : [à confirmer]"] },
      { heading: "Hébergement", paragraphs: ["Nom, adresse et téléphone de l’hébergeur : [à confirmer]."] },
      { heading: "Contenu médical", paragraphs: ["Les textes de ce site sont donnés à titre d’information générale. Ils ne remplacent ni une consultation, ni un diagnostic, ni un traitement. En cas d’urgence, contactez les services d’urgence."] },
      { heading: "Photographies", paragraphs: ["Les photographies de soins présentées sur ce site sont des images d’illustration issues de Pexels. Elles ne représentent ni les locaux, ni les praticiens, ni les patients du cabinet."] },
      { heading: "Propriété intellectuelle", paragraphs: ["Le nom et le logo du Cabinet El-Firdaous ne peuvent pas être réutilisés sans autorisation."] },
    ],
  },
  "cookie-policy": {
    title: "Politique relative aux cookies",
    metaDescription: "Les cookies et le stockage local utilisés par le site du Cabinet El-Firdaous, et comment modifier votre choix.",
    intro: "Ce site fonctionne sans cookie publicitaire. Les éléments facultatifs restent inactifs tant que vous ne les avez pas acceptés.",
    sections: [
      { heading: "Carte Google Maps (facultatif)", paragraphs: ["Afficher la carte charge du contenu depuis Google, qui peut déposer ses propres cookies. Sans votre accord, un simple lien vers l’itinéraire est proposé."] },
      { heading: "Mesure d’audience (facultatif)", paragraphs: ["Un outil comme Google Analytics peut être utilisé pour connaître le nombre de visites. Il n’est chargé que s’il a été configuré par le cabinet et si vous l’avez accepté."] },
      { heading: "Modifier votre choix", paragraphs: ["Le lien « Gérer les cookies », en bas de chaque page, permet de changer d’avis à tout moment."] },
    ],
  },
  "terms-and-conditions": {
    title: "Conditions d’utilisation",
    metaDescription: "Les conditions d’utilisation du site internet du Cabinet El-Firdaous à Chlef.",
    intro: "En utilisant ce site, vous acceptez les conditions suivantes.",
    sections: [
      { heading: "Objet du site", paragraphs: ["Ce site présente le cabinet, ses soins, ses horaires et ses moyens de contact."] },
      { heading: "Demandes de rendez-vous", paragraphs: ["Les boutons de rendez-vous ouvrent WhatsApp avec un message préparé. Envoyer ce message constitue une demande. Le rendez-vous n’est fixé qu’après confirmation par l’équipe du cabinet.", "Conditions d’annulation et de retard : [à confirmer par le cabinet]."] },
      { heading: "Information générale", paragraphs: ["Les conseils publiés sont généraux. Ils ne tiennent pas compte de votre situation et ne remplacent pas l’avis d’un professionnel de santé. Aucun résultat n’est garanti."] },
      { heading: "Urgences", paragraphs: ["Ce site et le numéro WhatsApp du cabinet ne sont pas des services d’urgence."] },
      { heading: "Liens externes", paragraphs: ["Le cabinet n’est pas responsable du contenu des sites tiers accessibles depuis ces pages."] },
      { heading: "Droit applicable", paragraphs: ["Ces conditions sont soumises au droit algérien. Date d’entrée en vigueur : [à confirmer]."] },
    ],
  },
};
