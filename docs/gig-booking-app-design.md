# Gig Booking App: design (draft for review)

A phone app for finding and tracking venues, festivals and arts centres for Irish traditional, folk and world music. It holds who to contact, where each place is, and how each conversation is going.

## 1. How it runs on your phone

It's built the same way as Music Accounts:

- It's a web app (a PWA) hosted free on **GitHub Pages**. You open the link once and use *Add to Home Screen*, and from then on it opens like a normal app.
- It works **offline**. Your database is stored **on the phone** (in IndexedDB) and never goes to a server.
- When I update the code on GitHub, the phone picks up the new version the next time you open the app with a connection.
- Only two features need a connection: the map tiles and AI research.

## 2. What it stores

**Venues.** One record per venue, festival, arts centre or promoter.

| Field | Notes |
|---|---|
| Name | |
| Type | Venue · Festival · Arts centre · Folk club · Session pub · Promoter/agency · Cultural centre |
| Genres | Irish trad · Folk · World · Celtic · Acoustic/singer-songwriter (more than one allowed) |
| Country, region/county, town | Used for filtering. Country is a fixed list so spellings stay consistent |
| Address, map position | The map position is found from the address automatically, or you set it by dragging a pin |
| Website, socials, general email/phone | |
| Capacity, typical fee notes | |
| Festival dates / booking window | e.g. "Festival in July; programming closes in January" |
| Status | To research → Contact found → Pitched → In conversation → Booked → Not now / Declined |
| Priority, tags, notes | |
| Sources and last-checked date | Where each fact came from, so you know how fresh it is |

**Contacts.** People such as the programmer, artistic director or booker. Each has a name, role, email, phone, the venue they belong to, a source link and the date it was last confirmed. A contact can be linked to several venues, for example an agent who books three festivals.

**Activity log.** A record of each email, call or meeting, with notes and a **follow-up date**. A *Follow-ups* list shows what's due.

**Documents.** Photos, PDFs and screenshots attached to a venue, or kept in an Inbox until they're sorted. The text pulled out of each one is searchable.

## 3. Screens

1. **Browse.** A searchable list with filter chips for **country**, region, type, genre, status and tags. You can sort by name, distance, status or next follow-up, and save filters you use often (e.g. "Festivals – Germany – not yet pitched").
2. **Map.** Every venue that matches the current filters, as pins coloured by status. Nearby pins group together when you zoom out, and *Near me* shows what's close by. Tap a pin to open the venue's card. Uses Leaflet with OpenStreetMap maps.
3. **Venue page.** All the details, contacts, documents and history for one venue, plus a **Research** button, and buttons to email, call or open the website.
4. **Add / Inbox.** Add a venue by hand, or **upload a document or photo** (a festival programme, a poster, a business card, a screenshot of a listings page). The app reads it and **suggests** venues and contacts. You tick the ones you want to add.
5. **Follow-ups.** What's due this week.
6. **Settings.** Backup and restore, export, theme, and the AI key (optional).

## 4. Research (AI), the part to decide on

"Research who the point of contact is" needs something that can search the web, so this feature uses the **Claude API**:

- **Research this venue:** it searches the venue's site and other public pages, then fills in missing fields (programmer's name, booking email, festival dates, booking window) **with a source link for each one**.
- **Find new venues:** ask, for example, *"folk festivals in Brittany"* or *"arts centres in Co. Clare with a trad programme"*, and it gives you a list of candidates to tick and add.
- **Read my document:** it pulls venues, names, emails and dates out of an uploaded photo or PDF.

Safeguards:

- **Nothing is saved automatically.** Every suggestion appears next to the current value with its source, and you accept or reject it.
- **The key stays on your phone.** You'd paste your own Anthropic API key into Settings. It is stored only on the device and never put in GitHub.
- **Cost:** you pay for each use on your Anthropic account. Each lookup is small, but searches add up, so set a monthly spending limit in the Anthropic Console.
- **Contact details:** keep to contacts that are publicly listed for booking or programming. Every contact records its source, and contacts can be deleted.

**Without AI** the app still works fully: you enter details by hand, and documents are read **on the phone** with free text recognition (OCR), the same as in Accounts, which makes them searchable. What you lose is automatic web research and the "suggest records" step.

## 5. Keeping your data safe

- **Backup / Restore:** one file containing everything, documents included. Save it to Files, iCloud or Google Drive.
- **Export** to CSV or Excel (for example a mail-merge list of contacts for one country). **Import** CSV, so a spreadsheet you already have can be loaded.
- The app asks the phone for *persistent storage*, so the data isn't cleared to free up space, and reminds you when a backup is overdue.

## 6. Hosting notes

- **Its own GitHub repository** (recommended), at its own address, e.g. `michaelcoult.github.io/gig-finder`.
- On a free GitHub plan, Pages needs the repo to be **public**. That only makes the app's *code* public. **Your venue data and API key are never in the repo.**

## 7. Build in stages

| Stage | What you get |
|---|---|
| 1 | Database, Browse with search and filters, venue/contact/activity forms, follow-ups, backup/export/import. Installable and offline. |
| 2 | Map with status pins, filters, Near me, and finding map positions from addresses |
| 3 | Documents: upload, attach, on-phone text recognition, Inbox |
| 4 | AI research: research a venue, find venues, read documents, review-before-save |

Each stage is usable on its own, so you can start entering venues after stage 1.
