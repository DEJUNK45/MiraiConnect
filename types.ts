import { ReactNode } from 'react';

export interface LKPProgram {
  title: string;
  duration: string;
  levelTarget: string;
  quota: number;
  totalCost: string;
  features: string[];
}

export interface LKP {
  id: number;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  verifiedLevel: 'Elite' | 'Verified' | 'Registered';
  specialty: string[];
  successRate: string;
  cost: string;
  description: string;
  // New detailed fields
  images: string[];
  facilities: string[];
  programs: LKPProgram[];
}

export interface JobOption {
  id: string;
  label: string;
  iconName: 'Heart' | 'Hammer' | 'Laptop' | 'Sprout';
  desc: string;
}

export interface Lesson {
  id: number;
  title: string;
  level: string;
  type: string;
  category: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}