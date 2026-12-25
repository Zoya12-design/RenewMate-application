# RenewMate — Smart Document Expiry & Renewal Assistant

RenewMate is a React application that helps people keep track of important document expiry dates and renewal deadlines. It is designed to reduce missed renewals by keeping document nicknames, dates, reminder windows, and renewal guidance together in one place.

> **Privacy first:** Do not enter CNIC numbers, passport numbers, account numbers, vehicle registration numbers, or upload scans. Use a nickname (for example, "Household CNIC") and dates only. Data is stored in the current browser using localStorage; there is no account or backend.

## Features

- **Dashboard:** Total, valid, expiring-soon, and expired document counts, plus an attention list.
- **Document management:** Add, edit, and delete reminders for CNIC, passport, driving licence, vehicle registration, insurance, student ID, certificates, and other supported categories.
- **Expiry tracking:** Status is calculated from the expiry date and each document's reminder window.
- **Calendar:** Browse expiry dates by month and inspect documents due on a selected day.
- **Search and filters:** Search nicknames, issuers, and notes; filter by category/status and sort the results.
- **Renewal guides:** Read general guidance and follow links to relevant issuing authorities. RenewMate does not submit applications.
- **Preferences and backup:** Set a default reminder window, export a JSON backup, and import a previous backup.
- **Privacy checks:** Forms reject common CNIC/passport patterns and long number strings.

## Tech stack

- React 19
- Vite 7
- JavaScript (ES modules)
- React Router
- CSS
- Browser localStorage

## Run locally

### Requirements

- Node.js (LTS recommended)
- npm

### Install and start

```bash
git clone git@github.com:Zoya12-design/RenewMate-application.git
cd RenewMate-application
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

### Verify the project

Create a production build:

```bash
npm run build
```

Run the document/date/privacy logic checks:

```bash
npm run test:logic
```

## Main project structure

```text
src/
  components/   Reusable layout, form, modal, icon and status components
  context/      Shared application state
  data/         Document categories and renewal guide content
  lib/          Date, document, privacy and local-storage helpers
  pages/        Dashboard, documents, calendar, guides and settings
  App.jsx       Application routes and provider
  main.jsx      React entry point
  styles.css    Responsive application styles
public/         Static assets
check-logic.mjs Logic checks for document validation and expiry calculations
```

## Session 17 assignment workflow

1. Verify Node.js and npm with `node -v` and `npm -v`.
2. Start the existing Vite React project with the commands above.
3. Capture a screenshot of the initial Vite React starter **if you saved it before building the app**. Do not recreate or mislabel a screenshot as historical evidence.
4. Open this repository folder in Cursor and capture a screenshot showing the project files.
5. Run RenewMate locally and capture screenshots of the completed application.
6. Run `npm run build` and `npm run test:logic`; resolve any failures before submission.

## Assignment description

**Idea:** RenewMate is a document expiry and renewal assistant. People can forget the expiry dates of identity documents, licences, insurance policies, student cards, and certificates. RenewMate provides one place to record document nicknames and dates, see expiry status, review upcoming deadlines, and find general renewal guidance.

**Core features:** Dashboard statistics, document add/edit/delete, expiry status calculation, calendar, search and filters, renewal guides, browser-based data persistence, and JSON backup/import.

**Improvements:** Responsive dashboard layout, reusable React components, form validation, privacy checks for sensitive identity-number patterns, date-aware status calculations, and automated logic checks.

## Important limitations

- This is an assignment MVP; it has no backend, authentication, or cross-device sync.
- localStorage data belongs to the current browser/device. Export a backup before clearing browser data.
- In-app status and attention indicators update when the application is open. They are not a guaranteed background push-notification service.
- Renewal instructions and external authority rules can change. Confirm current requirements with the issuing authority before applying or paying fees.
