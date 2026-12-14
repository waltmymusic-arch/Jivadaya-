# Jivadaya website — API keys & configuration checklist

> **Where to put the keys:** sign in to the admin as the owner and open **Configuration**. Paste each key there and Save - the website uses it immediately (keys are encrypted and shown masked). Server environment variables (.env) still work as a fallback; a value saved in Configuration wins.


Everything the website needs set up outside the code, in one place.
Settings go in a file called `.env.local` in the project folder (never committed to git) or in the hosting
panel's "Environment variables". After changing any value, **restart the site** (and rebuild for `NEXT_PUBLIC_*` ones).

A starter template is in `.env.example`.

Legend: **MUST** = site cannot work properly live without it · **SHOULD** = important for a real launch ·
**OPTIONAL** = nice to have · **NOT BUILT YET** = the screen exists but nothing is connected behind it.

---

## 1. Summary table

| # | What it does | Setting name(s) | Status | Where to get it |
|---|--------------|-----------------|--------|-----------------|
| 1 | Emails the 6-digit code (sign-up, forgot password) | `RESEND_API_KEY`, `MAIL_FROM` | **MUST** | resend.com |
| 2 | "Continue with Google" button | `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | **SHOULD** | Google Cloud Console |
| 3 | "Ask Vedic AI" chat answers | `GEMINI_API_KEY` | **SHOULD** | aistudio.google.com |
| 4 | Where the admin database is stored | `ADMIN_DATA_DIR` | **MUST** (live server) | a folder on the server |
| 5 | Where uploaded images are stored | `UPLOADS_DIR` | OPTIONAL | a folder on the server |
| 6 | Live site address (not read by the code yet; the real address is in `layout.tsx`) | `APP_URL` | OPTIONAL | your domain |
| 7 | Online payments (card / UPI / EMI / netbanking) | — | **NOT BUILT YET** | Razorpay / CCAvenue |
| 8 | Real shipping charges | — | **NOT BUILT YET** | Delhivery / Shiprocket |
| 9 | SMS / WhatsApp OTP for mobile numbers | — | **NOT BUILT YET** | MSG91 / Twilio |
| 10 | Visitor analytics | — | OPTIONAL, not built | Google Analytics |

---

## 2. Details for each item

### 1) Email sending — Resend  (MUST)
Used for: the verification code when a customer signs up, and the code for "Forgot password".
Without it: on your computer the code is shown on screen (testing only); **on the live site sign-up is refused.**

```
RESEND_API_KEY="re_xxxxxxxxxxxx"
MAIL_FROM="Jivadaya <noreply@jivadaya.org>"
```
Steps:
1. Create an account at resend.com (free tier is enough to start).
2. Add and verify your domain (`jivadaya.org`) — Resend shows a few DNS records to add at your domain provider.
3. Create an API key and paste it as `RESEND_API_KEY`.
4. `MAIL_FROM` must use the verified domain.

Code: `src/server/customers.ts`

### 2) Google sign-in  (SHOULD)
Used for: the "Continue with Google" button on Login and Sign In.
Without it: the button shows "Google sign-in is not switched on yet".

```
NEXT_PUBLIC_GOOGLE_CLIENT_ID="1234567890-abcdefg.apps.googleusercontent.com"
```
Steps:
1. console.cloud.google.com → create/select a project.
2. APIs & Services → OAuth consent screen → set app name "Jivadaya", support email, add your domain.
3. Credentials → Create credentials → OAuth client ID → type **Web application**.
4. Authorized JavaScript origins: add `https://jivadaya.org` (and `http://localhost:5632` for testing).
5. Copy the Client ID. (No client secret is needed for this button.)
6. Rebuild/restart the site.

Code: `src/components/GoogleSignInButton.tsx`, `src/app/api/customer/google/route.ts`

### 3) Gemini AI — "Ask Vedic AI"  (SHOULD)
Used for: AI answers about books and Vedic wisdom.
Without it: the site falls back to the built-in answers in `src/data/expertWisdom.ts` (so it still works, with fixed answers).

```
GEMINI_API_KEY="AIza..."
```
Get it at aistudio.google.com → "Get API key". Keep it private (server only, never `NEXT_PUBLIC_`).
Note: the model name is set in `src/app/api/wisdom/route.ts`.

### 4) Database folder  (MUST on the live server)
All admin content, orders, enquiries, customer accounts and logins are saved in one SQLite file (`admin.db`).
```
ADMIN_DATA_DIR="/home/youruser/jivadaya-web/shared/data"
```
- Must be a folder **outside** the website's release folder, so updating the site never deletes it.
- **Back this folder up regularly** — it holds every order and account.
- Default on your computer: a folder called `jivadaya-data` next to the project.

### 5) Uploads folder  (OPTIONAL)
Images uploaded through the admin Media library.
```
UPLOADS_DIR="/home/youruser/jivadaya-web/shared/uploads"
```
Default: an `uploads` folder inside the data folder above. Back it up too.

### 6) Site address  (OPTIONAL)
```
APP_URL="https://jivadaya.org"
```
Nothing reads this yet. What matters is the hard-coded address:
change it in `src/app/layout.tsx` (`metadataBase`) if the domain ever changes — it controls
the link previews shown on WhatsApp / Google.

### 7) Online payments — NOT BUILT YET
The checkout currently **does not charge anyone**: "Pay now" just records the order in the admin Inbox as a
"Book order". The screen mentions Razorpay and CCAvenue, but nothing is connected.
To take real money you need (pick one gateway):
- **Razorpay:** `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (dashboard.razorpay.com → Settings → API keys; needs business KYC).
- **CCAvenue:** merchant id, access code and working key (from the CCAvenue merchant panel).
- Work needed: create the payment on the server, open the gateway's checkout, confirm payment with the gateway's
  webhook, and only then mark the order paid. Tell me which gateway and I will build it.
- Donations already go to a separate site: `https://donate.jivadaya.org/` (change it in the admin Settings page).

### 8) Shipping charges — NOT BUILT YET
Delivery is a fixed number in the code (`delhiveryShippingRate` in `src/components/CheckoutPage.tsx`).
For real rates by PIN code you would add a courier account: Delhivery (`DELHIVERY_API_TOKEN`) or Shiprocket
(email + password / token). Optional — a fixed or free-above-X rule also works.

### 9) SMS / WhatsApp OTP — NOT BUILT YET
Mobile numbers are only format-checked (10 digits). Nothing proves the number belongs to the customer.
If you want that, add an SMS provider such as MSG91 or Twilio (`SMS_API_KEY`, sender id, DLT template id for India).
Email verification (item 1) already protects accounts, so this is optional.

### 10) Analytics — OPTIONAL
No analytics are installed. If wanted: a Google Analytics measurement id (`NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"`) —
the code to load it would need to be added.

---

## 3. Things set inside the admin panel (not in `.env`)

Open the admin at `/admin`. First time only: create the owner account on the setup screen, then:

- **Settings page:** site name, contact email, phone, WhatsApp, address, social links (YouTube, Facebook, Instagram),
  donate page address.
- **Import / seed:** the admin has an import button that loads the built-in courses, volunteer openings, FAQs,
  service cards and booking cards into the admin so they become editable. Run it once.
- **Books, events, blog, team, testimonials:** content is edited here and appears on the site.
- **Inbox:** every contact form, booking, enrollment, event RSVP, volunteer application and **book order** arrives here.
- **Users:** add staff accounts and choose their role (owner, admin, editor, store manager, volunteer manager or viewer).

## 4. Hard-coded values you should check before going live

| Value | Where | Why |
|-------|-------|-----|
| `https://jivadaya.org` | `src/app/layout.tsx` | link previews / SEO |
| `https://donate.jivadaya.org/` | admin Settings + a few buttons | donation page |
| `admin@jivadaya.org`, `+91 83800 77622` | `SevaOpportunitiesSection.tsx` | contact shown on Join Us |
| Temple map links | `ContactSection.tsx` | Google Maps pins |
| Fixed delivery fee | `CheckoutPage.tsx` | see item 8 |
| Photo credits | Footer / image pages | any Wikimedia (CC BY-SA) photos need a credit line |

## 5. Security rules (important)

- Never put a secret key in a name starting with `NEXT_PUBLIC_` — those are visible to everyone in the browser.
  (Only the Google Client ID is meant to be public.)
- Never commit `.env.local` to git or send keys in chat/email.
- Production runs with `NODE_ENV=production` automatically: admin passwords must be 10+ characters with a letter and a
  number, and sign-up refuses to run without the email service.
- Back up `ADMIN_DATA_DIR` and `UPLOADS_DIR`.

## 6. Quick launch checklist

- [ ] Resend account, domain verified, `RESEND_API_KEY` + `MAIL_FROM` set
- [ ] `ADMIN_DATA_DIR` set outside the release folder, backup scheduled
- [ ] Owner admin account created, strong password
- [ ] Admin → Import/seed run once, Settings page filled in
- [ ] Google Client ID set (if you want Google sign-in)
- [ ] `GEMINI_API_KEY` set (if you want live AI answers)
- [ ] Decide on a payment gateway (Razorpay / CCAvenue) — currently no real payment
- [ ] Decide on shipping rates (fixed vs courier API)
- [ ] Domain / `metadataBase` / `APP_URL` correct
- [ ] Event photos replaced (waiting on photos from you)
- [ ] Test: sign up with a real email, reset a password, place a test order, see it in the admin Inbox
