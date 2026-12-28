import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  Check,
  Copy,
  Maximize2,
  Minimize2,
  Minus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { ChatMessageContent, type ChatNavLink } from './ChatMessageContent';
import { RobotAvatar } from './RobotAvatar';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  links?: ChatNavLink[];
  followUps?: string[];
  isError?: boolean;
  retryQuery?: string;
}

interface VisitorInfo {
  name: string;
  phone: string;
  email?: string;
}

const STORAGE_KEY = 'sjrcw_ai_chat_history_v1';
const VISITOR_KEY = 'sjrcw_ai_visitor_v1';

const STARTER_QUESTIONS = [
  'What courses are available?',
  'How can I apply for admission?',
  'What are the eligibility requirements?',
  'What documents are required for admission?',
  'What scholarships are offered?',
  'What facilities does the college provide?',
  'What placement opportunities are available?',
  'How can I contact the college?',
];

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm your **SJR AI Assistant** for **SJR College for Women**, Rajajinagar.\n\nAsk me anything about our courses, departments, admissions, scholarships, library, labs, placements, research, or contact details.",
  links: [
    { label: 'Academics', href: '/academics' },
    { label: 'Admissions', href: '/admissions/online-application' },
  ],
  followUps: STARTER_QUESTIONS.slice(0, 4),
};

function loadStoredMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [INITIAL_ASSISTANT_MESSAGE];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Ignore storage errors
  }
  return [INITIAL_ASSISTANT_MESSAGE];
}

function loadStoredVisitor(): VisitorInfo | null {
  try {
    const raw = sessionStorage.getItem(VISITOR_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.name === 'string' && typeof parsed.phone === 'string') {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export const RoboticChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showGreetingBubble, setShowGreetingBubble] = useState(true);
  const [visitor, setVisitor] = useState<VisitorInfo | null>(loadStoredVisitor);
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorError, setVisitorError] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(loadStoredMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      const timer = setTimeout(() => inputRef.current?.focus(), 160);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isMinimized]);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setShowGreetingBubble(false);
  };

  const handleClearChat = () => {
    const greetingName = visitor?.name ? `Hi **${visitor.name}**!` : 'Hi!';
    setMessages([
      {
        ...INITIAL_ASSISTANT_MESSAGE,
        content: `${greetingName} I'm your **SJR AI Assistant** for **SJR College for Women**, Rajajinagar.\n\nAsk me anything about our courses, departments, admissions, scholarships, library, labs, placements, research, or contact details.`,
      },
    ]);
    setInputValue('');
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleVisitorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = visitorName.trim();
    const cleanPhone = visitorPhone.trim();
    const cleanEmail = visitorEmail.trim();

    if (cleanName.length < 2) {
      setVisitorError('Please enter your name.');
      return;
    }
    if (!/^[+\d\s()-]{7,18}$/.test(cleanPhone) || cleanPhone.replace(/\D/g, '').length < 10) {
      setVisitorError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setVisitorError('Please enter a valid email address or leave it blank.');
      return;
    }

    const savedVisitor: VisitorInfo = {
      name: cleanName,
      phone: cleanPhone,
      ...(cleanEmail ? { email: cleanEmail } : {}),
    };
    setVisitorError('');
    setVisitor(savedVisitor);
    try {
      sessionStorage.setItem(VISITOR_KEY, JSON.stringify(savedVisitor));
    } catch {
      // Ignore storage errors
    }
    setMessages([
      {
        ...INITIAL_ASSISTANT_MESSAGE,
        content: `Hi **${cleanName}**! I'm your **SJR AI Assistant** for **SJR College for Women**, Rajajinagar.\n\nAsk me anything about our courses, admissions, eligibility, scholarships, departments, facilities, placements, or contact details.`,
      },
    ]);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(prev => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const historyPayload = messages
      .filter(m => !m.isError && m.id !== 'welcome')
      .slice(-10)
      .map(m => ({ role: m.role, content: m.content }));

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: historyPayload }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.reply !== 'string') {
        throw new Error(data.error || 'Unable to get a response right now.');
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        links: Array.isArray(data.links) ? data.links : [],
        followUps: Array.isArray(data.followUps) ? data.followUps : [],
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      const errorText = err instanceof Error ? err.message : 'Network error. Please try again.';
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: `${errorText} You can retry or visit our [Contact Us](/contact) page.`,
          isError: true,
          retryQuery: trimmed,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(inputValue);
    }
  };

  const lastAssistantMsg = [...messages].reverse().find(m => m.role === 'assistant');
  const showStarterGrid = messages.length <= 1;

  return (
    <div
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] z-[70] sm:right-[max(1.5rem,env(safe-area-inset-right))] ${
        isOpen
          ? 'bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]'
          : 'bottom-[calc(max(1.5rem,env(safe-area-inset-bottom))+3.75rem)]'
      }`}
    >
      {/* Floating Robot Launcher & Welcome Speech Bubble */}
      {!isOpen && (
        <div className="relative flex flex-col items-end gap-2.5">
          {showGreetingBubble && (
            <div className="sjr-chat-panel-in relative max-w-[235px] rounded-2xl rounded-br-sm border border-[#d6e6dc] bg-white px-3.5 py-2.5 text-xs font-medium leading-snug text-[#153b2a] shadow-lg">
              <button
                type="button"
                onClick={() => setShowGreetingBubble(false)}
                aria-label="Dismiss assistant greeting"
                className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full border border-[#d6e6dc] bg-white text-[#43534a] shadow-xs hover:text-[#153b2a]"
              >
                <X className="size-3" />
              </button>
              <p>
                <span className="font-bold text-[#177249]">Hi!</span> I&apos;m your SJR AI Assistant. How can I help you?
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open SJR AI Robotic Assistant"
            className="group relative flex size-12 items-center justify-center rounded-full border-2 border-[#d6e6dc] bg-white/95 p-1 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#ff8c00] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177249] focus-visible:ring-offset-2"
          >
            <span className="absolute -right-0.5 -top-0.5 flex size-3" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ff8c00] opacity-75" />
              <span className="relative inline-flex size-3 rounded-full border-2 border-white bg-[#ff8c00]" />
            </span>
            <RobotAvatar size="sm" animated />
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <section
          aria-label="SJR College AI Assistant"
          className={`sjr-chat-panel-in flex flex-col overflow-hidden rounded-3xl border border-[#d6e6dc] bg-white shadow-2xl transition-all duration-300 ${
            isMinimized
              ? 'w-[290px] sm:w-[320px]'
              : isExpanded
                ? 'h-[min(78dvh,640px)] max-h-[calc(100dvh-9.5rem)] w-[calc(100vw-2rem)] sm:w-[520px]'
                : 'h-[min(72dvh,520px)] max-h-[calc(100dvh-9.5rem)] w-[calc(100vw-2rem)] sm:w-[400px]'
          }`}
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="rounded-full bg-white/15 p-0.5">
                <RobotAvatar size="sm" animated={!isMinimized} />
              </div>
              <div>
                <h2 className="text-sm font-bold leading-tight">SJR AI Assistant</h2>
                <p className="flex items-center gap-1.5 text-[11px] text-green-100/90">
                  <span className="size-2 rounded-full bg-[#4ade80]" aria-hidden="true" />
                  AI Campus Assistant · Instant Answers
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClearChat}
                title="New conversation"
                aria-label="Start new conversation"
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Trash2 className="size-4" />
              </button>
              {!isMinimized && !visitor && (
            <form onSubmit={handleVisitorSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto bg-[#f7fbf8] p-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-2xl border border-[#d6e6dc] bg-white p-3.5 shadow-2xs">
                  <div className="shrink-0 rounded-full bg-[#edf5ef] p-1">
                    <RobotAvatar size="md" animated />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#153b2a]">Welcome to SJR College for Women!</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#43534a]">
                      Please share your details below to start chatting with our AI Assistant.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-[#d6e6dc] bg-white p-4 shadow-2xs">
                  <div>
                    <label htmlFor="sjr-chat-name" className="block text-xs font-bold text-[#153b2a]">
                      Full Name <span className="text-[#ff8c00]">*</span>
                    </label>
                    <input
                      id="sjr-chat-name"
                      type="text"
                      required
                      value={visitorName}
                      onChange={e => setVisitorName(e.target.value)}
                      placeholder="Enter your name"
                      maxLength={80}
                      className="mt-1 w-full rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:border-[#177249] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="sjr-chat-phone" className="block text-xs font-bold text-[#153b2a]">
                      Phone Number <span className="text-[#ff8c00]">*</span>
                    </label>
                    <input
                      id="sjr-chat-phone"
                      type="tel"
                      required
                      value={visitorPhone}
                      onChange={e => setVisitorPhone(e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      maxLength={18}
                      className="mt-1 w-full rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:border-[#177249] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="sjr-chat-email" className="block text-xs font-bold text-[#153b2a]">
                      Email Address <span className="font-normal text-[#5c6f65]">(Optional)</span>
                    </label>
                    <input
                      id="sjr-chat-email"
                      type="email"
                      value={visitorEmail}
                      onChange={e => setVisitorEmail(e.target.value)}
                      placeholder="Enter your email (optional)"
                      maxLength={120}
                      className="mt-1 w-full rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:border-[#177249] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {visitorError && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {visitorError}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-[#177249] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#11422c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177249] focus-visible:ring-offset-2"
              >
                Start Chatting
              </button>
            </form>
          )}

          {!isMinimized && visitor && (
                <button
                  type="button"
                  onClick={() => setIsExpanded(prev => !prev)}
                  title={isExpanded ? 'Compact view' : 'Expand view'}
                  aria-label={isExpanded ? 'Compact chat window' : 'Expand chat window'}
                  className="hidden rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white sm:inline-flex"
                >
                  {isExpanded ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsMinimized(prev => !prev)}
                title={isMinimized ? 'Restore chat' : 'Minimize chat'}
                aria-label={isMinimized ? 'Restore chat' : 'Minimize chat'}
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Minus className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close SJR AI Assistant"
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
          </header>

          {!isMinimized && !visitor && (
            <form onSubmit={handleVisitorSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto bg-[#f7fbf8] p-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-2xl border border-[#d6e6dc] bg-white p-3.5 shadow-2xs">
                  <div className="shrink-0 rounded-full bg-[#edf5ef] p-1">
                    <RobotAvatar size="md" animated />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#153b2a]">Welcome to SJR College for Women!</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#43534a]">
                      Please share your details below to start chatting with our AI Assistant.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-[#d6e6dc] bg-white p-4 shadow-2xs">
                  <div>
                    <label htmlFor="sjr-chat-name" className="block text-xs font-bold text-[#153b2a]">
                      Full Name <span className="text-[#ff8c00]">*</span>
                    </label>
                    <input
                      id="sjr-chat-name"
                      type="text"
                      required
                      value={visitorName}
                      onChange={e => setVisitorName(e.target.value)}
                      placeholder="Enter your name"
                      maxLength={80}
                      className="mt-1 w-full rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:border-[#177249] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="sjr-chat-phone" className="block text-xs font-bold text-[#153b2a]">
                      Phone Number <span className="text-[#ff8c00]">*</span>
                    </label>
                    <input
                      id="sjr-chat-phone"
                      type="tel"
                      required
                      value={visitorPhone}
                      onChange={e => setVisitorPhone(e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      maxLength={18}
                      className="mt-1 w-full rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:border-[#177249] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="sjr-chat-email" className="block text-xs font-bold text-[#153b2a]">
                      Email Address <span className="font-normal text-[#5c6f65]">(Optional)</span>
                    </label>
                    <input
                      id="sjr-chat-email"
                      type="email"
                      value={visitorEmail}
                      onChange={e => setVisitorEmail(e.target.value)}
                      placeholder="Enter your email (optional)"
                      maxLength={120}
                      className="mt-1 w-full rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:border-[#177249] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {visitorError && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {visitorError}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-[#177249] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#11422c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177249] focus-visible:ring-offset-2"
              >
                Start Chatting
              </button>
            </form>
          )}

          {!isMinimized && visitor && (
            <>
              {/* Messages Body */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-[#f7fbf8] p-4">
                {messages.map(msg => {
                  const isUser = msg.role === 'user';
                  return (
                    <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'items-start gap-2.5'}`}>
                      {!isUser && (
                        <div className="mt-1 shrink-0 rounded-full border border-[#d6e6dc] bg-white p-0.5 shadow-2xs">
                          <RobotAvatar size="sm" animated={false} />
                        </div>
                      )}
                      <div
                        className={`group relative max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                          isUser
                            ? 'rounded-br-sm bg-[#177249] text-sm leading-relaxed text-white'
                            : msg.isError
                              ? 'rounded-tl-sm border border-amber-300 bg-amber-50'
                              : 'rounded-tl-sm border border-[#d6e6dc] bg-white'
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        ) : (
                          <>
                            <ChatMessageContent
                              content={msg.content}
                              links={msg.links}
                              onNavigate={() => {
                                if (window.innerWidth < 640) setIsOpen(false);
                              }}
                            />
                            <div className="mt-2 flex items-center justify-end gap-2 border-t border-[#edf5ef] pt-1.5">
                              {msg.isError && msg.retryQuery && (
                                <button
                                  type="button"
                                  onClick={() => void sendMessage(msg.retryQuery!)}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#177249] hover:underline"
                                >
                                  <RotateCcw className="size-3" />
                                  Retry
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => void handleCopy(msg.id, msg.content)}
                                aria-label="Copy response"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5c6f65] hover:text-[#153b2a]"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="size-3 text-[#177249]" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="size-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Starter Suggested Question Cards */}
                {showStarterGrid && !isLoading && (
                  <div className="rounded-2xl border border-[#d6e6dc] bg-white p-3.5 shadow-2xs">
                    <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#177249]">
                      <Sparkles className="size-3.5 text-[#ff8c00]" aria-hidden="true" />
                      Suggested Questions
                    </p>
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {STARTER_QUESTIONS.map(q => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendMessage(q)}
                          className="rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] px-2.5 py-2 text-left text-xs font-medium text-[#153b2a] transition-colors hover:border-[#177249] hover:bg-[#edf5ef]"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Dynamic Follow-up Chips */}
                {!showStarterGrid && !isLoading && lastAssistantMsg?.followUps && lastAssistantMsg.followUps.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pl-11">
                    {lastAssistantMsg.followUps.map(q => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendMessage(q)}
                        className="rounded-full border border-[#d6e6dc] bg-white px-3 py-1 text-xs font-medium text-[#177249] transition-colors hover:border-[#ff8c00] hover:bg-[#fff9f1]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {/* Typing Indicator */}
                {isLoading && (
                  <div className="flex items-start gap-2.5" aria-live="polite">
                    <div className="mt-1 shrink-0 rounded-full border border-[#d6e6dc] bg-white p-0.5 shadow-2xs">
                      <RobotAvatar size="sm" animated />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-[#d6e6dc] bg-white px-4 py-3 shadow-2xs">
                      <span className="size-2 animate-bounce rounded-full bg-[#177249] [animation-delay:-0.3s]" />
                      <span className="size-2 animate-bounce rounded-full bg-[#ff8c00] [animation-delay:-0.15s]" />
                      <span className="size-2 animate-bounce rounded-full bg-[#177249]" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Footer */}
              <form
                onSubmit={e => {
                  e.preventDefault();
                  void sendMessage(inputValue);
                }}
                className="border-t border-[#d6e6dc] bg-white p-3"
              >
                <div className="flex items-end gap-2 rounded-2xl border border-[#d6e6dc] bg-[#f7fbf8] px-3 py-2 focus-within:border-[#177249] focus-within:bg-white">
                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about courses, admissions, facilities..."
                    aria-label="Ask SJR AI Assistant a question"
                    maxLength={1000}
                    className="max-h-24 min-h-[24px] flex-1 resize-none bg-transparent text-sm text-[#153b2a] placeholder:text-[#6e8277] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isLoading}
                    aria-label="Send message"
                    className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#177249] text-white transition-colors hover:bg-[#11422c] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Send className="size-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-center text-[10.5px] text-[#6e8277]">
                  Answers grounded in SJR College for Women website records · Press Enter to send
                </p>
              </form>
            </>
          )}
        </section>
      )}
    </div>
  );
};
