import React, { useState } from 'react';
import { MapPin, Phone, ExternalLink, Navigation, Star } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { DEPOT_LOCATIONS } from '../data';

export default function DepotLocations() {
  const [selectedUnitId, setSelectedUnitId] = useState<string>(DEPOT_LOCATIONS[0].id);

  const selectedUnit =
    DEPOT_LOCATIONS.find((unit) => unit.id === selectedUnitId) || DEPOT_LOCATIONS[0];

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    selectedUnit.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      className="bg-white py-14 lg:py-16 border-b border-gray-200"
      id="deposito"
      aria-labelledby="unidades-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="unidades">
        {/* Header Central */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block bg-[#b8181f] text-white font-black text-xs px-5 py-1.5 rounded-full uppercase tracking-wider shadow-sm mb-4">
            FALE CONOSCO
          </span>
          <h2 id="unidades-heading" className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            <span className="block text-[#b8181f]">
              Estamos em {DEPOT_LOCATIONS.length} unidades
            </span>
            <span className="block text-amber-500">perto de você</span>
          </h2>
        </div>

        {/* Grid 2 Colunas: Contatos e Seletor à esquerda | Mapa Interativo à direita */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Coluna Esquerda */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Entre em contato pelo WhatsApp ou telefone. Atendemos residências, comércios e indústrias em todo o Distrito Federal e entorno.
            </p>

            {/* Botão WhatsApp dinâmico da unidade selecionada */}
            <a
              href={selectedUnit.whatsappLink || `https://wa.me/55${selectedUnit.phoneTel}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Conversar no WhatsApp da unidade ${selectedUnit.shortLabel}: ${selectedUnit.whatsapp || selectedUnit.phone} (abre em nova aba)`}
              className="flex items-center space-x-4 w-full bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-2xl px-6 py-4 shadow-md hover:shadow-lg transition-all duration-200"
            >
              <WhatsAppIcon className="w-7 h-7 fill-white shrink-0" />
              <div className="text-left">
                <span className="block text-xs font-semibold text-white/95">
                  Clique para conversar ({selectedUnit.shortLabel})
                </span>
                <span className="block text-lg sm:text-xl font-black tracking-tight">
                  WhatsApp: {selectedUnit.whatsapp || selectedUnit.phone}
                </span>
              </div>
            </a>

            {/* Botão Ligar agora dinâmico da unidade selecionada (cor Gomes Gás) */}
            <a
              href={`tel:${selectedUnit.phoneTel}`}
              aria-label={`Ligar agora para a unidade ${selectedUnit.shortLabel}: ${selectedUnit.phone}`}
              className="flex items-center space-x-4 w-full bg-[#b8181f] hover:bg-[#991b1b] text-white rounded-2xl px-6 py-4 shadow-md hover:shadow-lg transition-all duration-200 border border-amber-400/40"
            >
              <Phone className="w-7 h-7 text-amber-300 shrink-0" aria-hidden="true" />
              <div className="text-left">
                <span className="block text-xs font-semibold text-amber-200">
                  Ligue agora ({selectedUnit.shortLabel})
                </span>
                <span className="block text-lg sm:text-xl font-black tracking-tight">
                  {selectedUnit.phone}
                </span>
              </div>
            </a>

            {/* Seletor de Unidades */}
            <div className="pt-3">
              <div className="flex items-center space-x-2 text-[#b8181f] font-extrabold text-sm mb-3">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Selecione uma unidade</span>
              </div>

              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Selecionar unidade Gomes Gás">
                {DEPOT_LOCATIONS.map((unit) => {
                  const isSelected = unit.id === selectedUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedUnitId(unit.id)}
                      aria-pressed={isSelected}
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 border ${
                        isSelected
                          ? 'bg-[#b8181f] text-white border-[#b8181f] shadow-md'
                          : 'bg-white text-gray-800 border-gray-300 hover:border-[#b8181f] hover:text-[#b8181f]'
                      }`}
                    >
                      {unit.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Coluna Direita: Mapa + Card Flutuante da Unidade Selecionada */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200 bg-gray-100 h-[390px] sm:h-[420px]">
              <iframe
                key={selectedUnit.id}
                title={`Mapa da unidade ${selectedUnit.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />

              {/* Card Flutuante no topo esquerdo */}
              <div className="absolute top-3 left-3 right-3 sm:right-auto sm:w-80 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-gray-200">
                <h3 className="font-black text-gray-900 text-sm sm:text-base leading-snug">
                  {selectedUnit.name}
                </h3>
                {selectedUnit.address && (
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {selectedUnit.address}
                  </p>
                )}
                <p className="text-[11px] font-bold text-[#b8181f] mt-1.5">
                  {selectedUnit.hours}
                </p>

                {selectedUnit.rating && (
                  <div className="flex items-center space-x-1.5 mt-2 text-xs font-bold text-gray-800">
                    <span>{selectedUnit.rating}</span>
                    <span className="flex items-center text-amber-500" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </span>
                    {selectedUnit.ratingCount && (
                      <span className="text-gray-500 font-medium">({selectedUnit.ratingCount})</span>
                    )}
                  </div>
                )}

                <div className="flex items-center space-x-2 mt-3">
                  <a
                    href={selectedUnit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${selectedUnit.name} no Google Maps (abre em nova aba)`}
                    className="inline-flex items-center space-x-1.5 bg-[#b8181f] hover:bg-[#991b1b] text-white font-bold text-xs px-4 py-2 rounded-full shadow transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir no Maps</span>
                  </a>
                  <a
                    href={selectedUnit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Traçar rota para ${selectedUnit.name} (abre em nova aba)`}
                    className="w-9 h-9 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-[#b8181f] flex items-center justify-center transition-colors"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
