
import { Category, CollegeData } from './types';

export const CATEGORIES: Category[] = [
  'Admissions',
  'Examinations',
  'Fee Structure',
  'Academics',
  'Facilities',
  'Scholarships',
  'Contact'
];

export const INITIAL_COLLEGE_DATA: Record<Category, CollegeData> = {
  'Admissions': {
    category: 'Admissions',
    content: 'Our admissions for the Fall 2024 semester are currently open. Eligibility requires a minimum GPA of 3.0. Application deadline is August 15th. We offer Undergraduate and Postgraduate courses in Engineering, Arts, and Sciences.',
    lastUpdated: new Date().toISOString()
  },
  'Examinations': {
    category: 'Examinations',
    content: 'The mid-term examination schedule for October 2024 has been posted on the student portal. Final exams are scheduled to start from December 1st. Students must maintain 75% attendance to be eligible for exams.',
    lastUpdated: new Date().toISOString()
  },
  'Fee Structure': {
    category: 'Fee Structure',
    content: 'Tuition fees for Engineering are $12,000 per year, Arts $8,000, and Sciences $10,000. Installment plans are available. Late fee payments attract a 2% surcharge after the 10th of every month.',
    lastUpdated: new Date().toISOString()
  },
  'Academics': {
    category: 'Academics',
    content: 'We follow a semester-based credit system. Our curriculum is updated annually to include industry-relevant skills. Academic advising is mandatory for all freshmen.',
    lastUpdated: new Date().toISOString()
  },
  'Facilities': {
    category: 'Facilities',
    content: 'Our campus features a 24/7 library, state-of-the-art computer labs, an indoor sports complex, and a modern cafeteria. High-speed Wi-Fi is available throughout the campus.',
    lastUpdated: new Date().toISOString()
  },
  'Scholarships': {
    category: 'Scholarships',
    content: 'Merit-based scholarships cover up to 50% of tuition. Need-based aid is also available. Special scholarships for athletes and students in STEM fields are awarded annually.',
    lastUpdated: new Date().toISOString()
  },
  'Contact': {
    category: 'Contact',
    content: 'General Office: 555-0199 (9 AM - 5 PM). Admissions Cell: admissions@college.edu. For emergencies, contact Campus Security at 555-9111.',
    lastUpdated: new Date().toISOString()
  }
};
