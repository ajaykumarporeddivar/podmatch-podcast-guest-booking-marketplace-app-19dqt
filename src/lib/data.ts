import { Host, Guest, BookingSlot, BookingRequest, Review } from '@/lib/types';

export const podcastHosts: Host[] = [
  {
    id: "host_1",
    createdAt: "2023-01-15T10:00:00Z",
    updatedAt: "2023-11-01T14:30:00Z",
    userId: "user_101",
    podcastName: "The Tech Explorer",
    niche: "Technology",
    episodeCount: 100,
    averageDownloads: 10000,
    preferredGuestType: "Expert",
    bookingCalendarUrl: "https://calendly.com/techexplorer",
    status: 'active',
  },
  {
    id: "host_2",
    createdAt: "2023-02-20T11:00:00Z",
    updatedAt: "2023-10-25T16:00:00Z",
    userId: "user_102",
    podcastName: "Mindful Moments",
    niche: "Wellness",
    episodeCount: 50,
    averageDownloads: 5000,
    preferredGuestType: "Author",
    bookingCalendarUrl: "https://cal.com/mindfulmoments",
    status: 'active',
  },
  {
    id: "host_3",
    createdAt: "2023-03-01T09:00:00Z",
    updatedAt: "2023-09-15T11:00:00Z",
    userId: "user_103",
    podcastName: "Creative Corner",
    niche: "Art & Design",
    episodeCount: 75,
    averageDownloads: 7500,
    preferredGuestType: "Artist",
    bookingCalendarUrl: "https://youcanbook.me/creativecorner",
    status: 'onboarding',
  }
];

export const guests: Guest[] = [
  {
    id: "guest_1",
    createdAt: "2023-01-20T12:00:00Z",
    updatedAt: "2023-11-05T09:00:00Z",
    userId: "user_201",
    name: "Alice Johnson",
    email: "alice@example.com",
    bio: "Alice Johnson is a seasoned tech expert with a focus on AI and machine learning.",
    expertiseAreas: ["Artificial Intelligence", "Machine Learning", "Data Science"],
    talkingPoints: ["Future of AI", "Ethical AI", "AI in Business"],
    pastAppearances: ["The AI Podcast", "Data Driven Show"],
    speakingFee: "paid",
    mediaKitUrl: "https://example.com/alice-media-kit.pdf",
    status: 'active',
  },
  {
    id: "guest_2",
    createdAt: "2023-02-25T14:00:00Z",
    updatedAt: "2023-10-30T10:30:00Z",
    userId: "user_202",
    name: "Bob Smith",
    email: "bob@example.com",
    bio: "Bob Smith is a motivational speaker and author focusing on mindfulness.",
    expertiseAreas: ["Mindfulness", "Personal Development", "Stress Management"],
    talkingPoints: ["Daily Mindfulness Practices", "Overcoming Anxiety", "Achieving Goals"],
    pastAppearances: ["Wellness Warriors", "The Mindful Path"],
    speakingFee: "free",
    mediaKitUrl: "https://example.com/bob-media-kit.pdf",
    status: 'active',
  },
  {
    id: "guest_3",
    createdAt: "2023-03-10T16:00:00Z",
    updatedAt: "2023-09-20T13:00:00Z",
    userId: "user_203",
    name: "Charlie Brown",
    email: "charlie@example.com",
    bio: "Charlie Brown is an acclaimed artist specializing in digital illustrations.",
    expertiseAreas: ["Digital Art", "Illustration", "Creative Process"],
    talkingPoints: ["NFTs and Art", "The Creative Journey", "Artistic Inspiration"],
    pastAppearances: ["Art Talk Today", "Design Dialogue"],
    speakingFee: "paid",
    mediaKitUrl: "https://example.com/charlie-media-kit.pdf",
    status: 'onboarding',
  }
];

export const mockBookingSlots: BookingSlot[] = [
  {
    id: "slot_001",
    createdAt: "2023-11-10T09:00:00Z",
    updatedAt: "2023-11-10T09:00:00Z",
    hostId: "host_1",
    topicFocus: "The Future of AI in Business",
    date: "2023-12-01",
    time: "10:00",
    duration: "60 min",
    status: "Open",
    aiMatchedGuestIds: ["guest_1", "guest_2"],
    selectedGuestId: undefined,
  },
  {
    id: "slot_002",
    createdAt: "2023-11-11T14:00:00Z",
    updatedAt: "2023-11-11T14:00:00Z",
    hostId: "host_2",
    topicFocus: "Mindfulness for Modern Living",
    date: "2023-12-05",
    time: "14:30",
    duration: "45 min",
    status: "Matched",
    aiMatchedGuestIds: ["guest_2"],
    selectedGuestId: "guest_2",
  },
  {
    id: "slot_003",
    createdAt: "2023-11-12T11:00:00Z",
    updatedAt: "2023-11-12T11:00:00Z",
    hostId: "host_1",
    topicFocus: "Ethical Considerations in Large Language Models",
    date: "2023-12-08",
    time: "11:00",
    duration: "30 min",
    status: "Open",
    aiMatchedGuestIds: ["guest_1"],
    selectedGuestId: undefined,
  },
];

export const bookings: BookingRequest[] = [
  {
    id: "req_001",
    createdAt: "2023-11-15T08:00:00Z",
    updatedAt: "2023-11-15T08:00:00Z",
    slotId: "slot_002",
    hostId: "host_2",
    guestId: "guest_2",
    requestDate: "2023-11-15",
    status: "Accepted",
    calendarInviteSent: true,
    preShowQuestionnaireSent: true,
  }
];

export const reviews: Review[] = [];

export const metrics = [
  { id: 'pipeline', label: 'Pipeline Value', value: '$486K', change: '+18.4%', trend: 'up', detail: 'Expansion-ready value this quarter' },
  { id: 'cycle', label: 'Cycle Time', value: '2.1d', change: '-31%', trend: 'down', detail: 'Median time from intake to decision' },
]

export const records = [
  { id: 'rec_001', name: 'Primary workflow intake', customer: 'Current workspace', status: 'queued', owner: 'Operations', value: 82000, priority: 'high', confidence: 96, cycleTime: '1.8d', nextStep: 'Prepare owner-ready output', notes: 'Generated contract fallback preserved deploy compatibility.', createdAt: '2026-05-01' },
  { id: 'rec_002', name: 'Risk review queue', customer: 'Current workspace', status: 'in_review', owner: 'Revenue', value: 64000, priority: 'medium', confidence: 88, cycleTime: '2.4d', nextStep: 'Resolve missing evidence', notes: 'Canonical record shape supports dashboard and feature screens.', createdAt: '2026-05-03' },
  { id: 'rec_003', name: 'Client-ready package', customer: 'Current workspace', status: 'approved', owner: 'Success', value: 41000, priority: 'medium', confidence: 91, cycleTime: '2.0d', nextStep: 'Export report', notes: 'Workflow output is ready for buyer review.', createdAt: '2026-05-04' },
]

export const activity = [
  { id: 'evt_1', title: 'Workflow intake normalized', actor: 'NEXUS OS', timestamp: '2026-05-23T10:30:00Z', status: 'queued' },
  { id: 'evt_2', title: 'Deploy contract checked', actor: 'BUILD gate', timestamp: '2026-05-23T10:45:00Z', status: 'approved' },
]