// ================= GEMINI API CONFIG =================
// ⚠️ IMPORTANT: Apna Gemini API key yahan daalein.
// Free key: https://aistudio.google.com/app/apikey
// Security ke liye key ko restrict karein (HTTP referrer: your-github-pages-domain)
const GEMINI_API_KEY = "AQ.Ab8RN6Lo_X--O1IMUKDiF1t-zC_WmYwDwUBATGyGGvA2-qYDVQ";
const GEMINI_MODEL = "gemini-3.5-flash-lite"; // Ya latest available model check karein
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent `;

// ================= DOM ELEMENTS =================
const reagentGrid = document.getElementById("reagentGrid");
const aiSearchInput = document.getElementById("aiSearchInput");
const aiSearchBtn = document.getElementById("aiSearchBtn");
const aiChatSection = document.getElementById("aiChatSection");
const aiChatMessages = document.getElementById("aiChatMessages");
const aiChatInput = document.getElementById("aiChatInput");
const aiChatSendBtn = document.getElementById("aiChatSendBtn");
const closeChatBtn = document.getElementById("closeChatBtn");
const floatingAiBtn = document.getElementById("floatingAiBtn");
const explainSelectionBtn = document.getElementById("explainSelectionBtn");
const toast = document.getElementById("toast");

// ================= RENDER REAGENT CARDS =================
function renderReagents(filterText = "") {
  reagentGrid.innerHTML = "";
  const filtered = REAGENTS.filter(r =>
    r.name.toLowerCase().includes(filterText.toLowerCase()) ||
    r.formula.toLowerCase().includes(filterText.toLowerCase()) ||
    r.function.toLowerCase().includes(filterText.toLowerCase())
  );

  if (filtered.length === 0) {
    reagentGrid.innerHTML = `<p class="text-slate-500 col-span-full text-center py-8">Koi reagent nahi mila. AI Search try karein.</p>`;
    return;
  }

  filtered.forEach(r => {
    const card = document.createElement("div");
    card.className = "reagent-card";
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <span class="reagent-name">${r.name}</span>
        <span class="text-[10px] text-slate-500 border border-slate-700 rounded-full px-2 py-0.5">Class ${r.class}</span>
      </div>
      <span class="reagent-formula">${r.formula}</span>
      <p class="reagent-function">${r.function}</p>
      <p class="text-[11px] text-slate-500 mt-2 font-mono">${r.example}</p>
    `;
    // Card click par AI se detailed info
    card.addEventListener("click", () => {
      askAI(`Explain the reagent "${r.name}" (${r.formula}) in organic chemistry for class 11/12. Include its function, mechanism (if any), and a simple example reaction.`);
    });
    reagentGrid.appendChild(card);
  });
}

// ================= TOAST =================
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2500);
}

// ================= AI CHAT =================
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = sender === "user" ? "ai-msg-user" : "ai-msg-bot";
  div.textContent = text;
  aiChatMessages.appendChild(div);
  aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

async function askAI(prompt) {
  aiChatSection.classList.remove("hidden");
  addMessage(prompt, "user");

  // Placeholder loading
  const loadingDiv = document.createElement("div");
  loadingDiv.className = "ai-msg-bot";
  loadingDiv.textContent = "🤔 Soch raha hoon...";
  aiChatMessages.appendChild(loadingDiv);

  try {
    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json"
                "x-goog-api-key": AQ.Ab8RN6Lo_X--O1IMUKDiF1t-zC_WmYwDwUBATGyGGvA2-qYDVQ   // <-- key yahan header mein jayegi },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are an expert organic chemistry teacher for class 11 and 12 (CBSE/NCERT). Answer in a simple, exam-focused way. Use Hinglish (Hindi + English) where helpful. Keep the answer concise but complete.\n\nUser question: ${prompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 800
        }
      })
    });

    const data = await response.json();
    loadingDiv.remove();

    if (data.error) {
      addMessage("❌ API Error: " + data.error.message, "bot");
      return;
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, koi answer nahi mila.";
    addMessage(reply, "bot");
  } catch (err) {
    loadingDiv.remove();
    addMessage("⚠️ Network error. Check your API key and internet connection.", "bot");
    console.error(err);
  }
}

// ================= AI SEARCH BOX =================
aiSearchBtn.addEventListener("click", () => {
  const query = aiSearchInput.value.trim();
  if (!query) return showToast("Kuch toh type karo!");

  // Pehle local database mein search karo
  renderReagents(query);

  // Agar local match nahi mila toh AI se pucho
  const localMatch = REAGENTS.some(r =>
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    r.formula.toLowerCase().includes(query.toLowerCase())
  );

  if (!localMatch) {
    askAI(query);
  }
});

aiSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") aiSearchBtn.click();
});

// ================= AI CHAT SEND =================
aiChatSendBtn.addEventListener("click", () => {
  const q = aiChatInput.value.trim();
  if (!q) return;
  aiChatInput.value = "";
  askAI(q);
});

aiChatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") aiChatSendBtn.click();
});

closeChatBtn.addEventListener("click", () => {
  aiChatSection.classList.add("hidden");
});

// ================= TEXT SELECTION → FLOATING AI BUTTON =================
document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();
  if (selectedText.length > 2 && selectedText.length < 200) {
    floatingAiBtn.classList.remove("hidden");
  } else {
    floatingAiBtn.classList.add("hidden");
  }
});

// Selection clear hone par button hide
document.addEventListener("selectionchange", () => {
  const selectedText = window.getSelection().toString().trim();
  if (!selectedText) floatingAiBtn.classList.add("hidden");
});

explainSelectionBtn.addEventListener("click", () => {
  const selectedText = window.getSelection().toString().trim();
  if (!selectedText) return;

  floatingAiBtn.classList.add("hidden");
  askAI(`Explain the term "${selectedText}" in organic chemistry (class 11/12). Give its reagent name (if applicable), function, and a simple example.`);
});

// ================= INITIAL RENDER =================
renderReagents();

// ================= ERROR HANDLING FOR MISSING API KEY =================
if (GEMINI_API_KEY === "AQ.Ab8RN6Ipa9tfTf61vPUupJ5wkzebt0dniCi2huohoXuqAVTS-Q") {
  console.warn("⚠️ Gemini API key set nahi hai. AI features kaam nahi karenge. README dekhein.");
  showToast("⚠️ AI key set karein (README dekhein)");
      }
