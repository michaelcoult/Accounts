# Gig Booking App: design (draft for review)

A phone app for finding and tracking venues, festivals and arts centres for Irish traditional, folk and world music. It holds who to contact, where each place is, and how each conversation is going.

## 1. How it runs on your phone

It's built the same way as Music Accounts:

- It's a web app (a PWA) hosted free on **GitHub Pages**. You open the link once and use *Add to Home Screen*, and from then on it opens like a normal app.
- It works **offline**. Your database is stored **on the phone** (in IndexedDB) and never goes to a server.
- When I update the code on GitHub, the phone picks up the new version the next time you open the app with a connection.
- Only the map tiles need a connection.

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
3. **Venue page.** All the details, contacts, documents and history for one venue, plus buttons to email, call or open the website. An *Update available* flag appears when the last import differs from something you edited.
4. **Add / Inbox.** Add a venue by hand, or upload a document or photo (a festival programme, a poster, a business card) and attach it to a venue later. Its text becomes searchable.
5. **Follow-ups.** What's due this week.
6. **Settings.** Import a research file, backup and restore, export, theme.

## 4. Research: done outside the app, loaded as a file

The app has **no AI in it and needs no API key**. Research happens separately, once a month, and is handed to the app as a **research file** in a fixed format.

### Monthly routine

1. **Run the research.** Open a Claude conversation and paste in the saved *research prompt* (kept in this repo as `research/PROMPT.md`), telling it what to cover this month, e.g. *"Update Ireland, add folk festivals in Brittany and Galicia"*. Attach any posters, programmes or business cards you've collected; it reads them and includes what it finds. It returns a file called something like `research-2027-01.json`.
2. **Save the file** to your phone (Files, iCloud Drive or Google Drive).
3. **Import it.** In the app, go to **Settings → Import research file**. The app checks the file and shows a **preview**: *12 new venues, 5 contacts changed, 2 marked closed*. You tap **Apply**.

The app makes an automatic backup before every import, so an import can always be undone.

### How an import merges with your own work

The file holds only **researched facts**: names, places, websites, contacts, dates and sources. Everything **you** add stays separate and is never overwritten by an import: status, notes, activity log, follow-ups, priority, tags and documents.

| Situation | What happens |
|---|---|
| Venue is new | Added, with status *To research* |
| Venue already exists (matched by its `id`) | Researched fields are updated |
| You edited one of those fields yourself | Your value is kept, and the venue is flagged *Update available* so you can compare the two |
| Venue missing from the file | **Left alone.** A file can cover just one country, so a venue is never deleted just because a file leaves it out |
| File marks a venue `"closed": true` | It's marked closed and hidden from the default filters, but not deleted |
| File is invalid or the wrong version | Rejected with a plain-English reason, and nothing is changed |

### The research file format (version 1)

The file is JSON, readable by people and easy for Claude to produce exactly. Shape (the values here are placeholders):

```json
{
  "format": "gig-finder-research",
  "version": 1,
  "generated": "2027-01-05",
  "coverage": "Ireland (full refresh); France: Brittany folk festivals",
  "venues": [
    {
      "id": "fr-bretagne-example-festival",
      "name": "Example Festival",
      "type": "festival",
      "genres": ["irish-trad", "folk", "celtic"],
      "country": "FR",
      "region": "Brittany",
      "town": "Exampleville",
      "address": "…",
      "lat": 47.75, "lng": -3.36,
      "website": "https://…",
      "email": "…", "phone": "…",
      "capacity": 2000,
      "festival_dates": "Early August",
      "booking_window": "Programme set by January",
      "description": "One or two lines on what they programme.",
      "contacts": [
        {
          "id": "fr-bretagne-example-festival--programmer",
          "name": "…", "role": "Programmer",
          "email": "…", "phone": "…",
          "source": "https://…", "checked": "2027-01-03"
        }
      ],
      "sources": ["https://…"],
      "checked": "2027-01-03",
      "closed": false
    }
  ]
}
```

Rules the prompt makes Claude follow, which the app also checks:

- **`id` is permanent:** country code + region + a short name, lowercase with hyphens. It must stay the same every month, so the app can match the venue to the one already on your phone.
- **Fixed lists:**
  - `type`: `venue`, `festival`, `arts-centre`, `folk-club`, `session-pub`, `promoter`, `cultural-centre`.
  - `genres`: `irish-trad`, `folk`, `world`, `celtic`, `acoustic`.
  - `country`: a two-letter ISO code, e.g. `IE`, `GB`, `FR`, `DE`, `US`.
- **Every contact has a `source` and a `checked` date.** Leave a field out rather than guess.
- Only publicly listed booking or programming contacts.

### Documents and photos

- **In the app:** attach photos and PDFs to a venue or to the Inbox. The phone reads their text for free (OCR, as in Accounts), so it's searchable.
- **For research:** include them in your monthly Claude conversation, and what's in them comes back in the next research file.

### Why a file, not a download from GitHub

The app could fetch the file from the GitHub repo automatically. But on a free plan the repo is public, so names and emails would be public too. **Importing the file from your phone keeps the contact data private.**

### Optional later

A monthly **scheduled task** could run the research for you and leave the file ready to download. You'd still review it and import it by hand.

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
| 4 | Research file: the format (plus a checker), the research prompt, Import with preview and merge, and an *Update available* comparison |

Each stage is usable on its own, so you can start entering venues after stage 1.
