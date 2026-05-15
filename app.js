const states = [
  "All India",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];

const schemes = [
  {
    id: "pm-kisan",
    state: "All India",
    category: "farmers",
    title: { en: "PM-KISAN Samman Nidhi", hi: "पीएम-किसान सम्मान निधि" },
    summary: {
      en: "Income support for eligible farmer families through direct benefit transfer.",
      hi: "पात्र किसान परिवारों को डीबीटी के माध्यम से आय सहायता।"
    },
    eligibility: {
      en: "Eligible landholding farmer families, subject to exclusion rules.",
      hi: "बहिष्करण नियमों के अधीन पात्र भूमिधारक किसान परिवार।"
    },
    documents: ["Aadhaar", "Bank account", "Land records"],
    link: "https://pmkisan.gov.in/"
  },
  {
    id: "ayushman",
    state: "All India",
    category: "health",
    title: { en: "Ayushman Bharat PM-JAY", hi: "आयुष्मान भारत पीएम-जय" },
    summary: {
      en: "Health cover for eligible families at empanelled hospitals.",
      hi: "पात्र परिवारों के लिए सूचीबद्ध अस्पतालों में स्वास्थ्य कवर।"
    },
    eligibility: {
      en: "Based on official beneficiary databases and state-specific rules.",
      hi: "आधिकारिक लाभार्थी डेटाबेस और राज्य नियमों के आधार पर।"
    },
    documents: ["Aadhaar", "Ration card", "Mobile number"],
    link: "https://pmjay.gov.in/"
  },
  {
    id: "scholarship",
    state: "All India",
    category: "students",
    title: { en: "National Scholarship Portal", hi: "राष्ट्रीय छात्रवृत्ति पोर्टल" },
    summary: {
      en: "Single portal for many central and state scholarship applications.",
      hi: "कई केंद्रीय और राज्य छात्रवृत्तियों के लिए एकल पोर्टल।"
    },
    eligibility: {
      en: "Depends on scholarship type, income, class, marks and community criteria.",
      hi: "छात्रवृत्ति प्रकार, आय, कक्षा, अंक और समुदाय मानदंड पर निर्भर।"
    },
    documents: ["Aadhaar", "Income certificate", "Marksheets"],
    link: "https://scholarships.gov.in/"
  },
  {
    id: "standup",
    state: "All India",
    category: "business",
    title: { en: "Stand-Up India", hi: "स्टैंड-अप इंडिया" },
    summary: {
      en: "Bank loans for eligible SC, ST and women entrepreneurs.",
      hi: "पात्र एससी, एसटी और महिला उद्यमियों के लिए बैंक ऋण।"
    },
    eligibility: {
      en: "Greenfield enterprise by eligible borrower as per scheme rules.",
      hi: "योजना नियमों के अनुसार पात्र उधारकर्ता द्वारा नया उद्यम।"
    },
    documents: ["Identity proof", "Project report", "Bank details"],
    link: "https://www.standupmitra.in/"
  },
  {
    id: "pmay",
    state: "All India",
    category: "housing",
    title: { en: "Pradhan Mantri Awas Yojana", hi: "प्रधानमंत्री आवास योजना" },
    summary: {
      en: "Housing assistance for eligible rural and urban households.",
      hi: "पात्र ग्रामीण और शहरी परिवारों के लिए आवास सहायता।"
    },
    eligibility: {
      en: "Depends on income group, house ownership and official beneficiary rules.",
      hi: "आय वर्ग, घर के स्वामित्व और आधिकारिक लाभार्थी नियमों पर निर्भर।"
    },
    documents: ["Aadhaar", "Income proof", "Property papers"],
    link: "https://pmaymis.gov.in/"
  },
  {
    id: "ladli-delhi",
    state: "Delhi",
    category: "women",
    title: { en: "Delhi Ladli Scheme", hi: "दिल्ली लाडली योजना" },
    summary: {
      en: "Financial assistance to support education and welfare of girl children in Delhi.",
      hi: "दिल्ली में बालिकाओं की शिक्षा और कल्याण के लिए वित्तीय सहायता।"
    },
    eligibility: {
      en: "Delhi resident girl child, subject to income and birth criteria.",
      hi: "आय और जन्म मानदंडों के अधीन दिल्ली निवासी बालिका।"
    },
    documents: ["Birth certificate", "Residence proof", "Income certificate"],
    link: "https://wcd.delhi.gov.in/"
  },
  {
    id: "kalia",
    state: "Odisha",
    category: "farmers",
    title: { en: "KALIA Scheme", hi: "कालिया योजना" },
    summary: {
      en: "Support for cultivators, small farmers and landless agricultural households in Odisha.",
      hi: "ओडिशा के कृषकों, छोटे किसानों और भूमिहीन कृषि परिवारों के लिए सहायता।"
    },
    eligibility: {
      en: "Odisha residents in eligible agricultural categories as notified.",
      hi: "अधिसूचित पात्र कृषि श्रेणियों में ओडिशा निवासी।"
    },
    documents: ["Aadhaar", "Bank account", "Land or occupation details"],
    link: "https://kalia.odisha.gov.in/"
  },
  {
    id: "mahadbt",
    state: "Maharashtra",
    category: "students",
    title: { en: "MahaDBT Scholarships", hi: "महाDBT छात्रवृत्ति" },
    summary: {
      en: "Direct benefit transfer portal for Maharashtra student scholarships and benefits.",
      hi: "महाराष्ट्र छात्रवृत्तियों और लाभों के लिए डीबीटी पोर्टल।"
    },
    eligibility: {
      en: "Varies by department, caste/category, income and course.",
      hi: "विभाग, जाति/श्रेणी, आय और कोर्स के अनुसार बदलता है।"
    },
    documents: ["Aadhaar", "Caste certificate", "Fee receipt"],
    link: "https://mahadbt.maharashtra.gov.in/"
  },
  {
    id: "karnataka-gruha",
    state: "Karnataka",
    category: "women",
    title: { en: "Gruha Lakshmi", hi: "गृह लक्ष्मी" },
    summary: {
      en: "Monthly support for eligible women heads of families in Karnataka.",
      hi: "कर्नाटक में पात्र महिला परिवार मुखियाओं के लिए मासिक सहायता।"
    },
    eligibility: {
      en: "Eligible woman head of household as per Karnataka rules.",
      hi: "कर्नाटक नियमों के अनुसार पात्र महिला परिवार मुखिया।"
    },
    documents: ["Aadhaar", "Ration card", "Bank account"],
    link: "https://sevasindhugs.karnataka.gov.in/"
  },
  {
    id: "rajasthan-social",
    state: "Rajasthan",
    category: "health",
    title: { en: "Mukhyamantri Ayushman Arogya", hi: "मुख्यमंत्री आयुष्मान आरोग्य" },
    summary: {
      en: "State health insurance support for eligible Rajasthan families.",
      hi: "राजस्थान के पात्र परिवारों के लिए राज्य स्वास्थ्य बीमा सहायता।"
    },
    eligibility: {
      en: "Rajasthan residents included under notified eligibility groups.",
      hi: "अधिसूचित पात्रता समूहों में शामिल राजस्थान निवासी।"
    },
    documents: ["Jan Aadhaar", "Aadhaar", "Mobile number"],
    link: "https://chiranjeevi.rajasthan.gov.in/"
  }
];

const translations = {
  en: {
    brandTag: "Schemes made simple",
    language: "Language",
    state: "State or Union Territory",
    category: "Category",
    allCategories: "All categories",
    students: "Students",
    farmers: "Farmers",
    women: "Women",
    health: "Health",
    business: "Business",
    housing: "Housing",
    search: "Search",
    trustTitle: "Trust note",
    trustCopy:
      "This independent platform summarizes schemes and always sends users to official portals before applying.",
    eyebrow: "Central, state and UT scheme discovery",
    title: "Find government schemes by state, need and eligibility.",
    subtitle:
      "A bilingual public-service dashboard concept with verified links, plain-language explanations and an AI guide.",
    activeSchemes: "matching schemes",
    statesCovered: "states and UTs",
    languages: "languages",
    schemesTitle: "Available schemes",
    assistantTitle: "AI scheme guide",
    assistantSubtitle: "Explain eligibility in simple Hindi or English.",
    ask: "Ask",
    apiTitle: "ChatGPT integration path",
    apiCopy:
      "Connect this panel to your backend, retrieve verified scheme records, then ask ChatGPT to explain only that trusted data.",
    officialNote:
      "Independent guide, not a government website. Verify every scheme on its official portal.",
    apply: "Official link",
    explain: "Explain",
    eligibility: "Eligibility",
    documents: "Documents",
    noResults: "No matching schemes yet. Add more verified records for this state.",
    summaryPrefix: "Showing",
    summaryMiddle: "schemes for",
    allIndia: "All India",
    welcome:
      "Namaste. Select a state and ask about students, farmers, women, health, business or housing schemes.",
    sampleAnswer:
      "Based on the verified records currently loaded, these schemes may be relevant. Please open the official link before applying."
  },
  hi: {
    brandTag: "योजनाएं आसान भाषा में",
    language: "भाषा",
    state: "राज्य या केंद्र शासित प्रदेश",
    category: "श्रेणी",
    allCategories: "सभी श्रेणियां",
    students: "छात्र",
    farmers: "किसान",
    women: "महिला",
    health: "स्वास्थ्य",
    business: "व्यवसाय",
    housing: "आवास",
    search: "खोजें",
    trustTitle: "विश्वास नोट",
    trustCopy:
      "यह स्वतंत्र प्लेटफॉर्म योजनाओं का सार देता है और आवेदन से पहले उपयोगकर्ता को आधिकारिक पोर्टल पर भेजता है।",
    eyebrow: "केंद्र, राज्य और केंद्र शासित प्रदेश योजनाएं",
    title: "राज्य, जरूरत और पात्रता के अनुसार सरकारी योजनाएं खोजें।",
    subtitle:
      "सत्यापित लिंक, आसान भाषा और AI गाइड वाला द्विभाषी सार्वजनिक सेवा डैशबोर्ड।",
    activeSchemes: "मिलती योजनाएं",
    statesCovered: "राज्य और केंद्र शासित प्रदेश",
    languages: "भाषाएं",
    schemesTitle: "उपलब्ध योजनाएं",
    assistantTitle: "AI योजना गाइड",
    assistantSubtitle: "पात्रता को आसान हिन्दी या अंग्रेजी में समझें।",
    ask: "पूछें",
    apiTitle: "ChatGPT जोड़ने का तरीका",
    apiCopy:
      "इस पैनल को अपने backend से जोड़ें, सत्यापित योजना रिकॉर्ड लाएं, फिर ChatGPT से केवल उसी भरोसेमंद डेटा को समझाने को कहें।",
    officialNote:
      "यह स्वतंत्र गाइड है, सरकारी वेबसाइट नहीं। हर योजना को आधिकारिक पोर्टल पर सत्यापित करें।",
    apply: "आधिकारिक लिंक",
    explain: "समझाएं",
    eligibility: "पात्रता",
    documents: "दस्तावेज",
    noResults: "अभी कोई मिलती योजना नहीं है। इस राज्य के लिए अधिक सत्यापित रिकॉर्ड जोड़ें।",
    summaryPrefix: "दिखा रहे हैं",
    summaryMiddle: "योजनाएं:",
    allIndia: "पूरे भारत",
    welcome:
      "नमस्ते। राज्य चुनें और छात्र, किसान, महिला, स्वास्थ्य, व्यवसाय या आवास योजनाओं के बारे में पूछें।",
    sampleAnswer:
      "अभी लोड किए गए सत्यापित रिकॉर्ड के आधार पर ये योजनाएं उपयोगी हो सकती हैं। आवेदन से पहले आधिकारिक लिंक जरूर खोलें।"
  }
};

let currentLanguage = "en";

const stateSelect = document.querySelector("#stateSelect");
const categorySelect = document.querySelector("#categorySelect");
const searchInput = document.querySelector("#searchInput");
const schemeGrid = document.querySelector("#schemeGrid");
const resultSummary = document.querySelector("#resultSummary");
const schemeCount = document.querySelector("#schemeCount");
const chatLog = document.querySelector("#chatLog");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function populateStates() {
  stateSelect.innerHTML = states
    .map((state) => `<option value="${state}">${state === "All India" ? t("allIndia") : state}</option>`)
    .join("");
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage === "hi" ? "hi" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  searchInput.placeholder =
    currentLanguage === "hi" ? "छात्रवृत्ति, ऋण, पेंशन..." : "Scholarship, loan, pension...";
  chatInput.placeholder =
    currentLanguage === "hi"
      ? "पूछें: छात्र के लिए कौन सी योजनाएं हैं?"
      : "Ask: Which schemes can help a student?";
  populateStates();
}

function getFilteredSchemes() {
  const selectedState = stateSelect.value || "All India";
  const selectedCategory = categorySelect.value;
  const query = searchInput.value.trim().toLowerCase();

  return schemes.filter((scheme) => {
    const matchesState = selectedState === "All India" || scheme.state === "All India" || scheme.state === selectedState;
    const matchesCategory = selectedCategory === "all" || scheme.category === selectedCategory;
    const searchable = [
      scheme.title.en,
      scheme.title.hi,
      scheme.summary.en,
      scheme.summary.hi,
      scheme.eligibility.en,
      scheme.eligibility.hi,
      scheme.state,
      scheme.category
    ]
      .join(" ")
      .toLowerCase();
    return matchesState && matchesCategory && searchable.includes(query);
  });
}

function renderSchemes() {
  const filtered = getFilteredSchemes();
  const selectedState = stateSelect.value || "All India";
  schemeCount.textContent = filtered.length;
  const placeLabel = selectedState === "All India" ? t("allIndia") : selectedState;
  resultSummary.textContent =
    currentLanguage === "hi"
      ? `${placeLabel} के लिए ${filtered.length} योजनाएं दिख रही हैं।`
      : `${t("summaryPrefix")} ${filtered.length} ${t("summaryMiddle")} ${placeLabel}.`;

  if (!filtered.length) {
    schemeGrid.innerHTML = `<div class="empty-state">${t("noResults")}</div>`;
    return;
  }

  schemeGrid.innerHTML = filtered
    .map((scheme, index) => {
      const title = scheme.title[currentLanguage];
      const summary = scheme.summary[currentLanguage];
      const eligibility = scheme.eligibility[currentLanguage];
      const docs = scheme.documents.map((doc) => `<span class="tag">${doc}</span>`).join("");
      return `
        <article class="scheme-card" style="animation-delay: ${index * 55}ms">
          <div class="scheme-top">
            <div class="scheme-icon" aria-hidden="true">${title.slice(0, 1)}</div>
            <div>
              <h3>${title}</h3>
              <p>${summary}</p>
            </div>
          </div>
          <div>
            <strong>${t("eligibility")}</strong>
            <p>${eligibility}</p>
          </div>
          <div>
            <strong>${t("documents")}</strong>
            <div class="tags">${docs}</div>
          </div>
          <div class="scheme-actions">
            <a href="${scheme.link}" target="_blank" rel="noopener">${t("apply")}</a>
            <button type="button" data-explain="${scheme.id}">${t("explain")}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addMessage(text, type = "bot") {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatLog.append(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function answerQuestion(question) {
  const filtered = getFilteredSchemes().slice(0, 3);
  if (!filtered.length) {
    return t("noResults");
  }

  const names = filtered.map((scheme) => scheme.title[currentLanguage]).join(", ");
  return `${t("sampleAnswer")} ${names}.`;
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    currentLanguage = button.dataset.language;
    document.querySelectorAll("[data-language]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const selectedState = stateSelect.value;
    applyTranslations();
    stateSelect.value = selectedState || "All India";
    chatLog.innerHTML = "";
    addMessage(t("welcome"));
    renderSchemes();
  });
});

[stateSelect, categorySelect, searchInput].forEach((control) => {
  control.addEventListener("input", renderSchemes);
});

document.querySelector("#resetFilters").addEventListener("click", () => {
  stateSelect.value = "All India";
  categorySelect.value = "all";
  searchInput.value = "";
  renderSchemes();
});

schemeGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-explain]");
  if (!button) return;
  const scheme = schemes.find((item) => item.id === button.dataset.explain);
  addMessage(`${t("explain")}: ${scheme.title[currentLanguage]}`, "user");
  addMessage(`${scheme.summary[currentLanguage]} ${t("eligibility")}: ${scheme.eligibility[currentLanguage]}`);
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addMessage(question, "user");
  addMessage(answerQuestion(question));
  chatInput.value = "";
});

applyTranslations();
addMessage(t("welcome"));
renderSchemes();
