"use client";

import * as React from "react";

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;
}

const SoundContext = React.createContext<SoundContextValue>({
  soundEnabled: false,
  toggleSound: () => {},
  setSoundEnabled: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = React.useState(false);

  const toggleSound = React.useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  return (
    <SoundContext.Provider
      value={{ soundEnabled, toggleSound, setSoundEnabled }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return React.useContext(SoundContext);
}
