export interface EventData {
  id: number;
  title: string;
  date: { month: string; day: string };
  category: string;
  price: string;
  image: string;
  location: string;
  description?: string;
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
