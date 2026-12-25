const PATHS = {
  dashboard: 'M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z',
  documents: 'M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z M14 3.8V9h5',
  calendar: 'M7 4.5V3M17 4.5V3M4.5 8.5h15M6 5.5h12A1.5 1.5 0 0 1 19.5 7v11A1.5 1.5 0 0 1 18 19.5H6A1.5 1.5 0 0 1 4.5 18V7A1.5 1.5 0 0 1 6 5.5z',
  book: 'M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5z M5 5.5V21.5',
  settings: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z M12 3.5v2M12 18.5v2M4.8 6.7l1.6 1.2M17.6 16.1l1.6 1.2M3.5 12h2M18.5 12h2M4.8 17.3l1.6-1.2M17.6 7.9l1.6-1.2',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M16.5 16.5 21 21',
  close: 'M6 6l12 12M18 6 6 18',
  edit: 'M4 20h4.5L19.2 9.3a1.8 1.8 0 0 0 0-2.6L17.3 4.8a1.8 1.8 0 0 0-2.6 0L4 15.5z M13.5 6.2l4.3 4.3',
  trash: 'M5 7.5h14M9.5 7.5V5.5h5v2M8 7.5l.7 11h6.6l.7-11',
  bell: 'M6 16.5h12l-1.2-2V11a4.8 4.8 0 0 0-9.6 0v3.5z M10 18.5a2 2 0 0 0 4 0',
  shield: 'M12 3.5 19 6.2v5.4c0 4.2-2.8 7.2-7 8.9-4.2-1.7-7-4.7-7-8.9V6.2z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  download: 'M12 4v11M7.5 11.5 12 16l4.5-4.5M5 20h14',
  upload: 'M12 16V5M7.5 8.5 12 4l4.5 4.5M5 20h14',
  external: 'M14 5h5v5M19 5 10 14M16 12.5V19H5V8h6.5',
  chevronLeft: 'M14.5 6 8.5 12l6 6',
  chevronRight: 'M9.5 6l6 6-6 6',
  cnic: 'M3.5 7.5h17v9h-17z M7 15h4M15.5 12.5h2',
  passport: 'M7 3.5h10A1.5 1.5 0 0 1 18.5 5v14A1.5 1.5 0 0 1 17 20.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z M12 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M8.5 16.5c.6-1.4 1.8-2 3.5-2s2.9.6 3.5 2',
  licence: 'M4 7.5h16v9H4z M7 12h4.5M7 14.5h6.5M15 12.2l1 1 2-2.2',
  vehicle: 'M4 15.5v2M20 15.5v2M3.5 14.5h17l-1.4-4.2a2 2 0 0 0-1.9-1.3H6.8a2 2 0 0 0-1.9 1.3z M7 16.2h.1M17 16.2h.1',
  insurance: 'M12 3.5 19 6.2V12c0 4-2.7 6.8-7 8.5-4.3-1.7-7-4.5-7-8.5V6.2z M9 12l2 2 4-4.5',
  student: 'M3 10 12 6l9 4-9 4z M7 12.2V16c0 1.2 2.2 2.5 5 2.5s5-1.3 5-2.5v-3.8',
  certificate: 'M7 3.5h8l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z M15 3.8V8h4.2 M9 12h6M9 15.5h4',
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name] || PATHS.documents} />
    </svg>
  )
}
