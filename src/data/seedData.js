export const HELP_CATEGORIES = [
  'Groceries & Errands',
  'Home Repair',
  'Medical & Pharmacy',
  'Tech Support',
  'Tutoring & Education',
  'Pet Care',
  'Transportation',
  'Elder Care',
  'Other'
];

export const PRIORITY_LEVELS = ['Low', 'Medium', 'High', 'Urgent'];

export const REQUEST_STATUSES = ['Pending', 'Accepted', 'In Progress', 'Completed'];

export const INITIAL_USERS = [
  {
    id: 'usr-1',
    name: 'Maya Lin',
    email: 'maya@helpria.local',
    password: 'password123',
    role: 'member',
    location: 'Oakwood District',
    phone: '+1 (555) 234-8910',
    bio: 'Retired nurse happy to help neighbors with errands, check-ins, and pharmacy pickups.',
    skills: ['Medical & Pharmacy', 'Elder Care', 'Groceries & Errands'],
    status: 'active',
    joinedAt: '2026-09-12T09:00:00Z'
  },
  {
    id: 'usr-2',
    name: 'Daniel Brooks',
    email: 'daniel@helpria.local',
    password: 'password123',
    role: 'member',
    location: 'Riverside North',
    phone: '+1 (555) 391-4421',
    bio: 'Handyman and weekend cyclist. Always glad to lend tools or help with quick home fixes.',
    skills: ['Home Repair', 'Transportation', 'Tech Support'],
    status: 'active',
    joinedAt: '2026-10-03T14:30:00Z'
  },
  {
    id: 'usr-3',
    name: 'Priya Nair',
    email: 'admin@helpria.local',
    password: 'admin123',
    role: 'admin',
    location: 'Central Square',
    phone: '+1 (555) 800-1122',
    bio: 'Community coordinator & Helpria platform administrator.',
    skills: ['Tutoring & Education', 'Tech Support', 'Transportation'],
    status: 'active',
    joinedAt: '2026-08-01T08:00:00Z'
  },
  {
    id: 'usr-4',
    name: 'Elena Gomez',
    email: 'elena@helpria.local',
    password: 'password123',
    role: 'member',
    location: 'Maple Heights',
    phone: '+1 (555) 612-7745',
    bio: 'High school math teacher and dog lover.',
    skills: ['Tutoring & Education', 'Pet Care'],
    status: 'active',
    joinedAt: '2026-11-15T11:20:00Z'
  }
];

export const INITIAL_REQUESTS = [
  {
    id: 'req-101',
    title: 'Urgent Pharmacy Pickup Before 6 PM',
    description:
      'Recovering from knee surgery and unable to drive. Need someone to pick up a prescription from Oakwood Pharmacy and drop it off at my front porch.',
    category: 'Medical & Pharmacy',
    location: 'Oakwood District',
    priority: 'Urgent',
    requiredDate: '2026-12-22',
    contactInfo: 'Maya Lin · +1 (555) 234-8910',
    status: 'Pending',
    requesterId: 'usr-1',
    requesterName: 'Maya Lin',
    acceptedVolunteerId: null,
    acceptedVolunteerName: null,
    createdAt: '2026-12-22T07:45:00Z',
    offers: [
      {
        id: 'off-201',
        volunteerId: 'usr-2',
        volunteerName: 'Daniel Brooks',
        volunteerLocation: 'Riverside North',
        volunteerSkills: ['Home Repair', 'Transportation'],
        message: 'I am passing Oakwood Pharmacy around 3:30 PM today and can pick this up for you!',
        availability: 'Today, 3:00 PM – 4:30 PM',
        status: 'Pending',
        createdAt: '2026-12-22T08:15:00Z'
      }
    ],
    history: [
      {
        id: 'hist-1',
        action: 'Request Created',
        detail: 'Maya Lin posted this Urgent request.',
        actorName: 'Maya Lin',
        timestamp: '2026-12-22T07:45:00Z'
      },
      {
        id: 'hist-2',
        action: 'Volunteer Offer Received',
        detail: 'Daniel Brooks offered to help.',
        actorName: 'Daniel Brooks',
        timestamp: '2026-12-22T08:15:00Z'
      }
    ],
    reports: []
  },
  {
    id: 'req-102',
    title: 'Fix Leaking Kitchen Sink Trap',
    description:
      'The PVC pipe under my kitchen sink has a slow drip. I already bought a replacement washer kit, just need someone experienced with basic plumbing.',
    category: 'Home Repair',
    location: 'Maple Heights',
    priority: 'High',
    requiredDate: '2026-12-23',
    contactInfo: 'Elena Gomez · +1 (555) 612-7745',
    status: 'Accepted',
    requesterId: 'usr-4',
    requesterName: 'Elena Gomez',
    acceptedVolunteerId: 'usr-2',
    acceptedVolunteerName: 'Daniel Brooks',
    createdAt: '2026-12-21T15:10:00Z',
    offers: [
      {
        id: 'off-202',
        volunteerId: 'usr-2',
        volunteerName: 'Daniel Brooks',
        volunteerLocation: 'Riverside North',
        volunteerSkills: ['Home Repair', 'Transportation'],
        message: 'Happy to stop by tomorrow morning with my wrench set.',
        availability: 'Tomorrow, 9:30 AM',
        status: 'Accepted',
        createdAt: '2026-12-21T16:00:00Z'
      }
    ],
    history: [
      {
        id: 'hist-3',
        action: 'Request Created',
        detail: 'Elena Gomez posted this High priority request.',
        actorName: 'Elena Gomez',
        timestamp: '2026-12-21T15:10:00Z'
      },
      {
        id: 'hist-4',
        action: 'Volunteer Offer Received',
        detail: 'Daniel Brooks offered to help.',
        actorName: 'Daniel Brooks',
        timestamp: '2026-12-21T16:00:00Z'
      },
      {
        id: 'hist-5',
        action: 'Offer Accepted',
        detail: 'Elena Gomez accepted Daniel Brooks’s offer.',
        actorName: 'Elena Gomez',
        timestamp: '2026-12-21T17:20:00Z'
      }
    ],
    reports: []
  },
  {
    id: 'req-103',
    title: 'Weekly Grocery Run for Senior Neighbor',
    description:
      'Looking for a volunteer to pick up fresh produce, milk, and bread from Central Market. List is short and prepaid.',
    category: 'Groceries & Errands',
    location: 'Central Square',
    priority: 'Medium',
    requiredDate: '2026-12-24',
    contactInfo: 'Maya Lin · +1 (555) 234-8910',
    status: 'In Progress',
    requesterId: 'usr-1',
    requesterName: 'Maya Lin',
    acceptedVolunteerId: 'usr-4',
    acceptedVolunteerName: 'Elena Gomez',
    createdAt: '2026-12-20T10:00:00Z',
    offers: [
      {
        id: 'off-203',
        volunteerId: 'usr-4',
        volunteerName: 'Elena Gomez',
        volunteerLocation: 'Maple Heights',
        volunteerSkills: ['Tutoring & Education', 'Pet Care'],
        message: 'I shop at Central Market every afternoon and can deliver right after school.',
        availability: 'Afternoons after 4:00 PM',
        status: 'Accepted',
        createdAt: '2026-12-20T11:30:00Z'
      }
    ],
    history: [
      {
        id: 'hist-6',
        action: 'Request Created',
        detail: 'Maya Lin posted this Medium priority request.',
        actorName: 'Maya Lin',
        timestamp: '2026-12-20T10:00:00Z'
      },
      {
        id: 'hist-7',
        action: 'Offer Accepted',
        detail: 'Maya Lin accepted Elena Gomez’s offer.',
        actorName: 'Maya Lin',
        timestamp: '2026-12-20T12:15:00Z'
      },
      {
        id: 'hist-8',
        action: 'Status Updated to In Progress',
        detail: 'Elena Gomez started shopping at Central Market.',
        actorName: 'Elena Gomez',
        timestamp: '2026-12-22T09:05:00Z'
      }
    ],
    reports: []
  },
  {
    id: 'req-104',
    title: 'Set Up Wi-Fi Printer & Tablet Backup',
    description:
      'Need 30 minutes of tech help connecting a wireless printer and backing up family photos to cloud storage.',
    category: 'Tech Support',
    location: 'Riverside North',
    priority: 'Low',
    requiredDate: '2026-12-20',
    contactInfo: 'Daniel Brooks · +1 (555) 391-4421',
    status: 'Completed',
    requesterId: 'usr-2',
    requesterName: 'Daniel Brooks',
    acceptedVolunteerId: 'usr-3',
    acceptedVolunteerName: 'Priya Nair',
    createdAt: '2026-12-18T14:00:00Z',
    offers: [
      {
        id: 'off-204',
        volunteerId: 'usr-3',
        volunteerName: 'Priya Nair',
        volunteerLocation: 'Central Square',
        volunteerSkills: ['Tech Support', 'Tutoring & Education'],
        message: 'I can help set this up cleanly in 20 minutes.',
        availability: 'Weekends',
        status: 'Accepted',
        createdAt: '2026-12-18T15:00:00Z'
      }
    ],
    history: [
      {
        id: 'hist-9',
        action: 'Request Created',
        detail: 'Daniel Brooks posted this Low priority request.',
        actorName: 'Daniel Brooks',
        timestamp: '2026-12-18T14:00:00Z'
      },
      {
        id: 'hist-10',
        action: 'Status Updated to Completed',
        detail: 'Printer connected and photo backup verified.',
        actorName: 'Daniel Brooks',
        timestamp: '2026-12-20T16:40:00Z'
      }
    ],
    reports: []
  },
  {
    id: 'req-105',
    title: 'Dog Walking for 2 Days While Travelling',
    description:
      'Need a friendly neighbor to walk my golden retriever Max once in the morning and once in the evening.',
    category: 'Pet Care',
    location: 'Oakwood District',
    priority: 'Medium',
    requiredDate: '2026-12-25',
    contactInfo: 'Elena Gomez · +1 (555) 612-7745',
    status: 'Pending',
    requesterId: 'usr-4',
    requesterName: 'Elena Gomez',
    acceptedVolunteerId: null,
    acceptedVolunteerName: null,
    createdAt: '2026-12-21T19:00:00Z',
    offers: [],
    history: [
      {
        id: 'hist-11',
        action: 'Request Created',
        detail: 'Elena Gomez posted this Medium priority request.',
        actorName: 'Elena Gomez',
        timestamp: '2026-12-21T19:00:00Z'
      }
    ],
    reports: [
      {
        id: 'rep-1',
        reporterId: 'usr-2',
        reporterName: 'Daniel Brooks',
        reason: 'Duplicate listing test — please verify dates.',
        createdAt: '2026-12-22T06:30:00Z'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'usr-1',
    title: 'New Volunteer Offer',
    message: 'Daniel Brooks offered to help with "Urgent Pharmacy Pickup Before 6 PM".',
    requestId: 'req-101',
    read: false,
    createdAt: '2026-12-22T08:15:00Z'
  },
  {
    id: 'notif-2',
    userId: 'usr-1',
    title: 'Request In Progress',
    message: 'Elena Gomez marked "Weekly Grocery Run for Senior Neighbor" as In Progress.',
    requestId: 'req-103',
    read: false,
    createdAt: '2026-12-22T09:05:00Z'
  },
  {
    id: 'notif-3',
    userId: 'usr-2',
    title: 'Offer Accepted!',
    message: 'Elena Gomez accepted your offer for "Fix Leaking Kitchen Sink Trap".',
    requestId: 'req-102',
    read: false,
    createdAt: '2026-12-21T17:20:00Z'
  },
  {
    id: 'notif-4',
    userId: 'usr-3',
    title: 'Flagged Request Needs Review',
    message: 'A community member reported "Dog Walking for 2 Days While Travelling".',
    requestId: 'req-105',
    read: false,
    createdAt: '2026-12-22T06:30:00Z'
  }
];
