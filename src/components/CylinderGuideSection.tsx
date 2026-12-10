import React from 'react';
import { Phone, Flame } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  PROMO_BANNER_IMAGE,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER_DISPLAY,
  PHONE_NUMBER,
  PHONE_TEL,
  COMPANY_NAME,
} from '../data';

export default function CylinderGuideSection() {
  return (
    <section
      className="bg-gradient-to-br from-[#b8181f] via-[#9e1111] to-[#7f0d12] py-16 text-white border-b border-red-900"
      id="tamanhos-gas"
      aria-labelledby="tamanhos-gas-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Attached Promotional Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400 max-w-md w-full bg-[#9e1111]">
              <img
                src={PROMO_BANNER_IMAGE}
                alt={`${COMPANY_NAME} — Gás do tamanho da sua necessidade: P13, P20 e P45`}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>

          {/* Right: Text & Direct Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-amber-400 text-gray-950 font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
              <Flame className="w-4 h-4 text-[#b8181f]" aria-hidden="true" />
              <span>GÁS DO TAMANHO DA SUA NECESSIDADE</span>
            </div>

            <h2 id="tamanhos-gas-heading" className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-white">
              Escolha o botijão ideal para sua casa ou negócio
            </h2>

            <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed bg-black/20 border border-amber-400/35 rounded-2xl p-6 shadow-inner">
              💨 O Gás P45 é perfeito para fogões industriais, enquanto o Gás P13 é ideal para uso residencial e o Gás P20, é especialmente projetado para ser utilizado em empilhadeiras industriais. Seja qual for sua necessidade, temos a opção certa para você.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Peça o seu agora pelo WhatsApp ${WHATSAPP_NUMBER_DISPLAY} (abre em nova aba)`}
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-base py-4 px-7 rounded-2xl shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5 fill-[#15803d]" />
                <span>Peça o seu agora! {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                href={`tel:${PHONE_TEL}`}
                aria-label={`Ligar para ${PHONE_NUMBER}`}
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-black/30 hover:bg-black/45 text-white font-bold text-base py-4 px-7 rounded-2xl border border-amber-300/50 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 text-amber-300" aria-hidden="true" />
                <span>Ligar: {PHONE_NUMBER}</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
