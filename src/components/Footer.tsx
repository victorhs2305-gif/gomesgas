import React, { useState, useEffect } from 'react';
import { Shield, Truck, Sparkles, Wrench, Mail, Phone, MapPin, X } from 'lucide-react';
import GomesGasLogo from './GomesGasLogo';
import {
  PHONE_NUMBER,
  PHONE_TEL,
  EMAIL_ADDRESS,
  COMPANY_NAME,
  GOOGLE_MAPS_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_LINK,
} from '../data';

type LegalDoc = 'termos' | 'privacidade' | null;

export default function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!openDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openDoc]);

  return (
    <footer className="bg-gray-950 text-white pt-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Diferenciais, Navegação e Contatos da {COMPANY_NAME}</h2>
        
        {/* 4-Column Benefit Badges (Footer Top) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-gray-800">
          
          {/* Col 1: ANP */}
          <div className="bg-gray-900/90 border border-gray-800 p-6 rounded-2xl hover:border-amber-400/50 transition-colors duration-300">
            <div aria-hidden="true" className="bg-red-500/15 w-12 h-12 rounded-xl flex items-center justify-center text-red-300 mb-4 border border-red-400/30">
              <Shield className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">Revendedor Nacional Gás</h3>
            <p className="text-xs text-gray-200 font-sans leading-relaxed">
              Operamos em total conformidade jurídica com a Agência Nacional do Petróleo (ANP), com botijões lacrados direto de refinaria.
              <span className="block mt-2 font-mono text-[10px] text-amber-300">QUALIDADE CERTIFICADA</span>
            </p>
          </div>

          {/* Col 2: Speed */}
          <div className="bg-gray-900/90 border border-gray-800 p-6 rounded-2xl hover:border-amber-400/50 transition-colors duration-300">
            <div aria-hidden="true" className="bg-amber-500/15 w-12 h-12 rounded-xl flex items-center justify-center text-amber-300 mb-4 border border-amber-400/30">
              <Truck className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">Entrega Super Rápida</h3>
            <p className="text-xs text-gray-200 font-sans leading-relaxed">
              Depósitos distribuídos estrategicamente no Distrito Federal para levar seu gás sem espera.
              <span className="block mt-2 font-mono text-[10px] text-amber-300">DISPONIBILIDADE IMEDIATA</span>
            </p>
          </div>

          {/* Col 3: Free Installation */}
          <div className="bg-gray-900/90 border border-gray-800 p-6 rounded-2xl hover:border-amber-400/50 transition-colors duration-300">
            <div aria-hidden="true" className="bg-blue-500/15 w-12 h-12 rounded-xl flex items-center justify-center text-blue-300 mb-4 border border-blue-400/30">
              <Wrench className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">Instalação e Teste Grátis</h3>
            <p className="text-xs text-gray-200 font-sans leading-relaxed">
              Nossa equipe qualificada faz a instalação correta e o teste de vazamento com espuma na hora para sua proteção.
              <span className="block mt-2 font-mono text-[10px] text-blue-300">100% SEGURO &amp; TESTADO</span>
            </p>
          </div>

          {/* Col 4: Homologated Accessories */}
          <div className="bg-gray-900/90 border border-gray-800 p-6 rounded-2xl hover:border-amber-400/50 transition-colors duration-300">
            <div aria-hidden="true" className="bg-emerald-500/15 w-12 h-12 rounded-xl flex items-center justify-center text-emerald-300 mb-4 border border-emerald-400/30">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">Acessórios Homologados</h3>
            <p className="text-xs text-gray-200 font-sans leading-relaxed">
              Mangueiras e registros com selo do Inmetro e rigoroso cumprimento à norma ABNT NBR 8613.
              <span className="block mt-2 font-mono text-[10px] text-emerald-300">NORMA ABNT NBR 8613</span>
            </p>
          </div>

        </div>

        {/* Brand details, menu links, and contact columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <GomesGasLogo theme="dark" size="md" />
              <span className="text-[10px] font-mono text-amber-300 font-bold uppercase tracking-widest block">
                Distrito Federal • Revendedor Nacional Gás
              </span>
            </div>
            <p className="text-xs text-gray-200 font-sans leading-relaxed max-w-sm">
              Gás do tamanho da sua necessidade! Rapidez, preço justo e atendimento dedicado nas principais regiões do Distrito Federal.
            </p>
          </div>

          {/* Menu Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-black tracking-widest uppercase text-gray-300">Menu</h3>
            <ul className="space-y-1 text-xs font-bold text-gray-200">
              <li><a href="#conteudo-principal" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Início</a></li>
              <li><a href="#atendimento" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Atendimento</a></li>
              <li><a href="#deposito" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Depósitos</a></li>
              <li><a href="#tamanhos-gas" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Tamanhos P13, P20 e P45</a></li>
              <li><a href="#produtos" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Produtos</a></li>
              <li><a href="#depoimentos" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Feedbacks</a></li>
              <li><a href="#duvidas" className="inline-block py-1.5 hover:text-amber-300 transition-colors">Dúvidas</a></li>
            </ul>
          </div>

          {/* Contatos */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-black tracking-widest uppercase text-gray-300">Contatos Gerais</h3>
            <ul className="space-y-1.5 text-xs text-gray-200 font-medium">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <a href={`mailto:${EMAIL_ADDRESS}`} className="py-1.5 hover:text-amber-300 transition-colors">{EMAIL_ADDRESS}</a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <a href={`tel:${PHONE_TEL}`} aria-label={`Ligar para ${PHONE_NUMBER}`} className="py-1.5 hover:text-amber-300 font-bold text-white transition-colors">{PHONE_NUMBER} (Cidade Estrutural)</a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver localização no Google Maps (abre em nova aba)"
                  className="py-1.5 hover:text-amber-300 transition-colors"
                >
                  {COMPANY_NAME} • Cidade Estrutural e Regiões do DF
                </a>
              </li>
              <li className="flex items-center space-x-2 pt-1">
                <span className="text-amber-300 font-bold">Instagram:</span>
                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 hover:text-amber-300 transition-colors font-semibold"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom legal bar */}
        <div className="border-t border-gray-800 py-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
          <p className="text-xs text-gray-300 font-sans">
            Copyright © 2026 {COMPANY_NAME}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end text-xs font-bold text-gray-300">
            <button
              type="button"
              onClick={() => setOpenDoc('termos')}
              className="py-2 px-2 mx-1 hover:text-amber-300 transition-colors"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => setOpenDoc('privacidade')}
              className="py-2 px-2 mx-1 hover:text-amber-300 transition-colors"
            >
              Política de Privacidade
            </button>
            <span className="py-2 pl-2 ml-1 font-normal text-gray-300">
              Desenvolvido por{' '}
              <a
                href="https://fluxowebdesign.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fluxo Web Design (abre em nova aba)"
                className="font-extrabold text-amber-400 hover:text-amber-300 hover:underline underline-offset-4 transition-colors"
              >
                Fluxo Web Design
              </a>
            </span>
          </div>
        </div>

      </div>

      {/* Accessible Legal Info Modal */}
      {openDoc && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setOpenDoc(null)}
        >
          <div
            className="bg-white text-gray-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 id="legal-modal-title" className="text-lg font-black text-gray-900">
                {openDoc === 'termos' ? 'Termos de Uso' : 'Política de Privacidade'}
              </h3>
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                aria-label="Fechar janela"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="text-sm text-gray-700 leading-relaxed space-y-2">
              {openDoc === 'termos' ? (
                <p>
                  Este site apresenta informações comerciais sobre os produtos e serviços de entrega de gás da {COMPANY_NAME} no Distrito Federal. Os pedidos são realizados diretamente via telefone ou WhatsApp de cada unidade, mediante disponibilidade na área atendida e dentro do horário de funcionamento informado.
                </p>
              ) : (
                <p>
                  A {COMPANY_NAME} não coleta dados pessoais sensíveis por formulários neste site. Ao iniciar contato via telefone ou WhatsApp para solicitação de entrega, os dados fornecidos são utilizados exclusivamente para atendimento, logística de entrega e emissão de comprovantes fiscais.
                </p>
              )}
            </div>
            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                className="bg-[#b8181f] hover:bg-[#991b1b] text-white font-bold text-sm px-5 py-2.5 rounded-xl"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
