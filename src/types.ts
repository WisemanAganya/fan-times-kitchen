export type UserRole = 'admin' | 'customer';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  ticketPrice: number;
  totalTickets: number;
  soldTickets: number;
  status: 'upcoming' | 'past' | 'cancelled';
  imageUrl?: string;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string;
  guests: number;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice?: number;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  purchaseDate: string;
  price: number;
  status: 'valid' | 'used' | 'refunded';
}

export interface Menu {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: number;
}

export interface Recipe {
  id: string;
  title: string;
  ingredients: string[];
  instructions: string;
  menuId?: string;
}

export interface Sale {
  id: string;
  amount: number;
  type: 'ticket' | 'booking' | 'other';
  referenceId: string;
  date: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  imageUrl?: string;
}
