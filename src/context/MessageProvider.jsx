/**
 * src/context/MessageProvider.jsx
 * Provider for Game Notification Messages
 * Owner: @inatbalthazr (Contributor 1)
 */

import { useState, useCallback } from 'react';
import { MessageContext } from './MessageContext';

export const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);

  const removeMessage = useCallback((id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  }, []);

  const addMessage = useCallback(({ text, type = 'info', duration = 3000 }) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 5);
    const newMsg = { id, text, type };

    setMessages((prev) => [...prev.slice(-4), newMsg]); // Keep max 5 messages

    if (duration > 0) {
      setTimeout(() => {
        removeMessage(id);
      }, duration);
    }
    return id;
  }, [removeMessage]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  // Preset notification helpers as requested in contributor.md
  const notifyHit = useCallback((damage = 300) => {
    addMessage({
      text: `💥 ชนสิ่งกีดขวาง! เสีย HP -${damage}`,
      type: 'danger',
      duration: 2500
    });
  }, [addMessage]);

  const notifyPurchaseError = useCallback((reason = 'เหรียญไม่พอซื้ออาวุธชิ้นนี้!') => {
    addMessage({
      text: `❌ ${reason}`,
      type: 'warning',
      duration: 3000
    });
  }, [addMessage]);

  const notifyPurchaseSuccess = useCallback((weaponName) => {
    addMessage({
      text: `🛒 ซื้อและติดตั้งอาวุธ "${weaponName}" สำเร็จ!`,
      type: 'success',
      duration: 3000
    });
  }, [addMessage]);

  const notifyPhaseChange = useCallback((phaseName, phaseNum) => {
    addMessage({
      text: `⚠️ บอสแปลงร่างเป็น Phase ${phaseNum}: ${phaseName}!`,
      type: 'warning',
      duration: 3500
    });
  }, [addMessage]);

  const notifyGameOver = useCallback((reason = 'HP ของคุณหมดแล้ว!') => {
    addMessage({
      text: `☠️ GAME OVER! ${reason}`,
      type: 'danger',
      duration: 4000
    });
  }, [addMessage]);

  const notifyVictory = useCallback(() => {
    addMessage({
      text: `🎉 VICTORY! คุณพิชิตบอสได้สำเร็จ!`,
      type: 'success',
      duration: 4000
    });
  }, [addMessage]);

  const contextValue = {
    messages,
    addMessage,
    removeMessage,
    clearMessages,
    notifyHit,
    notifyPurchaseError,
    notifyPurchaseSuccess,
    notifyPhaseChange,
    notifyGameOver,
    notifyVictory
  };

  return (
    <MessageContext.Provider value={contextValue}>
      {children}
      {/* Toast Notification Container */}
      <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {messages.map((msg) => {
          let bgColor = 'bg-slate-800 border-slate-700 text-slate-100';
          if (msg.type === 'danger') bgColor = 'bg-rose-900/90 border-rose-500/50 text-rose-100';
          if (msg.type === 'warning') bgColor = 'bg-amber-900/90 border-amber-500/50 text-amber-100';
          if (msg.type === 'success') bgColor = 'bg-emerald-900/90 border-emerald-500/50 text-emerald-100';

          return (
            <div
              key={msg.id}
              className={`p-3 text-xs font-semibold rounded-xl border shadow-xl backdrop-blur-md transition-all duration-300 animate-bounce ${bgColor}`}
            >
              {msg.text}
            </div>
          );
        })}
      </div>
    </MessageContext.Provider>
  );
};

export default MessageProvider;
