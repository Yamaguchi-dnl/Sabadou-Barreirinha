
'use client';
import {
  Auth,
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import {
  useState,
  useEffect,
  createContext,
  useContext,
  useMemo,
  useCallback,
} from 'react';
import { useAuth as useFirebaseAuth } from '@/firebase/provider';
import Cookies from 'js-cookie';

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
    
    // Use local persistence
    setPersistence(auth, browserLocalPersistence).then(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setUser(user);
            if (user) {
                const token = await user.getIdToken();
                Cookies.set('firebaseIdToken', token, { expires: 7, secure: true, sameSite: 'lax' }); 
            } else {
                Cookies.remove('firebaseIdToken');
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }).catch(error => {
        console.error("Error setting auth persistence:", error);
        setLoading(false);
    })

  }, [auth]);

  const signInWithEmail = useCallback(async (email: string, pass: string) => {
    if (!auth) throw new Error('Auth service not available');
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    const token = await userCredential.user.getIdToken();
    Cookies.set('firebaseIdToken', token, { expires: 7, secure: true, sameSite: 'lax' });
    return userCredential;
  }, [auth]);

  const signOut = useCallback(async () => {
    if (!auth) throw new Error('Auth service not available');
    await firebaseSignOut(auth);
    Cookies.remove('firebaseIdToken');
  },[auth]);

  const value = useMemo(
    () => ({ user, loading, signInWithEmail, signOut }),
    [user, loading, signInWithEmail, signOut]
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
