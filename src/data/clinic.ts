/**
 * Verified clinic facts. This is the only place to edit phone numbers,
 * address, links and opening hours.
 */
export const clinic = {
  name: "Cabinet El-Firdaous",
  nameAr: "عيادة الفردوس",
  phones: [
    { display: "0554 16 79 02", tel: "+213554167902", whatsapp: true },
    { display: "027 77 05 86", tel: "+21327770586", whatsapp: false },
    { display: "06 73 02 69 96", tel: "+213673026996", whatsapp: false },
  ],
  whatsapp: "213554167902",
  facebook: "https://www.facebook.com/CabinetElfirdaous",
  maps: "https://share.google/IZfBCc36fP1k9VlQB",
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Cabinet El-Firdaous, Cité Bensouna, Chlef, Algérie") +
    "&z=16&output=embed",
  hours: [
    { open: "08:00", close: "12:00" },
    { open: "14:00", close: "17:00" },
  ],
} as const;

export type Audience = "women" | "men" | "closed";
export type DayKey = "sat" | "sun" | "mon" | "tue" | "wed" | "thu" | "fri";

/** Algerian week order. `js` is the Date.getDay() index. */
export const week: { key: DayKey; js: number; schema: string; audience: Audience }[] = [
  { key: "sat", js: 6, schema: "Saturday", audience: "women" },
  { key: "sun", js: 0, schema: "Sunday", audience: "men" },
  { key: "mon", js: 1, schema: "Monday", audience: "women" },
  { key: "tue", js: 2, schema: "Tuesday", audience: "men" },
  { key: "wed", js: 3, schema: "Wednesday", audience: "women" },
  { key: "thu", js: 4, schema: "Thursday", audience: "men" },
  { key: "fri", js: 5, schema: "Friday", audience: "closed" },
];

export const whatsappUrl = (message: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
