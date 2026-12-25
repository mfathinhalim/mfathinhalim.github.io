
import React, { createContext, useContext, useState } from "react";

const ContactContext = createContext();

export function ContactProvider({ children }) {
  const [showContact, setShowContact] = useState(false);

  return (
    <ContactContext.Provider value={{ showContact, setShowContact }}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContact() {
  return useContext(ContactContext);
}
