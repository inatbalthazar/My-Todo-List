/**
 * src/context/MessageContext.jsx
 * Context for Game Status Messages & Notifications
 * Owner: @inatbalthazr (Contributor 1)
 */

import { createContext, useContext } from 'react';

export const MessageContext = createContext(null);

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessage must be used within a MessageProvider');
  }
  return context;
};
