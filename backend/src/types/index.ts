// Shared TypeScript types for AjoFlow backend

export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: 'admin' | 'member';
  created_at: string;
}

export interface Group {
  id: number;
  name: string;
  description: string;
  amount: number;
  cycle: 'weekly' | 'monthly';
  admin_id: number;
  created_at: string;
}

export interface GroupMember {
  id: number;
  group_id: number;
  user_id: number;
  payout_position: number;
  created_at: string;
}

export interface Payment {
  id: number;
  group_id: number;
  user_id: number;
  amount: number;
  cycle_number: number;
  paid_at: string;
}

export interface JwtPayload {
  userId: number;
  email: string;
  role: 'admin' | 'member';
}
