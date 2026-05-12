import { Test, HealthPackage } from './types';

export const POPULAR_TESTS: Test[] = [
  {
    id: 't1',
    name: 'Complete Blood Count (CBC)',
    category: 'General',
    price: 299,
    originalPrice: 600,
    description: 'Measures different components of your blood, including red and white blood cells.',
    tat: '12 Hours',
    requirement: 'No fasting required'
  },
  {
    id: 't2',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Hormonal',
    price: 499,
    originalPrice: 1000,
    description: 'Evaluates thyroid gland function and helps diagnose thyroid disorders.',
    tat: '24 Hours',
    requirement: '10-12 hours fasting recommended'
  },
  {
    id: 't3',
    name: 'Diabetes Screen (HbA1c)',
    category: 'Diabetes',
    price: 399,
    originalPrice: 800,
    description: 'Measures your average blood sugar levels over the past 3 months.',
    tat: '24 Hours',
    requirement: 'No fasting required'
  },
  {
    id: 't4',
    name: 'Lipid Profile',
    category: 'Cardiac',
    price: 499,
    originalPrice: 900,
    description: 'Measures cholesterol and triglycerides to assess heart health.',
    tat: '24 Hours',
    requirement: '12 hours fasting mandatory'
  },
  {
    id: 't5',
    name: 'Vitamin D (25-OH)',
    category: 'Vitamins',
    price: 799,
    originalPrice: 1500,
    description: 'Checks for Vitamin D deficiency, essential for bone and immune health.',
    tat: '24 Hours',
    requirement: 'No fasting required'
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'p1',
    name: 'Essential Health Checkup',
    description: 'Basic screening for common health issues.',
    testsIncluded: ['CBC', 'Diabetes (FBS)', 'Cholesterol', 'Urine Routine'],
    price: 699,
    originalPrice: 1500,
    popular: true
  },
  {
    id: 'p2',
    name: 'Comprehensive Full Body',
    description: 'In-depth assessment of all major organs.',
    testsIncluded: ['Thyroid', 'Liver Function', 'Kidney Function', 'Vitamin D', 'Vitamin B12', 'Lipid Profile', 'CBC'],
    price: 1499,
    originalPrice: 4000
  },
  {
    id: 'p3',
    name: 'Women\'s Wellness Gold',
    description: 'Tailored specifically for women\'s health needs.',
    testsIncluded: ['Hormone Panel', 'Iron Studies', 'Calcium', 'Full Body Vitals'],
    price: 2499,
    originalPrice: 5000
  }
];

export const TIME_SLOTS = [
  '06:00 AM - 07:00 AM',
  '07:00 AM - 08:00 AM',
  '08:00 AM - 09:00 AM',
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM'
];
