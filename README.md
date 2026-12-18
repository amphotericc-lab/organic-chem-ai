# ⚗️ Organic Chemistry Reagents — Class 11 & 12

Ek aesthetic, AI-powered website jisme Class 11 & 12 ke **saare important organic chemistry reagents** ka naam, formula, aur kaam diya gaya hai. Saath hi **AI Search Box**, **AI Chat Bot**, aur **Text Selection → Explain** feature bhi hai.

🔗 **Live Demo:** `https://<your-username>.github.io/organic-chem-ai/`

---

## ✨ Features

- ✅ Class 11 & 12 ke 30+ important reagents (naam + formula + function + example)
- ✅ **AI Search Box** — koi bhi question pucho (Hinglish answers)
- ✅ **AI Chat Bot** — reagent/term ke baare mein detail mein pucho
- ✅ **Text Selection → "Explain Selected"** button
- ✅ Dark, modern, glassmorphism design
- ✅ Mobile responsive
- ✅ 100% free hosting (GitHub Pages)

---

## 📁 File Structure

```
organic-chem-ai/
├── index.html      # Main page (UI + AI search + chat)
├── style.css       # Aesthetic dark theme
├── data.js         # Reagent database (30+ reagents)
├── app.js          # Logic + Gemini AI integration
└── README.md       # Yeh file
```

---

## 🚀 Setup (Local)

1. Repository clone karein:
   ```bash
   git clone https://github.com/<your-username>/organic-chem-ai.git
   cd organic-chem-ai
   ```
2. `app.js` file kholein aur apni **Gemini API key** paste karein (neeche dekhein).
3. `index.html` ko browser mein kholein — bas ho gaya.

---

## 🔑 Gemini API Key Kaise Lein (Free)

1. [Google AI Studio](https://aistudio.google.com/apikey) par jayein.
2. Gmail se login karein.
3. **"Create API key"** par click karein.
4. Key copy kar lein.

**`app.js` mein yeh 2 lines update karein:**

```javascript
const GEMINI_API_KEY = "AIzaSy...";        // apni key yahan
const GEMINI_MODEL = "gemini-3.5-flash-lite";  // free tier model
```

> ⚠️ `gemini-2.0-flash` deprecated hai — `gemini-3.5-flash-lite` use karein (free tier mein available).

---

## 🔒 API Key Security (Bahut Zaroori)

Static website par API key client-side hoti hai, isliye **HTTP Referrer restriction** lagayein:

1. [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) par jayein.
2. Apni API key par click karein.
3. **"Application restrictions"** → **"HTTP referrers (web sites)"** select karein.
4. **"Website restrictions"** mein add karein:
   ```
   https://<your-username>.github.io/organic-chem-ai/*
   ```
5. **Save** click karein.
6. **5 minute wait karein** (changes propagate hone mein time lagta hai).

> 💡 Restriction lagane se pehle website deploy kar lein, taaki final URL pata ho.

---

## 🌐 GitHub Pages par Deploy Kaise Karein

### Step 1: Repository Banayein
1. GitHub par login karein → **New Repository**.
2. Name: `organic-chem-ai` (ya kuch bhi).
3. **Public** select karein → **Create**.

### Step 2: Files Upload Karein
1. **Add file → Upload files** par click karein.
2. Ye 5 files upload karein: `index.html`, `style.css`, `data.js`, `app.js`, `README.md`.
3. **Commit changes** click karein.

### Step 3: GitHub Pages Enable Karein
1. Repository **Settings → Pages** par jayein.
2. **Source** mein **"Deploy from a branch"** select karein.
3. Branch: `main`, Folder: `/ (root)`.
4. **Save** click karein.
5. 1–2 minute wait karein.

✅ Website live: `https://<your-username>.github.io/organic-chem-ai/`

---

## 🛠️ Customization

| Kya change karna hai | Kahan |
|---|---|
| Naye reagents add karne hain | `data.js` mein object push karein |
| Colors change karne hain | `style.css` mein `--accent` variable |
| Layout change karna hai | `index.html` mein Tailwind classes |
| AI model change karna hai | `app.js` mein `GEMINI_MODEL` |

### Naya Reagent Add Karne Ka Format:
```javascript
{
  name: "Reagent ka naam",
  formula: "Chemical formula",
  function: "Kya kaam karta hai (Hinglish mein)",
  class: "11, 12",
  example: "Example reaction"
}
```

---

## ⚠️ Troubleshooting

| Error | Reason | Fix |
|---|---|---|
| `403 API_KEY_HTTP_REFERRER_BLOCKED` | Referrer restriction galat | URL format check karein, 5 min wait karein |
| `404 Not Found` (model) | Model deprecated | `GEMINI_MODEL` update karein |
| `429 Too Many Requests` | Free tier limit | Thoda wait karke retry karein |
| AI answers nahi aa rahe | API key missing | `app.js` mein key paste karein |

---

## 📚 Data Source

Reagents ka data **NCERT Class 11 & 12 Organic Chemistry** par based hai.

---

## 🤝 Contributing

Naye reagents ya improvements ke liye PR welcome hai. Bas `data.js` mein object add karein aur PR bhejein.

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

**Happy Learning! 🧪**
