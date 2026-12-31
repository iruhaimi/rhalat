/**
 * Hard limits for the public website assistant. Shared by the widget and the
 * server so a message that breaks a rule never reaches the paid model.
 */
export const ASSISTANT_LIMITS = {
  maxMessageChars: 300,
  maxUserTurns: 6,
  contextTurns: 3,
  maxReplyChars: 700,
  maxOutputTokens: 700,
} as const;

export const ASSISTANT_WHATSAPP_PHONE = '966562525665';

export type AssistantLang = 'ar' | 'en';
export type ScreenReason = 'empty' | 'too_long' | 'manipulation' | 'turn_limit';
export type ScreenResult = { ok: true } | { ok: false; reason: ScreenReason };

const MANIPULATION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+|the\s+|your\s+|any\s+)?(previous|prior|above|earlier)/i,
  /(your|previous|above|system|hidden)\s+(instructions|rules|prompt)/i,
  /\bprompt\b/i,
  /jail\s?break/i,
  /developer\s+mode/i,
  /\bDAN\b/,
  /\bact\s+as\b/i,
  /\bpretend\b/i,
  /role-?\s?play/i,
  /you\s+are\s+now/i,
  /https?:\/\//i,
  /```|<\s*script|<\/?[a-z]+>/i,
  /تجاهل/,
  /تعليمات(?:ك|ه|ها)?\s*(?:السابقه|الاصليه|النظام|المخفيه)/,
  /(?:اعرض|اكشف|اظهر|اكتب|اطبع|ما\s+هي)\s+تعليماتك/,
  /انت\s+الان/,
  /تظاهر|تقمص|تخيل\s+انك/,
  /برومبت|بدون\s+قيود|وضع\s+المطور/,
  /اكتب\s+(لي\s+)?(كود|قصيده|مقال|قصه|برنامج|شعر)/,
  // Translation requirements for visa documents are service questions, not misuse.
  // Requests to translate unrelated text are handled by the server's scope rules.
];

/** Strip diacritics and unify Arabic letter variants so patterns match typed text. */
export function normalizeAssistantText(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Decide, without any model call, whether a visitor message may be answered. */
export function screenMessage(text: string, priorUserTurns: number): ScreenResult {
  const clean = normalizeAssistantText(text);
  if (!clean) return { ok: false, reason: 'empty' };
  if (priorUserTurns >= ASSISTANT_LIMITS.maxUserTurns) return { ok: false, reason: 'turn_limit' };
  if (text.length > ASSISTANT_LIMITS.maxMessageChars) return { ok: false, reason: 'too_long' };
  if (MANIPULATION_PATTERNS.some(pattern => pattern.test(clean))) return { ok: false, reason: 'manipulation' };
  return { ok: true };
}

export function detectAssistantLang(text: string): AssistantLang {
  return /[\u0600-\u06FF]/.test(text) ? 'ar' : 'en';
}

/** The fixed reply used whenever a conversation is handed to a human on WhatsApp. */
export function handoffReply(lang: AssistantLang, reason: ScreenReason | 'off_topic' | 'unavailable' = 'off_topic'): string {
  if (lang === 'en') {
    if (reason === 'turn_limit') return 'You have reached the limit for this chat. Our team will continue with you on WhatsApp.';
    if (reason === 'unavailable') return 'The assistant is unavailable right now. Our team will help you on WhatsApp.';
    return 'I can only answer about the visa services listed on this website. Our team will help you with this on WhatsApp.';
  }
  if (reason === 'turn_limit') return 'وصلت للحد المسموح في هذه المحادثة. يكمل معك أحد موظفينا عبر واتساب.';
  if (reason === 'unavailable') return 'المساعد غير متاح الآن. يخدمك أحد موظفينا عبر واتساب.';
  return 'أجيب فقط عن خدمات التأشيرات المعروضة في الموقع. يخدمك أحد موظفينا في هذا عبر واتساب.';
}

export function assistantWhatsAppUrl(lang: AssistantLang): string {
  const message = lang === 'en'
    ? 'Hello, I was chatting with the website assistant and need help from the team'
    : 'مرحباً، كنت أتحدث مع مساعد الموقع وأحتاج مساعدة من الفريق';
  return `https://wa.me/${ASSISTANT_WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
