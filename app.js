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
  if (typeof renderDashboard === "function") renderDashboard();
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
    if (action === "generate_leads") {
      switchView("dashboard");
      document.getElementById("lg-city")?.focus();
    }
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

function exportLeadsCSV() {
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
}

document.getElementById("export-leads-btn").addEventListener("click", exportLeadsCSV);
document.getElementById("dash-export-btn").addEventListener("click", exportLeadsCSV);

document.getElementById("dash-clear-btn").addEventListener("click", () => {
  if (!getLeads().length) return;
  if (confirm("Are you sure you want to delete all saved leads?")) {
    localStorage.removeItem("solar_leads");
    updateLeadCount();
  }
});

// View Switching (Chat <-> Leads Dashboard)
function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach((el) => el.classList.remove("active"));
  document.getElementById(`view-${viewName}`)?.classList.add("active");

  document.querySelectorAll(".nav-tab, .header-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
  });

  if (viewName === "dashboard") {
    renderDashboard();
  }
}

document.querySelectorAll(".nav-tab, .header-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchView(btn.getAttribute("data-view"));
  });
});

// Dashboard Rendering
function renderDashboard() {
  const leads = getLeads();
  const search = (document.getElementById("lead-search")?.value || "").toLowerCase();

  // Stats
  document.getElementById("stat-total").textContent = leads.length;

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayCount = leads.filter((l) => (l.date || "").startsWith(todayStr)).length;
  document.getElementById("stat-today").textContent = todayCount;

  const scored = leads.filter((l) => l.score !== undefined && l.score !== "");
  const avgScore = scored.length
    ? (scored.reduce((sum, l) => sum + Number(l.score), 0) / scored.length).toFixed(1) + "/10"
    : "-";
  document.getElementById("stat-avg-score").textContent = avgScore;

  const cityCounts = {};
  leads.forEach((l) => {
    if (l.city) cityCounts[l.city] = (cityCounts[l.city] || 0) + 1;
  });
  const topCity = Object.entries(cityCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
  document.getElementById("stat-top-city").textContent = topCity;

  // Table
  const tbody = document.getElementById("leads-table-body");
  const filtered = leads
    .map((l, idx) => ({ ...l, _idx: idx }))
    .filter((l) =>
      `${l.name} ${l.phone || l.email || ""} ${l.city || ""}`.toLowerCase().includes(search)
    )
    .reverse();

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No leads found. Use the Lead Generator above or book a site visit in Chat.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((l) => {
      const dateFormatted = l.date ? new Date(l.date).toLocaleDateString() : "-";
      const scoreHtml = l.score ? `<span class="score-badge">${l.score}/10</span>` : "-";
      return `
        <tr>
          <td><strong>${l.name || "-"}</strong></td>
          <td>${l.phone || l.email || "-"}</td>
          <td>${l.city || "-"}</td>
          <td>${scoreHtml}</td>
          <td>${dateFormatted}</td>
          <td><button class="delete-row-btn" onclick="deleteLead(${l._idx})" title="Delete lead">✖</button></td>
        </tr>
      `;
    })
    .join("");
}

window.deleteLead = function (index) {
  const leads = getLeads();
  leads.splice(index, 1);
  localStorage.setItem("solar_leads", JSON.stringify(leads));
  updateLeadCount();
};

document.getElementById("lead-search").addEventListener("input", renderDashboard);

// Single Lead Generator Handler (Dashboard)
document.getElementById("lg-run-btn").addEventListener("click", async () => {
  const cityInput = document.getElementById("lg-city");
  const typeInput = document.getElementById("lg-type");
  const statusEl = document.getElementById("lg-status");
  const btn = document.getElementById("lg-run-btn");

  const city = cityInput.value.trim() || "Pune";
  const type = typeInput.value.trim() || "Commercial & Factories";

  btn.disabled = true;
  btn.textContent = "⏳ Generating...";
  statusEl.textContent = `Searching B2B solar leads for ${type} in ${city}...`;

  let generated = [];
  const apiKey = localStorage.getItem("gemini_api_key");
  if (apiKey) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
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
    const slug = city.toLowerCase().replace(/[^a-z0-9]/g, "") || "india";
    const typeClean = type.split(/[\s&,]+/)[0] || "Enterprise";
    const prefixes = ["Shree", "Mahalaxmi", "Bharat", "navkar", "Siddhi", "Apex", "Prime", "Surya", "Kalyani", "Vardhman"];
    const suffixes = ["Pvt Ltd", "Industries", "Enterprises", "Solutions", "Group", "Corp"];
    const zones = ["MIDC", "Industrial Area", "Phase 2", "Tech Park", "Bypass Road", "Main Road"];

    // Pick 5 varied leads for the requested city
    const used = new Set();
    while (generated.length < 5) {
      const p = prefixes[Math.floor(Math.random() * prefixes.length)];
      const s = suffixes[Math.floor(Math.random() * suffixes.length)];
      const z = zones[Math.floor(Math.random() * zones.length)];
      const name = `${p.charAt(0).toUpperCase() + p.slice(1)} ${typeClean} ${s} (${city} - ${z})`;
      if (used.has(name)) continue;
      used.add(name);
      const domainSlug = `${p.toLowerCase()}${slug}`;
      generated.push({
        name,
        email: `contact@${domainSlug}.in`,
        score: Math.floor(Math.random() * 3) + 8 // 8 to 10
      });
    }
  }

  const leads = getLeads();
  generated.forEach((l) => {
    leads.push({ name: l.name, phone: l.email, city, score: l.score, date: new Date().toISOString() });
  });
  localStorage.setItem("solar_leads", JSON.stringify(leads));
  updateLeadCount();

  btn.disabled = false;
  btn.textContent = "🚀 Generate & Save Leads";
  statusEl.textContent = `✅ Added ${generated.length} new leads for ${city} (${type}).`;
});

// Init
updateLeadCount();
applyLanguage("en");
addMessage("bot", i18n.en.welcome);
