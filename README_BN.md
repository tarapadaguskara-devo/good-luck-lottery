# Good Luck Lottery Result & Advertisement Manager — ব্যবহার ও Deploy গাইড

GOOD LUCK LOTTERY AGENCY-র জন্য ব্রাউজার-ভিত্তিক অ্যাপ। Result PDF-এ পুরোনো Ad-এর জায়গায় নতুন Advertisement (এবং Special Prize-এর দিনে Winner Panel) বসিয়ে নতুন PDF বানায়।

---

## ১. ফোল্ডারে কী কী আছে

```
index.html             ← অ্যাপের মূল পেজ
css/style.css          ← চেহারা (রং, বোতাম)
js/config.js           ← ✅ Agency-র নাম, ফোন, ঠিকানা, Area-র মাপ (বদলাতে হলে শুধু এখানে)
js/prompts.js          ← দুটি ChatGPT Prompt
js/activation.js       ← Activation
js/prizes.js           ← Prize Card ও হিসাব
js/ads.js              ← Ad ছবি যাচাই
js/panel.js            ← Winner Panel আঁকা
js/pdf-engine.js       ← PDF পড়া ও নতুন PDF তৈরি
js/app.js              ← সবকিছু জুড়ে চালু করে
js/utils.js            ← ছোট সাহায্যকারী ফাংশন
lib/                   ← pdf-lib ও PDF.js লাইব্রেরি (বাইরের সার্ভার লাগে না)
fonts/                 ← বাংলা ও ইংরেজি ফন্ট
tools/key-generator.html ← নতুন Activation Key বানানোর টুল (শুধু আপনার কম্পিউটারে)
FEATURES.md            ← Feature-এর তালিকা (ভবিষ্যতে কিছু হারিয়ে যাচ্ছে কি না দেখতে)
README_BN.md           ← এই গাইড
```

> ⚠ **ফোল্ডারের গঠন যেমন আছে তেমনই রাখুন।** `js`, `css`, `lib`, `fonts` ফোল্ডার `index.html`-এর পাশেই থাকতে হবে।

---

## ২. প্রতিদিন কীভাবে ব্যবহার করবেন

1. **ধাপ ১:** Download করা Original Result PDF বাছুন।
2. **ধাপ ২:** Mode বাছুন — Normal (শুধু Counter-এর Ad) অথবা Special Prize (Prize উঠলে)।
3. **ধাপ ৩:** "Copy Prompt & Open ChatGPT" চাপুন → ChatGPT-তে `Ctrl + V` → ChatGPT Ad বানাবে → PNG Download করুন।
4. **ধাপ ৪:** সেই PNG Upload করুন। সবুজ ✓ এলে ঠিক আছে; হলুদ ⚠ এলে বার্তাটি পড়ুন।
5. **ধাপ ৫ (শুধু Special Prize):** কয়টি Prize, নাম (MORNING / DAY / EVENING), Ticket No., Sem ও টাকা লিখুন। Total আপনা-আপনি দেখাবে।
6. **ধাপ ৬:** সাধারণত কিছু করার দরকার নেই (জায়গা আগেই সেট করা)। PDF-এর ছবিতে লাল ড্যাশ-বক্স দেখে নিন।
7. **ধাপ ৭:** আগে "Generate Advertisement Preview" দিয়ে দেখুন। ঠিক থাকলে "Generate & Download New PDF" চাপুন। `..._UPDATED.pdf` Download হবে। Original ফাইল বদলায় না।

**ChatGPT-র ছবির মাপ:** ChatGPT সবসময় ঠিক ২৩৩৯×৮৭২ (Full) বা ১১৬৯×৮৭২ (Half) দেয় না। অনুপাত প্রায় ঠিক থাকলে অ্যাপ নিজে মাপ ঠিক করে নেয়। অনেক আলাদা হলে হলুদ সতর্কতা দেখাবে — তখন ChatGPT-কে বলুন "exact size ২৩৩৯×৮৭২ pixels-এ আবার বানাও।"

---

## ৩. আপনার প্রথম Activation Key

Key আপনাকে Chat-এ আলাদাভাবে দেওয়া হয়েছে। **এই Key কোথাও GitHub-এ লিখবেন না।** শুধু যাদের অ্যাপ ব্যবহার করতে দেবেন তাদের দিন।

নতুন Key বানাতে চাইলে:
1. নিজের কম্পিউটারে `tools/key-generator.html` ডাবল-ক্লিক করে খুলুন → "নতুন Key তৈরি করুন"।
2. নিচের দুটি লাইন (`salt` ও `keyHash`) `js/config.js`-এর `activation` অংশে বদলান।
3. GitHub-এ `config.js` আবার Upload করুন। আগের সব Browser-এর Activation বাতিল হবে।

### Activation কতটা নিরাপদ? (সৎ কথা)
- এটি **Local Activation**: Key ঠিক হলে ব্রাউজারের Local Storage-এ "Activated" মনে রাখে। প্রতিবার Key চায় না।
- ব্রাউজার থেকে কম্পিউটারের **MAC Address পাওয়া যায় না** (নিরাপত্তার কারণে কোনো ওয়েবসাইট পারে না)। তাই এটি Hardware-lock নয়।
- কেউ Key জানলে যেকোনো ব্রাউজারে চালাতে পারবে; কেউ Source Code ঘেঁটে Bypass-ও করতে পারে। এটি "সাধারণ ব্যবহার-তালা", শক্তিশালী License নয়।
- ভবিষ্যতে অন্য Agency-কে বিক্রি করলে Server-side License লাগবে (একটি ছোট Backend ও কিছু খরচ)। তখন Activation অংশ আলাদা Module হওয়ায় সহজে বদলানো যাবে।

---

## ৪. GitHub-এ Upload (ধাপে ধাপে)

আপনার GitHub Account আছে। ধরুন নতুন Repository-র নাম `glc-result-manager`।

1. GitHub-এ লগইন করে ওপরে ডানে **+ → New repository**।
2. **Repository name:** `glc-result-manager` · **Public** বেছে নিন · **Create repository**।
3. নতুন Repository-র পেজে **"uploading an existing file"** লিংকে ক্লিক করুন।
4. ZIP-টি আগে নিজের কম্পিউটারে **Extract** করুন। Extract করা ফোল্ডারের **ভেতরের সব ফাইল ও ফোল্ডার** (index.html, css, js, lib, fonts, tools, README_BN.md, FEATURES.md) একসঙ্গে সিলেক্ট করে GitHub-এর পেজে টেনে এনে ছাড়ুন (Drag & Drop)।
   - ZIP ফাইলটি নিজে Upload করবেন না — ভেতরের ফাইলগুলো করুন।
   - সব Upload শেষ হওয়া পর্যন্ত অপেক্ষা করুন (`lib/` ফোল্ডারের ফাইল বড়, কিছুক্ষণ লাগবে)।
5. নিচে **Commit changes** চাপুন।
6. Repository-র পেজে `index.html`, `css`, `js`, `lib`, `fonts` সবই দেখা যাচ্ছে কি না মিলিয়ে নিন।

> `tools/key-generator.html` Public GitHub-এ থাকলে সমস্যা নেই (এতে কোনো গোপন Key থাকে না)। চাইলে এটি Upload না-ও করতে পারেন।

## ৫. GitHub Pages চালু করা

1. Repository-তে **Settings → Pages** (বাঁ দিকের মেনু)।
2. **Source:** `Deploy from a branch` · **Branch:** `main` · Folder: `/ (root)` → **Save**।
3. ১–৩ মিনিট অপেক্ষা করুন। পেজের মাথায় লিংক আসবে: `https://আপনার-ইউজারনেম.github.io/glc-result-manager/`
4. লিংকটি Chrome-এ খুলুন → Activation Key দিন → Bookmark করে রাখুন।

---

## ৬. Chrome-এ পরীক্ষার তালিকা (Deploy-এর পর নিজে একবার করুন)

আমি Sandbox-এ Headless Chrome দিয়ে ২৭টি স্বয়ংক্রিয় Test চালিয়েছি (সব পাস)। কিন্তু আপনার আসল Windows ও ChatGPT-র সঙ্গে নিচের কয়েকটি নিজে দেখে নিন:

- [ ] Activation Key দিলে অ্যাপ খুলছে; Refresh (F5) করলে আবার Key চাইছে না
- [ ] Normal Mode-এ Full Prompt, Special Mode-এ Half Prompt দেখাচ্ছে (৮৭২ লেখা আছে)
- [ ] **Copy Selected Prompt** চেপে Notepad-এ `Ctrl + V` করলে সম্পূর্ণ Prompt আসছে
- [ ] **Copy Prompt & Open ChatGPT** চাপলে নতুন Tab-এ ChatGPT খুলছে এবং `Ctrl + V` কাজ করছে
- [ ] আজকের একটি Original PDF দিয়ে Normal Mode-এ নতুন PDF বানিয়ে খুলে দেখলাম: Ad সঠিক জায়গায়, 5th Prize-এর নীল লাইন দেখা যাচ্ছে
- [ ] Special Mode-এ ১, ২, ৩ Prize দিয়ে Preview দেখলাম — লেখা পরিষ্কার, ওপর-নিচ চাপছে না
- [ ] তৈরি PDF **Print করে** (বা Print Preview-তে ১০০% জুম করে) লেখা পরিষ্কার পড়া যাচ্ছে

কোনোটি না মিললে Chat-এ লিখুন: কোন ধাপ, কী দেখাচ্ছে, সম্ভব হলে Screenshot।

---

## ৭. সমস্যা হলে (Troubleshooting)

| সমস্যা | কী করবেন |
|---|---|
| লাল Banner: "PDF Library লোড হয়নি" | `lib/` ফোল্ডারের তিনটি ফাইল (`pdf-lib.min.js`, `pdf.min.js`, `pdf.worker.min.js`) GitHub-এ আছে কি না দেখুন। তারপর `Ctrl + F5` |
| পেজ খুলছে কিন্তু সাদা/ভাঙা | `css`, `js` ফোল্ডার `index.html`-এর পাশে আছে কি না দেখুন (ZIP না, ভেতরের ফাইল Upload করতে হবে) |
| "Incorrect activation key" | Key ড্যাশসহ হুবহু লিখুন (` GLC-XXXX-XXXX-XXXX-XXXX `)। ৫ বার ভুল হলে ৩০ সেকেন্ড অপেক্ষা |
| বারবার Key চাইছে | Chrome-এ "Cookies and site data" মুছলে বা Incognito Window-তে এমন হয়। সাধারণ Window ব্যবহার করুন |
| Copy কাজ করছে না | Prompt আপনা-আপনি Select হবে; `Ctrl + C` চাপুন |
| ChatGPT খুলছে না | Chrome-এর ঠিকানা-বারের ডানে "Popup blocked" আইকনে ক্লিক করে অনুমতি দিন; অথবা নিজে chatgpt.com খুলুন (Prompt Copy হয়ে থাকবে) |
| Ad-এর মাপ নিয়ে হলুদ সতর্কতা | ChatGPT-কে "exact ২৩৩৯×৮৭২ px" বলে আবার বানাতে বলুন |
| Ad পুরোনো Ad পুরো ঢাকছে না / নীল লাইনে লাগছে | ধাপ ৬-এ **Reset to calibrated values** চাপুন |
| Winner Panel-এ বাংলা লেখা ঠিক দেখাচ্ছে না | `fonts/` ফোল্ডার Upload হয়েছে কি না দেখুন; ওপরে হলুদ Banner আসবে |
| "PDF পড়া যাচ্ছে না" | PDF নষ্ট বা Password দেওয়া। Original আবার Download করুন |

---

## ৮. ভবিষ্যতে বদলাতে চাইলে

| কী বদলাবেন | কোথায় |
|---|---|
| ফোন নম্বর / ঠিকানা / Agency-র নাম | `js/config.js`-এর `agency` অংশ (দুই Prompt-ই নিজে বদলে যাবে) |
| Ad-এর মাপ | `js/config.js`-এর `canvas` অংশ (PDF Layout না বদলালে বদলাবেন না) |
| Result PDF-এর Layout বদলালে Area | অ্যাপের ধাপ ৬-এ মান দিয়ে "Save" করুন; বা `defaultArea` |
| Prize Name-এর বোতাম | `prizeNameSuggestions` |
| নতুন Activation Key | `tools/key-generator.html` (ওপরে ৩ নম্বর অংশ) |

`config.js` বদলে GitHub-এ ফাইলটি খুলে ✏ (Edit) চাপুন → বদলান → **Commit changes**। ১–২ মিনিট পর সাইটে বদল আসবে।

**বড় পরিবর্তনে** (নতুন Feature): Claude-কে `FEATURES.md` ও সব `js/` ফাইল দিয়ে বলুন "আগের কোনো Feature বাদ না দিয়ে এটি যোগ করো", এবং সব ফাইল সম্পূর্ণভাবে ফেরত চান।

---

## ৯. Privacy ও Internet

- আপনার PDF, ছবি ও Prize-এর তথ্য **কোনো Server-এ যায় না**; সব কাজ এই Browser-এর ভেতরে।
- Browser-এ শুধু এগুলো সংরক্ষিত হয়: Activation, Device ID, ধাপ ৬-এর Area সেটিং। কোনো PDF/ছবি সংরক্ষিত হয় না।
- **Internet লাগে:** প্রথমবার সাইট খুলতে (GitHub Pages থেকে) এবং ChatGPT খুলতে। PDF তৈরিতে আলাদা Internet লাগে না (লাইব্রেরি ও ফন্ট সাইটের ভেতরেই আছে)।

## ১০. ব্যবহৃত Open-source লাইব্রেরি

- **pdf-lib 1.17.1** (MIT) — PDF সম্পাদনা
- **PDF.js 3.11.174** (Apache-2.0) — PDF-এর ছবি দেখানো। সুরক্ষার জন্য `isEvalSupported: false` ব্যবহার করা হয়েছে (পুরোনো সংস্করণের জানা ঝুঁকি এড়াতে)। শুধু নিজের Result PDF দিন; অচেনা উৎসের PDF খুলবেন না।
- **Noto Sans Bengali, Barlow Condensed** (SIL OFL) — ফন্ট

লাইসেন্স ফাইল `lib/` ও `fonts/` ফোল্ডারে আছে।
