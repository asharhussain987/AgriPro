
"use client";

import { createContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';

type UserContextType = {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
};

export const UserContext = createContext<UserContextType>({
  email: 'ali.khan@example.com',
  setEmail: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [email, setEmail] = useState('ali.khan@example.com');

  return (
    <UserContext.Provider value={{ email, setEmail }}>
      {children}
    </UserContext.Provider>
  );
};
