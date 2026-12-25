export const CATEGORIES = [
  {
    id: 'cnic',
    label: 'CNIC',
    short: 'National identity card',
    issuerHint: 'NADRA',
  },
  {
    id: 'passport',
    label: 'Passport',
    short: 'Machine readable passport',
    issuerHint: 'Directorate General of Immigration & Passports',
  },
  {
    id: 'licence',
    label: 'Driving Licence',
    short: 'Learner or permanent licence',
    issuerHint: 'Provincial licensing authority',
  },
  {
    id: 'vehicle',
    label: 'Vehicle Registration',
    short: 'Registration and token tax',
    issuerHint: 'Excise & Taxation',
  },
  {
    id: 'insurance',
    label: 'Insurance',
    short: 'Motor or other policy',
    issuerHint: 'Licensed insurer',
  },
  {
    id: 'student',
    label: 'Student ID',
    short: 'Campus identity card',
    issuerHint: 'School, college, or university',
  },
  {
    id: 'certificate',
    label: 'Certificates',
    short: 'Boards, degrees, and attestation',
    issuerHint: 'Board, IBCC, or HEC',
  },
]

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id) || null
}
