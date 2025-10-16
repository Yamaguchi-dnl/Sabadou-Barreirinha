
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useUser } from '@/firebase/auth/use-user';

/**
 * A client component that listens for Firestore permission errors and throws them
 * to be caught by the Next.js development error overlay.
 *
 * This provides a much better developer experience for debugging security rules.
 */
export function FirebaseErrorListener() {
  const { user } = useUser();

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      // Add user auth information to the error context, which is very helpful for debugging.
      error.context = {
        ...error.context,
        auth: user
          ? {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              // you can add any other user properties you want here
            }
          : null,
      };

      // Throw the error so that the Next.js error overlay will pick it up.
      // We are re-throwing the error here, so we need to disable the eslint rule.
      // eslint-disable-next-line no-throw-literal
      throw error;
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, [user]);

  return null;
}
