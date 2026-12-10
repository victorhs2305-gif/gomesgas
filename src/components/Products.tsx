import React from 'react';
import { ShieldCheck } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import OptimizedImg from './OptimizedImg';
import { PRODUCTS, WHATSAPP_LINK, COMPANY_NAME } from '../data';

export default function Products() {
  return (
    <section className="bg-white py-16 border-b border-gray-100" id="produtos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 border border-amber-400 bg-red-50 text-[#b8181f] font-extrabold text-xs px-5 py-1.5 rounded-full uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-[#b8181f]" aria-hidden="true" />
            <span>PRODUTOS CERTIFICADOS</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight sm:text-4xl">
            Oferecemos entrega rápida de gás P13, P20 e P45.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-700 font-sans">
            Proporcionando praticidade direto para sua porta em Brasília e região com total segurança e garantia {COMPANY_NAME}.
          </p>
        </div>

        {/* Product Cards Layout */}
        <div className="space-y-12">
          {/* Top row: 3 cylinders side-by-side */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product) => (
                <article
                  key={product.id}
                  className={`bg-white rounded-3xl overflow-hidden border flex flex-col justify-between transition-all duration-300 relative group hover:-translate-y-1 ${
                    product.popular
                      ? 'border-amber-400 shadow-xl ring-2 ring-[#b8181f]/15'
                      : 'border-gray-200 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 bg-[#b8181f] text-white font-extrabold text-xs px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider z-10 flex items-center space-x-1 border border-amber-300/60">
                      <span>{product.badge}</span>
                    </div>
                  )}

                  {/* Product Image Area */}
                  <div className="p-8 pb-4 bg-gray-50 flex items-center justify-center relative overflow-hidden h-72">
                    <OptimizedImg
                      src={product.image}
                      alt={product.name}
                      width={260}
                      height={224}
                      loading="lazy"
                      decoding="async"
                      className="max-h-56 object-contain group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-black text-gray-900">{product.name}</h3>
                        {product.popular && (
                          <span className="bg-amber-100 text-[#9e1111] text-[10px] font-black px-2.5 py-0.5 rounded uppercase border border-amber-300">
                            Destaque
                          </span>
                        )}
                      </div>

                      {product.subtitle && (
                        <p className="text-[#b8181f] font-extrabold text-xs tracking-wider uppercase mt-2">
                          {product.subtitle}
                        </p>
                      )}

                      <p className="text-gray-700 font-sans text-sm mt-3 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-gray-100">
                      {/* Availability status */}
                      <div className="flex items-center space-x-2 text-xs font-semibold text-gray-700 mb-4">
                        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
                        <span>Disponibilidade: <strong className="text-green-800">Pronta Entrega</strong></span>
                      </div>

                      {/* CTA Button */}
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Pedir ${product.name} pelo WhatsApp (abre em nova aba)`}
                        className="w-full flex items-center justify-center space-x-2 font-black py-3.5 px-6 rounded-2xl transition-all duration-200 shadow-md bg-[#15803d] hover:bg-[#166534] text-white hover:shadow-green-700/20"
                      >
                        <WhatsAppIcon className="w-5 h-5 fill-white" />
                        <span>Peça seu gás!</span>
                      </a>
                    </div>
                  </div>
                </article>
            ))}
          </div>

          {/* Bottom row: Accessory Kit & P8 centered */}
          <div className={`grid gap-8 mx-auto ${PRODUCTS.slice(3).length === 1 ? 'grid-cols-1 max-w-md' : 'grid-cols-1 md:grid-cols-2 max-w-4xl'}`}>
            {PRODUCTS.slice(3).map((product) => (
                <article
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group"
                >
                  {/* Product Image Area */}
                  <div className="p-6 bg-gray-50 flex items-center justify-center relative overflow-hidden h-56">
                    <OptimizedImg
                      src={product.image}
                      alt={product.name}
                      width={220}
                      height={176}
                      loading="lazy"
                      decoding="async"
                      className="max-h-44 object-contain group-hover:scale-105 transition-transform duration-500 rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{product.name}</h3>
                      {product.subtitle && (
                        <p className="text-[#b8181f] font-extrabold text-[10px] tracking-wider uppercase mt-1">
                          {product.subtitle}
                        </p>
                      )}
                      <p className="text-gray-700 font-sans text-xs mt-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2 text-xs font-semibold text-gray-700 mb-3">
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                        <span>Disponibilidade: <strong className="text-green-800">Pronta Entrega</strong></span>
                      </div>

                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Pedir ${product.name} pelo WhatsApp (abre em nova aba)`}
                        className="w-full flex items-center justify-center space-x-2 bg-[#b8181f] hover:bg-[#991b1b] text-white font-black py-3.5 px-5 rounded-xl transition-all duration-200 shadow-sm"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-amber-300" />
                        <span>Peça seu gás!</span>
                      </a>
                    </div>
                  </div>
                </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
