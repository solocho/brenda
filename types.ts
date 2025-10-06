// FIX: Import `ReactNode` to resolve the "Cannot find namespace 'JSX'" error.
import type { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

export interface BlogPost {
  image: string;
  category: string;
  title:string;
  excerpt: string;
}

export interface TimelineEvent {
    year: string;
    title: string;
    description: string;
}

export interface Message {
  sender: 'user' | 'ai';
  text: string;
}