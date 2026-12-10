import React from 'react';
import { Phone } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import AreasPayment from './components/AreasPayment';
import AboutSection from './components/AboutSection';
import FacilitiesSection from './components/FacilitiesSection';
import DepotLocations from './components/DepotLocations';
import CylinderGuideSection from './components/CylinderGuideSection';
import Products from './components/Products';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppIcon from './components/WhatsAppIcon';
import { WHATSAPP_LINK, PHONE_TEL, COMPANY_NAME, PHONE_NUMBER, WHATSAPP_NUMBER_DISPLAY } from './data';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-[#b8181f] selection:text-white font-sans scroll-smooth antialiased">
      {/* Skip to main content for keyboard and screen reader users */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#b8181f] focus:text-white focus:px-4 focus:py-3 focus:rounded-xl focus:font-bold focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      {/* Navigation Header */}
      <Header />

      {/* Main Flow */}
      <main id="conteudo-principal" tabIndex={-1} className="focus:outline-none">
        {/* Hero Section */}
        <Hero />

        {/* Atendimento, Horários, Áreas de Cobertura e Pagamentos */}
        <AreasPayment />

        {/* Quem Somos / Nossa História desde 2002 */}
        <AboutSection />

        {/* Conheça nossas instalações */}
        <FacilitiesSection />

        {/* Unidades e Atendimento por Região */}
        <DepotLocations />

        {/* Nova Seção: Imagem Anexada + Texto P45 / P13 / P20 */}
        <CylinderGuideSection />

        {/* Produtos (P13, P20, P45, etc.) */}
        <Products />

        {/* Feedbacks e Avaliações Google */}
        <Reviews />

        {/* Perguntas Frequentes */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons (Phone Call stacked cleanly above WhatsApp) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3.5">
        {/* Floating Phone Button */}
        <div className="flex items-center group/phone">
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center mr-3 bg-white text-gray-900 text-xs font-bold py-2 px-3.5 rounded-2xl shadow-xl border border-gray-200/80 opacity-0 group-hover/phone:opacity-100 group-focus-within/phone:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#b8181f] mr-2 animate-pulse" aria-hidden="true"></span>
            <span>Ligar: {PHONE_NUMBER}</span>
          </div>

          <div className="relative">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#b8181f] opacity-50 animate-ping pointer-events-none"></span>
            <a
              href={`tel:${PHONE_TEL}`}
              aria-label={`Ligar para a ${COMPANY_NAME} ${PHONE_NUMBER}`}
              className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#b8181f] text-white rounded-full shadow-2xl hover:bg-[#991b1b] hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-amber-300/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
            >
              <Phone className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Floating WhatsApp Button */}
        <div className="flex items-center group/wa">
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center mr-3 bg-white text-gray-900 text-xs font-bold py-2 px-3.5 rounded-2xl shadow-xl border border-gray-200/80 opacity-0 group-hover/wa:opacity-100 group-focus-within/wa:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#15803d] mr-2 animate-pulse" aria-hidden="true"></span>
            <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
          </div>

          <div className="relative">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#15803d] opacity-55 animate-ping pointer-events-none"></span>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir no WhatsApp ${WHATSAPP_NUMBER_DISPLAY} (abre em nova aba)`}
              className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#15803d] text-white rounded-full shadow-2xl hover:bg-[#166534] hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
            >
              <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9 fill-white" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
