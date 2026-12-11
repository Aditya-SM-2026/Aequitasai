import { createContext, useContext } from 'react';

export const ContactChoiceContext = createContext({ openContactModal: () => {} });

export const useContactChoice = () => useContext(ContactChoiceContext);