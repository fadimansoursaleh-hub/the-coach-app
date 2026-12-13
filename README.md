# THE / COACH App

Standalone workout app (Today / Workouts / MOTI / Progress / Profile).
Static PWA — deploy the folder as-is; `/api/chat` is a Cloudflare Pages
Function that reads `GEMINI_API_KEY` from hosting secrets only.

## Easy config — `config.js`

Edit only `config.js`, then re-upload that one file:

- `whatsappNumber` — digits with country code, or `""` for Snapchat fallback.
- `snapchatUsername` — Dahlia's Snapchat.
- `coachPin` — PIN for Coach/Admin mode (Profile → Coach mode, or open
  the app with `?coach`). **Change the placeholder `0000` before real use.**
- `demoCode` — master unlock code for testing the subscriber lock
  (currently `COACH2026`). **Change or remove before real clients.**

## Subscriber lock + invite links (honest design)

There is no server and no accounts. Dahlia uses Coach mode on her own
device to create a client (name, weekly muscle schedule, goal/level,
note, optional expiry), which generates a unique client code
(`DAHLIA-XXXXXX`) and an invite link. The link itself carries the code
and schedule (checksummed, base64url in `#invite=…`).

- Client taps the link once → app unlocks, schedule + profile import,
  welcome sheet shows their week. Updated links (same code, newer date)
  show "Dahlia updated your schedule" and replace schedule/profile only —
  workout history, water and weight are untouched. Clients can still edit
  their own schedule locally afterwards; a new Dahlia link overrides it.
- Typing a plain code only unlocks the demo code, or a code already
  imported on that device (e.g. after Lock app in Profile). A code alone
  cannot be verified on a brand-new device without a server — send the
  invite link (or the copyable message) instead.
- The client list lives only in Dahlia's browser storage on her device.
  Clearing app data there deletes it — keep invite links/messages as backup.
- Because checks are client-side, this keeps honest subscribers in and
  casual visitors out; it is not DRM. Keep invite links private.

## Water reminders

Profile (or Today water card) → toggle, 1/2/3h interval, quiet hours
(default 23:00–08:00), test notification. Permission is requested only
when the toggle is switched on. Reminders use the service worker while
the app is open/backgrounded, stop at the daily water goal, and reset
daily. Some phones pause them when the app is fully closed — installing
the app to the home screen works best.

## Data

Everything is localStorage on the client's device: profile (incl. photo,
shrunk to ≤256px), workouts, schedule, water, body weight, subscriber
record. Export/clear live in Profile. Never put API keys in this repo.

## Subscription length, renewal & expiry

In Coach mode Dahlia sets each client's subscription length herself:
presets **1-day trial 🎁 / 7 / 30 / 60 / 90 days**, a **custom days**
number (1–365), or an exact expiry date. Default is 30 days. The
expiry date travels inside the invite link; `exp` is the last active
day (an N-day package created today ends N-1 days from today, so a
1-day trial ends today) and the app locks the morning after (checked on load, focus and
hourly). Client data is never deleted by expiry — the lock screen
says "Subscription ended 🔒", offers a Snapchat button, and accepts
the new invite link/code.

- Client list shows Active / Expiring soon (≤5 days) / Expired badges
  with the access-until date. **Renew +30d** (or Renew by custom days
  in the form) extends from the current expiry while still active
  (or from today if already expired), keeps the same client code, and regenerates the invite to
  share. Opening it shows "Subscription renewed 🎉".
- **Expire now** sets expiry to yesterday and regenerates the invite.
- Trial clients see a free-trial welcome, a banner on the last day,
  then the same lock + renew CTA.
- Today shows a renew banner when ≤5 days remain; Profile shows days
  left. Demo code `COACH2026` never expires (Fadi testing).

**Honest limit:** there is no server, so Dahlia cannot remotely kill
an already-unlocked phone instantly. The expiry date inside the
invite is the enforcement — use short cycles (e.g. 30 days) so
non-payment locks itself. "Expire now" takes effect when the client
opens the updated link; otherwise the lock happens at the expiry
date already on their phone.
