export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export interface Host {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  podcastName: string;
  niche: string;
  episodeCount: number;
  averageDownloads: number;
  preferredGuestType: string;
  bookingCalendarUrl: string;
  status: 'onboarding' | 'active' | 'suspended';
}

export interface Guest {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  name: string;
  email: string;
  bio: string;
  expertiseAreas: string[];
  talkingPoints: string[];
  pastAppearances: string[];
  speakingFee: 'paid' | 'free';
  mediaKitUrl: string; // Simplified from PDF upload
  status: 'onboarding' | 'active' | 'suspended';
}

export interface BookingSlot {
  id: string;
  createdAt: string;
  updatedAt: string;
  hostId: string;
  topicFocus: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  duration: '30 min' | '45 min' | '60 min';
  status: 'Open' | 'Matched' | 'Booked' | 'Cancelled';
  aiMatchedGuestIds: string[]; // IDs of guests AI suggested
  selectedGuestId?: string; // ID of guest host selected
}

export interface BookingRequest {
  id: string;
  createdAt: string;
  updatedAt: string;
  slotId: string;
  hostId: string;
  guestId: string;
  requestDate: string; // YYYY-MM-DD
  status: 'Pending' | 'Accepted' | 'Declined' | 'Cancelled';
  calendarInviteSent: boolean;
  preShowQuestionnaireSent: boolean;
}

export interface Review {
  id: string;
  createdAt: string;
  updatedAt: string;
  bookingRequestId: string;
  reviewerId: string; // User ID of who left the review
  revieweeId: string; // User ID of who was reviewed
  rating: number; // 1-5
  comment: string;
  reviewType: 'host' | 'guest';
}