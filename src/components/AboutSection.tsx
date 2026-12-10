import React from 'react';
import { ShieldCheck, Calendar, Award } from 'lucide-react';
import { ABOUT_IMAGES, COMPANY_NAME } from '../data';

export default function AboutSection() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 lg:py-20 border-b border-gray-200"
      id="sobre"
      aria-labelledby="sobre-heading"
    >
      {/* Subtle decorative background accents */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl -ml-24 -mb-24 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Apenas a foto original do pátio */}
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-2 bg-gradient-to-tr from-[#b8181f] via-orange-500 to-amber-400 rounded-[2rem] opacity-20 blur-lg pointer-events-none"
              />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400 bg-gray-100">
                <img
                  src={ABOUT_IMAGES.yard}
                  alt={`${COMPANY_NAME} — Pátio preparado para atendê-los`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Story + 2 Heritage Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center space-x-2 border border-amber-400 bg-red-50 text-[#b8181f] font-extrabold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
                <ShieldCheck className="w-4 h-4 text-[#b8181f]" aria-hidden="true" />
                <span>NOSSA HISTÓRIA</span>
              </div>

              <h2
                id="sobre-heading"
                className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight"
              >
                Qualidade, segurança e confiança{' '}
                <span className="text-[#b8181f] relative inline-block">
                  para sua família.
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 w-full h-2.5 bg-amber-300/60 -z-10 rounded-full"
                  />
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed font-sans">
              <p>
                Fundada em 2002 A <strong className="text-gray-900">Gomes Gás</strong> oferece de forma ágil e eficaz uma prestação de serviços na atividade varejista de gás de cozinha !! Com mais de 25 anos no mercado, a Gomes Gás tem como marca registrada qualidade, segurança e confiança com nossos clientes.
              </p>
              <p>
                Sempre com a preocupação e segurança do bem estar de sua Família . Com uma equipe qualificada e preparada para atendê-los. Prezamos sempre em oferecer produtos seguros e de alta qualidade. Com a garantia de uma empresa totalmente legalizada, o que oferece total segurança para nossos clientes.
              </p>
            </div>

            {/* 2 Clean Heritage Cards */}
            <div className="grid grid-cols-2 gap-4 pt-2 max-w-lg">
              <div className="flex items-center space-x-3.5 bg-gradient-to-br from-red-50/80 to-white border border-red-100 rounded-2xl p-4 shadow-sm hover:border-amber-400 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#b8181f] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Calendar className="w-5 h-5 text-amber-300" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-gray-900 leading-none">
                    2002
                  </span>
                  <span className="block text-xs font-bold text-gray-600 mt-1">
                    Ano de Fundação
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 bg-gradient-to-br from-amber-50/80 to-white border border-amber-200/80 rounded-2xl p-4 shadow-sm hover:border-[#b8181f] transition-colors">
                <div className="w-11 h-11 rounded-xl bg-amber-400 text-gray-950 flex items-center justify-center shrink-0 shadow-sm">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-gray-900 leading-none">
                    +25 Anos
                  </span>
                  <span className="block text-xs font-bold text-gray-600 mt-1">
                    No Mercado
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
