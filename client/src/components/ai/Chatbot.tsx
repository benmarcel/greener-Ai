
import React, { useState, useRef, useEffect } from 'react';
import { aiService } from '../../services/aiService';
import type { ChatMessage } from '../../types';
import LoadingSpinner from '../common/LoadingSpinner';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm your Greener AI assistant. Ask me anything about sustainable living, gardening, composting, or climate action!",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (messageText?: string) => {
    const messageContent = (messageText ?? input).trim();

    if (!messageContent || loading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: messageContent,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await aiService.chat(messageContent);

      const aiMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error: unknown) {
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content:
          "Sorry, I'm having trouble right now. Please try again later.",
        timestamp: new Date(),
      };

      console.error('AI chat error:', error);

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    {
      icon: 'compost',
      label: 'Getting started',
      question: 'How do I start composting?',
    },
    {
      icon: 'potted_plant',
      label: 'Growing food',
      question: 'What vegetables grow well in tropical climates?',
    },
    {
      icon: 'water_drop',
      label: 'Saving resources',
      question: 'How can I save water at home?',
    },
    {
      icon: 'bug_report',
      label: 'Plant care',
      question: 'What are some natural pest control methods?',
    },
  ];

  const handleSuggestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <div className="flex h-[680px] flex-col overflow-hidden rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest shadow-sm sm:h-[720px]">

      {/* Chat header */}
      <header className="flex items-center justify-between gap-4 border-b border-light-outline-variant/60 bg-light-surface-container-lowest px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-light-primary">
            <span className="material-symbols-outlined text-2xl text-light-on-primary">
              eco
            </span>
          </div>

          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Greener AI
            </h2>

            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-light-primary" />
              <span className="text-label-sm text-light-on-surface-variant">
                Your sustainability assistant
              </span>
            </div>
          </div>
        </div>

        <div className="hidden rounded-full bg-light-secondary-container px-3 py-1.5 sm:block">
          <span className="text-label-sm font-semibold text-light-on-secondary-container">
            AI powered
          </span>
        </div>
      </header>

      {/* Messages area */}
      <div
        className="flex-1 space-y-6 overflow-y-auto bg-light-surface px-4 py-6 sm:px-6"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((message, index) => {
          const isUser = message.role === 'user';

          return (
            <div
              key={index}
              className={`flex items-end gap-2.5 ${
                isUser ? 'justify-end' : 'justify-start'
              }`}
            >
              {!isUser && (
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-light-secondary-container">
                  <span className="material-symbols-outlined text-lg text-light-primary">
                    eco
                  </span>
                </div>
              )}

              <div
                className={`max-w-[88%] sm:max-w-[78%] ${
                  isUser ? 'items-end' : 'items-start'
                } flex flex-col`}
              >
                <div
                  className={`rounded-2xl px-4 py-3.5 sm:px-5 ${
                    isUser
                      ? 'rounded-br-sm bg-light-primary text-light-on-primary'
                      : 'rounded-bl-sm border border-light-outline-variant/50 bg-light-surface-container-lowest text-light-on-surface'
                  }`}
                >
                  <p className="whitespace-pre-wrap text-body-md leading-relaxed">
                    {message.content}
                  </p>
                </div>

                <span className="mt-1.5 px-1 text-label-sm text-light-on-surface-variant">
                  {new Date(message.timestamp).toLocaleTimeString(
                    [],
                    {
                      hour: '2-digit',
                      minute: '2-digit',
                    }
                  )}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading indicator */}
        {loading && (
          <div className="flex items-end gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-light-secondary-container">
              <span className="material-symbols-outlined text-lg text-light-primary">
                eco
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl rounded-bl-sm border border-light-outline-variant/50 bg-light-surface-container-lowest px-4 py-3">
              <LoadingSpinner />
              <span className="text-body-sm text-light-on-surface-variant">
                Thinking...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested questions */}
      {messages.length === 1 && !loading && (
        <div className="border-t border-light-outline-variant/50 bg-light-surface-container-lowest px-4 py-5 sm:px-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg text-light-primary">
              lightbulb
            </span>

            <p className="text-label-lg font-semibold text-light-on-surface">
              Not sure where to start?
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {suggestedQuestions.map((item) => (
              <button
                key={item.question}
                type="button"
                onClick={() => handleSuggestionClick(item.question)}
                className="group flex items-center gap-3 rounded-xl border border-light-outline-variant/60 bg-light-surface px-3 py-3 text-left transition-colors hover:border-light-primary hover:bg-light-secondary-container"
              >
                <span className="material-symbols-outlined text-xl text-light-primary">
                  {item.icon}
                </span>

                <span className="min-w-0">
                  <span className="block text-label-sm text-light-on-surface-variant">
                    {item.label}
                  </span>

                  <span className="block text-body-sm font-medium text-light-on-surface">
                    {item.question}
                  </span>
                </span>

                <span className="material-symbols-outlined ml-auto text-lg text-light-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100">
                  arrow_forward
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message composer */}
      <footer className="border-t border-light-outline-variant/60 bg-light-surface-container-lowest p-4 sm:p-5">
        <div className="flex items-end gap-2 rounded-2xl border border-light-outline-variant bg-light-surface p-2 transition-colors focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/15">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask about gardening, sustainability..."
            aria-label="Type your message"
            rows={2}
            className="max-h-32 min-h-12 flex-1 resize-none bg-transparent px-3 py-2.5 text-body-md text-light-on-surface outline-none placeholder:text-light-on-surface-variant"
          />

          <button
            type="button"
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-light-primary text-light-on-primary transition-colors hover:bg-light-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span className="material-symbols-outlined">
              send
            </span>
          </button>
        </div>

        <p className="mt-2 text-center text-label-sm text-light-on-surface-variant">
          Press Enter to send · Shift + Enter for a new line
        </p>
      </footer>
    </div>
  );
};

export default Chatbot;
