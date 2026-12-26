import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { WEB_CHAT_WIDGET_SCRIPT } from '@/lib/headScripts';

function initialize(ios = false) {
  const loaded: { src: string; onload?: () => void }[] = [];
  const idle: (() => void)[] = [];
  const events: Record<string, () => void> = {};
  const styles: { textContent?: string; setAttribute: () => void }[] = [];
  const shadowRoot = {
    querySelector: () => styles[0] ?? null,
    appendChild: (style: (typeof styles)[number]) => styles.push(style),
  };
  const context = {
    __isDespiaIOS: ios,
    window: { requestIdleCallback: (callback: () => void) => idle.push(callback) },
    document: {
      readyState: 'loading',
      addEventListener: (name: string, callback: () => void) => { events[name] = callback; },
      querySelector: () => ({ shadowRoot }),
      createElement: () => ({ src: '', setAttribute: () => {} }),
      head: { appendChild: (script: (typeof loaded)[number]) => loaded.push(script) },
    },
  };
  runInNewContext(WEB_CHAT_WIDGET_SCRIPT, context);
  return { loaded, idle, events, styles };
}

describe('web chat startup', () => {
  it('waits for the page and idle time before requesting the widget', () => {
    const result = initialize();
    expect(result.loaded).toHaveLength(0);
    result.events['DOMContentLoaded']();
    expect(result.loaded).toHaveLength(0);
    expect(result.idle).toHaveLength(1);
    result.idle[0]();
    expect(result.loaded.map(script => script.src)).toEqual(['https://skyfree.io/widget.js']);
  });

  it('applies the mobile contact-bar offset once without changing the fullscreen chat', () => {
    const result = initialize();
    result.events['DOMContentLoaded']();
    result.idle[0]();
    result.loaded[0].onload?.();
    result.loaded[0].onload?.();
    expect(result.styles).toHaveLength(1);
    expect(result.styles[0].textContent).toContain('--site-chat-bottom');
    expect(result.styles[0].textContent).toContain('.wrap:not(.t):not(.fs) .panel');
  });

  it('does not schedule or request chat in the iOS wrapper', () => {
    const result = initialize(true);
    expect(result.events).toEqual({});
    expect(result.idle).toHaveLength(0);
    expect(result.loaded).toHaveLength(0);
  });
});