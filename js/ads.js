/* =====================================================================
   ads.js — Advertisement ছবি যাচাই ও Canvas-এ বসানো
   - মাপ ঠিক / অনুপাত ±৩% -> ঠিক মাপে বসানো
   - অনুপাত অনেক ভুল -> সতর্কতা; ছবি কখনো টেনে বিকৃত করা হয় না (অনুপাত ঠিক রেখে বসে)
   ===================================================================== */
(function () {
  "use strict";
  const GLC = (window.GLC = window.GLC || {});
  const MAX_BYTES = 40 * 1024 * 1024;
  const OK_TYPES = ["image/png", "image/jpeg", "image/webp"];

  function expected(kind) {
    const c = GLC.CONFIG.canvas;
    return kind === "half" ? { w: c.halfW, h: c.halfH } : { w: c.fullW, h: c.fullH };
  }

  /**
   * @param {File} file
   * @param {"full"|"half"} kind
   * @returns {Promise<{ok:boolean, level:"ok"|"warn"|"error", message:string, entry:object|null}>}
   */
  async function inspect(file, kind) {
    const exp = expected(kind);
    if (!file) return { ok: false, level: "error", message: "কোনো ফাইল বাছা হয়নি।", entry: null };

    const type = (file.type || "").toLowerCase();
    const byName = /\.(png|jpe?g|webp)$/i.test(file.name || "");
    if (!OK_TYPES.includes(type) && !byName) {
      return { ok: false, level: "error", message: "শুধু PNG ছবি দিন (JPG/WEBP-ও চলবে)। This file is not a supported image.", entry: null };
    }
    if (file.size === 0) return { ok: false, level: "error", message: "ফাইলটি খালি (0 byte)।", entry: null };
    if (file.size > MAX_BYTES) return { ok: false, level: "error", message: "ছবিটি অনেক বড় (" + GLC.Utils.humanSize(file.size) + ")। ৪০ MB-এর ছোট ছবি দিন।", entry: null };

    let loaded;
    try {
      loaded = await GLC.Utils.loadImageFromFile(file);
    } catch (e) {
      return { ok: false, level: "error", message: e.message, entry: null };
    }
    const { img, url } = loaded;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    if (!iw || !ih) {
      URL.revokeObjectURL(url);
      return { ok: false, level: "error", message: "ছবির মাপ পড়া যায়নি।", entry: null };
    }

    const expRatio = exp.w / exp.h;
    const diff = Math.abs(iw / ih / expRatio - 1);
    const tol = GLC.CONFIG.ratioTolerance;
    const notes = [];
    let fit, level = "ok";
    let message;

    if (iw === exp.w && ih === exp.h) {
      fit = "exact";
      message = "✓ মাপ একদম ঠিক: " + iw + " × " + ih + " px.";
    } else if (diff <= tol) {
      fit = "stretch";
      message = "✓ অনুপাত ঠিক আছে (" + iw + " × " + ih + " px)। আপনা-আপনি " + exp.w + " × " + exp.h + " মাপে বসানো হবে।";
    } else {
      fit = "contain";
      level = "warn";
      message = "⚠ মাপ মিলছে না: ছবি " + iw + " × " + ih + " px, দরকার " + exp.w + " × " + exp.h + " px (অনুপাত " + (iw / ih).toFixed(2) + " বনাম " + expRatio.toFixed(2) + ")। ছবি বিকৃত করা হবে না; অনুপাত ঠিক রেখে বসানো হবে এবং পাশে ফাঁক থাকতে পারে। ভালো ফলের জন্য সঠিক মাপের ছবি ব্যবহার করুন।";
    }
    if (iw < exp.w * 0.7) {
      level = "warn";
      notes.push("⚠ ছবির Resolution কম; Print-এ ঝাপসা দেখাতে পারে।");
    }
    if (type && type !== "image/png") {
      if (level === "ok") level = "warn";
      notes.push("ℹ PNG ফরম্যাট সবচেয়ে ভালো; এটি " + type.replace("image/", "").toUpperCase() + " ফরম্যাটে আছে।");
    }
    return {
      ok: true,
      level,
      message: [message].concat(notes).join(" "),
      entry: { file, img, url, kind, nat: { w: iw, h: ih }, fit }
    };
  }

  function release(entry) {
    if (entry && entry.url) {
      try { URL.revokeObjectURL(entry.url); } catch (e) { /* ignore */ }
      entry.url = null;
    }
  }

  /** entry.fit অনুযায়ী (x,y,w,h) আয়তক্ষেত্রে ছবি আঁকে */
  function draw(ctx, entry, x, y, w, h) {
    const img = entry.img;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    if (entry.fit === "contain") {
      ctx.fillStyle = GLC.CONFIG.areaFill;
      ctx.fillRect(x, y, w, h);
      const s = Math.min(w / entry.nat.w, h / entry.nat.h);
      const dw = entry.nat.w * s, dh = entry.nat.h * s;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      ctx.drawImage(img, x, y, w, h);
    }
    ctx.restore();
  }

  GLC.Ads = { inspect, release, draw, expected };
})();
