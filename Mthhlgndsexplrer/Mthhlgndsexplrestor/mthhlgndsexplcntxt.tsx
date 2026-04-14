// settings context store

import React, {createContext, useContext, useState} from 'react';

type MthhlgndsexplrStoreContextValue = {
  mthhlgndsexplrBackgroundMusic: boolean;
  setMthhlgndsexplrBackgroundMusic: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  mthhlgndsexplrVibration: boolean;
  setMthhlgndsexplrVibration: React.Dispatch<React.SetStateAction<boolean>>;
  mthhlgndsexplrSavedArticleIds: string[];
  toggleMthhlgndsexplrSavedArticle: (id: string) => void;
  clearMthhlgndsexplrSavedArticles: () => void;
};

export const MthhlgndsexplrStoreContext = createContext<
  MthhlgndsexplrStoreContextValue | undefined
>(undefined);

export const useMthhlgndsexplrStore = () => {
  const mthhlgndsexplrCtx = useContext(MthhlgndsexplrStoreContext);
  if (!mthhlgndsexplrCtx) {
    throw new Error('err');
  }
  return mthhlgndsexplrCtx;
};

export const Mthhlgndsexplcntxt = ({children}: {children: React.ReactNode}) => {
  const [mthhlgndsexplrBackgroundMusic, setMthhlgndsexplrBackgroundMusic] =
    useState(false);
  const [mthhlgndsexplrVibration, setMthhlgndsexplrVibration] = useState(false);
  const [mthhlgndsexplrSavedArticleIds, setMthhlgndsexplrSavedArticleIds] =
    useState<string[]>([]);

  const toggleMthhlgndsexplrSavedArticle = (id: string) => {
    setMthhlgndsexplrSavedArticleIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(mthhlgndsexplrId => mthhlgndsexplrId !== id);
      }
      return [...prev, id];
    });
  };

  const clearMthhlgndsexplrSavedArticles = () => {
    setMthhlgndsexplrSavedArticleIds([]);
  };

  const mthhlgndsexplrContextValues = {
    mthhlgndsexplrBackgroundMusic,
    setMthhlgndsexplrBackgroundMusic,
    mthhlgndsexplrVibration,
    setMthhlgndsexplrVibration,
    mthhlgndsexplrSavedArticleIds,
    toggleMthhlgndsexplrSavedArticle,
    clearMthhlgndsexplrSavedArticles,
  };

  return (
    <MthhlgndsexplrStoreContext.Provider value={mthhlgndsexplrContextValues}>
      {children}
    </MthhlgndsexplrStoreContext.Provider>
  );
};
