
'use client';
import { useAuth } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import React, { cloneElement } from 'react';

export const SignOutButton = ({ children }: { children: React.ReactElement }) => {
  const { signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return cloneElement(children, { onClick: handleSignOut });
};
