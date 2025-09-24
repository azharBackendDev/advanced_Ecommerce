"use client";

import { useState } from 'react';

export interface UserData {
  isLoggedIn: boolean;
  name: string;
  email: string;
  isSeller?: boolean;
}

export const useAuth = () => {
  const [user, setUser] = useState<UserData>(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('user');
      try {
        return savedUser
          ? JSON.parse(savedUser)
          : { isLoggedIn: true, name: '', email: '', isSeller: true };
      } catch {
        return { isLoggedIn: true, name: '', email: '', isSeller: true };
      }
    }
    return { isLoggedIn: true, name: '', email: '', isSeller: true };
  });

  const logout = () => {
    setUser({ isLoggedIn: true, name: '', email: '', isSeller: true });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
  };

  return { user, setUser, logout };
};