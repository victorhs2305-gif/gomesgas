import React from 'react';
import { MapPin, Phone, Clock, Zap, ExternalLink } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import OptimizedImg from './OptimizedImg';
import {
  SERVICE_AREAS,
  PHONE_NUMBER,
  PHONE_TEL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_LINK,
  GOOGLE_MAPS_LINK,
  BUSINESS_HOURS,
  COMPANY_NAME,
} from '../data';

export default function AreasPayment() {
  return (
    <section className="bg-gray-50 py-16 border-b border-gray-200" id="atendimento">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Atendimento Banner */}
        <div className="bg-gradient-to-br from-[#b8181f] via-[#9e1111] to-[#7f0d12] rounded-3xl p-8 sm:p-10 text-white shadow-xl mb-12 text-center relative overflow-hidden border border-amber-400/30">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center space-x-1.5 bg-amber-400 text-gray-950 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>HORÁRIO AMPLIADO</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Atendimento
            </h2>
            <p className="text-sm sm:text-base text-white font-medium max-w-2xl mx-auto leading-relaxed">
              Horários de atendimento geral de{' '}
              <strong className="text-amber-300 font-extrabold">
                {BUSINESS_HOURS.fullText}
              </strong>
            </p>
            <div className="flex flex-wrap items-center justify-center pt-2 text-sm font-bold">
              <a
                href={`tel:${PHONE_TEL}`}
                aria-label={`Ligar para ${PHONE_NUMBER}`}
                className="flex items-center space-x-2 bg-black/25 hover:bg-black/35 border border-amber-300/40 px-5 py-3 rounded-xl transition-colors m-1.5"
              >
                <Phone className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver localização da ${COMPANY_NAME} na Cidade Estrutural / DF no Google Maps (abre em nova aba)`}
                className="flex items-center space-x-2 bg-black/25 hover:bg-black/35 border border-amber-300/40 px-5 py-3 rounded-xl transition-colors m-1.5"
              >
                <MapPin className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>{COMPANY_NAME} • Cidade Estrutural / DF</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90" aria-hidden="true" />
              </a>
            </div>
            <div className="pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Peça seu gás pelo WhatsApp ${WHATSAPP_NUMBER_DISPLAY} (abre em nova aba)`}
                className="inline-flex items-center space-x-2 bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-base py-3.5 px-8 rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <WhatsAppIcon className="w-5 h-5 fill-[#15803d]" />
                <span>Peça seu gás! {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Two Columns / Cards: Áreas de Atendimento + Formas de Pagamento */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Áreas de Atendimento */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-red-100 flex flex-col transition-all duration-300 hover:shadow-2xl">
            
            {/* Header with Icon */}
            <div className="p-8 text-center border-b border-red-50 flex flex-col items-center">
              <div className="bg-red-50 p-4 rounded-2xl mb-4 border border-amber-200" aria-hidden="true">
                <MapPin className="w-8 h-8 text-[#b8181f]" aria-hidden="true" />
              </div>
              <span className="text-[#b8181f] font-black tracking-widest text-xs uppercase">
                Onde Entregamos
              </span>
              <h3 className="text-2xl font-black text-gray-900 mt-2 font-sans">
                ÁREAS DE ATENDIMENTO
              </h3>
            </div>

            {/* List / Grid of Areas */}
            <div className="p-8 flex-grow bg-gradient-to-b from-white to-red-50/20">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICE_AREAS.map((area) => (
                  <li
                    key={area.id}
                    className="flex items-center space-x-3 bg-[#b8181f] text-white px-5 py-4 rounded-2xl shadow-sm hover:scale-[1.01] transition-all duration-200"
                  >
                    <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-amber-300 animate-pulse shrink-0"></span>
                    <span className="font-extrabold text-sm sm:text-base tracking-wide uppercase">
                      {area.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card Footer */}
            <div className="bg-red-50/60 p-6 border-t border-red-100 text-center flex items-center justify-center space-x-2">
              <Zap className="w-5 h-5 text-[#b8181f] fill-amber-400 shrink-0" aria-hidden="true" />
              <span className="text-sm font-bold text-gray-800">
                Depósitos estratégicos no DF!{' '}
                <strong className="text-[#b8181f]">Entrega Rápida</strong>
              </span>
            </div>
          </div>

          {/* Card 2: Formas de Pagamento */}
          <div className="bg-gradient-to-br from-[#b8181f] to-[#8b0f14] rounded-3xl shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl p-6 sm:p-8 border border-amber-400/20">
            
            {/* Header with Icon & Underline */}
            <div className="flex flex-col items-center mb-8">
              <div aria-hidden="true" className="w-16 h-16 rounded-2xl border border-amber-300/40 bg-black/15 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-widest uppercase text-center">
                FORMAS DE PAGAMENTO
              </h3>
              <div aria-hidden="true" className="w-16 h-[2px] bg-amber-400 mt-3 rounded-full"></div>
            </div>

            {/* Payment Options Grid - Row 1: PIX, Dinheiro, Débito/Crédito */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4">
              
              {/* PIX */}
              <div className="bg-white rounded-2xl p-3 sm:p-5 flex flex-col items-center justify-center text-center shadow-md">
                <div className="text-[#008f75] mb-2 shrink-0" aria-hidden="true">
                  <svg className="w-7 h-7 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3L3 12l9 9 9-9-9-9z" />
                    <path d="M12 9l-3 3 3 3 3-3-3-3z" fill="currentColor" />
                  </svg>
                </div>
                <span className="text-[#b8181f] font-black text-xs sm:text-sm tracking-tight uppercase">PIX</span>
              </div>

              {/* Dinheiro */}
              <div className="bg-white rounded-2xl p-3 sm:p-5 flex flex-col items-center justify-center text-center shadow-md">
                <div className="text-[#15803d] mb-2 shrink-0" aria-hidden="true">
                  <svg className="w-7 h-7 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M6 12h.01M18 12h.01" strokeWidth="3" />
                  </svg>
                </div>
                <span className="text-[#b8181f] font-black text-xs sm:text-sm tracking-tight uppercase">Dinheiro</span>
              </div>

              {/* Débito/Crédito */}
              <div className="bg-white rounded-2xl p-3 sm:p-5 flex flex-col items-center justify-center text-center shadow-md">
                <div className="text-[#1a5fb4] mb-2 shrink-0" aria-hidden="true">
                  <svg className="w-7 h-7 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </div>
                <span className="text-[#b8181f] font-black text-[10px] sm:text-xs tracking-tight uppercase whitespace-nowrap">Débito/Crédito</span>
              </div>

            </div>

            {/* Payment Options Grid - Row 2: GÁS DO POVO, CARTÃO GÁS BRB */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              
              {/* Gás do Povo */}
              <div className="bg-white rounded-2xl p-4 flex flex-col items-center justify-between shadow-md min-h-[140px] sm:min-h-[160px]">
                <div className="w-full flex-grow flex items-center justify-center bg-[#f3f4f6] rounded-xl p-3 mb-2 overflow-hidden">
                  <OptimizedImg
                    src="/images/opt/card-social.jpg"
                    alt="Cartão Gás do Povo"
                    width={140}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[#0f2142] font-black text-[10px] sm:text-xs tracking-wider uppercase text-center">GÁS DO POVO</span>
              </div>

              {/* Cartão Gás BRB */}
              <div className="bg-white rounded-2xl p-4 flex flex-col items-center justify-between shadow-md min-h-[140px] sm:min-h-[160px]">
                <div className="w-full flex-grow flex items-center justify-center bg-[#f3f4f6] rounded-xl p-2 mb-2 overflow-hidden">
                  <OptimizedImg
                    src="/images/opt/card-brb.jpg"
                    alt="Cartão Auxílio Gás BRB"
                    width={140}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 object-contain rounded"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[#0f2142] font-black text-[10px] sm:text-xs tracking-wider uppercase text-center">CARTÃO GÁS BRB</span>
              </div>

            </div>

            {/* Footer Notice */}
            <div className="text-center mt-auto pt-2">
              <span className="text-xs font-semibold text-white tracking-wide leading-relaxed block">
                * Aceitamos o Cartão Auxílio Gás do GDF BRB Visa e todos os convênios municipais/sociais!
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
