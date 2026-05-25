import React, { createContext, useContext, useState } from 'react';

interface ThoughtsContextType {
  thoughts: string[];
  actionItems: string[];
  tableItems: string[];
  releaseItems: string[];
  addThought: (thought: string) => void;
  removeThought: (index: number) => void;
  updateThought: (index: number, text: string) => void;
  categorize: (index: number, category: 'action' | 'table' | 'release') => void;
  dismissRelease: (index: number) => void;
  recategorize: (index: number, to: 'action' | 'table') => void;
}

const ThoughtsContext = createContext<ThoughtsContextType | null>(null);

export function ThoughtsProvider({ children }: { children: React.ReactNode }) {
  const [thoughts, setThoughts] = useState<string[]>([]);
  const [actionItems, setActionItems] = useState<string[]>([]);
  const [tableItems, setTableItems] = useState<string[]>([]);
  const [releaseItems, setReleaseItems] = useState<string[]>([]);

  const addThought = (thought: string) => {
    setThoughts(prev => [...prev, thought]);
  };

  const removeThought = (index: number) => {
    setThoughts(prev => prev.filter((_, i) => i !== index));
  };

  const updateThought = (index: number, text: string) => {
    setThoughts(prev => prev.map((t, i) => (i === index ? text : t)));
  };

  const categorize = (index: number, category: 'action' | 'table' | 'release') => {
    const thought = thoughts[index];
    setThoughts(prev => prev.filter((_, i) => i !== index));
    if (category === 'action') setActionItems(prev => [...prev, thought]);
    else if (category === 'table') setTableItems(prev => [...prev, thought]);
    else if (category === 'release') setReleaseItems(prev => [...prev, thought]);
  };

  const dismissRelease = (index: number) => {
    setReleaseItems(prev => prev.filter((_, i) => i !== index));
  };

  const recategorize = (index: number, to: 'action' | 'table') => {
    const thought = releaseItems[index];
    setReleaseItems(prev => prev.filter((_, i) => i !== index));
    if (to === 'action') setActionItems(prev => [...prev, thought]);
    else setTableItems(prev => [...prev, thought]);
  };

  return (
    <ThoughtsContext.Provider value={{
      thoughts, actionItems, tableItems, releaseItems,
      addThought, removeThought, updateThought, categorize, dismissRelease, recategorize,
    }}>
      {children}
    </ThoughtsContext.Provider>
  );
}

export function useThoughts() {
  const ctx = useContext(ThoughtsContext);
  if (!ctx) throw new Error('useThoughts must be used within ThoughtsProvider');
  return ctx;
}
