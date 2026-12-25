# Session 17 — React App Assignment Submission

## Application: RenewMate

### 1. Idea and problem

RenewMate is a Smart Document Expiry & Renewal Assistant. People often forget when important documents such as CNICs, passports, driving licences, vehicle insurance, student IDs, and certificates need attention. Missing a deadline can cause inconvenience, delays, or extra costs.

RenewMate gives users a simple dashboard to record document nicknames and expiry dates, monitor their status, review upcoming dates on a calendar, and find general renewal guidance.

### 2. Core features

- Dashboard with total, valid, expiring-soon, and expired counts.
- Add, edit, and delete document reminders.
- Categories for CNIC, passport, driving licence, vehicle registration, insurance, student ID, and certificates.
- Automatic expiry status and remaining-day calculations.
- Calendar view for expiry dates.
- Search, category/status filters, and sorting.
- Renewal guidance with links to issuing authorities.
- localStorage persistence and JSON backup/import.
- Input validation and privacy checks that reject common identity-number patterns.

### 3. Improvements made

- Responsive dashboard and navigation.
- Reusable React components and shared application state.
- Form validation and helpful error messages.
- Date-aware expiry calculations.
- Privacy-first handling: no document scans or identity numbers are required.
- Logic checks for expiry calculations, validation, filtering, and sample data.
- Build and logic-test commands for repeatable verification.

### 4. How to run

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite.

Verification commands:

```bash
npm run build
npm run test:logic
```

### 5. Required screenshots

Add your own screenshots to a folder named `screenshots/` before submitting:

- [ ] `01-initial-vite-starter.png` — the original Vite + React starter page running locally, captured before the app was built. If it was not saved at that time, do not present a recreated image as the original.
- [ ] `02-renewmate-dashboard.png` — completed RenewMate dashboard running locally.
- [ ] `03-renewmate-documents.png` — documents page showing the management interface.
- [ ] `04-cursor-project.png` — Cursor window showing the RenewMate project structure and code.

### 6. Scope and limitations

This is a frontend MVP built with React and Vite. It uses browser localStorage and does not require a database, authentication, or deployment. Data stays in the current browser and is not synced across devices. The app provides in-app expiry indicators; it is not a guaranteed background push-notification service. Users should verify renewal rules with the relevant issuing authority.
