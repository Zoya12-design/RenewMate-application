export const GUIDES = [
  {
    id: 'cnic',
    summary:
      'Smart National Identity Cards are issued and renewed by NADRA. Use the date printed on the card, and renew through the PakID app or a NADRA Registration Centre.',
    steps: [
      'Read the expiry date on the card. RenewMate should store a nickname for the card, never the 13-digit number.',
      'Apply through the PakID mobile app, or visit a NADRA Registration Centre. NADRA’s identity page describes both routes for renewal and modification.',
      'At a centre, NADRA captures a photograph, fingerprints, and signature. A blood relative can give biometrics, which skips gazetted-officer attestation. Otherwise follow the attestation route printed on NADRA’s form.',
      'When the new card is issued, edit the reminder here and replace only the expiry date.',
    ],
    links: [
      {
        label: 'NADRA',
        href: 'https://www.nadra.gov.pk/',
        note: 'Official identity services',
      },
      {
        label: 'National Identity Card',
        href: 'https://www.nadra.gov.pk/national-identity-card/',
        note: 'Renewal routes published by NADRA',
      },
    ],
  },
  {
    id: 'passport',
    summary:
      'Machine readable passport renewals are handled by the Directorate General of Immigration & Passports on the online MRP portal.',
    steps: [
      'Check the expiry date on the passport bio page. Do not type the passport number into RenewMate.',
      'Start at the online MRP portal. Inland applicants can apply for renewal; create an account or sign in with an existing Pak-Identity login. Inland registration uses an SMS and email code.',
      'Prepare the photograph and supporting documents described on the portal, then pay the fee the portal shows. DGIP states a no-refund policy once an application is submitted, so read the current notices before paying.',
      'Inland passports are delivered to the passport office you select, not to a home address. Overseas delivery rules are different and are stated on the portal. After you receive the booklet, update the expiry date here.',
    ],
    links: [
      {
        label: 'Online MRP portal',
        href: 'https://onlinemrp.dgip.gov.pk/',
        note: 'Official passport e-services',
      },
    ],
  },
  {
    id: 'licence',
    summary:
      'Driving licences are provincial. Use the portal of the authority named on your card. The steps below point at the official Punjab, Sindh, and Khyber Pakhtunkhwa services.',
    steps: [
      'Note whether you hold a learner permit or a permanent licence, and which province issued it. Requirements and fees differ, and the official site shows the current fee before payment.',
      'Punjab applications go through DLIMS, which is part of the provincial Dastak one-window service. Sindh applications go through DLS Online on the Sindh Police domain. Khyber Pakhtunkhwa publishes driving-licence services on the Transport Department site, including appointments.',
      'Those portals ask for a photograph and CNIC images. Upload scans only on the government site. RenewMate never accepts document scans.',
      'Islamabad and Balochistan use their own traffic or transport departments. If your card was not issued by Punjab, Sindh, or Khyber Pakhtunkhwa, follow the authority printed on the licence.',
      'Save the new expiry date here after the renewed licence is issued.',
    ],
    links: [
      {
        label: 'Punjab DLIMS',
        href: 'https://dlims.punjab.gov.pk/',
        note: 'Official Punjab licensing portal',
      },
      {
        label: 'Sindh DLS Online',
        href: 'https://dlsonline.sindhpolice.gov.pk/',
        note: 'Official Sindh Police licensing portal',
      },
      {
        label: 'Khyber Pakhtunkhwa Transport',
        href: 'https://transport.kp.gov.pk/DL.html',
        note: 'Official driving licence services',
      },
      {
        label: 'KP licence appointments',
        href: 'https://transport.kp.gov.pk/dams/index.php',
        note: 'Official appointment booking',
      },
    ],
  },
  {
    id: 'vehicle',
    summary:
      'Vehicle registration and token tax sit with provincial Excise & Taxation departments. Track the due date from your book or e-registration record, not the registration number.',
    steps: [
      'Use the due date for registration renewal or token tax. Leave registration numbers, engine numbers, and chassis numbers out of this app.',
      'In Punjab, registration services are published by Excise, Taxation & Narcotics Control. The same department runs motor-vehicle services, including the e-registration card.',
      'In Sindh, the Government of Sindh lists Excise, Taxation & Narcotics Control for vehicle registration and related taxes. Online challans and verification are provided by that department.',
      'Other provinces and Islamabad Capital Territory have their own excise departments. Pay on the official portal for the province of registration, then update the next due date here.',
    ],
    links: [
      {
        label: 'Punjab Excise & Taxation',
        href: 'https://excise.punjab.gov.pk/',
        note: 'Official Punjab excise portal',
      },
      {
        label: 'Government of Sindh',
        href: 'https://www.sindh.gov.pk/',
        note: 'Lists Excise for vehicle registration',
      },
    ],
  },
  {
    id: 'insurance',
    summary:
      'An insurance policy renews with the licensed insurer named on the schedule. The Securities and Exchange Commission of Pakistan licenses insurers; it does not sell policies.',
    steps: [
      'Find the end date on the policy schedule. A motor policy that lapses can leave the vehicle uninsured, so set the reminder ahead of that date.',
      'Renew with the insurer that issued the policy, or another insurer you choose. Confirm the company appears on SECP’s list of insurance companies before you pay.',
      'Do not store the policy number, chassis number, or CNIC in RenewMate. A nickname such as “Family car cover” is enough.',
      'After the new schedule arrives, replace the expiry date here.',
    ],
    links: [
      {
        label: 'SECP',
        href: 'https://www.secp.gov.pk/',
        note: 'Insurance regulator',
      },
      {
        label: 'SECP list of insurance companies',
        href: 'https://www.secp.gov.pk/list-of-insurance-companies/',
        note: 'Licensed insurers',
      },
    ],
  },
  {
    id: 'student',
    summary:
      'Student identity cards are issued by the school, college, or university. There is no single federal renewal desk for campus cards.',
    steps: [
      'Use the expiry or session-end date printed on the card, or the date your registrar says the card must be renewed.',
      'Follow the student-affairs or registrar instructions for your own institution. Ask them which office reprints a lost or expired card.',
      'Higher-education degree attestation is a separate HEC service and is covered under Certificates. A student card is not attested by HEC.',
      'Keep roll numbers and CNIC numbers out of the nickname and notes.',
    ],
    links: [
      {
        label: 'Higher Education Commission',
        href: 'https://www.hec.gov.pk/',
        note: 'Official HEC site, for degrees rather than campus cards',
      },
    ],
  },
  {
    id: 'certificate',
    summary:
      'Boards issue matric and intermediate certificates, IBCC handles inter-board equivalence and secondary attestation, and HEC attests higher-education degrees.',
    steps: [
      'Decide which date you need: a professional certificate expiry, or the day you want to apply for a fresh copy or attestation. Either date can be the reminder.',
      'For a Federal Board certificate, start at FBISE. Provincial boards issue their own certificates; IBCC is the national body that coordinates the boards.',
      'For equivalence of O and A levels or foreign secondary qualifications, use IBCC. For bachelor’s degrees and above, use HEC rather than IBCC.',
      'Do not store roll numbers, registration numbers, or certificate serials here.',
    ],
    links: [
      {
        label: 'IBCC',
        href: 'https://ibcc.edu.pk/',
        note: 'Inter Boards Coordination Commission',
      },
      {
        label: 'FBISE',
        href: 'https://fbise.edu.pk/',
        note: 'Federal Board of Intermediate and Secondary Education',
      },
      {
        label: 'Higher Education Commission',
        href: 'https://www.hec.gov.pk/',
        note: 'Degree attestation for higher education',
      },
    ],
  },
]

export function getGuide(id) {
  return GUIDES.find((guide) => guide.id === id) || null
}
