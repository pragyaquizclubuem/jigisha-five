'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  playAudio: () => void;
  pauseAudio: () => void;
  toggleAudio: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

// Broadcast Channel name for cross-tab communication
const BROADCAST_CHANNEL_NAME = 'jigisha-audio-sync';

type BroadcastMessage = 
  | { type: 'PLAY'; tabId: string }
  | { type: 'PAUSE'; tabId: string }
  | { type: 'CLAIM_PLAYBACK'; tabId: string }
  | { type: 'RELEASE_PLAYBACK'; tabId: string }
  | { type: 'TAB_CLOSED'; tabId: string };

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioInitialized, setAudioInitialized] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tabIdRef = useRef<string>(`tab-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  const broadcastChannelRef = useRef<BroadcastChannel | null>(null);
  const hasPlaybackClaimRef = useRef(false);
  const isTabVisibleRef = useRef(true);
  const userPausedRef = useRef(false);

  // Initialize audio element lazily on first user interaction
  const initAudio = useCallback(() => {
    if (audioInitialized || audioRef.current) return;
    
    audioRef.current = new Audio('/bgaudio.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    setAudioInitialized(true);
  }, [audioInitialized]);

  // Initialize Broadcast Channel for cross-tab communication
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') {
      console.log('ℹ️ [AudioContext] BroadcastChannel not supported, cross-tab sync disabled');
      return;
    }

    const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
    broadcastChannelRef.current = channel;

    channel.onmessage = (event: MessageEvent<BroadcastMessage>) => {
      const message = event.data;
      const currentTabId = tabIdRef.current;

      // Ignore messages from self
      if (message.tabId === currentTabId) return;

      switch (message.type) {
        case 'CLAIM_PLAYBACK': {
          // Another tab wants to play - if we're playing, pause
          if (hasPlaybackClaimRef.current && audioRef.current?.paused === false) {
            console.log('🔄 [AudioContext] Another tab claimed playback, pausing this tab');
            pauseAudioInternal();
            hasPlaybackClaimRef.current = false;
          }
          break;
        }
        case 'RELEASE_PLAYBACK': {
          // Another tab released playback - do NOT auto-claim.
          // Only manual user action (clicking play) should start audio.
          break;
        }
        case 'TAB_CLOSED': {
          // Another tab closed - do NOT auto-claim.
          // Only manual user action (clicking play) should start audio.
          break;
        }
      }
    };

    return () => {
      // Notify other tabs this tab is closing
      channel.postMessage({ type: 'TAB_CLOSED', tabId: tabIdRef.current });
      channel.close();
    };
  }, [isPlaying]);

  // Page Visibility API - pause when tab is hidden, never auto-resume
  useEffect(() => {
    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      isTabVisibleRef.current = isVisible;

      if (!isVisible) {
        // Tab hidden - pause audio and release claim
        if (audioRef.current?.paused === false) {
          console.log('📴 [AudioContext] Tab hidden, pausing audio');
          pauseAudioInternal();
          releasePlaybackClaim();
        }
      }
      // When tab becomes visible: do NOT auto-resume.
      // User must manually click play button.
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Claim playback rights (this tab becomes the active player)
  const claimPlayback = useCallback(() => {
    if (hasPlaybackClaimRef.current) return;
    
    initAudio();
    
    hasPlaybackClaimRef.current = true;
    broadcastChannelRef.current?.postMessage({ 
      type: 'CLAIM_PLAYBACK', 
      tabId: tabIdRef.current 
    });
    
    // Actually play the audio
    playAudioInternal();
  }, [initAudio]);

  // Release playback rights (allow other tabs to play)
  const releasePlaybackClaim = useCallback(() => {
    if (!hasPlaybackClaimRef.current) return;
    
    hasPlaybackClaimRef.current = false;
    broadcastChannelRef.current?.postMessage({ 
      type: 'RELEASE_PLAYBACK', 
      tabId: tabIdRef.current 
    });
  }, []);

  // Internal play function (doesn't set userPausedRef)
  const playAudioInternal = useCallback(() => {
    if (audioRef.current) {
      try {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch(err => {
              console.log("ℹ️ [AudioContext] Autoplay blocked by browser. Playback will start upon user interaction. Details:", err.message || err);
              hasPlaybackClaimRef.current = false;
            });
        } else {
          setIsPlaying(true);
        }
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        console.log("ℹ️ [AudioContext] Synchronous exception during playAudio():", errMsg);
        hasPlaybackClaimRef.current = false;
      }
    }
  }, []);

  // Internal pause function (doesn't set userPausedRef)
  const pauseAudioInternal = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  // Public play function (user-initiated)
  const playAudio = useCallback(() => {
    userPausedRef.current = false;
    claimPlayback();
  }, [claimPlayback]);

  // Public pause function (user-initiated)
  const pauseAudio = useCallback(() => {
    userPausedRef.current = true;
    pauseAudioInternal();
    releasePlaybackClaim();
  }, [pauseAudioInternal, releasePlaybackClaim]);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }, [isPlaying, playAudio, pauseAudio]);

  return (
    <AudioContext.Provider value={{ isPlaying, playAudio, pauseAudio, toggleAudio }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}