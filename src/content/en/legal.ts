import type { SiteContent } from "../types";

export const legal: SiteContent["legal"] = {
  "privacy-policy": {
    title: "Privacy policy",
    metaDescription: "How Cabinet El-Firdaous handles the personal information of visitors to its website.",
    intro: "This page explains which information is used when you visit this site or contact the clinic.",
    sections: [
      { heading: "Data controller", paragraphs: ["Cabinet El-Firdaous, Cité Bensouna, next to Hôpital des Sœurs Bedj, Chlef, Algeria.", "Legal representative: [name to be confirmed by the clinic]. Contact email: [to be confirmed by the clinic]."] },
      { heading: "Information involved", paragraphs: ["This site has no database and does not ask you to create an account.", "The contact form prepares a message on your device, then opens WhatsApp. Nothing reaches the clinic until you send that message yourself. The site keeps no copy of it."] },
      { heading: "Health information", paragraphs: ["Do not send medical details, test results or prescriptions through the form or in your first message. You will discuss them directly with the practitioner."] },
      { heading: "Third-party services", paragraphs: ["Some services have their own privacy rules:"], list: ["WhatsApp, when you choose to write to the clinic", "Google Maps, only if you display the map", "Facebook, if you follow the link to the clinic’s page", "An audience-measurement tool, only if it is enabled and you accept it"] },
      { heading: "Hosting", paragraphs: ["As with any site, the host may keep technical logs, including IP addresses, for security reasons. Host: [to be confirmed]. Retention period: [to be confirmed]."] },
      { heading: "Your rights", paragraphs: ["Algerian Law No. 18-07 on the protection of individuals in the processing of personal data gives you rights including access, rectification and objection.", "To exercise these rights, contact the clinic on 0554 16 79 02. Formalities with the national authority (ANPDP): [status to be confirmed by the clinic]."] },
    ],
  },
  "legal-notice": {
    title: "Legal notice",
    metaDescription: "Publisher, host and legal information for the website of Cabinet El-Firdaous in Chlef.",
    intro: "The clinic must complete the highlighted information below before the site goes live.",
    sections: [
      { heading: "Site publisher", paragraphs: ["Cabinet El-Firdaous, Cité Bensouna, next to Hôpital des Sœurs Bedj, Chlef, Algeria. Telephone: 0554 16 79 02."], list: ["Legal form: [to be confirmed]", "Approval or licence to practise number: [to be confirmed]", "Tax identification number: [to be confirmed]", "Publication manager: [to be confirmed]"] },
      { heading: "Hosting", paragraphs: ["Name, address and telephone number of the host: [to be confirmed]."] },
      { heading: "Medical content", paragraphs: ["The texts on this site are general information. They do not replace a consultation, a diagnosis or treatment. In an emergency, contact the emergency services."] },
      { heading: "Photographs", paragraphs: ["The care photographs on this site are illustrative images from Pexels. They do not show the clinic’s premises, practitioners or patients."] },
      { heading: "Intellectual property", paragraphs: ["The name and logo of Cabinet El-Firdaous may not be reused without permission."] },
    ],
  },
  "cookie-policy": {
    title: "Cookie policy",
    metaDescription: "The cookies and local storage used by the Cabinet El-Firdaous website, and how to change your choice.",
    intro: "This site uses no advertising cookies. Optional items stay off until you accept them.",
    sections: [
      { heading: "Necessary items", paragraphs: ["They remember your preferences on your device and are not used to track you."], list: ["cef-theme: your choice of light or dark display", "cef-consent: your choice about cookies"] },
      { heading: "Google Maps (optional)", paragraphs: ["Displaying the map loads content from Google, which may set its own cookies. Without your consent, a simple link to directions is offered instead."] },
      { heading: "Audience measurement (optional)", paragraphs: ["A tool such as Google Analytics may be used to count visits. It is loaded only if the clinic has set it up and you have accepted it."] },
      { heading: "Change your choice", paragraphs: ["The “Manage cookies” link at the bottom of every page lets you change your mind at any time."] },
    ],
  },
  "terms-and-conditions": {
    title: "Terms of use",
    metaDescription: "The terms of use for the website of Cabinet El-Firdaous in Chlef.",
    intro: "By using this site, you accept the following terms.",
    sections: [
      { heading: "Purpose of the site", paragraphs: ["This site presents the clinic, its care, its opening hours and ways to get in touch."] },
      { heading: "Appointment requests", paragraphs: ["The appointment buttons open WhatsApp with a prepared message. Sending that message is a request. The appointment is set only once the clinic’s team confirms it.", "Terms for cancellations and late arrivals: [to be confirmed by the clinic]."] },
      { heading: "General information", paragraphs: ["The published advice is general. It does not take your situation into account and does not replace the opinion of a health professional. No result is guaranteed."] },
      { heading: "Emergencies", paragraphs: ["This site and the clinic’s WhatsApp number are not emergency services."] },
      { heading: "External links", paragraphs: ["The clinic is not responsible for the content of third-party sites reached from these pages."] },
      { heading: "Governing law", paragraphs: ["These terms are governed by Algerian law. Effective date: [to be confirmed]."] },
    ],
  },
};
