'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Bot,
  Send,
  X,
  Sparkles,
  ArrowUpRight,
  RotateCcw,
  MessageSquareText,
} from 'lucide-react';
import { personalData } from '@/data/personal';

interface ChatAction {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  actions?: ChatAction[];
  suggestions?: string[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm **Saad AI**, trained on Saad Zafar's 8+ years of enterprise IT leadership, **Statement Ops** OCR automation, Odoo ERP, and **9 live production websites**.\n\nWhat would you like to know?",
  actions: [
    { label: 'Explore 9 Websites', href: '#work' },
    { label: 'Statement Ops OCR', href: '#case-study' },
    { label: 'Get in Touch', href: '#contact' },
  ],
  suggestions: [
    'Tell me about Statement Ops OCR',
    'Show all 9 live websites & SEO work',
    'Enterprise IT & banking experience',
    'Odoo ERP & Cisco infrastructure',
    'How can I hire or contact Saad?',
  ],
};

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    if (!line.trim()) {
      return <div key={lineIdx} className="h-2" />;
    }

    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
    return (
      <p key={lineIdx} className="leading-relaxed">
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={i} className="font-semibold text-fg">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={i}
                className="rounded bg-night px-1.5 py-0.5 font-mono text-[12px] text-signal"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <span key={i} className="text-fg-muted italic">
                {part.slice(1, -1)}
              </span>
            );
          }
          return <React.Fragment key={i}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content:
          typeof data?.reply === 'string'
            ? data.reply
            : "I'm ready to help with any questions about Saad Zafar's portfolio, IT operations, or projects.",
        actions: Array.isArray(data?.actions) ? data.actions : undefined,
        suggestions: Array.isArray(data?.suggestions) ? data.suggestions : undefined,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: 'assistant',
          content: `You can reach **Saad Zafar** directly at **${personalData.email}** or **${personalData.phone}**, or browse his 9 live websites and Statement Ops OCR case study right on this page.`,
          actions: [{ label: 'Open Contact Form', href: '#contact' }],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  const lastMessage = messages[messages.length - 1];
  const activeSuggestions =
    !isLoading && lastMessage?.role === 'assistant' ? lastMessage.suggestions : undefined;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Saad Zafar AI Portfolio Assistant"
          className="mb-3 flex w-[calc(100vw-2.5rem)] sm:w-[410px] max-h-[min(620px,calc(100vh-7rem))] flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel/95 shadow-lift backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-line bg-night/90 px-4 py-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-signal/50 bg-raised">
                <Image
                  src={personalData.portraitUrl}
                  alt={personalData.name}
                  width={36}
                  height={36}
                  className="h-full w-full object-cover object-top"
                />
                <span
                  className="status-dot absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-night bg-signal"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-display text-sm font-bold text-fg">
                    Saad AI Assistant
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-signal/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-signal">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    Live
                  </span>
                </div>
                <p className="truncate font-mono text-[11px] text-fg-muted">
                  Infrastructure • Statement Ops • 9 Sites
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-raised hover:text-fg"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-raised hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13.5px] ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-signal text-signal-ink font-medium'
                      : 'rounded-bl-sm border border-line bg-raised text-fg-muted'
                  }`}
                >
                  <div className="space-y-1">
                    {msg.role === 'user' ? msg.content : renderFormattedText(msg.content)}
                  </div>

                  {/* Contextual Action Links */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line/80 pt-2.5">
                      {msg.actions.map((act) => {
                        const isExternal = act.href.startsWith('http');
                        return (
                          <a
                            key={act.label + act.href}
                            href={act.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            onClick={() => {
                              if (act.href.startsWith('#')) {
                                setIsOpen(false);
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-signal/35 bg-signal/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-signal transition-colors hover:bg-signal hover:text-signal-ink"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-line bg-raised px-4 py-3 font-mono text-xs text-fg-muted">
                  <Bot className="h-3.5 w-3.5 text-signal animate-pulse" aria-hidden="true" />
                  <span>Analyzing portfolio telemetry...</span>
                </div>
              </div>
            )}

            {/* Quick Suggestion Chips */}
            {activeSuggestions && activeSuggestions.length > 0 && (
              <div className="pt-1">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeSuggestions.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-full border border-line bg-night/80 px-3 py-1.5 text-left font-mono text-[11px] text-fg-muted transition-colors hover:border-signal/60 hover:text-fg"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-night/90 p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Saad's IT ops, OCR, or 9 sites..."
              aria-label="Ask Saad AI a question"
              className="h-10 flex-1 rounded-xl border border-line bg-panel px-3.5 text-[13.5px] text-fg placeholder:text-fg-subtle focus:border-signal focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal text-signal-ink transition-colors hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Saad AI Assistant' : 'Open Saad AI Assistant'}
        className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-panel/95 py-2.5 pl-3.5 pr-4 text-fg shadow-lift backdrop-blur-md transition-all duration-200 hover:border-signal"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-signal text-signal-ink">
          {isOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        <span className="flex flex-col items-start text-left">
          <span className="flex items-center gap-1.5 font-display text-xs font-bold leading-none text-fg">
            <span>Ask Saad AI</span>
            <span
              className="status-dot h-1.5 w-1.5 rounded-full bg-signal"
              aria-hidden="true"
            />
          </span>
          <span className="mt-0.5 font-mono text-[10px] leading-none text-fg-muted">
            Portfolio Assistant
          </span>
        </span>
      </button>
    </div>
  );
}
