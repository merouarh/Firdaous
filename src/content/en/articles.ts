import type { SiteContent } from "../types";

export const articles: SiteContent["articles"] = {
  "posture-au-quotidien": {
    title: "Posture: moving often beats sitting up straight",
    topic: "Posture",
    excerpt: "There is no perfect position. What tires the body most is never changing it.",
    metaDescription: "Desk work, screens and phones: simple ways to ease the back and neck by varying your position through the day.",
    sections: [
      { heading: "The best position is the next one", paragraphs: ["We are often told to sit up straight. In practice, even a good position becomes uncomfortable when held too long. Muscles need to alternate between effort and rest.", "Changing position regularly is therefore more useful than trying to stay still and upright."] },
      { heading: "Set up your workspace", paragraphs: ["A few simple adjustments make sitting less tiring."], list: ["The top of the screen roughly at eye level", "Forearms supported, shoulders relaxed", "Feet flat on the floor or on a support", "The phone raised towards your face rather than your head bent down"] },
      { heading: "Create chances to move", paragraphs: ["Stand up for phone calls, walk during a break, fetch a glass of water from another room. These small movements count.", "If pain continues despite these changes, an assessment helps to understand where it comes from."] },
    ],
  },
  "sante-du-dos": {
    title: "Back pain: why staying active often helps",
    topic: "Back health",
    excerpt: "Long rest is no longer the first answer. Here is what to know, and the signs to watch for.",
    metaDescription: "Back pain: why staying active often helps, how to carry a load, and which signs need prompt medical advice.",
    sections: [
      { heading: "A common problem", paragraphs: ["Most people have back pain at some point. In many cases the pain eases with time.", "Staying in bed for long tends to stiffen the back and weaken the muscles. When possible, keeping up gentle activity is generally preferable."] },
      { heading: "Carry without tensing up", paragraphs: ["There is no need to be afraid of carrying things. It is a matter of organising the task."], list: ["Bring the load close to the body", "Use your legs as much as your back", "Split the weight over several trips", "Avoid lifting and twisting at the same time"] },
      { heading: "Signs to act on", paragraphs: ["See a doctor without delay in the following situations."], list: ["Loss of strength or feeling in a leg", "Trouble urinating or with bowel movements", "Fever along with the pain", "Pain after a fall or accident"] },
    ],
  },
  "mobilite-articulaire": {
    title: "Keeping your joints mobile",
    topic: "Joint mobility",
    excerpt: "A joint that moves little becomes stiff. Simple, regular movement helps maintain its range.",
    metaDescription: "Why joints become stiff and how to maintain their mobility with gentle, regular movement.",
    sections: [
      { heading: "Why joints become stiff", paragraphs: ["Immobilisation, pain or simply sedentary days reduce the range you use. Little by little, the body gets used to these narrower limits.", "Moving gently and often helps preserve the range you have."] },
      { heading: "Simple principles", paragraphs: ["Movement should stay comfortable."], list: ["Start with a small range", "Move slowly, without jerking", "Breathe normally", "Stop if you feel sharp pain"] },
      { heading: "After an injury or operation", paragraphs: ["The movements you are allowed to do depend on healing and on instructions from your surgeon or doctor.", "In this case, do not improvise. Follow a programme drawn up with a professional."] },
    ],
  },
  "recuperation-sportive": {
    title: "Recovering after exercise",
    topic: "Sports recovery",
    excerpt: "Making progress also means giving the body time to adapt between two sessions.",
    metaDescription: "Sleep, gradual progress, soreness or injury: the essentials of recovering well after sport.",
    sections: [
      { heading: "Recovery is part of training", paragraphs: ["During exercise, tissues are put under load. They adapt afterwards, at rest. Without that time, fatigue builds up.", "Sleep, enough food and hydration remain the basics, ahead of any accessory."] },
      { heading: "Soreness or injury?", paragraphs: ["Soreness often appears the next day, on both sides, and eases within a few days.", "Sudden, localised pain with swelling or loss of strength suggests an injury instead. It is then better to stop and seek advice."] },
      { heading: "Return gradually", paragraphs: ["After a break, fitness and motivation often return faster than tendons do."], list: ["Restart below your usual level", "Increase one thing at a time: duration, intensity or frequency", "Plan some lighter days"] },
    ],
  },
  "bien-s-etirer": {
    title: "Stretching: what it offers, and its limits",
    topic: "Stretching",
    excerpt: "Stretching maintains flexibility. It is neither compulsory nor complete protection against injury.",
    metaDescription: "What stretching is for, when to do it and how to stretch gently without straining your joints.",
    sections: [
      { heading: "What stretching is for", paragraphs: ["Done regularly, it can improve flexibility and bring a feeling of ease.", "It is not enough on its own to prevent injuries. Strength and gradual progress matter just as much."] },
      { heading: "Stretch gently", paragraphs: ["Some general guidance for a person without an injury."], list: ["Preferably stretch when the body is already warm", "Look for light tension, never pain", "Hold still rather than bouncing", "Keep breathing calmly"] },
      { heading: "When to hold off", paragraphs: ["Avoid stretching a recently injured muscle or an unstable joint. After an injury, ask for an assessment first."] },
    ],
  },
  "bouger-chaque-jour": {
    title: "Moving every day, at any age",
    topic: "Daily movement",
    excerpt: "Walking, climbing stairs, gardening: ordinary movements maintain strength and balance.",
    metaDescription: "Simple ideas for bringing movement into daily life and maintaining strength, balance and independence at any age.",
    sections: [
      { heading: "A little is better than nothing", paragraphs: ["You do not need intense sport to benefit. A few minutes, repeated through the day, already make a change."] },
      { heading: "Simple opportunities", paragraphs: ["Choose what fits easily into your day."], list: ["Walk short journeys", "Take the stairs when you can", "Stand up several times during long periods of sitting", "Garden, cook, play with children"] },
      { heading: "Balance supports independence", paragraphs: ["With age, balance and leg strength deserve particular attention. They help you get around with confidence.", "If you have fallen before or have a long-term condition, ask your doctor or a physiotherapist for advice before starting a new activity."] },
    ],
  },
  "comprendre-la-reeducation": {
    title: "Understanding rehabilitation so you can take part",
    topic: "Rehabilitation",
    excerpt: "Rehabilitation is shared work. Knowing what to expect helps you keep going.",
    metaDescription: "How rehabilitation works, why progress is rarely linear and how to take an active part in it.",
    sections: [
      { heading: "You play an active part", paragraphs: ["The practitioner assesses, guides and adjusts. On your side, being regular and giving feedback steers the work.", "Say what bothers you, what worries you and what you would like to do again."] },
      { heading: "Progress is rarely linear", paragraphs: ["Some weeks are easy and others less so. A more sensitive day does not mean you are back where you started.", "Write down what you manage to do. It often says more than the day’s pain."] },
      { heading: "Prepare for your sessions", paragraphs: ["A few habits make follow-up easier."], list: ["Bring your test results and medical letters", "Wear loose clothing", "Mention any new treatment or symptom", "Let the clinic know if you cannot come"] },
    ],
  },
};
