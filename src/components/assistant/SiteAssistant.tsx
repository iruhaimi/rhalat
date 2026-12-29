import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import ReactMarkdown from 'react-markdown';
import { Headset, Loader2, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackConversion } from '@/lib/gtagEvents';
import { ADS_CAMPAIGN } from '@/config/adsCampaign';
import { askSiteAssistant } from '@/lib/siteAssistant.functions';
import {
  ASSISTANT_LIMITS,
  assistantWhatsAppUrl,
  detectAssistantLang,
  handoffReply,
  screenMessage,
} from '@/lib/siteAssistantRules';

type ChatMessage = { id: number; role: 'user' | 'assistant'; content: string; handoff?: boolean };

const QUICK_QUESTIONS = {
  ar: ['ما الدول المتاحة؟', 'ما مستندات تأشيرة شنغن؟', 'كم سعر تأشيرة أمريكا؟'],
  en: ['Which countries are available?', 'What documents does Schengen need?', 'How much is the USA visa service?'],
} as const;

export default function SiteAssistant() {
  const { direction } = useLanguage();
  const lang = direction === 'rtl' ? 'ar' : 'en';
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [ended, setEnded] = useState(false);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  const ask = useServerFn(askSiteAssistant);
  const mutation = useMutation({ mutationFn: ask });

  const userQuestions = messages.filter(message => message.role === 'user').map(message => message.content);
  const remaining = Math.max(0, ASSISTANT_LIMITS.maxUserTurns - userQuestions.length);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, mutation.isPending]);

  const push = (role: ChatMessage['role'], content: string, handoff = false) => {
    setMessages(previous => [...previous, { id: nextId.current++, role, content, handoff }]);
    if (handoff) setEnded(true);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || mutation.isPending || ended) return;
    setInput('');
    push('user', text);

    // Rule-breaking messages are handed off here and never reach the paid model.
    const screened = screenMessage(text, userQuestions.length);
    if (!screened.ok) {
      push('assistant', handoffReply(detectAssistantLang(text), screened.reason), true);
      return;
    }

    mutation.mutate(
      { data: { message: text, previousQuestions: userQuestions } },
      {
        onSuccess: answer => {
          const lastAllowed = userQuestions.length + 1 >= ASSISTANT_LIMITS.maxUserTurns;
          push('assistant', answer.reply, answer.handoff);
          if (!answer.handoff && lastAllowed) push('assistant', handoffReply(lang, 'turn_limit'), true);
        },
        onError: () => push('assistant', handoffReply(lang, 'unavailable'), true),
      },
    );
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };

  const restart = () => {
    setMessages([]);
    setEnded(false);
    setInput('');
  };

  const onWhatsApp = () => {
    trackConversion('generate_lead', { source: 'site_assistant', channel: 'whatsapp' }, ADS_CAMPAIGN.conversionDestination);
  };

  const whatsappLink = (
    <a
      href={assistantWhatsAppUrl(lang)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onWhatsApp}
      className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-success px-4 text-sm font-semibold text-success-foreground transition-colors hover:bg-success/90"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {t('تحدث مع موظف عبر واتساب', 'Talk to our team on WhatsApp')}
    </a>
  );

  return (
    <div
      dir={direction}
      className="fixed right-4 z-50 flex flex-col items-end gap-3"
      style={{ bottom: 'calc(var(--site-chat-bottom, 1rem) + var(--safe-area-bottom, 0px))' }}
    >
      {open && (
        <section
          role="dialog"
          aria-label={t('مساعد الموقع', 'Website assistant')}
          className="flex max-h-[min(34rem,calc(100dvh-8rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl"
        >
          <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 bg-primary px-4 py-3 text-primary-foreground">
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold">{t('مساعد عطلات رحلاتكم', 'Visa Faster assistant')}</h2>
              <p className="text-xs opacity-85">{t('مساعد آلي يجيب عن خدمات الموقع فقط', 'Automated assistant for website services only')}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 0 && (
                <button type="button" onClick={restart} aria-label={t('محادثة جديدة', 'New chat')} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-primary-foreground/15">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button type="button" onClick={() => setOpen(false)} aria-label={t('إغلاق المساعد', 'Close assistant')} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-primary-foreground/15">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3" aria-live="polite">
            <p className="text-sm leading-relaxed text-foreground">
              {t(
                'أهلًا بك. اسألني عن الدول المتاحة، المستندات المطلوبة، أو أسعار الخدمة. للأسئلة الأخرى يخدمك موظفونا عبر واتساب.',
                'Welcome. Ask me about available countries, required documents or service prices. For anything else, our team helps on WhatsApp.',
              )}
            </p>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {QUICK_QUESTIONS[lang].map(question => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => send(question)}
                    className="min-h-9 rounded-full border border-primary/25 bg-background px-3 text-xs font-medium text-primary transition-colors hover:bg-accent"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
            {messages.map(message => message.role === 'user' ? (
              <div key={message.id} className="flex justify-start">
                <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-primary px-3 py-2 text-sm text-primary-foreground">{message.content}</p>
              </div>
            ) : (
              <div key={message.id} className="space-y-2 text-sm leading-relaxed text-foreground [&_a]:text-primary [&_a]:underline [&_ol]:list-decimal [&_ol]:ps-5 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:ps-5">
                <ReactMarkdown
                  allowedElements={['p', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'br']}
                  unwrapDisallowed
                  components={{ a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> }}
                >
                  {message.content}
                </ReactMarkdown>
                {message.handoff && whatsappLink}
              </div>
            ))}
            {mutation.isPending && (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                {t('يكتب المساعد…', 'Assistant is typing…')}
              </p>
            )}
          </div>

          <footer className="border-t border-border bg-background px-3 py-3">
            {ended ? (
              <p className="text-center text-xs text-muted-foreground">
                {t('انتهت هذه المحادثة. أكمل مع موظف عبر واتساب أو ابدأ محادثة جديدة.', 'This chat has ended. Continue on WhatsApp or start a new chat.')}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="space-y-2">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
                  <textarea
                    value={input}
                    onChange={event => setInput(event.target.value.slice(0, ASSISTANT_LIMITS.maxMessageChars))}
                    onKeyDown={event => {
                      if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send(input); }
                    }}
                    rows={2}
                    maxLength={ASSISTANT_LIMITS.maxMessageChars}
                    aria-label={t('اكتب سؤالك', 'Type your question')}
                    placeholder={t('اكتب سؤالك عن التأشيرة…', 'Ask about a visa service…')}
                    className="min-h-11 w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <Button type="submit" size="icon" className="h-11 w-11 shrink-0" disabled={!input.trim() || mutation.isPending} aria-label={t('إرسال', 'Send')}>
                    <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </Button>
                </div>
                <p className="flex justify-between text-[11px] text-muted-foreground">
                  <span>{t(`متبقٍّ ${remaining} أسئلة`, `${remaining} questions left`)}</span>
                  <span dir="ltr">{input.length}/{ASSISTANT_LIMITS.maxMessageChars}</span>
                </p>
              </form>
            )}
          </footer>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={open ? t('إغلاق المساعد', 'Close assistant') : t('افتح مساعد الموقع', 'Open website assistant')}
        className="flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-primary px-3 text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-4"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Headset className="h-5 w-5" aria-hidden="true" />}
        {!open && <span className="hidden text-sm font-medium sm:inline-block">{t('اسأل المساعد', 'Ask the assistant')}</span>}
      </button>
    </div>
  );
}
