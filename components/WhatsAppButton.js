'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';

const FAQS = [
  {
    question: 'What kinds of properties do you help with?',
    answer: 'We help with residential and commercial properties, plots, constructed homes, and land development across Chennai.',
  },
  {
    question: 'Where are you located?',
    answer: `Our offices are in Red Hills and Kolathur, Chennai. You can call ${SITE.phoneDisplay} for directions or to arrange a visit.`,
  },
  {
    question: 'How do I enquire about a project?',
    answer: 'Open Our Projects, choose a project, and use its enquiry button. You can also call or message us on WhatsApp.',
  },
  {
    question: 'Can you help with buying or selling plots?',
    answer: 'Yes. We assist with buying and selling residential plots and constructed homes. Share the area and your requirements with our team.',
  },
  {
    question: 'How can I check price and availability?',
    answer: 'Prices, availability, approvals, and timelines depend on the specific project. Contact our team for the latest confirmed details.',
  },
];

export default function WhatsAppButton() {
  const phoneNumber = SITE.phoneE164.replace(/\D/g, '');
  const robotRef = useRef(null);
  const chatRef = useRef(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const robot = robotRef.current;
    if (!robot) return undefined;

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = robot.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      robot.style.setProperty('--look-x', `${(dx / distance) * 1.1}px`);
      robot.style.setProperty('--look-y', `${(dy / distance) * 1.1}px`);
    };
    const resetGaze = () => {
      robot.style.setProperty('--look-x', '0px');
      robot.style.setProperty('--look-y', '0px');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', resetGaze);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', resetGaze);
    };
  }, []);

  useEffect(() => {
    if (chatOpen && chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatOpen, messages]);

  const askQuestion = (faq) => {
    setMessages((current) => [...current, faq]);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-center gap-2">
      {chatOpen ? (
        <section
          className="absolute bottom-[calc(100%+0.75rem)] right-0 flex max-h-[min(32rem,calc(100vh-11rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-2xl"
          role="dialog"
          aria-label="Smart Home Properties quick answers"
        >
          <header className="flex items-center justify-between gap-gutter-sm bg-dark-surface px-gutter-md py-gutter-sm text-dark-on-surface">
            <div>
              <h2 className="font-headline text-title-md">Smart Home Assistant</h2>
              <p className="font-body text-body-sm text-dark-on-surface-variant">Quick answers · Chennai</p>
            </div>
            <button type="button" onClick={() => setChatOpen(false)} aria-label="Close chat" className="inline-flex h-9 w-9 items-center justify-center rounded-full text-dark-on-surface hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <div ref={chatRef} className="flex flex-col gap-gutter-md overflow-y-auto p-gutter-md">
            <p className="max-w-[90%] self-start rounded-2xl rounded-bl-sm bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface">
              Hi! Choose a question below and I’ll share a quick answer.
            </p>
            {messages.map((message, index) => (
              <div key={`${message.question}-${index}`} className="flex flex-col gap-gutter-sm">
                <p className="max-w-[90%] self-end rounded-2xl rounded-br-sm bg-light-primary px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-primary">{message.question}</p>
                <p className="max-w-[90%] self-start rounded-2xl rounded-bl-sm bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface">{message.answer}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2 border-t border-light-outline-variant p-gutter-md">
            <p className="font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">Common questions</p>
            <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">
              {FAQS.map((faq) => (
                <button key={faq.question} type="button" onClick={() => askQuestion(faq)} className="rounded-xl border border-light-outline-variant px-gutter-md py-gutter-sm text-left font-body text-body-sm text-light-on-surface transition-colors hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {faq.question}
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <div
        ref={robotRef}
        className="relative inline-flex h-16 w-14 items-center justify-center drop-shadow-lg"
        title={chatOpen ? 'Close quick answers' : 'Open quick answers'}
      >
        <button type="button" onClick={() => setChatOpen((open) => !open)} aria-label={chatOpen ? 'Close quick answers' : 'Open quick answers'} aria-expanded={chatOpen} className="absolute inset-0 z-10 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
        <svg viewBox="0 0 90 116" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="robotShell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f7fbff" />
              <stop offset="0.55" stopColor="#bdcad4" />
              <stop offset="1" stopColor="#718394" />
            </linearGradient>
            <linearGradient id="robotBody" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor="#f4f8fb" />
              <stop offset="1" stopColor="#91a3b2" />
            </linearGradient>
            <linearGradient id="robotBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8be8ff" />
              <stop offset="1" stopColor="#168dd2" />
            </linearGradient>
          </defs>
          <path d="M45 13V7" stroke="#4bc8f5" strokeWidth="3" strokeLinecap="round" />
          <circle cx="45" cy="6" r="3.5" fill="#67d9ff" />
          <path d="M20 34c-5-2-7 3-6 8l2 8c1 4 5 5 9 2m40-18c5-2 7 3 6 8l-2 8c-1 4-5 5-9 2" fill="url(#robotBlue)" stroke="#38647f" strokeWidth="1.5" />
          <rect x="20" y="16" width="50" height="39" rx="19" fill="url(#robotShell)" stroke="#eaf5fc" strokeWidth="1.5" />
          <rect x="26" y="22" width="38" height="25" rx="10" fill="#07182a" />
          <circle cx="36" cy="34" r="4" fill="#8ff0ff" />
          <circle cx="54" cy="34" r="4" fill="#8ff0ff" />
          <circle className="robot-pupil" cx="36" cy="34" r="1.7" fill="#06394c" />
          <circle className="robot-pupil" cx="54" cy="34" r="1.7" fill="#06394c" />
          <path d="M38 41c4 3 10 3 14 0" fill="none" stroke="#72e5fb" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M25 57c-6 4-9 11-9 19v10c0 4 3 7 7 7h44c4 0 7-3 7-7V76c0-8-3-15-9-19-6 4-11 6-20 6s-14-2-20-6Z" fill="url(#robotBody)" stroke="#e6f1f7" strokeWidth="1.5" />
          <ellipse cx="45" cy="78" rx="12" ry="9" fill="#d4e0e8" opacity=".85" />
          <path d="M23 89 18 99m49-10 5 10" stroke="#9aabba" strokeWidth="7" strokeLinecap="round" />
          <path d="M16 99c-3-2-6 1-5 4 1 3 5 4 8 2l3-3m45-3c3-2 6 1 5 4-1 3-5 4-8 2l-3-3" fill="url(#robotBlue)" stroke="#38647f" strokeWidth="1.2" />
          <path d="M34 96v8m22-8v8" stroke="#718394" strokeWidth="7" strokeLinecap="round" />
          <path d="M28 106h12m12 0h12" stroke="url(#robotBlue)" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>
      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Smart Home Properties on WhatsApp"
        title="Chat with us on WhatsApp"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#25D366]"
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M16.04 3.2A12.7 12.7 0 0 0 5.1 22.36L3.3 28.9l6.7-1.75A12.7 12.7 0 1 0 16.04 3.2Zm0 23.1c-1.95 0-3.86-.52-5.53-1.5l-.4-.24-3.97 1.04 1.06-3.86-.26-.4a10.4 10.4 0 1 1 9.1 4.96Zm5.72-7.8c-.31-.16-1.85-.91-2.14-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-.99 1.23-.18.21-.36.24-.67.08-.31-.16-1.31-.48-2.5-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.72-.97-2.35-.25-.61-.51-.53-.71-.54l-.61-.01c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.61s1.13 3.03 1.29 3.24c.16.21 2.22 3.39 5.37 4.75.75.32 1.33.51 1.78.65.75.24 1.43.2 1.97.12.6-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z" />
        </svg>
      </a>
    </div>
  );
}
