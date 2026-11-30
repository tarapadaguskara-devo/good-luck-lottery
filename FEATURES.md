# FEATURES.md — বাস্তবায়িত Feature-এর তালিকা (v1.0.0)

ভবিষ্যতে কোড বদলানোর সময় এই তালিকা মিলিয়ে দেখুন, যাতে আগের কোনো Feature হারিয়ে না যায়।
(Claude-কে নতুন কাজ দেওয়ার সময় এই ফাইল ও সব `js/` ফাইল একসঙ্গে দিন।)

## Platform
- [x] ব্রাউজারে চলে (Chrome, Windows 10/11), কিছু Install লাগে না
- [x] HTML + CSS + Vanilla JavaScript; কোনো Framework নেই
- [x] সব PDF/ছবির কাজ ব্রাউজারের ভেতরে; কিছু Server-এ যায় না
- [x] `lib/`-এ লাইব্রেরি রাখা (pdf-lib 1.17.1, PDF.js 3.11.174) → প্রথমবার লোডের পর Internet ছাড়াও PDF বানানো যায়
- [x] ফন্ট প্রজেক্টের ভেতরে (Noto Sans Bengali, Barlow Condensed — OFL লাইসেন্স)
- [x] GitHub Pages-এ বা ডাবল-ক্লিকে (file://) — দুইভাবেই চলে

## Activation (`js/activation.js`)
- [x] Activation Screen; Secret Key দিলে Browser চালু
- [x] Key কোডে নেই — শুধু SHA-256 ছাপ (`config.js`)
- [x] Device ID (এলোমেলো, LocalStorage); প্রতিবার Key চায় না
- [x] ৫ বার ভুল হলে ৩০ সেকেন্ড আটকে রাখে
- [x] "Deactivate This Browser" বোতাম; Status দেখায়
- [x] `tools/key-generator.html` দিয়ে নতুন Key বানানো যায়

## ধাপ ১ — PDF Upload (`js/pdf-engine.js`, `js/app.js`)
- [x] শুধু PDF; নাম, সাইজ, পৃষ্ঠা সংখ্যা, মাপ (mm) দেখায়
- [x] নকল/নষ্ট/Password-দেওয়া PDF-এর জন্য স্পষ্ট ত্রুটি বার্তা
- [x] বহু-পৃষ্ঠা PDF: কোন পৃষ্ঠা বদলাবে বাছা যায়
- [x] Original ফাইল কখনো বদলায় না

## ধাপ ২ — Mode
- [x] Normal (Full Ad) / Special Prize (Half Ad + Winner Panel)
- [x] Mode বদলালেই Prompt, Upload বাক্স ও Prize অংশ বদলায়; ধাপের নম্বর আপনা-আপনি ঠিক হয়

## ধাপ ৩ — ChatGPT Prompt (`js/prompts.js`)
- [x] দুটি সম্পূর্ণ Prompt (Full ২৩৩৯×৮৭২, Half ১১৬৯×৮৭২); GLC Gold Emblem ChatGPT নিজে বানায়
- [x] Agency-র তথ্য `config.js` থেকে (একবার বদলালে দুই Prompt-এ বদলায়)
- [x] Copy Selected Prompt; Copy Prompt & Open ChatGPT (Popup-ব্লক এড়ায়)
- [x] Copy ব্যর্থ হলে সম্পূর্ণ Prompt Select + "Ctrl + C চাপুন" নির্দেশ
- [x] Prompt কখনো খালি দেখায় না

## ধাপ ৪ — Ad ছবি (`js/ads.js`)
- [x] মাপ/অনুপাত যাচাই: একদম ঠিক / অনুপাত ±৩% হলে আপনা-আপনি ঠিক মাপে / অনেক ভুল হলে সতর্কতা (ছবি বিকৃত হয় না)
- [x] কম Resolution ও PNG-ছাড়া ফরম্যাটের সতর্কতা; ছবি নয় এমন ফাইল বাতিল

## ধাপ ৫ — Special Prize (`js/prizes.js`)
- [x] ১/২/৩ Prize; সংখ্যা বদলালে আগে লেখা তথ্য থাকে
- [x] Prize Name (MORNING/DAY/EVENING বোতাম বা নিজে লেখা), Ticket No., Ticket Sem (5,10,30,50,100,200; ডিফল্ট 10), Prize Amount per Sem
- [x] Total = Base × Sem, সঙ্গে সঙ্গে হিসাব; Indian format (₹1,00,000.00)
- [x] যাচাই: নাম/টিকিট খালি নয়, টাকা শূন্যের বেশি ও সঠিক সংখ্যা; ভুল থাকলে PDF তৈরি হয় না

## Winner Panel (`js/panel.js`)
- [x] বাংলা শিরোনাম "আজকে আমাদের / Counter এ উঠল"
- [x] ১ Prize: বড় Hero ডিজাইন; ২ Prize: দুটি বড় Card; ৩ Prize: তিনটি Compact Card
- [x] প্রতি Card-এ Prize Name, Total Winning Amount, Ticket No., Sem
- [x] লেখা যতটা সম্ভব বড়; জায়গা কম হলে নিজে ছোট হয়; লেখা কখনো ওপর-নিচ চাপে না

## ধাপ ৬ — Replacement Area
- [x] Left/Top/Width/Height (%) — আপনার PDF মেপে ডিফল্ট বসানো (পুরোনো Ad + CROREPATIS পটি)
- [x] 5th Prize-এর নীল লাইন ও লাল Frame অক্ষত
- [x] PDF-এর ছবির ওপর লাল ড্যাশ-বক্সে জায়গা দেখা যায়; Preview ছবি ওই বক্সে বসে দেখা যায়
- [x] Save / Reset; Browser বন্ধ করলেও সেটিং থাকে

## ধাপ ৭ — Preview & Download
- [x] Advertisement Preview (২৩৩৯×৮৭২)
- [x] PDF তৈরির Progress; তৈরি PDF আবার খুলে যাচাই; তারপরই "সম্পন্ন" বার্তা
- [x] Original বনাম Updated পাশাপাশি Preview
- [x] আউটপুট নাম: `OriginalName_UPDATED.pdf`; "Download again" লিংক
- [x] ছবি টানা/Crop হয় না; অনুপাত ঠিক রেখে বসে

## পরীক্ষিত (Headless Chrome, ২৭টি স্বয়ংক্রিয় Test)
Activation, Mode, দুই Prompt, Copy (ও ব্যর্থ-Copy fallback), ১/২/৩ Prize, হিসাব, Ad যাচাই, PDF Upload, Area, Preview,
PDF তৈরি (এলাকার বাইরে এক পিক্সেলও বদলায়নি; 5th Prize লাইন হুবহু একই), Original অপরিবর্তিত, বহু-পৃষ্ঠা, Refresh-এ Activation, Deactivate।
