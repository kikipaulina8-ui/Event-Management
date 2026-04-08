export interface EventData {
  id: number;
  name: string;
  description: string;
  date: string | Date;
  location: string;
  image: string | null;
  eventType: 'CONFERENCE' | 'WORKSHOP' | 'MEETUP' | 'CONCERT' | 'FESTIVAL' | 'OTHER';
  eventPaid: boolean;
  eventPrice: number | string;
  capacity?: number;
  rating?: number;
}

export interface Transaction {
  id: number;
  customerName: string;
  eventName: string;
  amount: number;
  status: 'Waiting' | 'Done' | 'Rejected';
}

export interface Attendee {
  id: number;
  name: string;
  event: string;
  tickets: number;
}
