import React from 'react';
import { Building2 } from 'lucide-react';
import { ABOUT_IMAGES, COMPANY_NAME } from '../data';

export default function FacilitiesSection() {
  return (
    <section
      className="bg-gray-50 py-14 lg:py-16 border-b border-gray-200"
      id="instalacoes"
      aria-labelledby="instalacoes-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 border border-amber-400 bg-red-50 text-[#b8181f] font-extrabold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            <Building2 className="w-4 h-4 text-[#b8181f]" aria-hidden="true" />
            <span>ESTRUTURA GOMES GÁS</span>
          </div>
          <h2
            id="instalacoes-heading"
            className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight"
          >
            Conheça nossas instalações
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-gray-700 font-sans">
            Depósito estruturado, organizado e autorizado para atender você e sua família com segurança.
          </p>
        </div>

        {/* 2 Real Depot Photos Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="group rounded-3xl overflow-hidden shadow-xl border-4 border-amber-400 bg-white aspect-[4/3]">
            <img
              src={ABOUT_IMAGES.entrance}
              alt={`Revenda Autorizada ${COMPANY_NAME} — Entrada e atendimento`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>

          <div className="group rounded-3xl overflow-hidden shadow-xl border-4 border-amber-400 bg-white aspect-[4/3]">
            <img
              src={ABOUT_IMAGES.facade}
              alt={`Fachada oficial ${COMPANY_NAME} — Revenda Autorizada Nacional Gás`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
