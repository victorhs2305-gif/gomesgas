import React from 'react';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { GomesGasMenuIcon } from './GomesGasLogo';
import { PHONE_NUMBER, PHONE_TEL, WHATSAPP_LINK, COMPANY_NAME } from '../data';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-red-100 text-gray-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand (G + chama no menu) */}
          <a
            href="#conteudo-principal"
            className="flex items-center space-x-2.5 sm:space-x-3 group min-w-0 py-1 rounded-lg"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-amber-400 shadow-md flex items-center justify-center bg-[#b30b1c] shrink-0 group-hover:scale-105 transition-transform">
              <GomesGasMenuIcon className="w-full h-full" />
            </div>
            <span className="font-black text-base sm:text-xl tracking-tight text-[#b8181f] whitespace-nowrap leading-none">
              {COMPANY_NAME.toUpperCase()}
            </span>
          </a>

          {/* Navigation links (Desktop) */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center space-x-6 text-sm font-bold text-gray-800">
            <a href="#conteudo-principal" className="py-2 hover:text-[#b8181f] transition-colors">Início</a>
            <a href="#atendimento" className="py-2 hover:text-[#b8181f] transition-colors">Atendimento</a>
            <a href="#deposito" className="py-2 hover:text-[#b8181f] transition-colors">Depósitos</a>
            <a href="#produtos" className="py-2 hover:text-[#b8181f] transition-colors">Produtos</a>
            <a href="#depoimentos" className="py-2 hover:text-[#b8181f] transition-colors">Avaliações</a>
            <a href="#duvidas" className="py-2 hover:text-[#b8181f] transition-colors">Dúvidas</a>
          </nav>

          {/* Right Side: ABERTO badge + Desktop Actions */}
          <div className="flex items-center space-x-3 shrink-0">
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300 animate-pulse"
              aria-label="Status: Aberto para atendimento"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 mr-1.5 rounded-full bg-emerald-600 inline-block"></span>
              ABERTO
            </span>

            <div className="hidden md:flex items-center space-x-3">
              <a
                href={`tel:${PHONE_TEL}`}
                id="header-phone-btn"
                aria-label={`Ligar para ${PHONE_NUMBER}`}
                className="flex items-center space-x-2 bg-gray-100 hover:bg-amber-50 text-gray-900 font-bold py-2.5 px-4 rounded-xl border border-gray-300 hover:border-amber-400 transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-[#b8181f]" aria-hidden="true" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <a
                href={WHATSAPP_LINK}
                id="header-whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Peça seu gás pelo WhatsApp (abre em nova aba)"
                className="flex items-center space-x-2 bg-[#15803d] hover:bg-[#166534] text-white font-extrabold py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Peça seu gás!</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
