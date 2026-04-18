export type UserRole = "farmer" | "buyer" | "logistics";

export type UserDoc = {
  userId: string;
  email: string | null;
  role: UserRole;
  name?: string;
  address?: string;
  avatarUrl?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

export type ListingDoc = {
  userId: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  createdAt?: unknown;
};

export type RequestDoc = {
  userId: string;
  product: string;
  quantity: number;
  location: string;
  createdAt?: unknown;
};

export type MessageDoc = {
  userId: string;
  toUserId: string;
  text: string;
  createdAt?: unknown;
};

