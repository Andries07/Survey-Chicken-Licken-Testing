// ============================================================
//  BRAND CONFIG — Soul Spin (Chicken Licken theme)
// ============================================================
// EVERYTHING brand-related lives here. To re-theme for a different
// chain, change only this file. Loaded by index.html, wallet.html,
// and the staff pages.
//
// NOTE ON IP: "Soul", "Soul Food", "SoulFire", "Rock My Soul" and the
// Chicken Licken logo are trademarks of Golden Fried Chicken (Pty) Ltd.
// Use only with their permission for production. This config makes the
// brand layer swappable so nothing brand-specific is hard-coded elsewhere.

window.BRAND = {
  // ---- names & voice ----
  appName: "Soul Spin",
  productLine: "Chicken Licken",
  tagline: "Spin for Soul. Win the Fire.",
  winLine: "SOUL'D OUT! You won \uD83D\uDD25",
  loseLine: "Ag shame — no win, but you got a stamp!",
  drawLine: "You're in the draw, soulstar!",
  stampReward: "Free Soul Wings",

  // ---- colours (real Chicken Licken palette, sampled from brand assets) ----
  colors: {
    fire:   "#F15F23",   // Chicken Licken orange (primary)
    fire2:  "#FF7A2F",   // lighter flame orange
    gold:   "#FFC907",   // logo gold/yellow
    ink:    "#1a1200",   // near-black for outlines/text on orange
    coal:   "#1c1206",   // dark warm background
    card:   "#241708",   // warm dark card
    text:   "#fff8ef",   // warm white
    muted:  "#d9b48f"    // muted warm tan
  },

  // ---- imagery ----
  logoUrl:        "assets/logo.png",          // rooster head, transparent bg
  logoHubUrl:     "assets/logo-hub.png",      // logo on white circle (wheel hub)
  backgroundUrl:  "assets/pattern.svg",       // signature doodle pattern
  patternUrl:     "assets/pattern.svg",
  stampIconUrl:   "assets/stamp-logo.png",    // logo used for filled stamps
  stampIconEmoji: "\uD83C\uDF57",             // drumstick fallback

  // ---- wallet pass styling (Apple/Google) ----
  wallet: {
    backgroundColorRGB: "rgb(241,95,35)",     // CL orange
    foregroundColorRGB: "rgb(255,255,255)",
    labelColorRGB:      "rgb(255,201,7)",     // gold
    logoText:           "Chicken Licken \u2022 Soul Spin"
  }
};
