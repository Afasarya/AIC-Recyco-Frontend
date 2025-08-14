'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

interface GoogleScriptLoaderProps {
  onLoad?: () => void;
  onError?: () => void;
}

export default function GoogleScriptLoader({ onLoad, onError }: GoogleScriptLoaderProps) {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    if (typeof window !== 'undefined' && window.google?.accounts?.id && !scriptLoaded) {
      setScriptLoaded(true);
      onLoad?.();
    }
  }, [mounted, onLoad, scriptLoaded]);

  const handleLoad = () => {
    console.log('Google GSI script loaded');
    setScriptLoaded(true);
    // Give script time to initialize
    setTimeout(() => {
      if (window.google?.accounts?.id) {
        onLoad?.();
      }
    }, 100);
  };

  const handleError = () => {
    console.error('Failed to load Google Identity Services script');
    onError?.();
  };

  // Don't render script until mounted
  if (!mounted) {
    return null;
  }

  return (
    <Script
      id="google-gsi-script"
      src="https://accounts.google.com/gsi/client"
      strategy="afterInteractive"
      onLoad={handleLoad}
      onError={handleError}
    />
  );
}