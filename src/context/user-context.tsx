
"use client";

import { createContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { questions as initialQuestions, type Question } from '@/lib/data';

type AppContextType = {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  questions: Question[];
  setQuestions: Dispatch<SetStateAction<Question[]>>;
};

export const AppContext = createContext<AppContextType>({
  email: 'ali.khan@example.com',
  setEmail: () => {},
  questions: initialQuestions,
  setQuestions: () => {},
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [email, setEmail] = useState('ali.khan@example.com');
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);

  return (
    <AppContext.Provider value={{ email, setEmail, questions, setQuestions }}>
      {children}
    </AppContext.Provider>
  );
};
