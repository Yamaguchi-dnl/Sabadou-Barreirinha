
'use client';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { firebaseConfig } from './config';

export const initializeFirebase = async () => {
  const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (process.env.NEXT_PUBLIC_EMULATOR_HOST) {
    const host = process.env.NEXT_PUBLIC_EMULATOR_HOST;
    try {
       // Temporarily disable emulator connection for this fix
       // connectFirestoreEmulator(firestore, host, 8080);
       // connectAuthEmulator(auth, `http://${host}:9099`);
    } catch (e) {
      console.log('Emulator connection error', e)
    }
  }

  return { app, auth, firestore };
};
