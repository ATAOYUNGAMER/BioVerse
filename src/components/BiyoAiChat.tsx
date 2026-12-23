import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Loader2, Send, User, X } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import type { BiyoAiChatMessage } from '../types/bioverse';
import { findSiteGuideAnswer, toBiyoAiHistory, toPlainMathText } from '../utils/biyoAi';
import { storage } from '../utils/storage';
import { BiyoAiLogo } from './BiyoAiLogo';

interface BiyoAiChatProps {
  variant?: 'page' | 'drawer';
  onClose?: () => void;
}

export const BiyoAiChat: React.FC<BiyoAiChatProps> = ({ variant = 'page', onClose }) => {
  const { lang, loc } = useBioverse();
  const [messages, setMessages] = useState<BiyoAiChatMessage[]>(() => storage.getBiyoAiChat());
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const t = (trText: string, enText: string) => loc({ tr: trText, en: enText });

  useEffect(() => {
    storage.setBiyoAiChat(messages);
  }, [messages]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, sending]);

  useEffect(() => {
    if (variant === 'drawer') inputRef.current?.focus();
  }, [variant]);

  const suggestions = [
    t('Mitoz ile mayoz arasındaki fark nedir?', 'What is the difference between mitosis and meiosis?'),
    t('Fotosentez nasıl gerçekleşir?', 'How does photosynthesis work?'),
    t('Asit ve baz nedir?', 'What is an acid and a base?'),
    t('9. sınıf test çözmeye nereden başlarım?', 'Where do I start solving Grade 9 tests?'),
  ];

  const send = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || sending) return;
    setInput('');
    setSending(true);

    const nextHistory: BiyoAiChatMessage[] = [
      ...messages,
      { id: `user-${Date.now()}`, role: 'user', content: text, at: Date.now() },
    ];
    setMessages(nextHistory.slice(-40));

    try {
      const res = await fetch('/api/biyo-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: toBiyoAiHistory(nextHistory), lang }),
      });

      let reply = '';
      let errorCode = '';
      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        reply = data.reply?.trim() ?? '';
      } else {
        try {
          const data = (await res.json()) as { error?: string };
          errorCode = data.error ?? '';
        } catch {
          errorCode = '';
        }
      }

      if (!reply) {
        // Sunucu yanıt veremezse: site içi yol tarifi sorularına yerel yanıt.
        const guide = findSiteGuideAnswer(text, lang);
        if (guide) {
          reply = guide;
        } else if (res.status === 503 && errorCode === 'quota') {
          reply = t(
            'Şu anda çok yoğunum. Lütfen birkaç saniye sonra tekrar dene.',
            'I am very busy right now. Please try again in a few seconds.',
          );
        } else if (res.status === 503) {
          reply = t(
            'Biyo AI şu anda yanıt veremiyor. Lütfen biraz sonra tekrar dene.',
            'Biyo AI cannot answer right now. Please try again shortly.',
          );
        } else {
          reply = t(
            'Şu anda yanıt veremiyorum. Lütfen biraz sonra tekrar dene.',
            'I cannot answer right now. Please try again shortly.',
          );
        }
      }

      const assistantMsg: BiyoAiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        // LaTeX/dolar işareti kalıntılarını sade metne çevir.
        content: toPlainMathText(reply),
        at: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg].slice(-40));
    } catch {
      setMessages((prev) =>
        [...prev, {
          id: `assistant-${Date.now()}`,
          role: 'assistant' as const,
          content: t('Sunucuya ulaşamadım. Bağlantını kontrol edip tekrar dene.', 'I could not reach the server. Check your connection and try again.'),
          at: Date.now(),
        }].slice(-40),
      );
    } finally {
      setSending(false);
    }
  };

  const clearChat = () => setMessages([]);

  const renderContent = (content: string) => {
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const rootClass =
    variant === 'drawer'
      ? 'flex flex-col flex-1 min-h-0 bg-white dark:bg-slate-900'
      : 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-[62vh] lg:h-[min(76vh,760px)] min-h-[420px]';

  return (
    <div className={rootClass}>
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <BiyoAiLogo className="w-8 h-8 shrink-0" />
          <div className="min-w-0">
            <span className="block text-sm font-bold text-slate-900 dark:text-white truncate">Biyo AI</span>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {t('Biyoloji · Fizik · Kimya · Matematik', 'Biology · Physics · Chemistry · Math')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={clearChat}
            disabled={messages.length === 0 || sending}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500 disabled:opacity-50"
          >
            <Eraser className="w-3.5 h-3.5" />
            {t('Sohbeti temizle', 'Clear chat')}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t('Biyo AI sohbetini kapat', 'Close Biyo AI chat')}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-center py-6 space-y-3">
            <BiyoAiLogo className="w-14 h-14 mx-auto" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {t('Biyo AI’a bir soru sor', 'Ask Biyo AI a question')}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {t(
                'Örnek: “Kalbin yapısı nasıl?”, “Kuvvet nedir?” veya “Yazılı sınav çalışması nerede?”',
                'Example: “How is the heart built?”, “What is force?” or “Where are the written exam papers?”',
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'assistant' && <BiyoAiLogo className="w-7 h-7 shrink-0 mt-0.5" />}
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
              }`}
            >
              {renderContent(m.role === 'assistant' ? toPlainMathText(m.content) : m.content)}
            </div>
            {m.role === 'user' && (
              <span className="w-7 h-7 rounded-lg bg-slate-900/10 dark:bg-white/10 text-slate-700 dark:text-slate-200 grid place-items-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5" />
              </span>
            )}
          </div>
        ))}

        {sending && (
          <div className="flex gap-2.5 justify-start">
            <BiyoAiLogo className="w-7 h-7 shrink-0" />
            <div className="rounded-2xl px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-300 inline-flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              {t('Düşünüyor...', 'Thinking...')}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
        className="border-t border-slate-200 dark:border-slate-800 p-3 flex items-end gap-2"
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          rows={1}
          maxLength={2000}
          placeholder={loc({ tr: 'Biyoloji, fizik, kimya veya site hakkında sor...', en: 'Ask about biology, physics, chemistry or the site...' })}
          aria-label={t('Biyo AI mesajı', 'Biyo AI message')}
          className="flex-1 resize-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 max-h-32"
        />
        <button
          type="submit"
          disabled={!input.trim() || sending}
          aria-label={t('Gönder', 'Send')}
          className="min-h-[44px] min-w-[44px] px-3.5 rounded-xl bg-emerald-600 text-white grid place-items-center hover:bg-emerald-700 disabled:opacity-50"
        >
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
};
