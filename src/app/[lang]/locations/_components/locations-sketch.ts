export interface SketchCity {
  id: string;
  name: string;
  nameAr: string;
  country: "sa" | "ae" | "qa" | "gcc";
  code: string;
  codeAr?: string;
  lat: number;
  lon: number;
  href: string;
  status: "Direct operations" | "Regional coverage" | "On request via partners";
  statusAr: "تشغيل مباشر" | "تغطية إقليمية" | "عند الطلب عبر الشركاء";
}

export interface SketchCountry {
  id: "sa" | "ae" | "qa" | "gcc";
  name: string;
  nameAr: string;
  view: [number, number, number]; // [lon, lat, zoom]
  title: string;
  titleAr: string;
  dirLabel: string;
  dirLabelAr: string;
  dirHref: string;
  partnerLinks?: Array<{ label: string; labelAr: string; href: string }>;
  intro: string[];
  introAr: string[];
  bullets: string[];
  bulletsAr: string[];
  outro: string[];
  outroAr: string[];
}

export interface OfficeLine {
  hasLabel: boolean;
  label: string;
  labelAr: string;
  address: string;
  addressAr: string;
  phone: string;
}

export interface SketchOffice {
  tag: string;
  tagAr: string;
  name: string;
  nameAr: string;
  text: string;
  textAr: string;
  lines: OfficeLine[];
}

export interface SketchAirport {
  code: string;
  name: string;
  nameAr: string;
  scope: string;
  scopeAr: string;
}

export interface SketchRoute {
  from: string;
  fromAr: string;
  to: string;
  toAr: string;
  description: string;
  descriptionAr: string;
  duration?: string;
  durationAr?: string;
}

export interface SketchFaq {
  q: string;
  qAr: string;
  a: string;
  aAr: string;
}

export interface TextSegment {
  t: string;
  ph: boolean;
  txt: boolean;
}

export function seg(text: string): TextSegment[] {
  const out: TextSegment[] = [];
  text.split(/(\[[^\]]+\])/).forEach((t) => {
    if (t) {
      const isPh = /^\[.*\]$/.test(t);
      out.push({ t, ph: isPh, txt: !isPh });
    }
  });
  return out;
}

export const SKETCH_CITIES: SketchCity[] = [
  { id: "riyadh", name: "Riyadh", nameAr: "الرياض", country: "sa", code: "RUH", lat: 24.7136, lon: 46.6753, href: "/locations/saudi-arabia/riyadh", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "jeddah", name: "Jeddah", nameAr: "جدة", country: "sa", code: "JED", lat: 21.5433, lon: 39.1728, href: "/locations/saudi-arabia/jeddah", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "makkah", name: "Makkah", nameAr: "مكة المكرمة", country: "sa", code: "via JED", codeAr: "عبر JED", lat: 21.3891, lon: 39.8579, href: "/locations/saudi-arabia/mecca", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "madinah", name: "Madinah", nameAr: "المدينة المنورة", country: "sa", code: "MED", lat: 24.5247, lon: 39.5692, href: "/locations/saudi-arabia/medina", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "dammam", name: "Dammam", nameAr: "الدمام", country: "sa", code: "DMM", lat: 26.4207, lon: 50.0888, href: "/locations/saudi-arabia/dammam", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "khobar", name: "Al Khobar", nameAr: "الخبر", country: "sa", code: "via DMM", codeAr: "عبر DMM", lat: 26.2172, lon: 50.1971, href: "/locations/saudi-arabia/al-khobar", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "alula", name: "AlUla", nameAr: "العُلا", country: "sa", code: "ULH", lat: 26.6084, lon: 37.9232, href: "/locations/saudi-arabia/al-ula", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "tabuk", name: "Tabuk", nameAr: "تبوك", country: "sa", code: "TUU", lat: 28.3835, lon: 36.5662, href: "/locations/saudi-arabia/tabuk", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "neom", name: "NEOM", nameAr: "نيوم", country: "sa", code: "NUM", lat: 27.95, lon: 35.30, href: "/locations/saudi-arabia/neom", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "abha", name: "Abha", nameAr: "أبها", country: "sa", code: "AHB", lat: 18.2164, lon: 42.5053, href: "/locations/saudi-arabia/abha", status: "Regional coverage", statusAr: "تغطية إقليمية" },
  { id: "qassim", name: "Al Qassim", nameAr: "القصيم", country: "sa", code: "ELQ", lat: 26.3260, lon: 43.9750, href: "/locations/saudi-arabia/al-qasim", status: "Regional coverage", statusAr: "تغطية إقليمية" },
  { id: "jizan", name: "Jizan", nameAr: "جازان", country: "sa", code: "GIZ", lat: 16.8892, lon: 42.5511, href: "/locations/saudi-arabia/jizan", status: "Regional coverage", statusAr: "تغطية إقليمية" },
  { id: "dubai", name: "Dubai", nameAr: "دبي", country: "ae", code: "DXB · DWC", lat: 25.2048, lon: 55.2708, href: "/locations/uae/dubai", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "abudhabi", name: "Abu Dhabi", nameAr: "أبوظبي", country: "ae", code: "AUH", lat: 24.4539, lon: 54.3773, href: "/locations/uae/abu-dhabi", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "sharjah", name: "Sharjah", nameAr: "الشارقة", country: "ae", code: "SHJ", lat: 25.3463, lon: 55.4209, href: "/locations/uae/sharjah", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "ajman", name: "Ajman", nameAr: "عجمان", country: "ae", code: "via SHJ", codeAr: "عبر SHJ", lat: 25.4052, lon: 55.5136, href: "/locations/uae/ajman", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "alain", name: "Al Ain", nameAr: "العين", country: "ae", code: "AAN", lat: 24.2075, lon: 55.7447, href: "/locations/uae/al-ain", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "rak", name: "Ras Al Khaimah", nameAr: "رأس الخيمة", country: "ae", code: "RKT", lat: 25.8007, lon: 55.9762, href: "/locations/uae/ras-al-khaimah", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "fujairah", name: "Fujairah", nameAr: "الفجيرة", country: "ae", code: "FJR", lat: 25.1288, lon: 56.3265, href: "/locations/uae/fujairah", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "uaq", name: "Umm Al Quwain", nameAr: "أم القيوين", country: "ae", code: "via SHJ", codeAr: "عبر SHJ", lat: 25.5647, lon: 55.5552, href: "/locations/uae/umm-al-quwain", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "doha", name: "Doha", nameAr: "الدوحة", country: "qa", code: "DOH", lat: 25.2854, lon: 51.5310, href: "/locations/qatar/doha", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "lusail", name: "Lusail", nameAr: "لوسيل", country: "qa", code: "via DOH", codeAr: "عبر DOH", lat: 25.4180, lon: 51.4900, href: "/locations/qatar/lusail", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "wakrah", name: "Al Wakrah", nameAr: "الوكرة", country: "qa", code: "via DOH", codeAr: "عبر DOH", lat: 25.1659, lon: 51.5976, href: "/locations/qatar/al-wakrah", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "khor", name: "Al Khor", nameAr: "الخور", country: "qa", code: "via DOH", codeAr: "عبر DOH", lat: 25.6839, lon: 51.5058, href: "/locations/qatar/al-khor", status: "Direct operations", statusAr: "تشغيل مباشر" },
  { id: "manama", name: "Manama", nameAr: "المنامة", country: "gcc", code: "Bahrain", codeAr: "البحرين", lat: 26.2285, lon: 50.5860, href: "/locations/bahrain", status: "On request via partners", statusAr: "عند الطلب عبر الشركاء" },
  { id: "kuwait", name: "Kuwait City", nameAr: "مدينة الكويت", country: "gcc", code: "Kuwait", codeAr: "الكويت", lat: 29.3759, lon: 47.9774, href: "/locations/kuwait", status: "On request via partners", statusAr: "عند الطلب عبر الشركاء" },
  { id: "muscat", name: "Muscat", nameAr: "مسقط", country: "gcc", code: "Oman", codeAr: "عُمان", lat: 23.5880, lon: 58.3829, href: "/locations/oman", status: "On request via partners", statusAr: "عند الطلب عبر الشركاء" },
];

export const SKETCH_COUNTRIES: SketchCountry[] = [
  {
    id: "sa",
    name: "Saudi Arabia",
    nameAr: "المملكة العربية السعودية",
    view: [44.5, 23.5, 2.2],
    title: "Kingdom of Saudi Arabia",
    titleAr: "المملكة العربية السعودية",
    dirLabel: "Saudi Arabia locations",
    dirLabelAr: "مواقع المملكة العربية السعودية",
    dirHref: "/locations/saudi-arabia",
    intro: [
      "Direct operations across Riyadh (RUH), Jeddah (JED), Makkah (via JED), Madinah (MED), Dammam (DMM), Al Khobar (via DMM), AlUla (ULH), Tabuk (TUU), and NEOM (NUM).",
      "Regional coverage across Abha (AHB), Al Qassim (ELQ), Jizan (GIZ), Hail (HAS), Jubail, Najran (EAM), Taif (TIF), and Yanbu (YNB).",
    ],
    introAr: [
      "تشغيل مباشر في الرياض (RUH)، وجدة (JED)، ومكة المكرمة (عبر JED)، والمدينة المنورة (MED)، والدمام (DMM)، والخبر (عبر DMM)، والعُلا (ULH)، وتبوك (TUU)، ونيوم (NUM).",
      "تغطية إقليمية في أبها (AHB)، والقصيم (ELQ)، وجازان (GIZ)، وحائل (HAS)، والجبيل، ونجران (EAM)، والطائف (TIF)، وينبع (YNB).",
    ],
    bullets: [],
    bulletsAr: [],
    outro: [],
    outroAr: [],
  },
  {
    id: "ae",
    name: "United Arab Emirates",
    nameAr: "الإمارات العربية المتحدة",
    view: [55.4, 25.0, 4.5],
    title: "United Arab Emirates",
    titleAr: "الإمارات العربية المتحدة",
    dirLabel: "United Arab Emirates locations",
    dirLabelAr: "مواقع الإمارات العربية المتحدة",
    dirHref: "/locations/uae",
    intro: [
      "Direct operations across Dubai (DXB, DWC), Abu Dhabi (AUH), Sharjah (SHJ), Ajman, Al Ain, Ras Al Khaimah (RKT), Fujairah (FJR), and Umm Al Quwain.",
    ],
    introAr: [
      "تشغيل مباشر في دبي (DXB و DWC)، وأبوظبي (AUH)، والشارقة (SHJ)، وعجمان، والعين، ورأس الخيمة (RKT)، والفجيرة (FJR)، وأم القيوين.",
    ],
    bullets: [
      "Dubai (DXB & DWC) with direct operations",
      "Abu Dhabi (AUH) and Al Ain with direct operations",
      "Sharjah, Ajman and Umm Al Quwain with direct operations",
      "Ras Al Khaimah and Fujairah with direct operations",
    ],
    bulletsAr: [
      "تشغيل مباشر في دبي (DXB و DWC)",
      "تشغيل مباشر في أبوظبي (AUH) والعين",
      "تشغيل مباشر في الشارقة وعجمان وأم القيوين",
      "تشغيل مباشر في رأس الخيمة والفجيرة",
    ],
    outro: [],
    outroAr: [],
  },
  {
    id: "qa",
    name: "Qatar",
    nameAr: "دولة قطر",
    view: [51.3, 25.3, 5.5],
    title: "State of Qatar",
    titleAr: "دولة قطر",
    dirLabel: "Qatar locations",
    dirLabelAr: "مواقع دولة قطر",
    dirHref: "/locations/qatar",
    intro: [
      "Direct operations across Doha (DOH), Lusail, Al Wakrah, and Al Khor, connecting Hamad International Airport to central ministries, financial hubs, and stadium venues.",
    ],
    introAr: [
      "تشغيل مباشر في الدوحة (DOH)، ولوسيل، والوكرة، والخور، مع ربط مطار حمد الدولي بالوزارات المركزية والمراكز المالية ومواقع الملاعب.",
    ],
    bullets: [],
    bulletsAr: [],
    outro: [],
    outroAr: [],
  },
  {
    id: "gcc",
    name: "Other Gulf destinations",
    nameAr: "وجهات خليجية أخرى",
    view: [52, 26, 1.7],
    title: "Bahrain, Kuwait & Oman",
    titleAr: "البحرين والكويت وعُمان",
    dirLabel: "Bahrain locations",
    dirLabelAr: "مواقع البحرين",
    dirHref: "/locations/bahrain",
    partnerLinks: [
      { label: "Bahrain locations", labelAr: "مواقع البحرين", href: "/locations/bahrain" },
      { label: "Kuwait locations", labelAr: "مواقع الكويت", href: "/locations/kuwait" },
      { label: "Oman locations", labelAr: "مواقع عُمان", href: "/locations/oman" },
    ],
    intro: [
      "AB provides managed executive ground mobility across all six Gulf Cooperation Council (GCC) member states through vetted regional partners.",
    ],
    introAr: [
      "توفّر AB خدمات تنقّل بري تنفيذي مُدارة في جميع الدول الست الأعضاء في مجلس التعاون لدول الخليج العربية عبر شركاء إقليميين معتمدين.",
    ],
    bullets: [
      "Kingdom of Bahrain: Manama, Riffa, and Muharraq — 24/7 transfers to Bahrain International Airport (BAH) and King Fahd Causeway cross-border links.",
      "State of Kuwait: Kuwait City, Hawalli, Farwaniya, Al Ahmadi, and Salmiya — serving Kuwait International Airport (KWI) and executive oil sector corridors.",
      "Sultanate of Oman: Muscat (MCT), Salalah (SLL), Sohar (SOH), and Nizwa — luxury touring, business mobility, and VIP airport services.",
    ],
    bulletsAr: [
      "مملكة البحرين: عمليات إقليمية في المنامة والرفاع والمحرق، مع رحلات نقل على مدار الساعة إلى مطار البحرين الدولي (BAH) وروابط عابرة للحدود عبر جسر الملك فهد.",
      "دولة الكويت: عمليات إقليمية في مدينة الكويت وحولي والفروانية والأحمدي والسالمية، تخدم مطار الكويت الدولي (KWI) وممرات تنقّل التنفيذيين في قطاع النفط.",
      "سلطنة عُمان: عمليات إقليمية في مسقط (MCT) وصلالة (SLL) وصحار (SOH) ونزوى، تقدّم جولات سياحية فاخرة وخدمات تنقّل لرجال الأعمال وخدمات مطارات لكبار الشخصيات.",
    ],
    outro: [
      "Access our partner directories for Bahrain locations, Kuwait locations and Oman locations to arrange regional transport.",
    ],
    outroAr: [
      "استعرض أدلة الشركاء لمواقع البحرين والكويت وعُمان لترتيب خدمات النقل الإقليمية.",
    ],
  },
];

export const SKETCH_OFFICES: SketchOffice[] = [
  {
    tag: "Kingdom of Saudi Arabia",
    tagAr: "المملكة العربية السعودية",
    name: "Riyadh (Headquarters & 24/7 Dispatch)",
    nameAr: "الرياض (المقر الرئيسي والتوجيه التشغيلي على مدار الساعة)",
    text: "Our headquarters and central operations centre coordinates vehicle movements and dispatches professional chauffeurs throughout Saudi Arabia, the UAE and Qatar around the clock.",
    textAr: "يتولّى مقرنا الرئيسي ومركز العمليات المركزي تنسيق حركة المركبات وتوجيه السائقين المحترفين في جميع أنحاء المملكة العربية السعودية والإمارات العربية المتحدة وقطر على مدار الساعة.",
    lines: [
      {
        hasLabel: false,
        label: "",
        labelAr: "",
        address: "Building 3036, Office 08, 2nd Floor, Umar Ibn Abdulaziz Road, Al Malaz, Riyadh, Saudi Arabia",
        addressAr: "مبنى 3036، مكتب 08، الطابق الثاني، طريق عمر بن عبدالعزيز، الملز، الرياض، المملكة العربية السعودية",
        phone: "+966 58 111 8720",
      },
    ],
  },
  {
    tag: "United Arab Emirates",
    tagAr: "الإمارات العربية المتحدة",
    name: "Dubai & Abu Dhabi",
    nameAr: "دبي وأبوظبي",
    text: "Our UAE offices manage executive fleets across all seven emirates, supporting corporate travel from Dubai commercial districts to Abu Dhabi government ministries.",
    textAr: "تدير مكاتبنا في الإمارات العربية المتحدة أساطيل المركبات التنفيذية في الإمارات السبع كافة، وتدعم رحلات الشركات من المناطق التجارية في دبي إلى الوزارات الحكومية في أبوظبي.",
    lines: [
      {
        hasLabel: true,
        label: "Dubai",
        labelAr: "دبي",
        address: "Suite 206, DBC Building, Al Khabaisi, Deira, Dubai, UAE",
        addressAr: "جناح 206، مبنى DBC، الخبيصي، ديرة، دبي، الإمارات العربية المتحدة",
        phone: "+971 50 781 3880",
      },
      {
        hasLabel: true,
        label: "Abu Dhabi",
        labelAr: "أبوظبي",
        address: "Office 03, Mezzanine Floor, Building C57, Abu Dhabi, UAE",
        addressAr: "مكتب 03، طابق الميزانين، مبنى C57، أبوظبي، الإمارات العربية المتحدة",
        phone: "+971 50 918 0556",
      },
    ],
  },
  {
    tag: "State of Qatar",
    tagAr: "دولة قطر",
    name: "Doha",
    nameAr: "الدوحة",
    text: "Our Qatar office manages luxury car bookings, airport arrivals and corporate itineraries throughout central Doha, West Bay commercial towers and Lusail development zones.",
    textAr: "يدير مكتبنا في قطر حجوزات السيارات الفاخرة وخدمات الاستقبال عند الوصول إلى المطار وبرامج رحلات الشركات في وسط الدوحة والأبراج التجارية في الخليج الغربي ومناطق التطوير في لوسيل.",
    lines: [
      {
        hasLabel: false,
        label: "",
        labelAr: "",
        address: "Office 110, Building 100, Zone 26, Street 310, Old Airport Road, Doha, Qatar",
        addressAr: "مكتب 110، مبنى 100، منطقة 26، شارع 310، طريق المطار القديم، الدوحة، قطر",
        phone: "+974 7734 3300",
      },
    ],
  },
];

export const SKETCH_AIRPORTS: SketchAirport[] = [
  {
    code: "RUH",
    name: "King Khalid International Airport (RUH)",
    nameAr: "مطار الملك خالد الدولي (RUH)",
    scope: "Terminal meet and greet with protocol arrivals across all Riyadh terminals",
    scopeAr: "الاستقبال والترحيب في مبنى الركاب مع استقبال بروتوكولي للقادمين في جميع مباني الركاب بالرياض",
  },
  {
    code: "JED",
    name: "King Abdulaziz International Airport (JED)",
    nameAr: "مطار الملك عبدالعزيز الدولي (JED)",
    scope: "Executive Jeddah transfers and direct onward road travel to Makkah",
    scopeAr: "رحلات نقل تنفيذية في جدة مع مواصلة الرحلة برًا مباشرةً إلى مكة المكرمة",
  },
  {
    code: "MED",
    name: "Prince Mohammad bin Abdulaziz International Airport (MED)",
    nameAr: "مطار الأمير محمد بن عبدالعزيز الدولي (MED)",
    scope: "Madinah passenger pickups with connecting regional transfers toward AlUla historical sites",
    scopeAr: "استقبال المسافرين في المدينة المنورة مع رحلات نقل إقليمية موصِلة إلى المواقع التاريخية في العُلا",
  },
  {
    code: "DMM",
    name: "King Fahd International Airport (DMM)",
    nameAr: "مطار الملك فهد الدولي (DMM)",
    scope: "Commercial transfers connecting Dammam, Al Khobar, Dhahran corporate complexes and Jubail",
    scopeAr: "رحلات نقل تجارية تربط الدمام والخبر ومجمّعات الشركات في الظهران والجبيل",
  },
  {
    code: "DXB",
    name: "Dubai International Airport (DXB)",
    nameAr: "مطار دبي الدولي (DXB)",
    scope: "Round the clock arrivals serving central Dubai districts and northern emirates",
    scopeAr: "استقبال القادمين على مدار الساعة لخدمة مناطق وسط دبي والإمارات الشمالية",
  },
  {
    code: "DWC",
    name: "Al Maktoum International Airport (DWC)",
    nameAr: "مطار آل مكتوم الدولي (DWC)",
    scope: "Dubai South logistics corridors, private aviation movements and international event transfers",
    scopeAr: "ممرات الخدمات اللوجستية في دبي الجنوب، وحركة الطيران الخاص، ورحلات النقل للفعاليات الدولية",
  },
  {
    code: "AUH",
    name: "Zayed International Airport (AUH)",
    nameAr: "مطار زايد الدولي (AUH)",
    scope: "Scheduled transfers to Abu Dhabi Corniche, Yas Island venues and Al Ain",
    scopeAr: "رحلات نقل مجدولة إلى كورنيش أبوظبي ومواقع الفعاليات في جزيرة ياس ومدينة العين",
  },
  {
    code: "DOH",
    name: "Hamad International Airport (DOH)",
    nameAr: "مطار حمد الدولي (DOH)",
    scope: "Meet and greet services connecting West Bay towers and Lusail commercial zones",
    scopeAr: "خدمات الاستقبال والترحيب مع التنقل إلى أبراج الخليج الغربي والمناطق التجارية في لوسيل",
  },
];

export const SKETCH_ROUTES: SketchRoute[] = [
  {
    from: "Dubai",
    fromAr: "دبي",
    to: "Abu Dhabi",
    toAr: "أبوظبي",
    description: "Connecting downtown Dubai corporate towers directly to Abu Dhabi government ministries.",
    descriptionAr: "ربط مباشر بين أبراج الشركات في وسط مدينة دبي والوزارات الحكومية في أبوظبي.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
  {
    from: "Riyadh",
    fromAr: "الرياض",
    to: "Dammam",
    toAr: "الدمام",
    description: "Direct point to point highway transport linking the capital to Eastern Province commercial offices.",
    descriptionAr: "نقل مباشر من نقطة إلى نقطة عبر الطرق السريعة يربط العاصمة بالمكاتب التجارية في المنطقة الشرقية.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
  {
    from: "Jeddah",
    fromAr: "جدة",
    to: "Makkah",
    toAr: "مكة المكرمة",
    description: "Executive transfers connecting coastal commercial offices and port facilities with Makkah.",
    descriptionAr: "رحلات نقل تنفيذية تربط المكاتب التجارية الساحلية ومرافق الميناء بمكة المكرمة.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
  {
    from: "Makkah",
    fromAr: "مكة المكرمة",
    to: "Madinah",
    toAr: "المدينة المنورة",
    description: "Comfortable intercity transit between the two holy cities for delegations and executive groups.",
    descriptionAr: "تنقّل مريح بين المدينتين المقدستين للوفود والمجموعات التنفيذية.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
  {
    from: "Doha",
    fromAr: "الدوحة",
    to: "Lusail",
    toAr: "لوسيل",
    description: "Rapid metropolitan corridor linking central Doha financial institutions to Lusail Marina towers.",
    descriptionAr: "ممر حضري سريع يربط المؤسسات المالية في وسط الدوحة بأبراج مارينا لوسيل.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
  {
    from: "Dammam",
    fromAr: "الدمام",
    to: "Al Khobar",
    toAr: "الخبر",
    description: "Short distance corporate transfers throughout the Eastern Province industrial and commercial triangle.",
    descriptionAr: "رحلات نقل قصيرة للشركات في أنحاء المثلث الصناعي والتجاري بالمنطقة الشرقية.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
  {
    from: "Abu Dhabi",
    fromAr: "أبوظبي",
    to: "Al Ain",
    toAr: "العين",
    description: "Point to point transport from the federal capital to inland business centres in Al Ain.",
    descriptionAr: "نقل مباشر من نقطة إلى نقطة من العاصمة الاتحادية إلى مراكز الأعمال الداخلية في العين.",
    duration: "Approx. [Confirm]",
    durationAr: "حوالي [يُرجى التأكيد]",
  },
];

export const SKETCH_FAQS: SketchFaq[] = [
  {
    q: "Which countries are covered directly by AB chauffeur service locations GCC?",
    qAr: "ما الدول التي تغطيها مواقع خدمات السائق الخاص من AB في دول مجلس التعاون الخليجي بشكل مباشر؟",
    a: "AB operates direct ground transportation across Saudi Arabia, all seven emirates of the United Arab Emirates and Qatar. Our physical offices in Riyadh, Dubai, Abu Dhabi and Doha oversee daily fleet operations, airport arrivals and corporate itineraries. Travel in Bahrain, Kuwait and Oman is arranged on request through vetted regional partners.",
    aAr: "تشغّل AB خدمات النقل البري مباشرةً في المملكة العربية السعودية، وفي إمارات دولة الإمارات العربية المتحدة السبع جميعها، وفي قطر. تشرف مكاتبنا الفعلية في الرياض ودبي وأبوظبي والدوحة على عمليات الأسطول اليومية واستقبال القادمين في المطارات وبرامج رحلات الشركات. تُرتَّب الرحلات في البحرين والكويت وعُمان عند الطلب من خلال شركاء إقليميين خضعوا للتحقق.",
  },
  {
    q: "What vehicles are available across your Gulf operational zones?",
    qAr: "ما المركبات المتاحة في مناطق عملكم في الخليج؟",
    a: "Our fleet comprises premium sedan, executive SUV and luxury passenger van models suitable for business travel and VIP transport. Typical selections include the Mercedes S Class for individual executives, Cadillac Escalade or GMC Yukon for delegation leaders, and Mercedes V Class vans for team transfers. Every car with driver booking meets strict age and maintenance criteria.",
    aAr: "يضم أسطولنا سيارات سيدان فاخرة، وسيارات دفع رباعي (SUV) تنفيذية، وحافلات ركاب صغيرة فاخرة، تناسب رحلات الأعمال ونقل كبار الشخصيات. تشمل الخيارات المعتادة مرسيدس الفئة S للتنفيذيين الأفراد، وكاديلاك إسكاليد أو جي إم سي يوكون لرؤساء الوفود، وحافلات مرسيدس الفئة V لتنقّل فرق العمل. يستوفي كل حجز لسيارة مع سائق معايير صارمة تتعلق بعمر المركبة وصيانتها.",
  },
  {
    q: "How does AB coordinate airport transfers Gulf flight tracking and arrivals?",
    qAr: "كيف تنسّق AB رحلات التنقل من وإلى المطارات في الخليج وتتبّع الرحلات الجوية واستقبال القادمين؟",
    a: "Our operations controllers track inbound commercial flights and private aviation manifests in real time. Chauffeurs adjust kerbside staging according to actual landing times rather than original timetables. Travellers receive a meet and greet service inside the arrivals terminal with signage, luggage assistance and escort to the waiting executive vehicle.",
    aAr: "يتتبّع مراقبو العمليات لدينا الرحلات التجارية القادمة وكشوف رحلات الطيران الخاص آنيًا. يعدّل السائقون توقيت تمركزهم عند رصيف الوصول وفقًا لأوقات الهبوط الفعلية لا وفق الجداول الأصلية. يحظى المسافرون بخدمة الاستقبال والترحيب داخل صالة الوصول، مع لافتة تعريفية، والمساعدة في حمل الأمتعة، ومرافقتهم إلى المركبة التنفيذية المنتظرة.",
  },
  {
    q: "Can clients book hourly chauffeur and full day hire for conferences?",
    qAr: "هل يمكن للعملاء حجز سائق خاص بالساعة أو لليوم الكامل لحضور المؤتمرات؟",
    a: "AB provides flexible hourly chauffeur hire and full day hire options for corporate meetings, diplomatic summits and multi venue events. Vehicles remain dedicated to your party on standby throughout the schedule. Central dispatch coordinates driver shifts and route adjustments to support changing delegation itineraries without interruption.",
    aAr: "توفّر AB خيارات مرنة لاستئجار سائق خاص بالساعة أو لليوم الكامل للاجتماعات المؤسسية والقمم الدبلوماسية والفعاليات المتعددة المواقع. تبقى المركبات مخصّصة لمجموعتكم وفي وضع الاستعداد طوال البرنامج. يتولّى مركز التوجيه التشغيلي الرئيسي تنسيق مناوبات السائقين وتعديلات المسارات لمواكبة التغييرات في برامج الوفود دون انقطاع.",
  },
  {
    q: "Does AB manage cross border itineraries between GCC countries?",
    qAr: "هل تدير AB برامج السفر العابرة للحدود بين دول مجلس التعاون الخليجي؟",
    a: "AB coordinates cross border transportation between neighbouring Gulf states where regulatory frameworks permit direct transit. Where cross border vehicle transfers face customs restrictions, our team arranges synchronized vehicle transfers at border crossings to maintain itinerary continuity. Bookings must be requested in advance to complete documentation.",
    aAr: "تنسّق AB النقل العابر للحدود بين دول الخليج المتجاورة حيثما تسمح الأطر التنظيمية بالعبور المباشر. حيثما تواجه عمليات نقل المركبات عبر الحدود قيودًا جمركية، يرتّب فريقنا عمليات تبديل منسّقة للمركبات عند المنافذ الحدودية لضمان استمرارية برنامج الرحلة. يجب طلب الحجوزات مسبقًا لاستكمال الوثائق اللازمة.",
  },
  {
    q: "Are all chauffeurs and vehicles fully licensed and insured?",
    qAr: "هل جميع السائقين والمركبات مرخّصون ومؤمَّن عليهم بالكامل؟",
    a: "Every vehicle in our direct and partner fleet is fully licensed by relevant municipal transport authorities and carries comprehensive commercial passenger insurance. Professional chauffeurs complete defensive driver training, protocol briefing and criminal background clearances. Operational safety and passenger confidentiality govern every transfer we dispatch.",
    aAr: "كل مركبة في أسطولنا المباشر وأسطول شركائنا مرخّصة بالكامل من هيئات النقل البلدية المختصة، ومشمولة بتأمين تجاري شامل لنقل الركاب. يُكمل السائقون المحترفون تدريبًا على القيادة الوقائية، وإحاطة بالبروتوكول، والتحقق من خلوّ السجل الجنائي. تحكم السلامة التشغيلية وسرية معلومات الركاب كل رحلة نقل نوجّهها.",
  },
  {
    q: "How are bookings handled across multiple Gulf cities?",
    qAr: "كيف تُدار الحجوزات في عدة مدن خليجية؟",
    a: "Organisations coordinate all Gulf bookings through a single account manager and central dispatch contact in Riyadh. Itineraries across multiple cities appear on consolidated invoices under agreed corporate rates, eliminating the complexity of managing distinct local suppliers. Reservations can be placed for one city or coordinated regional tours.",
    aAr: "تنسّق المؤسسات جميع حجوزاتها في الخليج عبر مدير حساب واحد وجهة اتصال واحدة في مركز التوجيه التشغيلي الرئيسي بالرياض. تظهر برامج الرحلات في المدن المتعددة ضمن فواتير مجمّعة وفق أسعار مؤسسية متفق عليها، مما يلغي تعقيد التعامل مع موردين محليين متعددين. يمكن إجراء الحجوزات لمدينة واحدة أو لجولات إقليمية منسّقة.",
  },
];
