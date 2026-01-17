import { useState, useEffect } from 'react';

// Simulated MongoDB "Model"
// In a real app, this would be defined in a Mongoose Schema on the backend.

export type User = {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: string; // ISO date string
};

const DB_KEY = 'mock_mongodb_users';

// Helper to generate a MongoDB-like ObjectId
const generateObjectId = () => {
  const timestamp = (new Date().getTime() / 1000 | 0).toString(16);
  return timestamp + 'xxxxxxxxxxxxxxxx'.replace(/[x]/g, () => (Math.random() * 16 | 0).toString(16)).toLowerCase();
};

// Initial Seed Data
const initialData: User[] = [
  { _id: generateObjectId(), name: "Alice Johnson", email: "alice@example.com", role: "admin", createdAt: new Date().toISOString() },
  { _id: generateObjectId(), name: "Bob Smith", email: "bob@example.com", role: "user", createdAt: new Date(Date.now() - 86400000).toISOString() },
];

// Simulated Backend Service
export const db = {
  async find(): Promise<User[]> {
    await delay(600); // Simulate network latency
    const data = localStorage.getItem(DB_KEY);
    if (!data) {
      localStorage.setItem(DB_KEY, JSON.stringify(initialData));
      return initialData;
    }
    return JSON.parse(data);
  },

  async create(user: Omit<User, '_id' | 'createdAt'>): Promise<User> {
    await delay(800);
    const newItem: User = {
      ...user,
      _id: generateObjectId(),
      createdAt: new Date().toISOString()
    };
    
    const current = JSON.parse(localStorage.getItem(DB_KEY) || '[]');
    const updated = [...current, newItem];
    localStorage.setItem(DB_KEY, JSON.stringify(updated));
    return newItem;
  },

  async update(id: string, updates: Partial<User>): Promise<User> {
    await delay(700);
    const current: User[] = JSON.parse(localStorage.getItem(DB_KEY) || '[]');
    const index = current.findIndex(u => u._id === id);
    
    if (index === -1) throw new Error("User not found");
    
    const updatedUser = { ...current[index], ...updates };
    current[index] = updatedUser;
    
    localStorage.setItem(DB_KEY, JSON.stringify(current));
    return updatedUser;
  },

  async delete(id: string): Promise<void> {
    await delay(600);
    const current: User[] = JSON.parse(localStorage.getItem(DB_KEY) || '[]');
    const updated = current.filter(u => u._id !== id);
    localStorage.setItem(DB_KEY, JSON.stringify(updated));
  }
};

// Helper utility to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
