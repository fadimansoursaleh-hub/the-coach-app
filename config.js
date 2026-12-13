/* ============================================================
   THE / COACH App — EASY CONFIG  ✏️  Edit THIS file only.
   To change the WhatsApp number or Snapchat later, just change
   the value below and re-upload this one file.
   Never put API keys here — secrets belong in hosting secret
   settings, not in app code.
   ============================================================ */
window.COACH_CONFIG = {
  // WhatsApp number that receives MOTI lead questions.
  // Digits only, WITH country code, no + or spaces.
  // Example (US): "15551234567".  Leave "" until the real number
  // is ready: while empty, MOTI copies the message and opens
  // Snapchat instead.
  whatsappNumber: "",

  // Snapchat username (without @) used by MOTI and Profile.
  snapchatUsername: "pricilladegrant",

  // Optional email for lead questions (reserved for a future
  // email route; MOTI currently sends via WhatsApp, or Snapchat
  // while no number is set).
  leadEmail: "",

  // Coach/Admin mode PIN for Dahlia (Profile -> Coach mode, or ?coach).
  // CHANGE THIS before real use. Honest note: this is checked in the
  // app only (no server), so it keeps honest people out, not hackers.
  coachPin: "0000",

  // Demo/master unlock code for Fadi testing the subscriber lock.
  // CHANGE or remove before real clients rely on the lock.
  demoCode: "COACH2026"
};
