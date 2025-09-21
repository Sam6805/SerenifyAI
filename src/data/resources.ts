import { Resource, EmergencyContact } from '../types';

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Managing Study Stress - Tips for Students',
    description: 'Practical strategies to handle academic pressure and exam anxiety',
    url: 'https://www.nhs.uk/mental-health/children-and-young-adults/help-for-teenagers-young-adults-and-students/student-stress-self-help-tips/',
    type: 'article',
    language: 'english',
    tags: ['stress', 'studies', 'exams']
  },
  {
    id: '2',
    title: 'परिवार के दबाव से कैसे निपटें',
    description: 'Family expectations aur social pressure ko handle karne ke practical tips',
    url: 'https://www.verywellmind.com/how-to-navigate-difficult-relationships-with-family-5120173',
    type: 'article',
    language: 'hinglish',
    tags: ['family', 'pressure', 'relationships']
  },
  {
    id: '3',
    title: 'Mindfulness for Beginners',
    description: 'Step-by-step introduction to mindfulness practices for young adults',
    url: 'https://www.mindful.org/how-to-meditate/',
    type: 'video',
    language: 'english',
    tags: ['mindfulness', 'meditation', 'wellbeing']
  },
  {
    id: '4',
    title: 'Career Confusion? यहाँ है Solution!',
    description: 'Career decisions mein anxiety aur confusion ko handle karne ke liye expert tips',
    url: 'https://www.ncs.gov.in/',
    type: 'article',
    language: 'hinglish',
    tags: ['career', 'confusion', 'guidance']
  },
  {
    id: '5',
    title: 'Building Self-Confidence',
    description: 'Techniques to boost confidence and overcome self-doubt',
    url: 'https://www.skillsyouneed.com/ps/confidence.html',
    type: 'article',
    language: 'english',
    tags: ['confidence', 'self-esteem', 'growth']
  },
  {
    id: '6',
    title: 'Understanding Depression',
    description: 'Learn symptoms, causes, and coping strategies for depression',
    url: 'https://www.who.int/news-room/fact-sheets/detail/depression',
    type: 'article',
    language: 'english',
    tags: ['depression', 'mental health', 'awareness']
  },
  {
    id: '7',
    title: 'Anxiety Management Toolkit',
    description: 'Practical exercises to manage daily anxiety and overthinking',
    url: 'https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad',
    type: 'article',
    language: 'english',
    tags: ['anxiety', 'overthinking', 'coping']
  }
];

export const emergencyContacts: EmergencyContact[] = [
  {
    name: 'AASRA',
    number: '+91-9820466726',
    description: 'Suicide prevention & crisis support helpline',
    available: '24/7'
  },
  {
    name: 'Vandrevala Foundation Helpline',
    number: '1860-2662-345',
    description: 'Mental health & emotional crisis helpline (India)',
    available: '24/7'
  },
  {
    name: 'Sneha (SNEHA) Helpline',
    number: '044-24640050',
    description: 'Emotional & suicide prevention support (Mumbai / Tamil Nadu area)',
    available: 'hours vary (check org page)'
  },
  {
    name: 'iCall (TISS)',
    number: '022-25521111 / 9152987821',
    description: 'Telephone & email counseling; professional psychosocial support',
    available: 'Mon–Sat (check org page for times)'
  },
  {
    name: 'Fortis Stress Helpline',
    number: '+91-8376804102',
    description: 'Stress & exam-related counselling (Fortis national helpline)',
    available: '24/7 (multilingual)'
  }
];

export const avatars = [
  '🌸', '🦋', '🌟', '🌙', '🌺', '🍀', '🐦', '🌊', '🎨', '📚',
  '🎵', '⭐', '🌻', '🎭', '🦄', '🌈', '🍃', '🧘', '💡', '💫'
];
