# Idey — Product Spec
**Version:** 0.1 (14 Dec 2026) · **Owner:** Yeh (Capricorn Hub) · **Status:** pre-build. Landing page first.

> Builders: read this whole file before writing code. If something isn't listed under the current phase, don't build it. If something is marked **UNKNOWN**, ask; don't guess.

---

## 1. What Idey is

Idey is B2B software for **controlled entry with proof**. Organisations set rules for who may be where and when. People check in against those rules, and every event is logged in a record that can't be edited.

**The core event:** *a person (or an asset check) + a place + a rule + proof = a logged event.*

One engine serves three settings ("modules"):

| Module | Who checks in | What the buyer gets |
|---|---|---|
| **Schools** | Teaching and non-teaching staff | Proof of who arrived, when, and who was late or absent. Visible remotely. |
| **Estates** | Guards (shift attendance); later, visitors | Guard accountability; later, gate passes for visitors |
| **Facilities** | Technicians and guards doing rounds | Generator run hours, diesel in and out, equipment and light-round logs. Shows diesel mismatches. |

**Category:** Visitor Management System + Time & Attendance + inspection rounds.
**Positioning line (draft):** "Know who came in, when, and what they did, with proof."

---

## 2. Who it's for

- **Buyers (pay and decide):** school proprietors, estate executive committees and chairmen, facility managers.
- **Daily users:** staff, guards, technicians, residents (phase 3).
- **Context:** Lagos first. Mostly mobile. Cheap Android phones. Patchy, expensive data. Power cuts.

---

## 3. Pilots

| Pilot | Module | Decision-maker | Status |
|---|---|---|---|
| Yeh's father's school | Schools | Proprietor (Yeh's father, currently abroad) | Agreed in principle |
| Yeh's estate (Lagos) | Estates (guards) + Facilities | **UNKNOWN**: chairman, exco or facility manager? | To be approached |

Pilot rules:
- Both pilots pay something, even at a discount. Price: **UNKNOWN**.
- Success targets are fixed before building:
  - School: ≥90% of staff check in on Idey daily for 4 consecutive weeks with no paper backup.
  - Estate: ≥90% of guard shifts logged for 4 weeks; generator log completed daily.
- Feedback comes from end users (teachers, guards), not only from the decision-makers.

### Open questions (must answer before the system build)
**School:** number of staff · smartphone ownership (if low, a shared check-in device is needed) · how attendance is tracked today and where it fails · what happens today when someone is late · who runs things on site while the proprietor is abroad.
**Estate:** who decides · current tools (an existing app? a paper book?) · who employs the guards · number of gates and shifts · how dues are collected · yearly security budget · generator count and how diesel is bought and logged.

---

## 4. Phases

### Phase 0: Landing page (NOW)
- A single page per DESIGN.md §8.
- Jobs: (1) a credibility link to send the estate exco, (2) a pilot waitlist that collects demand data.
- Waitlist fields: name, organisation, type, size, role, WhatsApp number. Store it somewhere Yeh can export (a simple DB table or form backend). Send an email or WhatsApp notification on each new sign-up.
- Analytics: privacy-friendly page views and waitlist conversion.
- **Not in phase 0:** login, dashboards, pricing page, blog, fake demo accounts.

### Phase 1: Core engine + Schools (pilot 1)
- Organisations, sites, people, roles (Owner, Admin, Supervisor, Member).
- Check-in rules: time windows, grace period, which site, which method is required.
- Check-in methods (strict mode = all three):
  1. **Device binding**: one registered phone per person. Changing phones needs admin approval.
  2. **Changing QR code at the site**: refreshes every 30 seconds, shown on a cheap tablet or a printed-plus-rotating screen. Scanning it proves the person is physically there. (GPS alone is not trusted; fake-GPS apps are common.)
  3. **Selfie at check-in**, stored with the event.
- Server time only. The phone's clock is never trusted.
- Records can't be edited. Corrections are new events with a reason and the admin's name.
- Owner dashboard (remote): today's live board, late and absent list, weekly and monthly reports, PDF/CSV export fit for a disciplinary meeting.
- Alerts: daily summary to the owner (WhatsApp/SMS/email; channel **UNKNOWN**), and instant alert for absence after the window closes.
- Offline: check-ins queue on the device and sync later, flagged "synced late" with both times shown.
- Shared-device mode for staff without smartphones: **UNKNOWN until the pilot answers come in.**

### Phase 2: Estates (guards) + Facilities (pilot 2)
- Guard shift attendance (same engine as phase 1).
- **Patrol and light rounds:** a QR tag at each checkpoint or pole; the guard scans in order; missed checkpoints are flagged.
- **Generator and diesel log:**
  - Asset QR on each generator. The technician logs run hours (meter reading), diesel level and a photo.
  - Diesel deliveries logged with litres, supplier, receipt photo and who received them.
  - **Reconciliation report:** expected use (run hours × the generator's burn rate) vs diesel logged. Flags any gap over a set threshold.
- Equipment check-ins (pumps, CCTV, etc.) use the same asset-check pattern.
- **Out of scope:** switching lights or generators remotely, IoT hardware, work orders, spare-parts stock, vendor management.

### Phase 3: Estate visitors
- Resident creates a visitor pass, which produces a code and a link shared via WhatsApp.
- Guard verifies at the gate (code or QR): **GRANTED / DENIED / HOLD** (DESIGN.md §7).
- Directions, per the security rules in §5.
- Optional: the estate can block passes for residents who owe dues (estate setting, off by default).
- Optional: guard tips (§5.3).

---

## 5. Security and integrity rules (do not change these without Yeh's sign-off)

### 5.1 Visitor directions
- The guest link opens a **web page; no app install for guests.**
- Directions stay **locked until a guard checks the guest in at the gate.** Before that, the page shows only "Present this code at the gate."
- **Turn-by-turn reveal:** only the current step is visible ("At the mosque, turn left"). There's no full route map and no overview.
- **The house address, house number and exact coordinates are never shown as text.** The last step is the resident's own landmark description ("Cream gate, black Camry parked outside").
- Residents set their directions once: written steps, or a voice note (Pidgin allowed). The admin may also confirm a map pin, used only to build the route on the server.
- **Single device and session:** the link binds to the first device that opens it. Opening it on a second device shows "This pass is in use on another phone."
- The link **expires** on check-out, on the time limit set by the resident, or at midnight, whichever comes first.
- **Watermark** every directions screen with the guest's name and phone number plus a timestamp, so a leaked screenshot or photo can be traced.
- We do **not** claim screenshots or photos are blocked. Web pages can't prevent them, and nothing stops a photo of a screen. The protection is that a leaked image is useless and traceable.

### 5.2 Check-in integrity
- Server timestamps only. Device bound. Changing site QR. Selfie in strict mode.
- Every edit is a new event that records who made it and why. Nothing is ever silently overwritten.
- Admin actions (changing rules, approving a new device, corrections) go in a separate audit log.

### 5.3 Guard tips (phase 3, optional)
- **Off by default.** The estate admin turns it on, with the security company's agreement.
- Tips can only be given **after the entry is logged**, never on the pass screen before the gate, so a tip can never buy entry.
- Paid into a **pool per shift**, not to individual guards.
- Money moves only through the payment provider's split or subaccount features (e.g. Paystack). **Idey never holds funds.**
- Guards need a verified account before they can receive payouts.

### 5.4 Data and privacy
- Each organisation's data is separate from every other organisation's.
- Selfies and photos are kept only as long as the organisation sets (default **UNKNOWN**; suggest 90 days), then deleted.
- Follow the Nigeria Data Protection Act 2023. Show a clear consent notice when staff are enrolled. (Get legal advice on details before going live with paying customers.)
- Only collect phone numbers needed for passes and alerts. Never sell or share data.

---

## 6. Non-functional requirements
- Mobile-first. Must work on a 2-year-old budget Android phone on 3G.
- Check-in, from opening the app to a confirmed result, takes under 10 seconds.
- Works through short network drops (queue and sync).
- Pages light enough to keep data costs low (budget in DESIGN.md §1).
- Strings ready to translate (English first; Pidgin planned).

## 7. Out of scope (until explicitly added here)
Remote control of lights or generators · IoT hardware · work orders and maintenance tickets · inventory and procurement · payroll · resident marketplaces and social features · native iOS app for guests · anything claiming to block screenshots.

## 8. Tech stack
**UNKNOWN**: to be decided before phase 1. (The landing page can be any static-friendly stack Yeh already uses.)

## 9. Pricing
**UNKNOWN.** Draft idea to test: monthly fee per site, with tiers by staff count (schools) or house count (estates). Pilot discount for the first two customers.
