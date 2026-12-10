import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS, COMPANY_NAME } from '../data';

export default function FAQ() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-white py-16 border-b border-gray-100" id="duvidas">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 border border-amber-400 bg-red-50 text-[#b8181f] font-extrabold text-xs px-5 py-1.5 rounded-full uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-[#b8181f]" aria-hidden="true" />
            <span>TIRA-DÚVIDAS</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight sm:text-4xl">
            Perguntas Frequentes sobre a {COMPANY_NAME}
          </h2>
          <p className="mt-3 text-base text-gray-700 font-sans">
            Tire suas principais dúvidas sobre entrega, formas de pagamento, horários de atendimento e segurança.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const questionId = `faq-question-${faq.id}`;
            const answerId = `faq-answer-${faq.id}`;
            return (
              <div
                key={faq.id}
                className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden transition-all duration-200"
              >
                {/* Accordion Button Trigger */}
                <button
                  type="button"
                  id={questionId}
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="w-full flex items-center justify-between text-left p-6 font-extrabold text-gray-900 text-sm sm:text-base hover:bg-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8181f] focus-visible:ring-inset"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-[#b8181f] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Collapsible Content Panel */}
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                  className={isOpen ? 'border-t border-gray-200/80' : undefined}
                >
                  <div className="p-6 text-gray-700 text-sm sm:text-base font-sans leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
