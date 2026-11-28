"use strict";

const MANDAL_NAMES_TE = { "Ananthagiri": "అనంతగిరి", "Araku Valley": "అరకులోయ", "Chintapalle": "చింతపల్లి", "Dumbriguda": "డుంబ్రిగూడ", "G. Madugula": "జి. మాడుగుల", "Gudem Kotha Veedhi": "గూడెం కొత్తవీధి", "Hukumpeta": "హుకుంపేట", "Koyyuru": "కొయ్యూరు", "Munchingi Puttu": "ముంచింగిపుట్టు", "Paderu": "పాడేరు", "Peda Bayalu": "పెదబయలు" };
const MANDALS = [
  "Ananthagiri", "Araku Valley", "Chintapalle", "Dumbriguda", "G. Madugula",
  "Gudem Kotha Veedhi", "Hukumpeta", "Koyyuru", "Munchingi Puttu", "Paderu", "Peda Bayalu"
];
const ROUTES_KEY = "asr-utid-routes-v1";
const PROFILE_KEY = "asr-utid-profile-v1";
const PROFILES_KEY = "asr-utid-profiles-v1";
const DB_NAME = "asr-utid-offline";
const DB_VERSION = 1;
const TICKET_STORE = "tickets";
const LANGUAGE_OPTIONS = [
  ["en", "English", "English"], ["te", "తెలుగు", "Telugu"],
  ["hi", "हिन्दी", "Hindi"], ["or", "ଓଡ଼ିଆ", "Odia"]
];
const LABELS_EN = {
  Overview: "Overview",
  "Plan a journey": "Plan a journey",
  "My tickets": "My tickets",
  "Universal Travel ID": "Universal Travel ID",
  "Bus passes": "Bus passes",
  "Voice assistant": "Voice assistant",
  "Plan your journey": "Plan your journey",
  "Search routes": "Search routes",
  "Everything for your journey": "Everything for your journey",
  "One district, 11 mandals": "One district, 11 mandals",
  "Available routes": "Available routes",
  "Administrator portal": "Administrator portal",
  "Conductor portal": "Conductor portal",
  "Help & accessibility": "Help & accessibility"
};
const LABELS_TE = {
  Overview: "సారాంశం",
  "Plan a journey": "ప్రయాణాన్ని ప్లాన్ చేయండి",
  "My tickets": "నా టికెట్లు",
  "Universal Travel ID": "యూనివర్సల్ ట్రావెల్ ID",
  "Bus passes": "బస్ పాసులు",
  "Voice assistant": "వాయిస్ సహాయకుడు",
  "Plan your journey": "మీ ప్రయాణాన్ని ప్లాన్ చేయండి",
  "Search routes": "మార్గాలను వెతకండి",
  "Everything for your journey": "మీ ప్రయాణానికి అన్నీ",
  "One district, 11 mandals": "ఒక జిల్లా, 11 మండలాలు",
  "Available routes": "అందుబాటులో ఉన్న మార్గాలు",
  "Administrator portal": "నిర్వాహక పోర్టల్",
  "Conductor portal": "కండక్టర్ పోర్టల్",
  "Help & accessibility": "సహాయం మరియు అందుబాటు",
  "FROM MANDAL": "నుండి మండలం",
  "TO MANDAL": "కు మండలం",
  "BOARDING VILLAGE OR STOP": "ఎక్కే గ్రామం లేదా స్టాప్",
  "DESTINATION VILLAGE OR STOP": "గమ్య గ్రామం లేదా స్టాప్",
  "VERIFIED ROUTE": "ధృవీకరించిన మార్గం",
  "FARE (₹)": "టికెట్ ధర (₹)"
};

const VOICE_LABELS = {
  en: {
    eyebrow: "HERE TO HELP",
    title: "Talk to your <span>travel assistant</span>",
    intro: "Ask about journeys, tickets, or Travel ID. Spoken replies need a matching voice on your device.",
    ready: "Your assistant is ready",
    caption: "Choose a prompt or tap the microphone to speak in English.",
    start: "Start speaking",
    stop: "Stop listening",
    try: "TRY ASKING",
    help: "How can I help?",
    prompts: ["How do I plan a journey?", "How can I get a Travel ID?", "Show my tickets"],
    offline: "Voice input needs an online browser service. You can still use the prompts on this page."
  },
  te: {
    eyebrow: "సహాయం కోసం ఇక్కడ",
    title: "మీ <span>ప్రయాణ సహాయకుడితో</span> మాట్లాడండి",
    intro: "ప్రయాణం, టికెట్లు లేదా ట్రావెల్ ఐడీ గురించి అడగండి. మాట్లాడే సమాధానాలకు మీ పరికరంలో ఆ భాష వాయిస్ ఉండాలి.",
    ready: "మీ ప్రయాణ సహాయకుడు సిద్ధంగా ఉన్నారు",
    caption: "ఒక సూచనను ఎంచుకోండి లేదా మైక్రోఫోన్‌ను నొక్కి తెలుగులో మాట్లాడండి.",
    start: "మాట్లాడటం ప్రారంభించండి",
    stop: "వినడం ఆపండి",
    try: "ఇలా అడగండి",
    help: "నేను ఎలా సహాయం చేయగలను?",
    prompts: ["ప్రయాణాన్ని ఎలా ప్లాన్ చేయాలి?", "ట్రావెల్ ఐడీ ఎలా పొందాలి?", "నా టికెట్లు చూపించండి"],
    offline: "వాయిస్ ఇన్‌పుట్‌కు ఇంటర్నెట్ అవసరం. ఈ పేజీలోని సూచనలను మీరు ఉపయోగించవచ్చు."
  },
  hi: {
    eyebrow: "यहाँ मदद के लिए",
    title: "अपने <span>यात्रा सहायक</span> से बात करें",
    intro: "यात्रा, टिकट या ट्रैवल आईडी के बारे में पूछें। बोलकर जवाब सुनने के लिए आपके डिवाइस में उस भाषा की आवाज़ होनी चाहिए।",
    ready: "आपका यात्रा सहायक तैयार है",
    caption: "कोई सुझाव चुनें या हिंदी में बोलने के लिए माइक्रोफ़ोन दबाएँ।",
    start: "बोलना शुरू करें",
    stop: "सुनना बंद करें",
    try: "यह पूछें",
    help: "मैं कैसे मदद करूँ?",
    prompts: ["यात्रा की योजना कैसे बनाऊँ?", "ट्रैवल आईडी कैसे मिलेगी?", "मेरे टिकट दिखाएँ"],
    offline: "वॉइस इनपुट के लिए इंटरनेट ज़रूरी है। आप इस पेज पर दिए सुझावों का उपयोग कर सकते हैं।"
  },
  or: {
    eyebrow: "ସହାୟତା ପାଇଁ ଏଠାରେ",
    title: "ଆପଣଙ୍କ <span>ଯାତ୍ରା ସହାୟକଙ୍କ ସହ</span> କଥା ହୁଅନ୍ତୁ",
    intro: "ଯାତ୍ରା, ଟିକେଟ୍ କିମ୍ବା ଟ୍ରାଭେଲ୍ ଆଇଡି ବିଷୟରେ ପଚାରନ୍ତୁ। କଥା କହି ଉତ୍ତର ଶୁଣିବାକୁ ଆପଣଙ୍କ ଡିଭାଇସରେ ସେହି ଭାଷାର ଭଏସ୍ ଥିବା ଦରକାର।",
    ready: "ଆପଣଙ୍କ ଯାତ୍ରା ସହାୟକ ପ୍ରସ୍ତୁତ",
    caption: "ଏକ ପ୍ରଶ୍ନ ବାଛନ୍ତୁ କିମ୍ବା ଓଡ଼ିଆରେ କହିବାକୁ ମାଇକ୍ରୋଫୋନ୍ ଦବାନ୍ତୁ।",
    start: "କହିବା ଆରମ୍ଭ କରନ୍ତୁ",
    stop: "ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ",
    try: "ଏହା ପଚାରନ୍ତୁ",
    help: "ମୁଁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
    prompts: ["ଯାତ୍ରା କିପରି ଯୋଜନା କରିବି?", "ଟ୍ରାଭେଲ୍ ଆଇଡି କିପରି ପାଇବି?", "ମୋ ଟିକେଟ୍ ଦେଖାନ୍ତୁ"],
    offline: "ଭଏସ୍ ଇନପୁଟ୍ ପାଇଁ ଇଣ୍ଟରନେଟ୍ ଆବଶ୍ୟକ। ଏହି ପୃଷ୍ଠାରେ ଥିବା ପ୍ରଶ୍ନଗୁଡ଼ିକୁ ବ୍ୟବହାର କରିପାରିବେ।"
  }
};

let routes = [];
let tickets = [];
let activeLanguage = "en";
let passengerProfiles = [];
let activeProfileId = null;
let recognition = null;
let dbPromise = null;

const NATIVE_NAV_LABELS = {
  en: ["Overview", "Plan a journey", "My tickets", "Universal Travel ID", "Bus passes", "Voice assistant", "Conductor portal", "Administrator portal", "Help & accessibility"],
  as: ["অৱলোকন", "যাত্ৰা পৰিকল্পনা", "মোৰ টিকট", "সাৰ্বজনীন ভ্ৰমণ আইডি", "বাচ পাছ", "ভইচ সহায়ক", "কণ্ডাক্টৰ প'ৰ্টেল", "প্ৰশাসক প'ৰ্টেল", "সহায় আৰু প্ৰৱেশযোগ্যতা"],
  bn: ["সংক্ষিপ্ত", "যাত্রা পরিকল্পনা", "আমার টিকিট", "ইউনিভার্সাল ট্রাভেল আইডি", "বাস পাস", "ভয়েস সহায়ক", "কন্ডাক্টর পোর্টাল", "অ্যাডমিনিস্ট্রেটর পোর্টাল", "সহায়তা এবং অ্যাক্সেস"],
  brx: ["गोजौथिं", "जौरा थिंखो", "आंनि टिकटफोर", "आवाजारिय ट्राभेल ID", "बस पास", "सोर सहायक", "कन्डक्टार पोर्टाल", "प्रशासक पोर्टाल", "गाहाय आरो उपलब्धता"],
  doi: ["झलक", "यात्रा प्लान करो", "मेरे टिकट", "यूनिवर्सल ट्रैवल आईडी", "बस पास", "आवाज़ सहायक", "कंडक्टर पोर्टल", "प्रशासक पोर्टल", "मदद ते पहुंच"],
  gu: ["ઝાંખી", "પ્રવાસ આયોજન", "મારા ટિકિટ", "યુનિવર્સલ ટ્રાવેલ ID", "બસ પાસ", "વૉઇસ સહાયક", "કંડક્ટર પોર્ટલ", "વ્યવસ્થાપક પોર્ટલ", "મદદ અને સુલભતા"],
  hi: ["सारांश", "यात्रा की योजना", "मेरे टिकट", "यूनिवर्सल ट्रैवल आईडी", "बस पास", "वॉइस सहायक", "कंडक्टर पोर्टल", "प्रशासक पोर्टल", "सहायता और पहुंच"],
  kn: ["ಅವಲೋಕನ", "ಪ್ರಯಾಣ ಯೋಜಿಸಿ", "ನನ್ನ ಟಿಕೆಟ್‌ಗಳು", "ಯೂನಿವರ್ಸಲ್ ಟ್ರಾವೆಲ್ ID", "ಬಸ್ ಪಾಸ್‌ಗಳು", "ಧ್ವನಿ ಸಹಾಯಕ", "ಕಂಡಕ್ಟರ್ ಪೋರ್ಟಲ್", "ನಿರ್ವಾಹಕ ಪೋರ್ಟಲ್", "ಸಹಾಯ ಮತ್ತು ಪ್ರವೇಶ"],
  ks: ["نظر", "سفر منصوبہ", "میان ٹکٹ", "عالمی سفر شناخت", "بس پاس", "آواز مددگار", "کنڈکٹرو پورٹل", "انتظامیہ پورٹل", "مدد تہ رسائی"],
  gom: ["अवलोकन", "प्रवास नियोजन", "म्हजीं तिकीटां", "युनिवर्सल ट्रॅवल आयडी", "बस पास", "आवाज सहाय्यक", "कंडक्टर पोर्टल", "प्रशासक पोर्टल", "मदत आनी प्रवेश"],
  mai: ["अवलोकन", "यात्रा योजना", "हमर टिकट", "यूनिवर्सल ट्रैवल आईडी", "बस पास", "आवाज सहायक", "कंडक्टर पोर्टल", "प्रशासक पोर्टल", "सहायता आओर पहुंच"],
  ml: ["അവലോകനം", "യാത്രാ പദ്ധതി", "എന്റെ ടിക്കറ്റുകൾ", "യൂണിവേഴ്സൽ ട്രാവൽ ഐഡി", "ബസ് പാസ്", "വോയ്സ് സഹായി", "കണ്ടക്ടർ പോർട്ടൽ", "അഡ്മിനിസ്റ്റ്രേറ്റർ പോർട്ടൽ", "സഹായവും പ്രവേശനവും"],
  mni: ["মংথোনগ", "থংজল যাত্রা", "আইগী টিকত", "ইউনিভার্সাল ট্রাভেল আইডি", "বাস পাস", "খোনজেল মৎঙ", "কন্ডাক্টর পোর্টাল", "অ্যাডমিনিস্ট্রেটর পোর্টাল", "মতেং অমসুং লৌ"],
  mr: ["आढावा", "प्रवासाची योजना", "माझी तिकिटे", "युनिव्हर्सल ट्रॅवल आयडी", "बस पास", "व्हॉइस सहाय्यक", "कंडक्टर पोर्टल", "प्रशासक पोर्टल", "मदत आणि प्रवेश"],
  ne: ["अवलोकन", "यात्रा योजना", "मेरा टिकटहरू", "युनिभर्सल ट्राभेल आईडी", "बस पास", "आवाज सहायक", "कन्डक्टोर पोर्टल", "प्रशासक पोर्टल", "मद्दत र पहुँच"],
  or: ["ଅବଲୋକନ", "ଯାତ୍ରା ଯୋଜନା", "ମୋ ଟିକେଟ୍", "ୟୁନିଭର୍ସାଲ୍ ଟ୍ରାଭେଲ୍ ID", "ବସ୍ ପାସ୍", "ଭଏସ୍ ସହାୟକ", "କଣ୍ଡକ୍ଟର୍ ପୋର୍ଟାଲ୍", "ପ୍ରଶାସକ ପୋର୍ଟାଲ୍", "ସହାୟତା ଓ ସୁବିଧା"],
  pa: ["ਰੂਪ-ਰੇਖਾ", "ਯਾਤਰਾ ਦੀ ਯੋਜਨਾ", "ਮੇਰੇ ਟਿਕਟ", "ਯੂਨੀਵਰਸਲ ਟ੍ਰੈਵਲ ਆਈਡੀ", "ਬੱਸ ਪਾਸ", "ਵੌਇਸ ਸਹਾਇਕ", "ਕੰਡਕਟਰ ਪੋਰਟਲ", "ਪ੍ਰਸ਼ਾਸਕ ਪੋਰਟਲ", "ਮਦਦ ਅਤੇ ਪਹੁੰਚ"],
  sa: ["अवलोकनम्", "यात्रायोजनम्", "मम टिकटानि", "सार्वत्रिकयात्रापरिचयः", "बस-पास्", "ध्वनि-सहायकः", "वाहक-मञ्चः", "प्रशासक-मञ्चः", "सहायताः अभिगमश्च"],
  sat: ["नज़र", "सोराक थापोन", "इंयाक् टिकटको", "Universal Travel ID", "बस पास", "आवा सहायक", "कंडक्टोर पोर्टल", "प्रशासक पोर्टल", "गोड़ो आर लागाव"],
  sd: ["جائزو", "سفر جو منصوبو", "منهنجا ٽڪيٽ", "يونورسل ٽراول آئيڊي", "بس پاس", "آواز مددگار", "ڪنڊڪٽر پورٹل", "منتظم پورٹل", "مدد ۽ رسائي"],
  ta: ["மேலோட்டம்", "பயணத்தை திட்டமிடு", "என் டிக்கெட்டுகள்", "பொது பயண அடையாளம்", "பஸ் பாஸ்", "குரல் உதவியாளர்", "கண்டக்டர் போர்டல்", "நிர்வாக போர்டல்", "உதவி மற்றும் அணுகல்"],
  te: ["సారాంశం", "ప్రయాణాన్ని ప్లాన్ చేయండి", "నా టికెట్లు", "యూనివర్సల్ ట్రావెల్ ID", "బస్ పాసులు", "వాయిస్ సహాయకుడు", "కండక్టర్ పోర్టల్", "నిర్వాహక పోర్టల్", "సహాయం మరియు అందుబాటు"],
  ur: ["جائزہ", "سفر کی منصوبہ بندی", "میرے ٹکٹ", "یونیورسل ٹراول آئی ڈی", "بس پاس", "صوتی معاون", "کنڈکٹر پورٹل", "انتظامی پورٹل", "مدد اور رسائی"]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const safeText = (value) => String(value == null ? "" : value);
const escapeHtml = (value) => safeText(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function toast(message, error = false) {
  const region = $("#toast-region");
  const item = document.createElement("div");
  item.className = `toast${error ? " error" : ""}`;
  item.textContent = translatePhrase(message, activeLanguage);
  region.appendChild(item);
  window.setTimeout(() => item.remove(), 3800);
}

function setPage(name) {
  const page = $(`#page-${name}`);
  if (!page) return;
  $$(".page-view").forEach((view) => view.classList.toggle("active", view === page));
  $$(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.page === name));
  const titles = {
    overview: "Overview", journey: "Plan a journey", tickets: "My tickets",
    login: "Sign in", utid: "Universal Travel ID", passes: "Bus passes", voice: "Voice assistant",
    conductor: "Conductor portal", admin: "Administrator portal", help: "Help & accessibility"
  };
  $("#current-section").textContent = translate(titles[name] || titles.overview);
  translatePortal();
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setMode(mode) {
  setPage(mode);
  if (mode === "admin") renderAdminRoutes();
  if (mode === "conductor") refreshConductorOptions();
}

function translate(label) { return translatePhrase(label, activeLanguage); }

function buildLanguageMenu() {
  const container = $("#language-options");
  container.replaceChildren(...LANGUAGE_OPTIONS.map(([code, nativeName, englishName]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "language-option";
    button.dataset.language = code;
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", code === activeLanguage ? "true" : "false");
    button.innerHTML = `<span>${nativeName}</span><small>${englishName}</small>`;
    button.addEventListener("click", () => {
      setLanguage(code);
      $(".language-menu").classList.remove("open");
      $("#language-toggle").setAttribute("aria-expanded", "false");
    });
    return button;
  }));
}

function applyVoiceTranslations(language) {
  const labels = VOICE_LABELS[language] || VOICE_LABELS.en;
  $("#page-voice .eyebrow").textContent = labels.eyebrow;
  $("#page-voice h1").innerHTML = labels.title;
  $("#page-voice .page-intro > p:last-child").textContent = labels.intro;
  $("#voice-status").textContent = labels.ready;
  $("#voice-caption").textContent = labels.caption;
  $("#mic-button").innerHTML = `<span class="mic-symbol">●</span>${labels.start}`;
  $("#stop-voice").textContent = labels.stop;
  $(".voice-help .eyebrow").textContent = labels.try;
  $(".voice-help h2").textContent = labels.help;
  $$(".prompt-chip").forEach((button, index) => {
    button.textContent = labels.prompts[index] || button.textContent;
  });
  $(".voice-support p").textContent = labels.offline;
}

function setLanguage(language) {
  if (!LANGUAGE_OPTIONS.some(([code]) => code === language)) language = "en";
  activeLanguage = language;
  document.documentElement.lang = language;
  const selected = LANGUAGE_OPTIONS.find(([code]) => code === language);
  $("#language-current").textContent = selected ? selected[1] : "English";
  $(".language-option").forEach((option) => {
    const active = option.dataset.language === language;
    option.classList.toggle("active", active);
    option.setAttribute("aria-selected", active ? "true" : "false");
  });
  try { localStorage.setItem("asr-utid-language", language); } catch (error) {}
  const currentPage = $(".page-view.active");
  const pageName = currentPage ? currentPage.id.replace("page-", "") : "overview";
  const pageTitles = { overview:"Overview", login:"Sign in", journey:"Plan a journey", tickets:"My tickets", utid:"Universal Travel ID", passes:"Bus passes", voice:"Voice assistant", conductor:"Conductor portal", admin:"Administrator portal", help:"Help & accessibility" };
  $("#current-section").textContent = translate(pageTitles[pageName] || "Overview");
  document.title = translatePhrase("ASR YATRA ONE — Travel Made Simple", language);
  applyVoiceTranslations(language);
  translatePortal();
}

function loadRoutes() {
  try {
    const stored = JSON.parse(localStorage.getItem(ROUTES_KEY) || "[]");
    if (!Array.isArray(stored)) throw new Error("Saved route data is not a list.");
    routes = stored.filter((route) =>
      route && MANDALS.includes(route.fromMandal) && MANDALS.includes(route.toMandal) &&
      typeof route.fromStop === "string" && typeof route.toStop === "string" &&
      typeof route.bus === "string" && Number.isFinite(Number(route.fare))
    );
  } catch (error) {
    routes = [];
    toast(`Could not load saved route data: ${error.message}`, true);
  }
}

function saveRoutes() {
  try {
    localStorage.setItem(ROUTES_KEY, JSON.stringify(routes));
  } catch (error) {
    toast(`Could not save route data: ${error.message}`, true);
    throw error;
  }
}

function getDatabase() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("IndexedDB is not available in this browser."));
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(TICKET_STORE)) {
          const store = database.createObjectStore(TICKET_STORE, { keyPath: "id" });
          store.createIndex("createdAt", "createdAt");
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Could not open offline ticket storage."));
      request.onblocked = () => reject(new Error("Offline ticket storage is blocked by another tab."));
    });
  }
  return dbPromise;
}

async function loadTickets() {
  try {
    const database = await getDatabase();
    tickets = await new Promise((resolve, reject) => {
      const request = database.transaction(TICKET_STORE, "readonly").objectStore(TICKET_STORE).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error || new Error("Could not read offline tickets."));
    });
  } catch (error) {
    tickets = [];
    toast(`Offline tickets are unavailable: ${error.message}`, true);
  }
  renderTickets();
}

async function storeTicket(ticket) {
  const database = await getDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(TICKET_STORE, "readwrite");
    transaction.objectStore(TICKET_STORE).put(ticket);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error("Could not save the ticket."));
    transaction.onabort = () => reject(transaction.error || new Error("Ticket storage was interrupted."));
  });
  tickets.unshift(ticket);
  renderTickets();
}

function initMandalOptions() {
  const selects = ["from-mandal", "to-mandal", "admin-from-mandal", "admin-to-mandal"];
  selects.forEach((id) => {
    const select = $(`#${id}`);
    select.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select mandal";
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);
    MANDALS.forEach((mandal) => {
      const option = document.createElement("option");
      option.value = mandal;
      option.textContent = mandal;
      select.appendChild(option);
    });
  });
  $("#mandal-list").replaceChildren(...MANDALS.map((mandal) => {
    const chip = document.createElement("span");
    chip.className = `mandal-chip${mandal === "Paderu" ? " hq-chip" : ""}`;
    chip.innerHTML = `<span>${mandal === "Paderu" ? `${mandal} · HQ` : mandal}</span><small class="mandal-te" lang="te">${MANDAL_NAMES_TE[mandal]}</small>`;
    return chip;
  }));
}

function updateConnectionStatus() {
  const isOnline = navigator.onLine;
  $("#connection-pill").classList.toggle("offline", !isOnline);
  $("#connection-label").textContent = isOnline ? "Online" : "Offline";
  $("#conductor-online-label").textContent = isOnline ? "ONLINE" : "OFFLINE";
  if (isOnline) {
    const queued = tickets.filter((ticket) => ticket.syncStatus === "pending").length;
    if (queued) $("#ticket-sync-status").textContent = `${queued} ticket${queued === 1 ? "" : "s"} queued — server sync is not configured`;
  } else {
    $("#ticket-sync-status").textContent = "Saved offline on this device";
  }
}

function makeRouteKey(route) {
  return `${route.fromMandal}|${route.fromStop}|${route.toMandal}|${route.toStop}`.toLocaleLowerCase();
}

function findMatchingRoutes(fromMandal, fromStop, toMandal, toStop) {
  const key = `${fromMandal}|${fromStop.trim()}|${toMandal}|${toStop.trim()}`.toLocaleLowerCase();
  return routes.filter((route) => makeRouteKey(route) === key);
}

function renderRouteResults(matching, query = null) {
  const container = $("#route-results");
  $("#results-count").textContent = `${matching.length} ${matching.length === 1 ? "route" : "routes"}`;
  if (!matching.length) {
    const headline = query ? "No verified route found" : "Ready when your district is";
    const copy = query
      ? "No published service matches those exact stops. Check the names or ask an administrator to verify and publish the route."
      : "Once verified route information is published, matching services will appear here. No sample or unverified schedules are displayed.";
    container.innerHTML = `<div class="empty-state"><div class="empty-illustration"><span>⌁</span><i></i><i></i><i></i></div><h3>${headline}</h3><p>${copy}</p><button class="text-button" data-mode="admin">Administrator: add verified routes <span>→</span></button></div>`;
    return;
  }
  container.replaceChildren(...matching.map((route) => {
    const card = document.createElement("article");
    card.className = "route-card";
    const schedule = route.departure ? ` · Departs ${route.departure}` : "";
    const duration = route.duration ? ` · ${route.duration} min` : "";
    card.innerHTML = `<div class="route-card-main"><span class="route-card-icon">▰</span><div><h3>${escapeHtml(route.fromStop)} <span aria-hidden="true">→</span> ${escapeHtml(route.toStop)}</h3><p>${escapeHtml(route.fromMandal)} to ${escapeHtml(route.toMandal)} · ${escapeHtml(route.bus)}${escapeHtml(schedule)}${escapeHtml(duration)}</p></div></div><div class="route-card-meta"><span class="route-meta"><small>FARE</small><strong class="route-fare">${formatFare(route.fare)}</strong></span><button class="button button-primary book-route">Book ticket <span>→</span></button></div>`;
    $(".book-route", card).addEventListener("click", () => issueTicket(route, getPassengerName(), $("#booking-payment").value));
    return card;
  }));
}

function formatFare(amount) {
  return `₹${Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

function getPassengerName() {
  const profile = passengerProfiles.find((entry) => entry.id === activeProfileId);
  return profile ? profile.name : "Guest passenger";
}

function generateTicketNumber() {
  const now = new Date();
  const date = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const random = Array.from(crypto.getRandomValues(new Uint8Array(4)), (value) => (value % 36).toString(36)).join("").toUpperCase();
  const number = `ASR${date}-${random}`;
  if (tickets.some((ticket) => ticket.id === number)) return generateTicketNumber();
  return number;
}

async function issueTicket(route, passenger, payment) {
  const ticket = {
    id: generateTicketNumber(),
    routeId: route.id,
    fromMandal: route.fromMandal,
    fromStop: route.fromStop,
    toMandal: route.toMandal,
    toStop: route.toStop,
    bus: route.bus,
    fare: Number(route.fare),
    departure: route.departure || "",
    duration: route.duration || "",
    passenger: passenger || "Guest passenger",
    payment: payment || "Cash",
    createdAt: new Date().toISOString(),
    syncStatus: navigator.onLine ? "pending" : "pending"
  };
  try {
    await storeTicket(ticket);
    showTicket(ticket);
    toast(navigator.onLine ? "Ticket saved on this device. Server sync is not configured." : "Offline ticket saved on this device.");
  } catch (error) {
    toast(`Ticket was not issued: ${error.message}`, true);
  }
}

function showTicket(ticket) {
  $("#modal-title").textContent = "Ticket created";
  $("#ticket-sync-status").textContent = navigator.onLine
    ? "Saved on this device · server sync not configured"
    : "Saved offline on this device";
  $("#modal-route").innerHTML = `<div>${escapeHtml(ticket.fromStop)} · ${escapeHtml(ticket.fromMandal)}</div><div>${escapeHtml(ticket.toStop)} · ${escapeHtml(ticket.toMandal)}</div>`;
  $("#modal-ticket-number").textContent = ticket.id;
  $("#modal-payment").textContent = ticket.payment;
  $("#modal-fare").textContent = formatFare(ticket.fare);
  $("#modal-service").textContent = ticket.bus;
  $("#modal-qr").innerHTML = makeQrSvg(ticket.id);
  $("#ticket-modal").hidden = false;
  $("#modal-close").focus();
}

function closeTicketModal() {
  $("#ticket-modal").hidden = true;
}

function renderTickets() {
  const count = tickets.length;
  $("#ticket-count").textContent = count > 9 ? "9+" : String(count);
  $("#ticket-total").textContent = `${count} ${count === 1 ? "ticket" : "tickets"}`;
  const now = new Date();
  const todayCount = tickets.filter((ticket) => {
    const created = new Date(ticket.createdAt);
    return created.getFullYear() === now.getFullYear() &&
      created.getMonth() === now.getMonth() &&
      created.getDate() === now.getDate();
  }).length;
  $("#collection-total").textContent = String(todayCount);
  const container = $("#tickets-list");
  if (!count) {
    container.innerHTML = `<div class="empty-state ticket-empty"><div class="empty-illustration"><span>▤</span><i></i><i></i><i></i></div><h3>No tickets yet</h3><p>Your district journey tickets will appear here after you book a verified route or a conductor issues one.</p><button class="text-button" data-page="journey">Find a verified route <span>→</span></button></div>`;
    return;
  }
  container.replaceChildren(...tickets.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((ticket) => {
    const card = document.createElement("article");
    card.className = "ticket-list-card";
    const date = new Date(ticket.createdAt);
    const dateLabel = Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
    card.innerHTML = `<div class="ticket-list-route"><span class="route-card-icon">▰</span><div><h3>${escapeHtml(ticket.fromStop)} <span aria-hidden="true">→</span> ${escapeHtml(ticket.toStop)}</h3><p>${escapeHtml(ticket.fromMandal)} to ${escapeHtml(ticket.toMandal)} · ${escapeHtml(dateLabel)}</p><div class="ticket-list-number">${escapeHtml(ticket.id)} · ${escapeHtml(ticket.payment)}</div></div></div><div class="ticket-list-side"><strong>${formatFare(ticket.fare)}</strong><span class="sync-tag queued">Saved locally</span><button class="view-ticket">View QR ticket</button></div>`;
    $(".view-ticket", card).addEventListener("click", () => showTicket(ticket));
    return card;
  }));
}

function refreshConductorOptions() {
  const select = $("#conductor-route");
  const button = $("#issue-ticket-button");
  select.replaceChildren();
  if (!routes.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No verified routes available";
    select.appendChild(option);
    button.disabled = true;
    return;
  }
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select verified route";
  placeholder.disabled = true;
  placeholder.selected = true;
  select.appendChild(placeholder);
  routes.forEach((route) => {
    const option = document.createElement("option");
    option.value = route.id;
    option.textContent = `${route.fromStop} (${route.fromMandal}) → ${route.toStop} (${route.toMandal}) · ${formatFare(route.fare)}`;
    select.appendChild(option);
  });
  button.disabled = false;
}

function renderAdminRoutes() {
  const list = $("#admin-route-list");
  $("#admin-route-count").textContent = String(routes.length);
  $("#admin-routes-count-label").textContent = `${routes.length} ${routes.length === 1 ? "route" : "routes"}`;
  if (!routes.length) {
    list.innerHTML = '<div class="admin-empty">No routes published. Add only services that have been verified by the district administrator.</div>';
  } else {
    list.replaceChildren(...routes.map((route) => {
      const row = document.createElement("div");
      row.className = "admin-route-row";
      const schedule = route.departure ? ` · ${route.departure}` : "";
      const duration = route.duration ? ` · ${route.duration} min` : "";
      row.innerHTML = `<div><strong>${escapeHtml(route.fromStop)} (${escapeHtml(route.fromMandal)}) → ${escapeHtml(route.toStop)} (${escapeHtml(route.toMandal)})</strong><small>${escapeHtml(route.bus)} · ${formatFare(route.fare)}${escapeHtml(schedule)}${escapeHtml(duration)}</small></div><button class="delete-route" type="button">Remove</button>`;
      $(".delete-route", row).addEventListener("click", () => removeRoute(route.id));
      return row;
    }));
  }
  $("#route-summary").textContent = routes.length
    ? `${routes.length} verified ${routes.length === 1 ? "route is" : "routes are"} published in this browser.`
    : "No routes have been published yet.";
}

function removeRoute(routeId) {
  const route = routes.find((entry) => entry.id === routeId);
  if (!route) return;
  routes = routes.filter((entry) => entry.id !== routeId);
  try {
    saveRoutes();
    renderAdminRoutes();
    refreshConductorOptions();
    toast("Route removed from this browser.");
  } catch (error) {
    routes.push(route);
    renderAdminRoutes();
  }
}

function createRoute(event) {
  event.preventDefault();
  const fromMandal = $("#admin-from-mandal").value;
  const toMandal = $("#admin-to-mandal").value;
  const fromStop = $("#admin-from-stop").value.trim();
  const toStop = $("#admin-to-stop").value.trim();
  const bus = $("#admin-bus").value.trim();
  const fare = Number($("#admin-fare").value);
  const departure = $("#admin-departure").value;
  const durationValue = $("#admin-duration").value;
  if (!MANDALS.includes(fromMandal) || !MANDALS.includes(toMandal)) {
    toast("Select both mandals from the ASR District list.", true);
    return;
  }
  if (!fromStop || !toStop || !bus || !Number.isFinite(fare) || fare < 0) {
    toast("Enter verified stops, service reference and a valid fare.", true);
    return;
  }
  const route = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    fromMandal, fromStop, toMandal, toStop, bus, fare,
    departure,
    duration: durationValue ? Number(durationValue) : ""
  };
  if (route.duration && (!Number.isInteger(route.duration) || route.duration < 1)) {
    toast("Duration must be a positive whole number of minutes.", true);
    return;
  }
  routes.push(route);
  try {
    saveRoutes();
    $("#route-form").reset();
    initMandalOptions();
    renderAdminRoutes();
    refreshConductorOptions();
    toast("Verified route published to this browser.");
  } catch (error) {
    routes = routes.filter((entry) => entry.id !== route.id);
    renderAdminRoutes();
  }
}

function setPassengerProfile(event) {
  event.preventDefault();
  const name = $("#passenger-name").value.trim();
  if (!name) {
    toast("Enter a passenger name to create a local profile.", true);
    return;
  }
  const previousActiveProfileId = activeProfileId;
  const profile = {
    id: window.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    language: $("#passenger-language").value,
    createdAt: new Date().toISOString()
  };
  try {
    passengerProfiles.push(profile);
    activeProfileId = profile.id;
    savePassengerProfiles();
    renderSavedProfiles();
    renderActivePassengerProfile();
    setLanguage(getProfileLanguageCode(profile));
    $("#passenger-name").value = "";
    toast("Passenger profile added on this device. Official UTID issuance is not configured.");
  } catch (error) {
    passengerProfiles = passengerProfiles.filter((entry) => entry.id !== profile.id);
    activeProfileId = previousActiveProfileId;
    renderSavedProfiles();
    renderActivePassengerProfile();
    toast(`Could not save passenger profile: ${error.message}`, true);
  }
}

function savePassengerProfiles() {
  localStorage.setItem(PROFILES_KEY, JSON.stringify({ profiles: passengerProfiles, activeProfileId }));
}

function renderSavedProfiles() {
  const select = $("#saved-profiles");
  $("#remove-profile").disabled = passengerProfiles.length === 0;
  if (!passengerProfiles.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No passenger profiles yet";
    select.replaceChildren(option);
    select.disabled = true;
    return;
  }
  select.replaceChildren(...passengerProfiles.map((profile) => {
    const option = document.createElement("option");
    option.value = profile.id;
    option.textContent = profile.name;
    return option;
  }));
  select.value = activeProfileId;
  select.disabled = false;
}

function renderActivePassengerProfile() {
  const profile = passengerProfiles.find((entry) => entry.id === activeProfileId);
  $("#utid-display-name").textContent = profile ? profile.name : "Not registered";
  $("#utid-display-number").textContent = profile
    ? "Local demo profile · ID issuance not configured"
    : "Register to get your ID";
  $(".profile-name").textContent = profile ? profile.name : "Passenger";
  if (profile) {
    $(".profile-avatar").textContent = profile.name.slice(0, 1).toUpperCase();
  } else {
    $(".profile-avatar").innerHTML = '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.5"/><path d="M5.5 20c.5-3.5 2.8-5.5 6.5-5.5s6 2 6.5 5.5"/></svg>';
  }
  $(".utid-avatar").textContent = profile ? profile.name.slice(0, 1).toUpperCase() : "P";
  if (profile) $("#passenger-language").value = preferredLanguageValue(profile.language);
}

function preferredLanguageValue(language) {
  const match = LANGUAGE_OPTIONS.find(([code, nativeName, englishName]) =>
    language === code || language === nativeName || language === englishName
  );
  return match ? match[0] : "te";
}

function getProfileLanguageCode(profile) {
  return profile ? preferredLanguageValue(profile.language) : "en";
}

function activatePassengerProfile(profileId) {
  if (!passengerProfiles.some((profile) => profile.id === profileId)) return;
  activeProfileId = profileId;
  try {
    savePassengerProfiles();
    renderSavedProfiles();
    renderActivePassengerProfile();
    setLanguage(getProfileLanguageCode(passengerProfiles.find((profile) => profile.id === profileId)));
    toast(`Switched to ${getPassengerName()}.`);
  } catch (error) {
    toast(`Could not switch passenger profile: ${error.message}`, true);
  }
}

function removePassengerProfile() {
  const profile = passengerProfiles.find((entry) => entry.id === $("#saved-profiles").value);
  if (!profile || !window.confirm(`Remove the local profile for ${profile.name}?`)) return;
  const previousProfiles = passengerProfiles;
  const previousActiveProfileId = activeProfileId;
  passengerProfiles = passengerProfiles.filter((entry) => entry.id !== profile.id);
  if (activeProfileId === profile.id) {
    activeProfileId = passengerProfiles.length ? passengerProfiles[0].id : null;
  }
  try {
    savePassengerProfiles();
    renderSavedProfiles();
    renderActivePassengerProfile();
    setLanguage(getProfileLanguageCode(passengerProfiles.find((entry) => entry.id === activeProfileId)));
    toast(`Removed the local profile for ${profile.name}.`);
  } catch (error) {
    passengerProfiles = previousProfiles;
    activeProfileId = previousActiveProfileId;
    renderSavedProfiles();
    renderActivePassengerProfile();
    toast(`Could not remove passenger profile: ${error.message}`, true);
  }
}

function restorePassengerProfile() {
  try {
    const savedProfiles = localStorage.getItem(PROFILES_KEY);
    if (savedProfiles) {
      const saved = JSON.parse(savedProfiles);
      if (!saved || !Array.isArray(saved.profiles)) throw new Error("Saved passenger profiles are invalid.");
      passengerProfiles = saved.profiles.filter((profile) =>
        profile && typeof profile.id === "string" && typeof profile.name === "string"
      );
      activeProfileId = passengerProfiles.some((profile) => profile.id === saved.activeProfileId)
        ? saved.activeProfileId
        : (passengerProfiles[0] ? passengerProfiles[0].id : null);
    } else {
      const legacy = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      if (legacy && typeof legacy.name === "string") {
        const profile = {
          id: "legacy-profile",
          name: legacy.name,
          language: preferredLanguageValue(legacy.language),
          createdAt: legacy.createdAt || new Date().toISOString()
        };
        passengerProfiles = [profile];
        activeProfileId = profile.id;
        savePassengerProfiles();
      }
    }
    renderSavedProfiles();
    renderActivePassengerProfile();
  } catch (error) {
    toast(`Could not restore passenger profiles: ${error.message}`, true);
  }
}

function encodeQrData(text) {
  const bytes = Array.from(new TextEncoder().encode(text));
  if (bytes.length > 17) throw new Error("Ticket reference is too long for the local QR generator.");
  const bits = [];
  const append = (value, length) => {
    for (let bit = length - 1; bit >= 0; bit--) bits.push((value >>> bit) & 1);
  };
  append(4, 4);
  append(bytes.length, 8);
  bytes.forEach((byte) => append(byte, 8));
  for (let count = 0; count < Math.min(4, 152 - bits.length); count++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    data.push(bits.slice(i, i + 8).reduce((value, bit) => (value << 1) | bit, 0));
  }
  let pad = 0;
  while (data.length < 19) {
    data.push(pad++ % 2 === 0 ? 0xEC : 0x11);
  }
  return data;
}

function gfMultiply(x, y) {
  let result = 0;
  for (let i = 7; i >= 0; i--) {
    result = (result << 1) ^ ((result >>> 7) * 0x11D);
    result ^= ((y >>> i) & 1) * x;
  }
  return result;
}

function createQrCodewords(data) {
  let generator = [1];
  let root = 1;
  for (let i = 0; i < 7; i++) {
    const next = new Array(generator.length + 1).fill(0);
    generator.forEach((coefficient, index) => {
      next[index] ^= coefficient;
      next[index + 1] ^= gfMultiply(coefficient, root);
    });
    generator = next;
    root = gfMultiply(root, 2);
  }
  const remainder = data.concat(new Array(7).fill(0));
  for (let i = 0; i < data.length; i++) {
    const factor = remainder[i];
    if (factor !== 0) generator.forEach((coefficient, index) => {
      remainder[i + index] ^= gfMultiply(coefficient, factor);
    });
  }
  return data.concat(remainder.slice(data.length));
}

function makeQrSvg(text) {
  const size = 21;
  const matrix = Array.from({ length: size }, () => new Array(size).fill(null));
  const setFunction = (x, y, value) => {
    if (x >= 0 && x < size && y >= 0 && y < size) matrix[y][x] = value;
  };
  const finder = (left, top) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const x = left + dx;
        const y = top + dy;
        const inside = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6;
        const dark = inside && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
        setFunction(x, y, dark);
      }
    }
  };
  finder(0, 0);
  finder(size - 7, 0);
  finder(0, size - 7);
  for (let i = 8; i < size - 8; i++) {
    setFunction(i, 6, i % 2 === 0);
    setFunction(6, i, i % 2 === 0);
  }
  const formatCoordinates = [];
  for (let i = 0; i <= 5; i++) formatCoordinates.push([8, i]);
  formatCoordinates.push([8, 7], [8, 8], [7, 8]);
  for (let i = 9; i < 15; i++) formatCoordinates.push([14 - i, 8]);
  for (let i = 0; i < 8; i++) formatCoordinates.push([size - 1 - i, 8]);
  for (let i = 8; i < 15; i++) formatCoordinates.push([8, size - 15 + i]);
  formatCoordinates.forEach(([x, y]) => setFunction(x, y, false));
  setFunction(8, size - 8, true);

  const codewords = createQrCodewords(encodeQrData(text));
  const dataBits = [];
  codewords.forEach((word) => {
    for (let bit = 7; bit >= 0; bit--) dataBits.push((word >>> bit) & 1);
  });
  let bitIndex = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vertical = 0; vertical < size; vertical++) {
      const y = upward ? size - 1 - vertical : vertical;
      for (let offset = 0; offset < 2; offset++) {
        const x = right - offset;
        if (matrix[y][x] !== null) continue;
        const value = bitIndex < dataBits.length ? dataBits[bitIndex++] : 0;
        matrix[y][x] = Boolean(value ^ ((x + y) % 2 === 0 ? 1 : 0));
      }
    }
    upward = !upward;
  }
  const formatData = (1 << 3) | 0;
  let formatRemainder = formatData << 10;
  for (let i = 14; i >= 10; i--) {
    if (((formatRemainder >>> i) & 1) !== 0) formatRemainder ^= 0x537 << (i - 10);
  }
  const formatBits = ((formatData << 10) | formatRemainder) ^ 0x5412;
  formatCoordinates.forEach(([x, y], index) => setFunction(x, y, ((formatBits >>> index) & 1) !== 0));
  const quiet = 4;
  const cells = [];
  matrix.forEach((row, y) => row.forEach((dark, x) => {
    if (dark) cells.push(`<rect x="${x + quiet}" y="${y + quiet}" width="1" height="1"/>`);
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" role="img" aria-label="QR ticket reference ${escapeHtml(text)}"><rect width="29" height="29" fill="#fff"/>${cells.join("")}</svg>`;
}

function handleJourneySearch(event) {
  event.preventDefault();
  const fromMandal = $("#from-mandal").value;
  const fromStop = $("#from-stop").value.trim();
  const toMandal = $("#to-mandal").value;
  const toStop = $("#to-stop").value.trim();
  if (!fromMandal || !toMandal || !fromStop || !toStop) {
    toast("Select both mandals and enter both stop names.", true);
    return;
  }
  renderRouteResults(findMatchingRoutes(fromMandal, fromStop, toMandal, toStop), { fromMandal, fromStop, toMandal, toStop });
}

function handleConductorTicket(event) {
  event.preventDefault();
  const route = routes.find((entry) => entry.id === $("#conductor-route").value);
  if (!route) {
    toast("Select a published verified route first.", true);
    return;
  }
  const passenger = $("#conductor-passenger").value.trim() || "Guest passenger";
  issueTicket(route, passenger, $("#conductor-payment").value);
}

const VOICE_LOCALES = { en: "en-IN", te: "te-IN", hi: "hi-IN", or: "or-IN" };
const VOICE_RESPONSES = {
  en: {
    tickets: "Opening your tickets. A conductor can also help you buy a ticket.",
    id: "Opening Universal Travel ID. Aadhaar and a smartphone are not required.",
    pass: "Opening bus pass information. Benefits apply only after eligibility is checked.",
    routes: "Opening the journey planner. Only routes published by the district administrator are shown.",
    noRoutes: "Opening the journey planner. No verified routes have been published yet.",
    general: "I can help you plan a journey, find tickets, learn about Travel ID, or get bus pass information.",
    offline: "Voice recognition needs an online browser service. You can use the buttons on this page for travel guidance.",
    unsupported: "Voice input is not supported in this browser. You can use the buttons on this page for travel guidance."
  },
  te: {
    tickets: "మీ టికెట్లను తెరుస్తున్నాను. టికెట్ కొనడానికి కండక్టర్ కూడా సహాయం చేయగలరు.",
    id: "యూనివర్సల్ ట్రావెల్ ఐడీని తెరుస్తున్నాను. ఆధార్ లేదా స్మార్ట్‌ఫోన్ అవసరం లేదు.",
    pass: "బస్ పాస్ సమాచారాన్ని తెరుస్తున్నాను. అర్హత నిర్ధారించిన తర్వాతే ప్రయోజనాలు వర్తిస్తాయి.",
    routes: "ప్రయాణ ప్రణాళికను తెరుస్తున్నాను. జిల్లా నిర్వాహకుడు ప్రచురించిన మార్గాలనే చూపిస్తాము.",
    noRoutes: "ప్రయాణ ప్రణాళికను తెరుస్తున్నాను. ఇంకా ధృవీకరించిన మార్గాలు ప్రచురించలేదు.",
    general: "ప్రయాణం ప్లాన్ చేయడం, టికెట్లు చూడడం, ట్రావెల్ ఐడీ లేదా బస్ పాస్ గురించి నేను సహాయం చేయగలను.",
    offline: "వాయిస్ గుర్తింపుకు ఇంటర్నెట్ అవసరం. ప్రయాణ సహాయం కోసం ఈ పేజీలోని బటన్లను ఉపయోగించండి.",
    unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. ఈ పేజీలోని బటన్లను ఉపయోగించండి."
  },
  hi: {
    tickets: "आपके टिकट खोल रहा हूँ। टिकट खरीदने में कंडक्टर भी मदद कर सकते हैं।",
    id: "यूनिवर्सल ट्रैवल आईडी खोल रहा हूँ। आधार या स्मार्टफोन ज़रूरी नहीं है।",
    pass: "बस पास की जानकारी खोल रहा हूँ। लाभ पात्रता की जाँच के बाद ही मिलेंगे।",
    routes: "यात्रा योजना खोल रहा हूँ। केवल जिला प्रशासक द्वारा प्रकाशित मार्ग दिखाए जाते हैं।",
    noRoutes: "यात्रा योजना खोल रहा हूँ। अभी कोई सत्यापित मार्ग प्रकाशित नहीं है।",
    general: "मैं यात्रा की योजना, टिकट, ट्रैवल आईडी या बस पास की जानकारी में मदद कर सकता हूँ।",
    offline: "वॉइस पहचान के लिए इंटरनेट ज़रूरी है। यात्रा सहायता के लिए इस पेज के बटन इस्तेमाल करें।",
    unsupported: "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। इस पेज के बटन इस्तेमाल करें।"
  },
  or: {
    tickets: "ଆପଣଙ୍କ ଟିକେଟ୍ ଖୋଲୁଛି। ଟିକେଟ୍ କିଣିବାରେ କଣ୍ଡକ୍ଟର ମଧ୍ୟ ସାହାଯ୍ୟ କରିପାରିବେ।",
    id: "ୟୁନିଭର୍ସାଲ୍ ଟ୍ରାଭେଲ୍ ଆଇଡି ଖୋଲୁଛି। ଆଧାର କିମ୍ବା ସ୍ମାର୍ଟଫୋନ୍ ଆବଶ୍ୟକ ନାହିଁ।",
    pass: "ବସ୍ ପାସ୍ ସୂଚନା ଖୋଲୁଛି। ଯୋଗ୍ୟତା ଯାଞ୍ଚ ପରେ ହିଁ ସୁବିଧା ମିଳିବ।",
    routes: "ଯାତ୍ରା ଯୋଜନା ଖୋଲୁଛି। ଜିଲ୍ଲା ପ୍ରଶାସକ ପ୍ରକାଶ କରିଥିବା ମାର୍ଗ ହିଁ ଦେଖାଯିବ।",
    noRoutes: "ଯାତ୍ରା ଯୋଜନା ଖୋଲୁଛି। ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଯାଞ୍ଚ ହୋଇଥିବା ମାର୍ଗ ପ୍ରକାଶ ହୋଇନାହିଁ।",
    general: "ଯାତ୍ରା ଯୋଜନା, ଟିକେଟ୍, ଟ୍ରାଭେଲ୍ ଆଇଡି କିମ୍ବା ବସ୍ ପାସ୍ ବିଷୟରେ ମୁଁ ସାହାଯ୍ୟ କରିପାରିବି।",
    offline: "ଭଏସ୍ ଚିହ୍ନଟ ପାଇଁ ଇଣ୍ଟରନେଟ୍ ଆବଶ୍ୟକ। ଯାତ୍ରା ସହାୟତା ପାଇଁ ଏହି ପୃଷ୍ଠାର ବଟନ୍ ବ୍ୟବହାର କରନ୍ତୁ।",
    unsupported: "ଏହି ବ୍ରାଉଜରରେ ଭଏସ୍ ଇନପୁଟ୍ ଉପଲବ୍ଧ ନାହିଁ। ଏହି ପୃଷ୍ଠାର ବଟନ୍ ବ୍ୟବହାର କରନ୍ତୁ।"
  }
};

function voiceResponse(key) {
  const language = VOICE_RESPONSES[activeLanguage] ? activeLanguage : "en";
  return VOICE_RESPONSES[language][key];
}

function responseForVoice(text) {
  const lowered = text.toLocaleLowerCase();
  if (lowered.includes("ticket") || lowered.includes("టికెట్") || lowered.includes("टिकट") || lowered.includes("ଟିକେଟ")) {
    setPage("tickets");
    return voiceResponse("tickets");
  }
  if (lowered.includes("travel id") || lowered.includes("universal") || lowered.includes("గుర్తింపు") || lowered.includes("पहचान") || lowered.includes("ପରିଚୟ")) {
    setPage("utid");
    return voiceResponse("id");
  }
  if (lowered.includes("pass") || lowered.includes("పాస్") || lowered.includes("पास") || lowered.includes("ପାସ")) {
    setPage("passes");
    return voiceResponse("pass");
  }
  if (lowered.includes("route") || lowered.includes("journey") || lowered.includes("మార్గ") || lowered.includes("ప్రయాణ") || lowered.includes("यात्रा") || lowered.includes("मार्ग") || lowered.includes("ଯାତ୍ରା") || lowered.includes("ମାର୍ଗ")) {
    setPage("journey");
    return routes.length ? voiceResponse("routes") : voiceResponse("noRoutes");
  }
  return voiceResponse("general");
}

function findSpeechVoice(locale) {
  const voices = window.speechSynthesis.getVoices();
  const exact = voices.find((voice) => voice.lang.toLowerCase() === locale.toLowerCase());
  if (exact) return exact;
  const language = locale.split("-")[0].toLowerCase();
  return voices.find((voice) => voice.lang.split("-")[0].toLowerCase() === language);
}

function say(text) {
  $("#voice-caption").textContent = text;
  if (!("speechSynthesis" in window)) {
    $("#voice-status").textContent = "Audio speech is not supported here. Read the captions.";
    return;
  }
  const locale = VOICE_LOCALES[activeLanguage];
  if (!locale) {
    $("#voice-status").textContent = "Voice replies are available in English, Telugu, Hindi, and Odia.";
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const speak = () => {
    const voice = findSpeechVoice(locale);
    if (!voice) {
      const languageName = activeLanguage === "te" ? "Telugu" : activeLanguage === "hi" ? "Hindi" : activeLanguage === "or" ? "Odia" : "English";
      $("#voice-status").textContent = "No " + languageName + " speech voice is installed. Read the translated caption or install that language's speech voice on this device.";
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.voice = voice;
    synth.speak(utterance);
    $("#voice-status").textContent = "Speaking in " + voice.name;
  };
  if (synth.getVoices().length) {
    speak();
  } else {
    let finished = false;
    const onVoicesChanged = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      speak();
    };
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      speak();
    }, 1200);
    synth.addEventListener("voiceschanged", onVoicesChanged, { once: true });
  }
}

function startVoice() {
  if (!navigator.onLine) {
    $("#voice-status").textContent = "Offline guidance";
    say(voiceResponse("offline"));
    toast("Offline voice fallback is active. Use the on-screen prompts for guidance.");
    return;
  }
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    $("#voice-status").textContent = "Voice input not available";
    say(voiceResponse("unsupported"));
    toast("This browser does not support speech recognition.", true);
    return;
  }
  if (recognition) recognition.abort();
  recognition = new SpeechRecognition();
  recognition.lang = VOICE_LOCALES[activeLanguage] || "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    $("#voice-status").textContent = "Listening…";
    $(".voice-card").classList.add("listening");
  };
  recognition.onerror = (event) => {
    $("#voice-status").textContent = "Assistant is ready";
    $(".voice-card").classList.remove("listening");
    toast(`Voice input could not start: ${event.error}.`, true);
  };
  recognition.onend = () => {
    $(".voice-card").classList.remove("listening");
    if ($("#voice-status").textContent === "Listening…") $("#voice-status").textContent = "Your assistant is ready";
  };
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    $("#voice-status").textContent = transcript;
    say(responseForVoice(transcript));
  };
  recognition.start();
}

function stopVoice() {
  if (recognition) recognition.stop();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  $(".voice-card").classList.remove("listening");
  $("#voice-status").textContent = "Your assistant is ready";
}

function wireApp() {
  document.addEventListener("click", (event) => {
    const pageControl = event.target.closest("[data-page]");
    if (pageControl) {
      event.preventDefault();
      setPage(pageControl.dataset.page);
    }
    const modeControl = event.target.closest("[data-mode]");
    if (modeControl) {
      event.preventDefault();
      setMode(modeControl.dataset.mode);
    }
  });
  $("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#journey-form").addEventListener("submit", handleJourneySearch);
  $("#route-form").addEventListener("submit", createRoute);
  $("#utid-form").addEventListener("submit", setPassengerProfile);
  $("#saved-profiles").addEventListener("change", (event) => activatePassengerProfile(event.target.value));
  $("#remove-profile").addEventListener("click", removePassengerProfile);
  $("#conductor-form").addEventListener("submit", handleConductorTicket);
  $("#language-toggle").addEventListener("click", (event) => {
    event.stopPropagation();
    const menu = $(".language-menu");
    const open = menu.classList.toggle("open");
    $("#language-toggle").setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-menu")) {
      $(".language-menu").classList.remove("open");
      $("#language-toggle").setAttribute("aria-expanded", "false");
    }
  });
  $("#mic-button").addEventListener("click", startVoice);
  $("#stop-voice").addEventListener("click", stopVoice);
  $$(".prompt-chip").forEach((button) => button.addEventListener("click", () => {
    $("#voice-status").textContent = button.dataset.prompt;
    say(responseForVoice(button.dataset.prompt));
  }));
  $("#modal-close").addEventListener("click", closeTicketModal);
  $("#modal-done").addEventListener("click", closeTicketModal);
  $("#ticket-modal").addEventListener("click", (event) => {
    if (event.target === $("#ticket-modal")) closeTicketModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeTicketModal();
  });
  window.addEventListener("online", updateConnectionStatus);
  window.addEventListener("offline", updateConnectionStatus);
    $("#profile-button").addEventListener("click", () => setPage("login"));
  $$(".login-role").forEach((button) => button.addEventListener("click", () => {
    $$(".login-role").forEach((roleButton) => {
      const selected = roleButton === button;
      roleButton.classList.toggle("active", selected);
      roleButton.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }));
  $("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#login-name").value.trim();
    const role = $(".login-role.active").dataset.role;
    if (role === "passenger") {
      $("#passenger-name").value = name;
      $("#passenger-language").value = $("#login-language").value;
      setPassengerProfile(event);
      setPage("utid");
      return;
    }
    setMode(role);
    toast("Demo portal opened. This prototype does not provide secure sign-in.");
  });
  $("#theme-toggle").addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark-mode");
    $("#theme-toggle").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    try {
      localStorage.setItem("asr-utid-theme", dark ? "dark" : "light");
    } catch (error) {
      toast(`Could not save theme preference: ${error.message}`, true);
    }
  });
  try {
    const savedTheme = localStorage.getItem("asr-utid-theme");
    if (savedTheme === "dark") document.body.classList.add("dark-mode");
    $("#theme-toggle").setAttribute("aria-label", savedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  } catch (error) {
    toast(`Could not load theme preference: ${error.message}`, true);
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      toast(`Offline app shell could not be enabled: ${error.message}`, true);
    });
  });
}

async function init() {
  captureTranslationSources();
  initMandalOptions();
  buildLanguageMenu();
  const passengerLanguage = $("#passenger-language");
  passengerLanguage.replaceChildren(...LANGUAGE_OPTIONS.map(([code, nativeName, englishName]) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = `${nativeName} — ${englishName}`;
    return option;
  }));
  restorePassengerProfile();
  const activeProfile = passengerProfiles.find((profile) => profile.id === activeProfileId);
  let savedLanguage = "en";
  try {
    savedLanguage = localStorage.getItem("asr-utid-language");
  } catch (error) {
    savedLanguage = null;
  }
  if (activeProfile) {
    savedLanguage = getProfileLanguageCode(activeProfile);
  } else if (!savedLanguage) {
    const browserCode = (navigator.language || "en").toLowerCase().split("-")[0];
    savedLanguage = LANGUAGE_OPTIONS.some(([code]) => code === browserCode) ? browserCode : "en";
  }
  setLanguage(savedLanguage);
  loadRoutes();
  renderAdminRoutes();
  refreshConductorOptions();
  updateConnectionStatus();
  wireApp();
  observePortalTranslations();
  translatePortal();
  registerServiceWorker();
  renderRouteResults([]);
  await loadTickets();
  if (!("crypto" in window) || !crypto.getRandomValues) {
    $("#issue-ticket-button").disabled = true;
    toast("Secure random IDs are not available. Ticket issue is disabled.", true);
  }
}

init();
