import { FormEvent, useEffect, useRef, useState } from 'react';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { resolveBotReply } from '../utils/chatbotEngine';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface ChatbotWidgetProps {
  lang: Language;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

function MascotAvatar({ typing = false }: { typing?: boolean }) {
  return (
    <svg
      className={`w-9 h-9 ${typing ? 'scale-105' : 'bot-breathe'} transition-transform`}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#FEFEFE" stroke="#421525" strokeWidth="2.5" />
      {/* Stylized UMBRA Falcon Wing / Botanical Crest */}
      <path
        className="bot-wing"
        d="M17 36c2-11 10-19 20-21-5 6-7 11-6 16-5-1-9 1-14 5z"
        fill="#421525"
      />
      <path
        d="M27 42c6-9 14-12 22-9-3 3-5 6-5 10-5 2-11 2-17-1z"
        fill="#5A1C32"
      />
      {/* Friendly expressive eyes */}
      <ellipse className="bot-eye" cx="34" cy="31" rx="2.3" ry="2.6" fill="#421525" />
      <ellipse className="bot-eye" cx="43" cy="31" rx="2.3" ry="2.6" fill="#421525" />
      {typing ? (
        <circle cx="38.5" cy="37.5" r="2" fill="#421525" />
      ) : (
        <path
          d="M35 37c2 2 5 2 7 0"
          stroke="#421525"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function ChatbotWidget({ lang, isOpen, onOpenChange }: ChatbotWidgetProps) {
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', sender: 'bot', text: t.chatbot.welcome }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewPulse, setHasNewPulse] = useState(true);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: t.chatbot.welcome } : m))
    );
  }, [t.chatbot.welcome]);

  useEffect(() => {
    if (isOpen) {
      setHasNewPulse(false);
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length, isTyping]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = resolveBotReply(trimmed, lang);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', text: reply }
      ]);
      setIsTyping(false);
      if (!isOpen) setHasNewPulse(true);
    }, 340);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const suggestions = [
    t.chatbot.suggestions.quickOrder,
    t.chatbot.suggestions.preorder,
    t.chatbot.suggestions.payment,
    t.chatbot.suggestions.categories,
    t.chatbot.suggestions.contact
  ];

  return (
    <>
      {/* Floating animated mascot trigger */}
      <div className="fixed bottom-4 end-4 z-40">
        {hasNewPulse && !isOpen && (
          <span
            className="bot-pulse-ring absolute inset-0 rounded-full border-2 border-[#FEFEFE]/70 pointer-events-none"
            aria-hidden="true"
          />
        )}
        <button
          type="button"
          onClick={() => onOpenChange(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? t.chatbot.closeLabel : t.chatbot.openLabel}
          data-testid="chatbot-toggle"
          className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FEFEFE] text-[#421525] shadow-2xl border border-[#421525]/25 hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
        >
          <MascotAvatar typing={isTyping} />
        </button>
      </div>

      {/* Chat Panel: Bottom Sheet on mobile, Floating card on desktop */}
      {isOpen && (
        <section
          role="dialog"
          aria-label={t.chatbot.title}
          data-testid="chatbot-panel"
          className="animate-panel-in fixed z-50 inset-x-3 bottom-20 sm:inset-x-auto sm:end-4 sm:bottom-20 sm:w-[380px] max-h-[75dvh] flex flex-col rounded-2xl border border-[#FEFEFE]/20 bg-[#2C0B17]/95 backdrop-blur-lg text-[#FEFEFE] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#421525] border-b border-[#FEFEFE]/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <MascotAvatar typing={isTyping} />
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold truncate">
                  {t.chatbot.title}
                </h3>
                <p className="text-[11px] text-[#FEFEFE]/75 truncate">
                  {isTyping ? t.chatbot.typing : t.chatbot.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={t.chatbot.closeLabel}
              data-testid="chatbot-close"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg hover:bg-[#FEFEFE]/10 text-[#FEFEFE] text-lg shrink-0"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#FEFEFE] text-[#421525] font-medium'
                      : 'bg-[#FEFEFE]/10 text-[#FEFEFE] border border-[#FEFEFE]/15'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-3.5 py-2 text-xs bg-[#FEFEFE]/10 text-[#FEFEFE]/80">
                  {t.chatbot.typing}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestion chips */}
          <div className="px-3 py-2 border-t border-[#FEFEFE]/10 flex flex-wrap gap-1.5">
            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => sendQuery(item)}
                className="min-h-[36px] px-3 py-1 rounded-lg border border-[#FEFEFE]/20 bg-[#FEFEFE]/5 hover:bg-[#FEFEFE]/15 text-[11px] font-medium text-[#FEFEFE] transition-colors whitespace-nowrap"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-[#FEFEFE]/15 flex items-center gap-2 bg-[#260913]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chatbot.placeholder}
              aria-label={t.chatbot.placeholder}
              data-testid="chatbot-input"
              className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#FEFEFE]/10 border border-[#FEFEFE]/20 text-xs sm:text-sm text-[#FEFEFE] placeholder:text-[#FEFEFE]/50 focus:outline-none focus:border-[#FEFEFE]"
            />
            <button
              type="submit"
              data-testid="chatbot-send"
              className="min-h-[44px] px-4 rounded-xl bg-[#FEFEFE] text-[#421525] text-xs font-semibold hover:bg-[#F4EAEF] transition-colors whitespace-nowrap shrink-0"
            >
              {t.chatbot.send}
            </button>
          </form>
        </section>
      )}
    </>
  );
}
