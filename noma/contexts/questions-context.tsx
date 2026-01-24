import { createContext, useContext, useState, ReactNode } from 'react';

export type BodyLocation = 'face-neck' | 'torso' | 'arms-hands' | 'legs-feet' | 'other' | null;
export type Duration =
  | 'less-than-1-day'
  | '1-2-days'
  | '3-5-days'
  | '1-week'
  | '2-weeks'
  | '1-month'
  | '2-3-months'
  | '6-months'
  | 'more-than-6-months'
  | 'not-sure'
  | null;
export type RecentChanges = 'yes' | 'no' | 'not-sure' | null;

export interface QuestionsAnswers {
  bodyLocation: BodyLocation;
  duration: Duration;
  recentChanges: RecentChanges;
}

interface QuestionsContextType {
  answers: QuestionsAnswers;
  setBodyLocation: (location: BodyLocation) => void;
  setDuration: (duration: Duration) => void;
  setRecentChanges: (changes: RecentChanges) => void;
  isQuestionsCompleted: boolean;
  resetAnswers: () => void;
}

const defaultAnswers: QuestionsAnswers = {
  bodyLocation: null,
  duration: null,
  recentChanges: null,
};

const QuestionsContext = createContext<QuestionsContextType | undefined>(undefined);

export function QuestionsProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<QuestionsAnswers>(defaultAnswers);

  const setBodyLocation = (location: BodyLocation) => {
    setAnswers(prev => ({ ...prev, bodyLocation: location }));
  };

  const setDuration = (duration: Duration) => {
    setAnswers(prev => ({ ...prev, duration: duration }));
  };

  const setRecentChanges = (changes: RecentChanges) => {
    setAnswers(prev => ({ ...prev, recentChanges: changes }));
  };

  const resetAnswers = () => {
    setAnswers(defaultAnswers);
  };

  const isQuestionsCompleted =
    answers.bodyLocation !== null &&
    answers.duration !== null &&
    answers.recentChanges !== null;

  return (
    <QuestionsContext.Provider
      value={{
        answers,
        setBodyLocation,
        setDuration,
        setRecentChanges,
        isQuestionsCompleted,
        resetAnswers,
      }}
    >
      {children}
    </QuestionsContext.Provider>
  );
}

export function useQuestions() {
  const context = useContext(QuestionsContext);
  if (context === undefined) {
    throw new Error('useQuestions must be used within a QuestionsProvider');
  }
  return context;
}
