import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/faq';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E9EAE8] border-y border-[#E9EAE8]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id} className="bg-white">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#102754] cursor-pointer"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-display text-sm font-semibold text-[#F9C52B] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-bold text-[#071B46] leading-snug">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#071B46] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#071B46]' : 'text-[#4B5563]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pl-9 pr-4 sm:pr-12"
            >
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-3xl">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
