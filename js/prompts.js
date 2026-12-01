/* =====================================================================
   prompts.js — ChatGPT / Gemini-র জন্য সম্পূর্ণ Design Prompt (v1.1: Gemini সংস্করণ যোগ)
   - Agency-র তথ্য ও মাপ config.js থেকে আসে (একবার লিখলেই দুই Prompt-এ ঠিক থাকে)
   - GLC Gold Emblem ChatGPT নিজে তৈরি করবে; কোনো Reference Image লাগবে না
   ===================================================================== */
(function () {
  "use strict";
  const GLC = (window.GLC = window.GLC || {});

  function ratioText(w, h) {
    return (w / h).toFixed(2) + ":1";
  }

  /* গুরুত্বপূর্ণ: Prompt-এর ইংরেজি লেখা ইচ্ছাকৃতভাবে ইংরেজিতেই — ChatGPT এভাবে সবচেয়ে ভালো বোঝে। */

  function mandatoryBlock(cfg) {
    const a = cfg.agency;
    return `${a.name}

Online Ticket Booking Number:

WhatsApp Logo + ${a.whatsapp}

Contact No. - ${a.contact}

${a.address}`;
  }

  function logoBlock(cfg, variant) {
    const full = variant === "full";
    return `# 2. OFFICIAL BRAND IDENTITY – GLC GOLD EMBLEM LOGO

Create a beautiful, luxurious and professional GLC Gold Emblem Logo.

IMPORTANT: You MUST CREATE THIS LOGO YOURSELF. A separate reference image is NOT required.

Do not ask the user to upload a logo.

### Exact GLC Logo Design Concept

The logo must contain:

1. Large, elegant, embossed metallic GOLD letters: GLC.
2. A deep Royal Navy Blue circular background.
3. A beautiful Golden Crown positioned above the letters GLC.
4. Elegant Golden Laurel Leaves surrounding both sides of the circular emblem.
5. Three Golden Stars underneath the GLC letters.
6. A luxurious Gold and Red Ribbon at the bottom.
7. Glossy 3D metallic gold finishing.
8. Professional highlights, realistic shadows and elegant golden outlines.

### Logo Appearance

The GLC letters must be the main focus of the emblem.

The logo should communicate:

- Trust
- Professionalism
- Good Fortune
- Premium Branding
- Recognition

### Strict Logo Rules

- The letters MUST be exactly GLC.
- Never replace the logo with a clover, flower, leaf or other symbol.
- Never use a random decorative icon instead of GLC.
- Do not distort or misspell the letters.
- Do not remove the crown, laurel leaves or stars.
- Keep the emblem elegant and recognizable.
- ${full ? "Integrate the logo naturally into the upper-left branding area." : "Integrate the logo naturally into the upper branding section."}
- Maintain sufficient size so that the logo is clearly visible.${full ? "" : "\n- Do not make the logo unnecessarily large.\n- Maintain the same visual identity as the Full Size Advertisement."}

The GLC emblem is the official brand identity of ${cfg.agency.name}.`;
  }

  /* ------------------------------------------------------------------ */
  function buildFullPrompt(cfg) {
    const c = cfg.canvas;
    const a = cfg.agency;
    return `# CREATE A PREMIUM LOTTERY AGENCY ADVERTISEMENT – FULL SIZE WITH GLC GOLD EMBLEM LOGO

Act as a senior professional graphic designer, premium branding specialist and commercial advertising agency.

Your task is to create ONE single, premium-quality, professional horizontal advertising banner for an Indian Lottery Agency.

AGENCY NAME: ${a.name}

The final advertisement must look like a professionally commissioned commercial advertisement, not a basic AI-generated template.

IMPORTANT: Start creating the advertisement immediately. Do not ask the user any questions. Do not request any additional reference images.

# 1. EXACT IMAGE DIMENSIONS

The image MUST have the following dimensions:

- Width: ${c.fullW} pixels
- Height: ${c.fullH} pixels
- Resolution: 300 DPI
- Aspect Ratio: Approximately ${ratioText(c.fullW, c.fullH)}
- Orientation: Horizontal / Wide Landscape banner

Generate ONLY ONE advertisement image.

Do not create a collage, split-screen, multiple designs or two advertisements on one canvas.

The banner is wide and not very tall. Design specifically for this wide shape. Do not leave empty space at the top or bottom.

${logoBlock(cfg, "full")}

# 3. MANDATORY ADVERTISEMENT TEXT

The following information MUST appear exactly as written.

Do not change spelling, numbers, punctuation or wording.

${mandatoryBlock(cfg)}

### Text Accuracy Rules

1. Every letter and digit must be correct.
2. Do not omit any information.
3. Do not duplicate any mandatory information.
4. Each mandatory information line must appear exactly ONCE.
5. Do not invent any additional telephone numbers.
6. Do not add lottery results, winning claims, prizes or guarantees.
7. Use an accurate WhatsApp logo beside ${a.whatsapp}.

# 4. PROFESSIONAL DESIGN AND COLOUR REQUIREMENTS

Create a premium, attractive, modern and luxurious commercial advertisement.

### Preferred Background

- Pearl White
- Cream
- Light Golden
- Elegant White-to-Cream Gradient

### Main Colour Palette

- Royal Navy Blue
- Metallic Gold
- Deep Red
- Pearl White
- Complementary colours where appropriate

### Design Elements

- Beautiful golden borders.
- Premium 3D typography.
- Glossy metallic effects.
- Elegant red ribbons.
- Subtle shadows.
- Professional decorative accents.
- Attractive but restrained lottery ticket graphics.
- Accurate WhatsApp logo.
- Carefully balanced spacing.

Avoid excessive decorations, unnecessary objects and clutter.

IMPORTANT: The GLC Gold Emblem must replace the old clover/flower logo completely.

Do not use any clover or flower as the agency logo.

# 5. LAYOUT AND COMPOSITION

Use the wide horizontal canvas intelligently.

### Upper Branding Section

- Place the GLC Gold Emblem in the upper-left area.
- Display GOOD LUCK in very large, bold, premium typography.
- Display LOTTERY AGENCY prominently below GOOD LUCK.
- Maintain a strong visual hierarchy.

### Booking Information Section

Display:

Online Ticket Booking Number:

Place the WhatsApp logo beside the booking number.

Make ${a.whatsapp} exceptionally prominent using an attractive red and green combination.

### Contact Information Section

Display:

Contact No. - ${a.contact}

Make it bold, attractive and easy to read.

### Address Section

Display the complete address:

${a.address}

Place it in an elegant bottom strip with a suitable location-pin icon.

Ensure that all information is clearly readable.

# 6. PRINT QUALITY REQUIREMENTS

The advertisement will be inserted into a printed Lottery Result PDF, where it is printed at a width of only about 20 centimetres.

Therefore:

- Make ALL text as LARGE and BOLD as the layout allows.
- Maintain sharp and clean typography.
- Ensure strong text contrast.
- Avoid tiny text.
- Keep all important elements inside safe margins.
- Use professional commercial finishing.
- Maintain excellent print readability.
- Preserve the exact image dimensions.

# 7. STRICTLY PROHIBITED

- Do not create multiple advertisements.
- Do not create a collage.
- Do not ask for a GLC reference image.
- Do not use a clover or flower as the logo.
- Do not change the GLC letters.
- Do not change the agency name.
- Do not change telephone numbers.
- Do not change the address.
- Do not duplicate mandatory information.
- Do not add fake testimonials or winning guarantees.

# 8. FINAL OUTPUT

Generate ONE independent advertisement image.

Filename: GOOD_LUCK_FULL_ADVERTISEMENT.png

Required dimensions: ${c.fullW} × ${c.fullH} pixels.

Resolution: 300 DPI.

Output format: PNG.

The final result must look luxurious, professional, trustworthy and suitable for a printed Lottery Result PDF.

### FINAL QUALITY CONTROL

Before completing the image, carefully verify:

1. GLC letters are correct.
2. Golden Crown is present.
3. Golden Laurel Leaves are present.
4. Three Golden Stars are present.
5. No clover or flower logo is used.
6. ${a.name} is spelled correctly.
7. WhatsApp number is ${a.whatsapp}.
8. Contact number is ${a.contact}.
9. Address is exactly correct.
10. Every mandatory information line appears only once.
11. Image dimensions are correct (${c.fullW} × ${c.fullH}).

START GENERATING THE ADVERTISEMENT IMMEDIATELY. DO NOT ASK FOR ANY ADDITIONAL REFERENCE IMAGE.`;
  }

  /* ------------------------------------------------------------------ */
  function buildHalfPrompt(cfg) {
    const c = cfg.canvas;
    const a = cfg.agency;
    return `# CREATE A PREMIUM LOTTERY AGENCY ADVERTISEMENT – HALF WIDTH WITH GLC GOLD EMBLEM LOGO

Act as a senior professional graphic designer, commercial branding specialist and premium advertising agency.

Create ONE independent, premium-quality advertisement for an Indian Lottery Agency.

AGENCY NAME: ${a.name}

This advertisement will be used beside a separate Special Prize Winner Information Panel in a printed Lottery Result PDF.

The design must look professionally commissioned, luxurious and visually impressive.

IMPORTANT: Start creating the advertisement immediately. Do not ask the user any questions. Do not request any additional reference images.

# 1. EXACT IMAGE DIMENSIONS

The image MUST have the following dimensions:

- Width: ${c.halfW} pixels
- Height: ${c.halfH} pixels
- Resolution: 300 DPI
- Aspect Ratio: Approximately ${ratioText(c.halfW, c.halfH)}
- Orientation: Landscape / Compact Layout

IMPORTANT:

The height MUST remain exactly ${c.halfH} pixels.

Only the width is reduced to approximately half of the Full Size Advertisement (${c.fullW} × ${c.fullH}).

DO NOT create a short-height banner.

DO NOT reduce the height.

Generate ONLY ONE independent advertisement image.

${logoBlock(cfg, "half")}

# 3. MANDATORY ADVERTISEMENT TEXT

The following information MUST appear exactly as written.

Do not change spelling, numbers, punctuation or wording.

${mandatoryBlock(cfg)}

### Text Accuracy Rules

1. Every letter and digit must be correct.
2. Do not omit any mandatory information.
3. Each mandatory information line must appear exactly ONCE.
4. Do not duplicate any information.
5. Do not add additional telephone numbers.
6. Do not invent lottery results, prizes or winning guarantees.
7. Use an accurate WhatsApp logo beside ${a.whatsapp}.

# 4. PROFESSIONAL DESIGN AND COLOUR REQUIREMENTS

Create a compact but luxurious commercial advertisement.

### Preferred Background

- Pearl White
- Cream
- Light Golden
- Elegant subtle gradient

### Colour Palette

- Royal Navy Blue
- Metallic Gold
- Deep Red
- Pearl White

### Design Elements

- Premium gold borders.
- Glossy 3D typography.
- Elegant red and gold accents.
- Professional shadows.
- Subtle decorative elements.
- Accurate WhatsApp logo.
- Balanced spacing.

Avoid excessive decorations.

Do not overcrowd the canvas.

Do not use unnecessary lottery graphics that reduce readability.

IMPORTANT: The GLC Gold Emblem must completely replace the old clover/flower logo.

# 5. SPECIAL CREATIVE LAYOUT

This advertisement must have a DIFFERENT CREATIVE LAYOUT from the Full Size Advertisement.

DO NOT simply resize, crop or copy the Full Size design.

Create a fresh, compact and space-efficient composition specifically for the ${c.halfW} × ${c.halfH} pixel canvas.

### Suggested Layout

UPPER SECTION – BRANDING

- Position the GLC Gold Emblem prominently.
- Display GOOD LUCK in bold and attractive typography.
- Place LOTTERY AGENCY underneath.
- Maintain a balanced visual hierarchy.

MIDDLE SECTION – ONLINE BOOKING

Display:

Online Ticket Booking Number:

Place the accurate WhatsApp logo beside ${a.whatsapp}.

Make the booking number highly prominent using a contrasting red and green treatment.

LOWER SECTION – CONTACT

Display:

Contact No. - ${a.contact}

Make it clearly readable.

BOTTOM SECTION – ADDRESS

Display the complete address:

${a.address}

Use a compact but attractive bottom strip.

### IMPORTANT COMPOSITION RULES

- The heading size must be different from the Full Size Advertisement.
- Use appropriate typography for the narrower canvas.
- Do not squeeze text unnaturally.
- Do not make the address too small.
- Keep sufficient spacing between sections.
- Make the GLC emblem clearly visible.
- Ensure the advertisement looks complete and professionally balanced.
- Make ALL text as LARGE and BOLD as the layout allows, because it is printed at only about 10 centimetres wide.

# 6. SPECIAL PRIZE PANEL COMPATIBILITY

This advertisement will be placed beside a separate Special Prize Winner Information Panel.

Therefore:

- Maintain clean outer margins.
- Use a professional border.
- Avoid unnecessary decoration near the edges.
- Make the advertisement visually balanced.
- Ensure the design looks attractive when placed beside another panel.
- Keep the important information readable at normal printed size.

# 7. STRICTLY PROHIBITED

- Do not create multiple advertisements.
- Do not create a collage.
- Do not create a side-by-side design.
- Do not ask for a GLC reference image.
- Do not use a clover or flower logo.
- Do not change the GLC letters.
- Do not change the agency name.
- Do not change telephone numbers.
- Do not change the address.
- Do not duplicate mandatory information.
- Do not reduce the specified height.

# 8. FINAL OUTPUT

Generate ONE independent advertisement image.

Filename: GOOD_LUCK_HALF_WIDTH_ADVERTISEMENT.png

Required dimensions: ${c.halfW} × ${c.halfH} pixels.

Resolution: 300 DPI.

Output format: PNG.

The final result must be premium, professional, compact, readable and suitable for insertion beside a Special Prize Winner Information Panel in a printed Lottery Result PDF.

### FINAL QUALITY CONTROL

Before completing the image, verify:

1. GLC letters are correct.
2. Golden Crown is present.
3. Golden Laurel Leaves are present.
4. Three Golden Stars are present.
5. No clover or flower logo is used.
6. ${a.name} is correct.
7. WhatsApp number is ${a.whatsapp}.
8. Contact number is ${a.contact}.
9. Address is exactly correct.
10. Every mandatory information line appears only once.
11. Image width is ${c.halfW} pixels.
12. Image height is ${c.halfH} pixels.
13. The design is different from the Full Size Advertisement.

START GENERATING THE ADVERTISEMENT IMMEDIATELY.

DO NOT ASK THE USER TO UPLOAD A LOGO OR ANY OTHER REFERENCE IMAGE.`;
  }

  /* Gemini-র জন্য অতিরিক্ত নির্দেশ (মূল Prompt-এর আগে বসে)।
     Gemini নির্দিষ্ট pixel মাপ দিতে পারে না — শুধু aspect ratio বাছে; তাই অ্যাপ ছবিটি জায়গা অনুযায়ী টেনে বসায়।
     সেই কারণে গুরুত্বপূর্ণ লেখা/লোগো মাঝের নিরাপদ অংশে রাখতে বলা হয়। */
  function geminiNotes(mode) {
    const c = GLC.CONFIG.canvas;
    const half = mode === "special";
    const ar = half ? "4:3" : "21:9";
    const target = half ? c.halfW + " x " + c.halfH : c.fullW + " x " + c.fullH;
    return `# IMAGE GENERATION INSTRUCTIONS (READ FIRST)

Generate the advertisement as an IMAGE (not text, not code, not a description). Create exactly ONE image now.

- Output aspect ratio: ${ar} (${half ? "slightly wide landscape" : "ultra-wide landscape banner"}). If you can choose an aspect ratio, choose ${ar}. If you cannot, produce the closest wide landscape ratio.
- The exact pixel size in the section below is the design target (${target}). The advertisement will later be stretched slightly (by about ${half ? "0-5" : "up to 15"} percent) to exactly fit a printed area, so the design must stay good-looking when stretched a little.
- Fill the ENTIRE image edge-to-edge with the design. No white margins, no empty bars, no rounded corners, no drop-shadow around the image, no outer frame or mockup, no device or paper mockup.
- Keep ALL important text, phone numbers, the address and the GLC emblem inside a safe area: at least 4 percent away from every edge. Never let any text touch or be cut at an edge.
- Do not add any watermark, signature, caption or extra text beyond what is requested.
- Draw the GLC emblem as a clean, crisp logo; avoid making circles look oval.

`;
  }

  /** mode: "normal" | "special"; tool: "gemini" | "chatgpt" — কখনো খালি লেখা ফেরত দেয় না */
  function getPrompt(mode, tool) {
    const cfg = GLC.CONFIG;
    let text = mode === "special" ? buildHalfPrompt(cfg) : buildFullPrompt(cfg);
    if (tool === "gemini") text = geminiNotes(mode) + text;
    if (!text || text.length < 500) throw new Error("Prompt তৈরি করা যায়নি।");
    return text;
  }

  GLC.Prompts = { getPrompt, buildFullPrompt, buildHalfPrompt, geminiNotes };
})();
