import React from 'react';
import { Phone, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import GomesGasLogo from './GomesGasLogo';
import {
  PHONE_NUMBER,
  PHONE_TEL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_LINK,
  COMPANY_NAME,
  BUSINESS_HOURS,
} from '../data';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-red-50/80 via-amber-50/20 to-gray-50 pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-gray-200">
      {/* Background Decorative Accents */}
      <div aria-hidden="true" className="absolute top-0 right-0 w-96 h-96 bg-red-500/15 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none"></div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400/20 blur-3xl rounded-full -ml-20 -mb-20 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Pill badge */}
            <div className="inline-flex items-center space-x-2 bg-[#b8181f] text-white font-extrabold text-xs px-4 py-1.5 rounded-full tracking-wider uppercase shadow-md shadow-red-700/20 border border-amber-400/50">
              <Sparkles className="w-4 h-4 animate-spin text-amber-300" aria-hidden="true" />
              <span>ENTREGA IMEDIATA!</span>
            </div>

            {/* Main Headline */}
            <h1 className="!mt-4 text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]">
              {COMPANY_NAME}.{' '}
              <span className="text-[#b8181f] relative inline-block">
                Entrega em até 25 Minutos.
                <span aria-hidden="true" className="absolute bottom-1 left-0 w-full h-2.5 bg-amber-300/60 -z-10 rounded-full"></span>
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Revendedor autorizado <strong className="text-gray-900">Nacional Gás</strong> certificado pela <strong className="text-gray-900">ANP</strong> com garantia de procedência e lacre de segurança. Atendemos com botijões P8, P13, P20 e P45 direto na sua porta!
            </p>

            {/* Action buttons — Número da Estrutural como geral da página */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-cta"
                aria-label={`Peça seu gás pelo WhatsApp da Cidade Estrutural ${WHATSAPP_NUMBER_DISPLAY} (abre em nova aba)`}
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-[#15803d] hover:bg-[#166534] text-white font-black text-base sm:text-lg py-4 px-7 rounded-2xl shadow-lg shadow-green-700/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <WhatsAppIcon className="w-6 h-6 fill-white shrink-0" />
                <span>Peça seu gás! {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                href={`tel:${PHONE_TEL}`}
                id="hero-phone-cta"
                aria-label={`Ligar para a Cidade Estrutural ${PHONE_NUMBER}`}
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-[#b8181f] hover:bg-[#991b1b] text-white font-bold text-base sm:text-lg py-4 px-7 rounded-2xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 border border-amber-400/60"
              >
                <Phone className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>{PHONE_NUMBER}</span>
              </a>
            </div>

            {/* Hours footer */}
            <p className="text-xs text-gray-700 font-mono flex items-center justify-center lg:justify-start space-x-2 font-semibold">
              <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-ping shrink-0"></span>
              <span>Horários: {BUSINESS_HOURS.fullText}</span>
            </p>
          </div>

          {/* Right Column: Gomes Gás Emblem Display Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group">
              {/* Spinning background light rings */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-[#c81e25] via-orange-500 to-amber-400 rounded-full blur-2xl opacity-30 group-hover:opacity-45 transition-opacity duration-300 pointer-events-none"></div>
              
              {/* Circular framing border */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-b from-amber-400 via-orange-500 to-[#b8181f] shadow-2xl border border-amber-300">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#d92027] via-[#b8181f] to-[#7f0d12] flex items-center justify-center relative shadow-inner px-4">
                  <div
                    aria-hidden="true"
                    className="absolute inset-3 rounded-full border border-amber-300/35 pointer-events-none"
                  />
                  <GomesGasLogo
                    theme="dark"
                    size="lg"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Tagline Badge Ribbon underneath the circle */}
              <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-amber-400 text-gray-950 py-2.5 px-6 rounded-xl shadow-xl border-2 border-[#b8181f] font-black text-center text-xs sm:text-sm tracking-wider uppercase animate-bounce">
                REVENDEDOR AUTORIZADO
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
