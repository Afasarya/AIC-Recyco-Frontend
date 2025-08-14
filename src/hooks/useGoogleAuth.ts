'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';

interface GoogleAuthResponse {
  credential?: string;
  error?: string;
  select_by?: string;
}

interface GooglePromptNotification {
  isNotDisplayed(): boolean;
  isSkippedMoment(): boolean;
  getNotDisplayedReason(): string;
  getSkippedReason(): string;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: GoogleAuthResponse) => void;
            auto_select?: boolean;
            cancel_on_tap_outside?: boolean;
            use_fedcm_for_prompt?: boolean;
            allowed_parent_origin?: string[];
          }) => void;
          prompt: (cb?: (n: GooglePromptNotification) => void) => void;
          renderButton: (
            element: HTMLElement | null,
            options: {
              theme?: 'outline' | 'filled_blue' | 'filled_black';
              size?: 'large' | 'medium' | 'small';
              width?: string | number;
              text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
              shape?: 'rectangular' | 'pill' | 'circle' | 'square';
              logo_alignment?: 'left' | 'center';
              locale?: string;
            }
          ) => void;
          disableAutoSelect: () => void;
        };
      };
    };
  }
}

export function useGoogleAuth() {
  const { googleLogin } = useAuth();
  const router = useRouter();
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [mounted, setMounted] = useState(false);
  const initOnce = useRef(false);
  const processingLogin = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGoogleLogin = useCallback(
    async (resp: GoogleAuthResponse) => {
      // Prevent duplicate processing
      if (processingLogin.current) {
        console.log('Google login already in progress, skipping...');
        return;
      }

      try {
        processingLogin.current = true;
        console.log('=== Google Login Callback Started ===');
        console.log('Response received:', resp);
        
        if (resp.error) {
          console.error('GSI error:', resp.error);
          throw new Error(`Google Sign-In error: ${resp.error}`);
        }
        
        if (!resp.credential) {
          console.error('No credential from GSI');
          throw new Error('No credential received from Google');
        }

        console.log('Credential received, calling googleLogin...');
        await googleLogin(resp.credential);
        
        console.log('Google login successful, redirecting to dashboard...');
        router.push('/dashboard');
        
      } catch (error) {
        console.error('Google login callback failed:', error);
        // Don't throw here to prevent unhandled promise rejection
        // The error will be shown in the UI through other means
      } finally {
        processingLogin.current = false;
        console.log('=== Google Login Callback Ended ===');
      }
    },
    [googleLogin, router]
  );

  const initialize = useCallback(() => {
    if (!mounted) return;
    if (initOnce.current) return;
    if (!window.google?.accounts?.id) return;

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      console.error('Missing NEXT_PUBLIC_GOOGLE_CLIENT_ID');
      return;
    }

    try {
      console.log('Initializing Google Sign-In...');
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleLogin,
        auto_select: false,
        cancel_on_tap_outside: true,
        use_fedcm_for_prompt: false,
      });

      initOnce.current = true;
      setIsInitialized(true);
      console.log('Google Sign-In initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Google Sign-In:', error);
    }
  }, [handleGoogleLogin, mounted]);

  const renderGoogleButton = useCallback(
    (container: HTMLElement | null, opts?: any) => {
      if (!mounted) return;
      if (!container || !window.google?.accounts?.id) return;
      
      try {
        container.innerHTML = '';
        window.google.accounts.id.renderButton(container, {
          theme: 'outline',
          size: 'large',
          width: '100%',
          text: 'continue_with',
          shape: 'pill',
          logo_alignment: 'left',
          ...(opts || {}),
        });
        console.log('Google button rendered successfully');
      } catch (error) {
        console.error('Failed to render Google button:', error);
      }
    },
    [mounted]
  );

  const showOneTap = useCallback(() => {
    if (!mounted) return;
    if (!window.google?.accounts?.id) return;
    window.google.accounts.id.prompt();
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    
    const checkGoogleLibrary = () => {
      if (window.google?.accounts?.id) {
        console.log('Google library detected');
        setIsGoogleLoaded(true);
        initialize();
        return true;
      }
      return false;
    };

    if (checkGoogleLibrary()) return;

    console.log('Waiting for Google library to load...');
    const interval = setInterval(() => {
      if (checkGoogleLibrary()) {
        clearInterval(interval);
      }
    }, 200);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      console.warn('Google library failed to load within 15 seconds');
    }, 15000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [initialize, mounted]);

  return { 
    isGoogleLoaded: mounted && isGoogleLoaded, 
    isInitialized: mounted && isInitialized, 
    renderGoogleButton, 
    showOneTap 
  };
}