/* =====================================================================
   config.js  —  GOOD LUCK LOTTERY AGENCY
   এই ফাইলটিই একমাত্র জায়গা যেখানে Agency-র তথ্য, মাপ ও ডিফল্ট মান থাকে।
   ফোন নম্বর / ঠিকানা বদলাতে হলে শুধু এই ফাইল বদলান।
   ===================================================================== */
window.GLC = window.GLC || {};

window.GLC.CONFIG = Object.freeze({
  appVersion: "1.1.0",

  /* ---- Agency information (ChatGPT Prompt-এ হুবহু এই তথ্য যাবে) ---- */
  agency: Object.freeze({
    name: "GOOD LUCK LOTTERY AGENCY",
    shortTitle: "Lottery Result & Advertisement Manager",
    whatsapp: "9635658964",
    contact: "6295850472",
    address: "Guskara Post Office Road, Purba Bardhaman, PIN - 713128"
  }),

  /* ---- Advertisement canvas size (pixels, 300 DPI) ----
     উচ্চতা ৮৭২: PDF-এর পুরোনো Ad-এর জায়গার অনুপাত (২.৬৮) অনুযায়ী ঠিক করা। */
  canvas: Object.freeze({
    fullW: 2339,
    fullH: 872,
    halfW: 1169,
    halfH: 872
  }),

  /* ছবির অনুপাত ±৩% এর মধ্যে থাকলে আপনা-আপনি ঠিক মাপে বসানো হবে */
  ratioTolerance: 0.03,

  /* ---- Replacement Area (পৃষ্ঠার শতাংশ) ----
     Original Result PDF (A4) মেপে বের করা: পুরোনো Sikkim Ad + "4835 CROREPATIS"
     পটি পর্যন্ত। নিচের 5th Prize-এর নীল লাইন এই এলাকার বাইরে। */
  expectedPage: Object.freeze({ width: 595.32, height: 841.92 }),
  defaultArea: Object.freeze({
    left: 2.9021,
    top: 49.7434,
    width: 94.1153,
    height: 24.8289
  }),
  /* PDF-এ বসানোর সময় বাঁ/ডান/ওপরে সামান্য বাড়তি (pt) — পুরোনো Ad-এর সরু কিনারা ঢাকতে */
  bleedPt: 0.06,
  /* এলাকার পেছনের রং = Result PDF-এর নিজস্ব ব্যাকগ্রাউন্ড */
  areaFill: "#FFF3F3",
  areaStorageKey: "glc_area_v2",

  /* ---- Special Prize ---- */
  sems: Object.freeze([5, 10, 30, 50, 100, 200]),
  defaultSem: 10,
  prizeNameSuggestions: Object.freeze(["MORNING", "DAY", "EVENING"]),
  maxPrizeAmount: 100000000, // প্রতি Sem-এর সর্বোচ্চ Base Prize (১০ কোটি)

  /* ---- Activation ----
     এখানে Key সরাসরি নেই; শুধু Key-র SHA-256 ছাপ (hash) আছে।
     এটি Local Activation — শক্তিশালী License নয় (README দেখুন)। */
  activation: Object.freeze({
    storageKey: "glc_activation_v2",
    deviceKey: "glc_device_v2",
    salt: "8ee21d610cee0f50",
    keyHash: "cbf1231f768062ff5fceeee13bdcbd9a175a4305bf89a11b0b10eea1e9c93886",
    maxAttempts: 5,
    lockSeconds: 30
  }),

  /* ---- ছবি তৈরির টুল ---- */
  tools: Object.freeze({
    gemini: Object.freeze({ label: "Gemini", url: "https://gemini.google.com/app" }),
    chatgpt: Object.freeze({ label: "ChatGPT", url: "https://chatgpt.com/" })
  }),
  defaultTool: "gemini",
  toolStorageKey: "glc_tool_v1",
  /* পুরোনো নাম (সামঞ্জস্যের জন্য) */
  chatgptUrl: "https://chatgpt.com/"
});
