import type { SiteContent } from "../types";

export const services: SiteContent["services"] = {
  kinesitherapie: {
    name: "Physiotherapy",
    short: "Regain movement, strength and ease after pain, an injury or an operation.",
    lead: "Care through movement and hands-on work, built around what you need to do again in daily life.",
    description: [
      "Physiotherapy supports people whose mobility is limited by pain, stiffness, an injury or the after-effects of surgery. It combines the practitioner’s manual work with movements suited to what you can do.",
      "At Cabinet El-Firdaous, care starts with a conversation and an assessment. The pace and content of the sessions are then adjusted to your situation and progress.",
    ],
    needs: ["Back, neck or shoulder pain", "A stiff joint", "Recovery after a fracture or sprain", "Recovery after surgery", "Loss of strength after immobilisation"],
    objectives: ["Work on the mobility of the joints involved", "Strengthen muscles gradually", "Return to useful movements: walking, bending, carrying", "Learn how to look after the sensitive area"],
    session: ["You describe what bothers you and what it stops you doing.", "The practitioner assesses your movement and comfort.", "The session combines manual work and guided movement.", "You review progress together before the next session."],
    faq: [
      { q: "Should I bring my medical records?", a: "Yes, if you have any. X-rays, MRI scans, reports or a letter from your doctor help the practitioner understand your situation." },
      { q: "Are the sessions painful?", a: "The work is adapted to what you can tolerate. Tell the practitioner what you feel during the session so they can adjust." },
    ],
    metaTitle: "Physiotherapy in Chlef",
    metaDescription: "Physiotherapy in Chlef at Cabinet El-Firdaous: assessment, hands-on care and gradual rehabilitation for the back, joints and recovery after surgery.",
  },
  osteopathie: {
    name: "Osteopathy",
    short: "A hands-on, whole-body approach to tension and restricted movement.",
    lead: "Attentive hands, attention to the whole body and techniques adjusted to your comfort.",
    description: [
      "Osteopathy is a manual approach. It looks at how the different parts of the body move and how they work together.",
      "It does not replace a diagnosis or medical treatment. If your situation calls for a medical opinion, the practitioner will ask you to see your doctor.",
    ],
    needs: ["Back or neck tension", "A feeling of being blocked or stiff", "Discomfort from staying in one position", "Discomfort during certain movements"],
    objectives: ["Look for greater ease of movement", "Reduce the feeling of tension", "Better understand what keeps the discomfort going"],
    session: ["A conversation about your history and current discomfort.", "An observation of your posture and movement.", "Manual techniques, explained before they are carried out.", "Simple recommendations for the following days."],
    faq: [
      { q: "How is it different from physiotherapy?", a: "Osteopathy is a whole-body manual approach. Physiotherapy relies more on rehabilitation and gradual exercise. The assessment helps direct you." },
      { q: "Is there anything I should mention beforehand?", a: "Yes: pregnancy, recent surgery, a fracture, osteoporosis, current treatment or a known illness. Mention it when you first get in touch." },
    ],
    metaTitle: "Osteopathy in Chlef",
    metaDescription: "Osteopathy in Chlef at Cabinet El-Firdaous: a hands-on, whole-body approach to tension and restricted movement, starting with an assessment.",
  },
  "reeducation-sportive": {
    name: "Sports rehabilitation",
    short: "Return to sport in stages after an injury, without skipping steps.",
    lead: "From injury to the field, a clear progression one stage at a time.",
    description: [
      "Sports rehabilitation is for anyone who is physically active, in a club or for pleasure, and needs to recover from an injury.",
      "The work moves in stages: regain mobility, rebuild strength, then reintroduce the movements of your sport. Moving from one stage to the next depends on your progress, not on a fixed calendar.",
    ],
    needs: ["Ankle or knee sprains", "Muscle injuries and fatigue", "Tendon pain", "Return after sport-related surgery"],
    objectives: ["Regain range of movement", "Rebuild strength and balance", "Prepare a gradual return to activity", "Identify movements that overload the injured area"],
    session: ["The practitioner reviews the injury and your sport.", "They assess mobility, strength and balance.", "You carry out gradual, supervised exercises.", "The load is reassessed as sessions go on."],
    faq: [
      { q: "When can I go back to sport?", a: "It depends on the injury and your progress. The practitioner discusses it with you as sessions go on, alongside your doctor’s advice." },
      { q: "Can I keep training during rehabilitation?", a: "Sometimes, with an adapted activity. Ask during the assessment rather than restarting on your own." },
    ],
    metaTitle: "Sports rehabilitation in Chlef",
    metaDescription: "Sports rehabilitation in Chlef: sprains, muscle injuries, tendon pain. A gradual, supervised return to sport at Cabinet El-Firdaous.",
  },
  "massage-curatif": {
    name: "Therapeutic massage",
    short: "Massage focused on tense or painful areas, as part of your care.",
    lead: "Precise work on the tissues, where tension gets in the way of movement.",
    description: [
      "Therapeutic massage focuses on a specific area. It aims to loosen the tissues and make movement more comfortable.",
      "It can accompany rehabilitation. The practitioner adapts the pressure and duration to how you feel and to your health.",
    ],
    needs: ["Muscle knots and tension", "A stiff back, neck or shoulders", "Muscles tired by effort or work", "Discomfort after immobilisation"],
    objectives: ["Loosen the treated area", "Reduce the feeling of tension", "Prepare or complement rehabilitation work"],
    session: ["You point out the area and share your history.", "The practitioner checks that massage is appropriate.", "The massage is given with adjusted pressure.", "You talk about how it felt and what comes next."],
    faq: [
      { q: "Is it different from relaxing massage?", a: "Yes. Therapeutic massage targets a specific area and need. Relaxing massage aims to relax the whole body." },
      { q: "Are there reasons not to have one?", a: "Yes, such as fever, a wound, acute inflammation or a history of phlebitis. Mention any health problem before the session." },
    ],
    metaTitle: "Therapeutic massage in Chlef",
    metaDescription: "Therapeutic massage in Chlef: focused work on muscle knots and tension at Cabinet El-Firdaous, with separate days for women and men.",
  },
  "massage-relaxant": {
    name: "Relaxing massage",
    short: "A quiet moment to let go of everyday tension.",
    lead: "Slow down, breathe and let the body relax.",
    description: [
      "Relaxing massage is about rest. The movements are slow, steady and enveloping.",
      "This is a well-being session and is not intended to treat an illness. If pain persists, a physiotherapy assessment is more suitable.",
    ],
    needs: ["General tiredness", "Tension linked to stress", "A need for a break and some rest", "Heavy muscles after a busy week"],
    objectives: ["Encourage relaxation", "Release surface tension", "Take some time for yourself"],
    session: ["A short conversation about what you would like.", "A check for any precautions.", "A massage with slow, continuous movements.", "A few minutes to get up gently."],
    faq: [
      { q: "Can I choose the pressure?", a: "Yes. Say so at the start or during the session and the practitioner will adapt." },
      { q: "Do I need to have a health problem?", a: "No. Relaxing massage answers a need for rest. Do mention any known health condition." },
    ],
    metaTitle: "Relaxing massage in Chlef",
    metaDescription: "Relaxing massage in Chlef at Cabinet El-Firdaous: slow movements to release everyday tension, with separate days for women and men.",
  },
  "reeducation-rhumatismale-neurologique": {
    name: "Rheumatic and neurological rehabilitation",
    compactName: "Neurological and rheumatic care",
    short: "Preserve movement and independence when illness affects the joints or nervous system.",
    lead: "Patient, regular support centred on the movements that matter to you.",
    description: [
      "Some conditions of the joints and nervous system change the way a person moves. Rehabilitation supports them over time, at their own pace, alongside medical follow-up.",
      "The goals are practical: standing up, walking, holding an object, keeping balance. They are set with you and, if you wish, with your family.",
    ],
    needs: ["Osteoarthritis and joint stiffness", "Rheumatic conditions monitored by a doctor", "Recovery after a stroke", "Balance or walking difficulties of neurological origin"],
    objectives: ["Maintain joint mobility", "Work on walking and balance", "Support independence in daily movements", "Match effort to fatigue"],
    session: ["A conversation with you and, if needed, a relative.", "An assessment of movement and balance.", "Guided movements, with breaks.", "Regular follow-up to adjust the goals."],
    faq: [
      { q: "Can a relative come with me?", a: "Contact the clinic before you come. The team will explain how this can be arranged, given the separate days for women and men." },
      { q: "Does rehabilitation replace my treatment?", a: "No. It complements your doctor’s follow-up. Never change a treatment without their advice." },
    ],
    metaTitle: "Neurological and rheumatic rehabilitation in Chlef",
    metaDescription: "Functional rehabilitation in Chlef for rheumatic and neurological conditions: mobility, walking, balance and independence in daily life.",
  },
};
