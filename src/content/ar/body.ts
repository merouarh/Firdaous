import type { SiteContent } from "../types";

export const body: SiteContent["body"] = {
  neck: { name: "الرقبة", complaints: ["تيبّس عند الاستيقاظ", "توتر بعد يوم أمام الشاشة", "صعوبة في إدارة الرأس"], note: "ألم الرقبة بعد صدمة أو المصحوب بتنميل يجب أن يراه طبيب أولًا.", services: ["kinesitherapie", "osteopathie", "massage-curatif"] },
  shoulder: { name: "الكتف", complaints: ["صعوبة في رفع الذراع", "ألم ليلي عند النوم على الجانب", "تيبّس بعد فترة من التثبيت"], note: "يشمل التقييم الكتف، وكذلك الرقبة وأعلى الظهر.", services: ["kinesitherapie", "reeducation-sportive", "massage-curatif"] },
  back: { name: "الظهر", complaints: ["ألم في أسفل الظهر", "تيبّس بعد الجلوس الطويل", "صعوبة في الانحناء أو الحمل"], note: "ضعف القوة في إحدى الساقين أو اضطرابات التبول مع ألم الظهر تستدعي رأيًا طبيًا عاجلًا.", services: ["kinesitherapie", "osteopathie", "massage-curatif"] },
  elbow: { name: "المرفق", complaints: ["ألم عند القبض على شيء أو رفعه", "انزعاج مرتبط بحركات متكررة", "صعوبة في مدّ الذراع بالكامل"], note: "يهتم المختص أيضًا بحركاتك في العمل أو الرياضة.", services: ["kinesitherapie", "reeducation-sportive"] },
  wrist: { name: "المعصم", complaints: ["تيبّس بعد نزع الجبس", "انزعاج عند الاتكاء على اليد", "تعب بعد حركات متكررة"], note: "بعد السقوط، يلزم رأي طبي لاستبعاد وجود كسر.", services: ["kinesitherapie", "reeducation-rhumatismale-neurologique"] },
  hip: { name: "الورك", complaints: ["انزعاج عند المشي أو صعود الدرج", "تيبّس عند النهوض من الكرسي", "التعافي بعد عملية جراحية"], note: "المشي والتوازن جزء من التقييم.", services: ["kinesitherapie", "reeducation-rhumatismale-neurologique"] },
  knee: { name: "الركبة", complaints: ["ألم عند استعمال الدرج", "إحساس بعدم الثبات", "تيبّس بعد عملية أو إصابة"], note: "الركبة المتورمة جدًا أو العالقة بعد صدمة يجب أن يراها طبيب بسرعة.", services: ["kinesitherapie", "reeducation-sportive", "reeducation-rhumatismale-neurologique"] },
  ankle: { name: "الكاحل", complaints: ["ما بعد الالتواء", "إحساس بأن الكاحل لا يثبت", "تيبّس في بداية المشي"], note: "كثيرًا ما يحتل العمل على التوازن مكانة مهمة.", services: ["kinesitherapie", "reeducation-sportive"] },
  foot: { name: "القدم", complaints: ["ألم أسفل القدم عند الخطوات الأولى", "انزعاج عند الوقوف الطويل", "عدم راحة أثناء الجري أو المشي"], note: "أحضر الحذاء الذي تلبسه أكثر: فتآكله يعطي مؤشرات مفيدة.", services: ["kinesitherapie", "reeducation-sportive"] },
};
