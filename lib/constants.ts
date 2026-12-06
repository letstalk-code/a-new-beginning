export const SITE_NAME = 'A New Beginning Sober Living'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://anewbeginningsoberliving.com'
export const PHONE_NUMBER = '(727) 202-7307'
export const PHONE_LINK = 'tel:+17272027307'
export const TEXT_LINK = 'sms:+17272027307'
export const EMAIL = 'info@anewbeginningsoberliving.com'
export const EMAIL_LINK = 'mailto:info@anewbeginningsoberliving.com'

export const NAV_LINKS = [
  { label: 'For Referrers', href: '/for-referrers' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Our Homes', href: '/our-homes' },
  { label: 'Locations', href: '/locations' },
  { label: 'Contact', href: '/contact' },
]

// Program-wide facts shown as tags on every location card (owner knowledge base)
export const PROGRAM_TAGS = ['Same-Day Placement', 'MAT-Friendly', '6-Month Program']

export const LOCATIONS = [
  {
    name: 'Tampa',
    slug: 'tampa',
    image: '/home-tampa.jpg',
    description: 'Our flagship location in the heart of Tampa, offering structured sober living in a supportive community environment.',
    address: 'Tampa, FL (call for address)',
    features: ['Private and shared rooms', 'Near public transit', 'Daily meetings on-site or nearby'],
  },
  {
    name: 'St. Petersburg',
    slug: 'st-petersburg',
    image: '/home-st-petersburg.jpg',
    description: 'A peaceful setting in St. Petersburg with access to meetings, recovery community, and outdoor activities.',
    address: '1651 29th Ave N, St. Petersburg, FL 33713',
    features: ['Established home since 2015', 'Community spaces', 'Meeting access'],
  },
  {
    name: 'New Port Richey',
    slug: 'new-port-richey',
    image: '/home-new-port-richey.jpg',
    description: 'A quiet, residential setting ideal for building a strong foundation in early recovery.',
    address: 'New Port Richey, FL (call for address)',
    features: ['Quiet neighborhood', 'Large common areas', 'Structured environment'],
  },
]

export const HERO_CONTENT = {
  headline: 'Safe, Structured Sober Living in Tampa Bay',
  subheadline: 'Supportive recovery housing for men and women ready to build a new life. Same-day placement available for qualified referrals.',
  ctaPrimary: 'Refer a Client Now',
  ctaSecondary: 'Call Us Today',
  trustChips: [
    'Established 2015',
    'Men & Women',
    'Same-Day Placement',
    '24/7 Support',
  ],
}

export const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Submit Referral',
    description: 'Complete our quick referral form or call us directly. We respond within 1 hour during business hours.',
  },
  {
    number: 2,
    title: 'Quick Assessment',
    description: 'We review the client\'s needs and recovery goals and confirm bed availability. We\'re a private-pay program, and our admissions team walks through payment options on the call.',
  },
  {
    number: 3,
    title: 'Same-Day Move-In',
    description: 'Once approved, residents can move in the same day if they can arrive by 8:00 PM. No transportation? We can pick up from detox, the airport, or jail.',
  },
]

export const WHAT_WE_OFFER = [
  {
    title: 'Structured Environment',
    image: '/home-living-room.jpg',
    icon: 'calendar',
    description: 'Daily schedules, house meetings, and accountability measures that support lasting recovery.',
  },
  {
    title: 'Recovery Support',
    image: '/home-kitchen.jpg',
    icon: 'users',
    description: 'Daily meetings, connection to local AA/NA, and referrals to trusted IOP/PHP partners when residents need clinical care.',
  },
  {
    title: 'Life Skills Development',
    image: '/home-bedroom.jpg',
    icon: 'briefcase',
    description: 'Employment assistance, financial literacy workshops, and independent living preparation.',
  },
  {
    title: 'Safe Community',
    image: '/home-tampa.jpg',
    icon: 'shield',
    description: 'Drug-free living with regular testing, house managers on-site, and 24/7 support available.',
  },
]

export const WHO_WE_HELP = [
  {
    title: 'Treatment Centers',
    description: 'Seamless step-down placement for clients completing residential treatment.',
    points: [
      'Same-day placement when the client can arrive by 8 PM',
      'Transportation from detox provided if needed',
      'MAT-friendly: Suboxone and Naltrexone accepted',
    ],
  },
  {
    title: 'Hospitals & ERs',
    description: 'Safe discharge options for patients needing recovery housing.',
    points: [
      'Same-day placement when the patient can arrive by 8 PM',
      'We can pick up patients who have no ride',
      'Our phone line is answered 24/7',
    ],
  },
  {
    title: 'Case Managers',
    description: 'Reliable housing partner for your clients in recovery.',
    points: [
      'Response within 1 hour during business hours',
      'Private pay; utilities and drug testing included',
      'Direct line to our admissions team, answered 24/7',
    ],
  },
  {
    title: 'Families',
    description: 'Peace of mind knowing your loved one is in a supportive environment.',
    points: [
      'Drug-free homes with regular testing',
      'Daily structure, house meetings, and accountability',
      'Call anytime to talk through next steps',
    ],
  },
]

export const HOME_EXPECTATIONS = [
  {
    title: 'Daily Structure',
    description: 'Wake-up times, chores, curfews, and accountability that builds healthy habits.',
  },
  {
    title: 'Daily Meeting Attendance',
    description: 'Residents attend a recovery meeting every day to stay connected and accountable.',
  },
  {
    title: 'Curfew',
    description: 'Curfew is 10:00 PM Sunday through Thursday and midnight on Friday and Saturday.',
  },
  {
    title: 'Drug Testing',
    description: 'Random drug testing twice per week, included at no extra cost.',
  },
  {
    title: 'House Participation',
    description: 'Shared responsibilities and respect for housemates build the kind of community that supports recovery.',
  },
  {
    title: 'Respect & Accountability',
    description: 'Treat others with respect and take responsibility for your recovery.',
  },
]

export const TESTIMONIALS = [
  {
    quote: 'A New Beginning gave me the structure I needed to stay sober. The staff genuinely cares about every resident\'s success.',
    author: 'Michael T.',
    role: 'Former Resident',
  },
  {
    quote: 'As a case manager, I trust A New Beginning with my most challenging clients. Their communication is excellent and placement is always smooth.',
    author: 'Sarah K.',
    role: 'Case Manager, Tampa General',
  },
  {
    quote: 'The transition from treatment to sober living was seamless. I finally feel like I have a real chance at recovery.',
    author: 'Jennifer M.',
    role: 'Current Resident',
  },
  {
    quote: 'Professional, responsive, and truly committed to helping people recover. Our go-to referral partner.',
    author: 'Dr. Robert Chen',
    role: 'Treatment Center Director',
  },
]

export const FAQS = [
  {
    question: 'What does it cost?',
    answer: 'Our admissions team handles pricing directly on the phone so they can match it to your situation. There\'s no move-in fee, and utilities and drug testing are included. Call (727) 202-7307 to talk it through.',
  },
  {
    question: 'Do you accept insurance?',
    answer: 'We\'re a private-pay sober living program. We don\'t bill insurance directly. Our admissions team will walk through payment options when you call.',
  },
  {
    question: 'What is the minimum stay requirement?',
    answer: 'We ask for a six-month commitment. Research and our own experience both show that longer stays in sober living produce much better recovery outcomes. After six months, residents can stay as long as they\'d like.',
  },
  {
    question: 'Are your homes co-ed?',
    answer: 'No. We have separate homes for men and women so each environment stays safe and focused on recovery.',
  },
  {
    question: 'Do you accept residents on MAT (Suboxone or Naltrexone)?',
    answer: 'Yes. We accept residents on Suboxone or Naltrexone. All medications are kept locked and staff assists with administration. We don\'t accept other opioids.',
  },
  {
    question: 'Can you take same-day admissions?',
    answer: 'Yes. Same-day placement is available as long as the resident can arrive by 8:00 PM. If transportation is an issue, we can pick up from detox, the airport, or jail.',
  },
  {
    question: 'What happens if someone relapses?',
    answer: 'We have a compassionate but firm policy. Residents who relapse are connected with detox and treatment resources. Re-admission is possible after completing appropriate treatment.',
  },
  {
    question: 'Can residents have visitors?',
    answer: 'Yes, during designated visiting hours. All visitors must be approved and sober. Overnight guests are not permitted.',
  },
]

export const REFERRER_TYPES = [
  { value: 'treatment_center', label: 'Treatment Center', icon: 'building' },
  { value: 'hospital', label: 'Hospital / ER', icon: 'hospital' },
  { value: 'case_manager', label: 'Case Manager', icon: 'briefcase' },
  { value: 'therapist', label: 'Therapist / Counselor', icon: 'message' },
  { value: 'family', label: 'Family Member', icon: 'heart' },
  { value: 'self', label: 'Self-Referral', icon: 'user' },
  { value: 'other', label: 'Other', icon: 'more' },
]

export const TIMEFRAMES = [
  { value: 'immediate', label: 'Same day (arrive by 8 PM)' },
  { value: 'within_week', label: 'Upcoming discharge (this week)' },
  { value: 'within_month', label: 'Within 1 month' },
  { value: 'planning', label: 'Just planning ahead' },
]

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'For Referrers', href: '/for-referrers' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Our Homes', href: '/our-homes' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  locations: [
    { label: 'Tampa', href: '/locations/tampa' },
    { label: 'St. Petersburg', href: '/locations/st-petersburg' },
    { label: 'New Port Richey', href: '/locations/new-port-richey' },
  ],
}

export const SEO_KEYWORDS = [
  'sober living Tampa',
  'recovery housing St Petersburg',
  'halfway house New Port Richey',
  'addiction recovery Tampa Bay',
  'structured sober living Florida',
  'men\'s sober living Tampa',
  'women\'s sober living Tampa',
  'private pay sober living Florida',
  'MAT friendly sober living',
  'same day sober living admission',
]
