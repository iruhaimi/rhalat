// Inline document-head scripts. Order matters: consent defaults before any Google tag.
const analyticsId = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY;
export const GOOGLE_ANALYTICS_ID = typeof analyticsId === 'string' && /^G-[A-Z0-9]+$/.test(analyticsId) ? analyticsId : '';
export const CLICKJACKING_SCRIPT = "      (function () {\n        try {\n          if (window.top !== window.self) {\n            // Native WebViews (Capacitor) legitimately host us at capacitor://localhost.\n            var __proto = (window.location && window.location.protocol) || '';\n            if (__proto === 'http:' || __proto === 'https:') {\n              try { window.top.location = window.self.location.href; }\n              catch (e) { document.documentElement.style.display = 'none'; }\n            }\n          }\n        } catch (e) { /* cross-origin \u2014 ignore */ }\n      })();\n    ";
export const CONSENT_DEFAULTS_SCRIPT = "      // iOS App Store compliance: fully disable Google Ads/gtag inside the\n      // Despia iOS WebView so the app collects no advertising/tracking data\n      // and does not require Apple's App Tracking Transparency prompt.\n      // Web (all other browsers, including Despia Android) is unchanged.\n      var __isDespiaIOS = /despia-iphone|despia-ipad/i.test(\n        (typeof navigator !== 'undefined' && navigator.userAgent) || ''\n      );\n      if (__isDespiaIOS) {\n        window.dataLayer = [];\n        window.gtag = function () {};\n      } else {\n      window.dataLayer = window.dataLayer || [];\n      function gtag(){dataLayer.push(arguments);}\n      window.gtag = window.gtag || gtag;\n      // Tag Assistant debug override: ?ta_debug=1 grants consent so Tag Assistant\n      // can detect the tag fully. Persisted in localStorage. ?ta_debug=0 clears it.\n      // Production users are unaffected \u2014 defaults remain 'denied'.\n      var __taDebug = false;\n      try {\n        var __p = new URLSearchParams(window.location.search);\n        if (__p.get('ta_debug') === '1') localStorage.setItem('ta_debug', '1');\n        if (__p.get('ta_debug') === '0') localStorage.removeItem('ta_debug');\n        __taDebug = localStorage.getItem('ta_debug') === '1';\n      } catch (e) {}\n      if (__taDebug) {\n        gtag('consent', 'default', {\n          ad_storage: 'granted',\n          ad_user_data: 'granted',\n          ad_personalization: 'granted',\n          analytics_storage: 'granted',\n          functionality_storage: 'granted',\n          security_storage: 'granted'\n        });\n      } else {\n        gtag('consent', 'default', {\n          ad_storage: 'denied',\n          ad_user_data: 'denied',\n          ad_personalization: 'denied',\n          analytics_storage: 'denied',\n          functionality_storage: 'granted',\n          security_storage: 'granted',\n          wait_for_update: 500\n        });\n        gtag('set', 'ads_data_redaction', true);\n        gtag('set', 'url_passthrough', true);\n      }\n      }\n    ";
export const CAMPAIGN_TAG_MANAGER_SCRIPT = "      if (!__isDespiaIOS) {\n        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });\n        var __gtm = document.createElement('script');\n        __gtm.async = true;\n        __gtm.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TVXFHMFW';\n        document.head.appendChild(__gtm);\n      }\n    ";
export const GOOGLE_ADS_SCRIPT = `
      // Share the existing Google tag; never load tracking in Despia iOS.
      if (!__isDespiaIOS) {
        var __s = document.createElement('script');
        __s.async = true;
        __s.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18502036693';
        document.head.appendChild(__s);
        gtag('set', 'developer_id.dZjgwMW', true);
        gtag('set', 'send_page_view', false);
        gtag('js', new Date());
        ${GOOGLE_ANALYTICS_ID ? `gtag('config', '${GOOGLE_ANALYTICS_ID}', { send_page_view: false });` : ''}
        gtag('config', 'AW-18502036693', { send_page_view: false });
      }
    `;
export const ORGANIZATION_JSON_LD = "{\n        \"@context\": \"https://schema.org\",\n        \"@graph\": [\n          {\n            \"@type\": \"TravelAgency\",\n            \"@id\": \"https://visafaster.com/#agency\",\n            \"name\": \"\u0639\u0637\u0644\u0627\u062a \u0631\u062d\u0644\u0627\u062a\u0643\u0645\",\n            \"alternateName\": \"ATILAT RAHLA TAKUM\",\n            \"url\": \"https://visafaster.com/\",\n            \"logo\": \"https://visafaster.com/pwa-512x512.png\",\n            \"image\": \"https://visafaster.com/app-icon-1024.png\",\n            \"priceRange\": \"$$\",\n            \"address\": {\n              \"@type\": \"PostalAddress\",\n              \"streetAddress\": \"Ubay Bin Moaath Alansari Rd, Al-Rabi'\",\n              \"addressLocality\": \"Riyadh\",\n              \"addressCountry\": \"SA\"\n            },\n            \"contactPoint\": {\n              \"@type\": \"ContactPoint\",\n              \"telephone\": \"+966562525665\",\n              \"contactType\": \"customer service\",\n              \"areaServed\": \"SA\",\n              \"availableLanguage\": [\"Arabic\", \"English\"]\n            }\n          },\n          {\n            \"@type\": \"WebSite\",\n            \"name\": \"\u0639\u0637\u0644\u0627\u062a \u0631\u062d\u0644\u0627\u062a\u0643\u0645\",\n            \"url\": \"https://visafaster.com/\",\n            \"inLanguage\": \"ar\"\n          }\n        ]\n      }";

export const WEB_CHAT_WIDGET_SCRIPT = `
      // Skyfree web chat widget; skipped in Despia iOS like other third-party scripts.
      if (!__isDespiaIOS) {
        window.webChatConfig = { siteId: '02160242-4209-42f2-953e-3f7170d9aa22', siteHost: 'https://skyfree.io' };
        function __positionChat() {
          var host = document.querySelector('sf-chat-widget');
          if (!host || !host.shadowRoot || host.shadowRoot.querySelector('[data-site-chat-position]')) return;
          var style = document.createElement('style');
          style.setAttribute('data-site-chat-position', '');
          style.textContent = '@media (max-width: 767px) { .wrap:not(.t) .launcher { bottom: calc(var(--site-chat-bottom, 20px) + env(safe-area-inset-bottom, 0px)); } .wrap:not(.t):not(.fs) .panel { bottom: calc(var(--site-chat-bottom, 20px) + var(--widget-launcher-size) + 12px + env(safe-area-inset-bottom, 0px)); } }';
          host.shadowRoot.appendChild(style);
        }
        function __loadChat() {
          var __wc = document.createElement('script');
          __wc.async = true;
          __wc.src = 'https://skyfree.io/widget.js';
          __wc.onload = __positionChat;
          (document.body || document.head).appendChild(__wc);
        }
        // Give the first paint priority; a stable URL lets the browser reuse the widget.
        function __scheduleChat() {
          if (window.requestIdleCallback) window.requestIdleCallback(__loadChat, { timeout: 2000 });
          else window.setTimeout(__loadChat, 0);
        }
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __scheduleChat, { once: true });
        else __scheduleChat();
      }
    `;

export const HEAD_SCRIPTS_IN_ORDER = [
  CLICKJACKING_SCRIPT,
  CONSENT_DEFAULTS_SCRIPT,
  GOOGLE_ADS_SCRIPT,
  CAMPAIGN_TAG_MANAGER_SCRIPT,
  WEB_CHAT_WIDGET_SCRIPT,
];
