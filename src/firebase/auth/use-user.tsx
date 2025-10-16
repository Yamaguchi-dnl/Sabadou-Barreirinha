
'use client';
import {
  Auth,
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  useState,
  useEffect,
  createContext,
  useContext,
  useMemo,
} from 'react';
import { useAuth as useFirebaseAuth } from '@/firebase/provider';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signInWithEmail: (email: string, pass: string) => Promise<any>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const auth = useFirebaseAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  const signInWithEmail = async (email: string, pass: string) => {
    if (!auth) throw new Error('Auth service not available');
    return signInWithEmailAndPassword(auth, email, pass);
  };

  const signOut = async () => {
    if (!auth) throw new Error('Auth service not available');
    return firebaseSignOut(auth);
  };

  const value = useMemo(
    () => ({ user, loading, signInWithEmail, signOut }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
