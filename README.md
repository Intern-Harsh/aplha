# RoboFiesta’26

A mobile-first festival site for RV Institute of Technology and Management, Bengaluru, **9–10 December 2026**. It runs as a static React application. Fonts, artwork, posters, rulebooks and music are served locally; event search and RoboBot work without API keys.

## Run

Use Node.js 22.12+ (or Node.js 20.19+ in the 20.x line) with npm. On Windows, double-click **`start-local.bat`**. It installs dependencies on the first run and opens **http://127.0.0.1:5174/** in your browser. Double-clicking again reopens the running site. Keep the server window open; press **Ctrl+C** there to stop it.

Vite serves the entire app. Event data ships with the frontend, and passes and collectibles are stored in the browser; no separate backend or database service is required. If another application owns port 5174, you can set `ROBOFIESTA_PORT` before launching. A different port has its own browser storage.

Alternatively, run these commands from the project folder in PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. To build and serve the production bundle:

```powershell
npm.cmd run build
npm.cmd run preview
```

The deployable directory is `dist/`. Configure the static host to serve `index.html` for application routes such as `/events/robo-race`, `/events`, `/team`, `/contact` and `/accommodation`. Direct links open the relevant content; ordinary visits to `/` start at the flight deck.

## PS2 features

| Area | Implementation |
| --- | --- |
| Entry | A half-second counter dissolves into the sky. The title rises through the cloud; the pilot and scout arrive, settle and hover. The two choices appear in sequence. **Let’s Enter** fires the jets and lifts the live homepage over the skyline. **Fly Around** banks right, trails exhaust offscreen and fades back to the counter. Each choice lights on hover or keyboard focus and flashes at the point of activation. Tab skips the approach; reduced motion uses still artwork. |
| Festival directory | All 19 events, four featured shortcuts, track filters, live search, rules, fees, team sizes, prize pools and coordinator contacts. Featured and directory tiles take the theme accent on hover, focus or touch. The poster wall includes the 19 published posters; both robotics rulebooks are available as PDFs. |
| Program | Two keyboard-operable day tabs, with sessions grouped by track and ordered by campus-local time. The directory, timeline, global search and event details use the same event records. |
| Registration | User-initiated multi-event form with inline validation, team-size checks against **every** selection, a unique pass ID and saved-pass retrieval. The pass and footer contain the participant WhatsApp link. No initial WhatsApp or registration dialog. |
| Bonus controls | Persistent Swiss Tech-Lab / Obsidian & Maker Amber themes; `Ctrl+K` or `Cmd+K` global search; optional sound effects and six festival music tracks, silent by default. |
| RoboBot | A detached SVG helmet with animated LED eyes. Local replies cover named events, rules, registration, timings, directions, accommodation and organizer contacts. |
| Around campus | Tile-flip treasure hunt with a move counter, collectible Egg Vault, sponsor placeholders, role cards, published faculty/core crew directory, FAQ, venue and social links. |
| Accessibility | Native modal dialogs with focus containment, Escape dismissal and focus restoration; bottom sheets below 640px; mobile navigation below 768px; reduced-motion support; visible focus indicators. A reserved lane keeps the floating head off event tiles on small phones. |

## Event data and registration status

Edit **`src/data/eventsData.js`** to update availability, prices, rules, contacts or schedules. `start` and `end` are 24-hour **IST** values. Day 1 is December 9; Day 2 is December 10. The countdown targets **09:00 IST on December 9** and stops at zero. All timings are tentative.

- The [official site](https://www.robofiesta.in/) lists all 19 events as **Sold Out** and festival accommodation as **full**. The redesign preserves those facts. A form containing a sold-out event produces a clearly marked **preview** pass; it does not reserve an official place. Set an event’s `status: 'Open'` in its record to enable the open-event confirmation path. Mixed selections are preview-only.
- Submissions are stored on the submitting device under separate `rf26:pass:<id>` keys. Reopen **Register Now → Saved passes** to retrieve one. Neither preview nor open-mode submissions are transmitted to RVITM. There is no payment collection, backend, or Supabase dependency. If storage is unavailable, the confirmation lets the participant copy their pass ID before closing it.
- The brief supplies the four-hour **Build Your Web** slot (11:00 AM–3:00 PM). The published site gives a later tentative end; this version uses 3:00 PM throughout. **Save the Egg** and **Waste Drift** are in Technical as requested. The resulting track counts are Technical 9, E-Games 7 and Auxiliary 3.
- `[TBA]` marks unpublished room assignments, tournament specifics and unconfirmed lead roles. Published senior coordinators and the general desk are identified separately. Sponsor slots contain no third-party marks. Confirm the named lead roles independently of the faculty/core roster.

## Project map

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Entry state, navigation and deep links, shared dialogs, theme, vault and accessibility handoffs. |
| `src/components/LandingEntry.jsx`, `FlightActors.jsx`, `src/data/flightFrames.json` | The source frame drives the camera, title, buttons, both actors and the page reveal. Each atlas entry records the two sprites’ bounds and their positions in the 1280 × 720 film. Two small 2D canvases draw the appropriate 24 fps poses, including a forward hover loop and both complete exits. |
| `src/components/Hero.jsx`, `Navbar.jsx` | Homepage handoff, responsive hero, countdown, accommodation popover and navigation. |
| `src/components/EventsSection.jsx`, `EventModal.jsx`, `GlobalSearchModal.jsx`, `ScheduleSection.jsx` | Browsing, official poster archive, event rules, cross-site search and timetable. |
| `src/components/RegistrationModal.jsx` | Validation, local persistence and confirmation passes. |
| `src/components/TreasureHunt.jsx`, `SponsorsTeamFAQ.jsx`, `Footer.jsx`, `RoboBotHead.jsx` | Game, people, FAQ, contact, Easter eggs and local assistant. |
| `src/styles/` | Theme tokens, responsive layouts, Tailwind utilities, flight choreography and dialog styles. |
| `src/assets/flight/`, `public/media/` | The four motion atlases are fingerprinted with the build so their frame coordinates stay in sync after updates. The sky, reduced-motion stills and hero artwork are local WebPs. Text and buttons are live HTML; the source MP4 is not shipped. |
| `public/posters/`, `public/rulebooks/`, `public/crew/`, `public/audio/` | Published RoboFiesta resources. Posters, crew portraits and music are fetched only when used. |

**Stack:** React 19, Vite 7, Tailwind CSS 4, Motion for React (`motion/react`) and Lucide React. Space Grotesk, Plus Jakarta Sans and JetBrains Mono are bundled as local variable WOFF2 fonts. No WebGL runtime or external font service is required.
