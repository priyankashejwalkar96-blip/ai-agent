// SuryaMitra AI — Solar Sales & Support Agent

const i18n = {
  en: {
    welcome:
      "Namaste! ☀️ I am **SuryaMitra**, your Solar AI Assistant. I can help you calculate solar savings, check PM Surya Ghar subsidy, compare On-Grid vs Off-Grid systems, or book a free site visit. How can I help you today?",
    qa_calc: "Solar Savings Calculator",
    qa_subsidy: "PM Surya Ghar Subsidy",
    qa_types: "On-Grid vs Off-Grid",
    qa_book: "Book Free Site Visit",
    header_title: "SuryaMitra Solar Assistant",
    header_sub: "Ask about solar panels, bills, subsidy, or book a free site visit",
    placeholder: "Type your message in Marathi, Hindi, or English...",
    subsidy_info:
      "🏛️ **PM Surya Ghar: Muft Bijli Yojana Subsidy:**\n• **1 kW:** ₹30,000 subsidy\n• **2 kW:** ₹60,000 subsidy\n• **3 kW or above:** ₹78,000 maximum subsidy\n\nThis applies to residential On-Grid rooftop solar systems.",
    types_info:
      "🔋 **On-Grid vs Off-Grid vs Hybrid:**\n• **On-Grid:** Connected to electricity board (MSEDCL/DISCOM). Best for saving bills + Net Metering + Govt Subsidy.\n• **Off-Grid:** Uses batteries, works without grid power. Best for areas with frequent power cuts.\n• **Hybrid:** Grid + Battery backup both.",
    fallback:
      "I can help you with:\n1. **Solar Savings Calculator** (tell me your monthly electricity bill)\n2. **PM Surya Ghar Subsidy** details\n3. **On-Grid vs Off-Grid** comparison\n4. **Booking a Free Site Visit**\n\nWhich one would you like to explore?"
  },
  mr: {
    welcome:
      "नमस्कार! ☀️ मी **सूर्यमित्र (SuryaMitra)**, तुमचा सोलर AI असिस्टंट आहे. मी तुम्हाला सोलर बचत कॅल्क्युलेटर, पीएम सूर्य घर सबसिडी, ऑन-ग्रिड व ऑफ-ग्रिड माहिती, किंवा मोफत साइट व्हिजिट बुक करण्यात मदत करू शकतो. आज मी तुम्हाला कशी मदत करू?",
    qa_calc: "सोलर बचत कॅल्क्युलेटर",
    qa_subsidy: "पीएम सूर्य घर सबसिडी",
    qa_types: "ऑन-ग्रिड vs ऑफ-ग्रिड",
    qa_book: "मोफत साइट व्हिजिट बुक करा",
    header_title: "सूर्यमित्र सोलर असिस्टंट",
    header_sub: "सोलर पॅनेल, वीज बिल, सबसिडी किंवा साइट व्हिजिटबद्दल विचारा",
    placeholder: "मराठी, हिंदी किंवा English मध्ये टाइप करा...",
    subsidy_info:
      "🏛️ **पीएम सूर्य घर: मोफत वीज योजना सबसिडी:**\n• **1 kW:** ₹30,000 सबसिडी\n• **2 kW:** ₹60,000 सबसिडी\n• **3 kW किंवा त्यापेक्षा जास्त:** जास्तीत जास्त ₹78,000 सबसिडी\n\nही सबसिडी घरगुती ऑन-ग्रिड रूफटॉप सोलरसाठी लागू आहे.",
    types_info:
      "🔋 **ऑन-ग्रिड vs ऑफ-ग्रिड vs हायब्रिड:**\n• **ऑन-ग्रिड (On-Grid):** महावितरण (DISCOM) ग्रिडला जोडलेले. वीज बिल वाचवण्यासाठी आणि सरकारी सबसिडीसाठी सर्वोत्तम.\n• **ऑफ-ग्रिड (Off-Grid):** बॅटरीवर चालते, लाईट नसतानाही वापरता येते.\n• **हायब्रिड (Hybrid):** ग्रिड आणि बॅटरी दोन्हीचा फायदा.",
    fallback:
      "मी तुम्हाला खालील गोष्टींमध्ये मदत करू शकतो:\n1. **सोलर बचत कॅल्क्युलेटर** (तुमचे महिन्याचे वीज बिल सांगा)\n2. **पीएम सूर्य घर सबसिडी** माहिती\n3. **ऑन-ग्रिड vs ऑफ-ग्रिड** तुलना\n4. **मोफत साइट व्हिजिट बुकिंग**\n\nतुम्हाला कशाबद्दल माहिती हवी आहे?"
  },
  hi: {
    welcome:
      "नमस्ते! ☀️ मैं **सूर्यमित्र (SuryaMitra)**, आपका सोलर AI असिस्टेंट हूँ। मैं आपको सोलर बचत कैलकुलेटर, पीएम सूर्य घर सब्सिडी, ऑन-ग्रिड vs ऑफ-ग्रिड जानकारी, या मुफ्त साइट विज़िट बुक करने में मदद कर सकता हूँ। आज मैं आपकी क्या मदद करूँ?",
    qa_calc: "सोलर बचत कैलकुलेटर",
    qa_subsidy: "पीएम सूर्य घर सब्सिडी",
    qa_types: "ऑन-ग्रिड vs ऑफ-ग्रिड",
    qa_book: "मुफ्त साइट विज़िट बुक करें",
    header_title: "सूर्यमित्र सोलर असिस्टेंट",
    header_sub: "सोलर पैनल, बिजली बिल, सब्सिडी या साइट विज़िट के बारे में पूछें",
    placeholder: "मराठी, हिंदी या English में लिखें...",
    subsidy_info:
      "🏛️ **पीएम सूर्य घर: मुफ्त बिजली योजना सब्सिडी:**\n• **1 kW:** ₹30,000 सब्सिडी\n• **2 kW:** ₹60,000 सब्सिडी\n• **3 kW या अधिक:** अधिकतम ₹78,000 सब्सिडी\n\nयह सब्सिडी घरेलू ऑन-ग्रिड रूफटॉप सोलर सिस्टम के लिए है।",
    types_info:
      "🔋 **ऑन-ग्रिड vs ऑफ-ग्रिड vs हाइब्रिड:**\n• **ऑन-ग्रिड (On-Grid):** बिजली बोर्ड ग्रिड से जुड़ा होता है। बिल बचाने और सरकारी सब्सिडी के लिए सबसे अच्छा।\n• **ऑफ-ग्रिड (Off-Grid):** बैटरी के साथ चलता है, बिजली कटौती वाले क्षेत्रों के लिए उपयुक्त।\n• **हाइब्रिड (Hybrid):** ग्रिड और बैटरी दोनों की सुविधा।",
    fallback:
      "मैं आपकी इन चीज़ों में मदद कर सकता हूँ:\n1. **सोलर बचत कैलकुलेटर** (अपना मासिक बिजली बिल बताएं)\n2. **पीएम सूर्य घर सब्सिडी** की जानकारी\n3. **ऑन-ग्रिड vs ऑफ-ग्रिड** तुलना\n4. **मुफ्त साइट विज़िट बुकिंग**\n\nआप किस बारे में जानना चाहेंगे?"
  }
};

let currentLang = "en";
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const langSelect = document.getElementById("lang-select");
const leadCountEl = document.getElementById("lead-count");

function getLeads() {
  return JSON.parse(localStorage.getItem("solar_leads") || "[]");
}

function updateLeadCount() {
  leadCountEl.textContent = getLeads().length;
}

function formatText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br/>");
}

function addMessage(sender, htmlContent, extraElement = null) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.innerHTML = formatText(htmlContent);
  if (extraElement) div.appendChild(extraElement);
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = i18n[lang];
  document.getElementById("header-title").textContent = t.header_title;
  document.getElementById("header-sub").textContent = t.header_sub;
  userInput.placeholder = t.placeholder;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });
}

function createCalculatorCard() {
  const card = document.createElement("div");
  card.className = "inline-card";
  card.innerHTML = `
    <label>Monthly Electricity Bill (₹)</label>
    <input type="number" id="calc-bill" placeholder="e.g. 3500" min="500" value="3000" />
    <label>Property Type</label>
    <select id="calc-type">
      <option value="residential">Residential (Home)</option>
      <option value="commercial">Commercial / Industrial</option>
    </select>
    <button type="button" id="run-calc-btn">Calculate Solar System</button>
    <div id="calc-output" class="calc-result" style="display:none;"></div>
  `;

  card.querySelector("#run-calc-btn").addEventListener("click", () => {
    const bill = parseFloat(card.querySelector("#calc-bill").value) || 0;
    const type = card.querySelector("#calc-type").value;
    if (bill < 500) return;

    // Approx: 1 kW generates ~120 units/month -> saves ~₹1,000/month
    const kw = Math.max(1, Math.ceil(bill / 1000));
    const roofArea = kw * 100; // ~100 sq ft per kW
    const grossCost = kw * 55000;
    let subsidy = 0;
    if (type === "residential") {
      if (kw === 1) subsidy = 30000;
      else if (kw === 2) subsidy = 60000;
      else subsidy = 78000;
    }
    const netCost = Math.max(0, grossCost - subsidy);
    const annualSavings = kw * 12000;
    const payback = (netCost / annualSavings).toFixed(1);

    const out = card.querySelector("#calc-output");
    out.style.display = "block";
    out.innerHTML = `
      <strong>Recommended System:</strong> ${kw} kW<br/>
      <strong>Roof Area Needed:</strong> ~${roofArea} sq.ft<br/>
      <strong>Estimated Cost:</strong> ₹${grossCost.toLocaleString("en-IN")}<br/>
      <strong>Govt Subsidy:</strong> ₹${subsidy.toLocaleString("en-IN")}<br/>
      <strong>Net Cost:</strong> ₹${netCost.toLocaleString("en-IN")}<br/>
      <strong>Annual Savings:</strong> ~₹${annualSavings.toLocaleString("en-IN")}/yr<br/>
      <strong>Payback Period:</strong> ~${payback} years
    `;
  });

  return card;
}

function createBookingCard() {
  const card = document.createElement("div");
  card.className = "inline-card";
  card.innerHTML = `
    <label>Full Name</label>
    <input type="text" id="lead-name" placeholder="e.g. Rahul Patil" required />
    <label>Phone / WhatsApp Number</label>
    <input type="tel" id="lead-phone" placeholder="e.g. 9876543210" required />
    <label>City / Village</label>
    <input type="text" id="lead-city" placeholder="e.g. Pune" required />
    <button type="button" id="submit-lead-btn">Confirm Free Site Visit</button>
    <div id="lead-status" style="font-size:0.85rem;color:#15803d;display:none;"></div>
  `;

  card.querySelector("#submit-lead-btn").addEventListener("click", () => {
    const name = card.querySelector("#lead-name").value.trim();
    const phone = card.querySelector("#lead-phone").value.trim();
    const city = card.querySelector("#lead-city").value.trim();
    if (!name || !phone || !city) {
      alert("Please fill all fields.");
      return;
    }
    const leads = getLeads();
    leads.push({ name, phone, city, date: new Date().toISOString() });
    localStorage.setItem("solar_leads", JSON.stringify(leads));
    updateLeadCount();

    const status = card.querySelector("#lead-status");
    status.style.display = "block";
    status.textContent = `✅ Thank you, ${name}! Our solar engineer will call you on ${phone} soon.`;
  });

  return card;
}

async function callGeminiIfConfigured(prompt) {
  const key = localStorage.getItem("gemini_api_key");
  if (!key) return null;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are SuryaMitra, a helpful Solar Sales & Support AI Agent in India. Reply concisely in ${
                    currentLang === "mr" ? "Marathi" : currentLang === "hi" ? "Hindi" : "English"
                  }. User says: ${prompt}`
                }
              ]
            }
          ]
        })
      }
    );
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch {
    return null;
  }
}

async function handleUserMessage(text) {
  addMessage("user", text);
  const lower = text.toLowerCase();
  const t = i18n[currentLang];

  if (lower.includes("calc") || lower.includes("bill") || lower.includes("बचत") || lower.includes("बिल") || lower.includes("kw")) {
    addMessage("bot", "⚡ Let's calculate your ideal solar system:", createCalculatorCard());
    return;
  }

  if (lower.includes("subsidy") || lower.includes("yojana") || lower.includes("सबसिडी") || lower.includes("सब्सिडी")) {
    addMessage("bot", t.subsidy_info);
    return;
  }

  if (lower.includes("grid") || lower.includes("type") || lower.includes("ग्रिड") || lower.includes("battery") || lower.includes("बॅटरी")) {
    addMessage("bot", t.types_info);
    return;
  }

  if (lower.includes("book") || lower.includes("visit") || lower.includes("व्हिजिट") || lower.includes("विज़िट") || lower.includes("call")) {
    addMessage("bot", "📅 Please share your details for a free site visit:", createBookingCard());
    return;
  }

  const aiReply = await callGeminiIfConfigured(text);
  if (aiReply) {
    addMessage("bot", aiReply);
  } else {
    addMessage("bot", t.fallback);
  }
}

// Event Listeners
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;
  userInput.value = "";
  handleUserMessage(text);
});

langSelect.addEventListener("change", (e) => {
  applyLanguage(e.target.value);
  addMessage("bot", i18n[currentLang].welcome);
});

document.querySelectorAll(".qa-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.getAttribute("data-action");
    if (action === "calculator") handleUserMessage("Solar Savings Calculator");
    if (action === "subsidy") handleUserMessage("PM Surya Ghar Subsidy");
    if (action === "types") handleUserMessage("On-Grid vs Off-Grid");
    if (action === "book") handleUserMessage("Book Free Site Visit");
    if (action === "generate_leads") openLeadGenerator();
  });
});

document.getElementById("save-key-btn").addEventListener("click", () => {
  const key = document.getElementById("gemini-key").value.trim();
  if (key) {
    localStorage.setItem("gemini_api_key", key);
    document.getElementById("key-status").textContent = "✅ Key saved!";
  } else {
    localStorage.removeItem("gemini_api_key");
    document.getElementById("key-status").textContent = "Cleared.";
  }
});

document.getElementById("export-leads-btn").addEventListener("click", () => {
  const leads = getLeads();
  if (!leads.length) {
    alert("No leads saved yet.");
    return;
  }
  const csv = ["Name,Phone/Email,City,Score,Date", ...leads.map((l) => `"${l.name}","${l.phone || l.email || ''}","${l.city}","${l.score || ''}","${l.date}"`)].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "solar_leads.csv";
  a.click();
});

// Lead Generator Feature
function openLeadGenerator() {
  addMessage("user", "Generate Solar Leads");
  const div = document.createElement("div");
  div.className = "message bot";
  div.innerHTML = `
    <strong>🔍 AI Solar Lead Generator</strong><br/>
    Enter city and business type to generate & save B2B solar leads:
    <div style="margin-top:10px; display:flex; flex-direction:column; gap:8px;">
      <input type="text" id="lg-city" placeholder="City (e.g. Pune, Delhi NCR, Mumbai)" value="Pune" style="padding:8px; border-radius:6px; border:1px solid #cbd5e1;" />
      <select id="lg-type" style="padding:8px; border-radius:6px; border:1px solid #cbd5e1;">
        <option value="Commercial & Factories">Commercial & Factories</option>
        <option value="Schools & Colleges">Schools & Colleges</option>
        <option value="Hospitals & Clinics">Hospitals & Clinics</option>
        <option value="Hotels & Resorts">Hotels & Resorts</option>
      </select>
      <button id="lg-run-btn" style="padding:9px 14px; background:#f59e0b; color:#fff; border:none; border-radius:6px; font-weight:600; cursor:pointer;">🚀 Generate & Save Leads</button>
    </div>
  `;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  div.querySelector("#lg-run-btn").addEventListener("click", async () => {
    const city = div.querySelector("#lg-city").value.trim() || "Pune";
    const type = div.querySelector("#lg-type").value;
    const btn = div.querySelector("#lg-run-btn");
    btn.disabled = true;
    btn.textContent = "⏳ Generating leads...";

    let generated = [];
    const apiKey = localStorage.getItem("gemini_api_key");
    if (apiKey) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Generate 3 realistic B2B rooftop solar leads for ${type} in ${city}, India. Return ONLY a JSON array with objects having keys: name, email, website, score (1-10), reason.` }] }]
          })
        });
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const match = raw.match(/\[[\s\S]*\]/);
        if (match) generated = JSON.parse(match[0]);
      } catch (e) {
        console.warn("Gemini lead gen fallback:", e);
      }
    }

    if (!generated.length) {
      generated = [
        { name: `${city} Industrial Packaging Pvt Ltd`, email: `info@${city.toLowerCase().replace(/\s+/g, "")}pack.in`, website: `https://${city.toLowerCase().replace(/\s+/g, "")}pack.in`, score: 9, reason: `Large factory roof in ${city} with high daytime electricity usage.` },
        { name: `Sunrise ${type.split(" ")[0]} (${city})`, email: `contact@sunrise${city.toLowerCase().replace(/\s+/g, "")}.com`, website: `https://sunrise${city.toLowerCase().replace(/\s+/g, "")}.com`, score: 8, reason: `High rooftop potential and strong ROI (<3 years payback).` },
        { name: `Apex ${type.split(" ")[0]} Center`, email: `admin@apex${city.toLowerCase().replace(/\s+/g, "")}.in`, website: `https://apex${city.toLowerCase().replace(/\s+/g, "")}.in`, score: 8, reason: `Ideal commercial tariff candidate for rooftop solar.` }
      ];
    }

    const leads = getLeads();
    generated.forEach((l) => {
      leads.push({ name: l.name, phone: l.email, city, score: l.score, date: new Date().toISOString() });
    });
    localStorage.setItem("solar_leads", JSON.stringify(leads));
    updateLeadCount();

    const summary = generated.map((l, i) =>
      `${i + 1}. **${l.name}** (Score: ${l.score}/10)\n   📧 ${l.email} | 🌐 ${l.website}\n   💡 ${l.reason}`
    ).join("\n\n");
    addMessage("bot", `✅ **${generated.length} Leads Generated & Saved for ${city} (${type}):**\n\n${summary}\n\n📋 Total Saved Leads: ${leads.length} (Click "Export Leads (CSV)" in sidebar to download).`);
    btn.textContent = "✅ Leads Generated!";
  });
}

// Init
updateLeadCount();
applyLanguage("en");
addMessage("bot", i18n.en.welcome);
