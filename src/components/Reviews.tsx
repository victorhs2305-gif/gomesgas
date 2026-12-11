import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ThumbsUp, Share2, CheckCircle2 } from 'lucide-react';
import { REVIEWS, GOOGLE_MAPS_LINK, COMPANY_NAME } from '../data';

function GoogleGMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [sharedId, setSharedId] = useState<string | null>(null);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = async (reviewId: string, author: string) => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: `Avaliação no ${COMPANY_NAME}`,
          text: `Veja a avaliação de ${author} sobre o ${COMPANY_NAME}`,
          url: shareUrl,
        });
      } else if (typeof navigator !== 'undefined' && navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setSharedId(reviewId);
      setTimeout(() => setSharedId((prev) => (prev === reviewId ? null : prev)), 2500);
    } catch {
      // User dismissed share sheet cleanly
    }
  };

  return (
    <section className="bg-gray-50 py-16 border-b border-gray-200" id="depoimentos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 border border-amber-400 bg-red-50 text-[#b8181f] font-extrabold text-xs px-5 py-1.5 rounded-full uppercase tracking-wider mb-3">
            <Star className="w-4 h-4 text-amber-600 fill-amber-500" aria-hidden="true" />
            <span>FEEDBACKS</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight sm:text-4xl">
            Veja o que nossos clientes dizem sobre nós!
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-700 font-sans">
            Avaliações autênticas registradas diretamente em nosso perfil oficial no Google Maps ({COMPANY_NAME}).
          </p>
        </div>

        {/* Rating Score Card + Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 max-w-5xl mx-auto">
          
          {/* Left: Overall Score Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-200 shadow-xl flex flex-col items-center justify-center text-center">
            <span className="text-xs font-black tracking-widest uppercase text-gray-700">Avaliação Geral</span>
            <span className="text-2xl font-black text-gray-900 mt-1 uppercase tracking-tight">EXCELENTE</span>
            <div className="flex items-center text-amber-500 my-2" role="img" aria-label="Nota máxima: 5 de 5 estrelas">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" aria-hidden="true" />
              ))}
            </div>
            <p className="text-xs text-gray-700 font-semibold mb-3">
              Com base em avaliações no
            </p>
            {/* Accessible Google Badge */}
            <div className="flex items-center space-x-1.5 bg-gray-50 px-3.5 py-1.5 rounded-xl border border-gray-200">
              <GoogleGMark className="w-4 h-4" />
              <span className="text-gray-800 font-extrabold text-sm">Google</span>
            </div>
          </div>

          {/* Right: Interactive Carousel Slider */}
          <div
            className="lg:col-span-8 relative"
            role="region"
            aria-roledescription="carousel"
            aria-label="Avaliações de clientes"
          >
            <div className="overflow-hidden p-2">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  WebkitTransform: `translateX(-${currentIndex * 100}%)`,
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                {REVIEWS.map((review, idx) => {
                  const init = review.author
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase();
                  const isLiked = !!likedIds[review.id];
                  const isShared = sharedId === review.id;
                  const avatarColor =
                    review.id === '1' ? 'bg-emerald-700' :
                    review.id === '2' ? 'bg-blue-700' :
                    review.id === '3' ? 'bg-amber-600' :
                    review.id === '4' ? 'bg-orange-600' :
                    review.id === '5' ? 'bg-teal-700' :
                    review.id === '6' ? 'bg-cyan-700' : 'bg-[#b8181f]';
                  return (
                    <div
                      key={review.id}
                      aria-hidden={idx !== currentIndex ? 'true' : undefined}
                      className="w-full shrink-0 px-2"
                    >
                      <article className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-200 relative hover:shadow-2xl transition-all duration-300">
                        
                        {/* Top Header Row */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <div
                              aria-hidden="true"
                              className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-white text-base shadow-sm shrink-0 ${avatarColor}`}
                            >
                              {init}
                            </div>
                            <div>
                              <div className="flex items-center space-x-1.5">
                                <h3 className="font-extrabold text-gray-900 text-base">{review.author}</h3>
                                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                              </div>
                              <p className="text-xs text-gray-600 font-medium">
                                {review.reviewsCount === 1 ? '1 avaliação' : `${review.reviewsCount} avaliações`}
                              </p>
                            </div>
                          </div>

                          {/* Accessible Google Icon Badge */}
                          <div className="flex items-center space-x-1 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200">
                            <GoogleGMark className="w-3.5 h-3.5" />
                            <span className="text-gray-800 font-bold text-xs">Google</span>
                          </div>
                        </div>

                        {/* Stars & Date */}
                        <div className="flex items-center space-x-2 mt-4">
                          <div className="flex items-center text-amber-500" role="img" aria-label={`${review.stars} de 5 estrelas`}>
                            {[...Array(review.stars)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                            ))}
                          </div>
                          <span aria-hidden="true" className="text-xs text-gray-600 font-semibold">•</span>
                          <span className="text-xs text-gray-600 font-semibold">{review.date}</span>
                        </div>

                        {/* Comment Body */}
                        <p className="mt-4 text-gray-800 font-sans text-sm sm:text-base leading-relaxed italic">
                          "{review.comment}"
                        </p>

                        {/* Footer Actions */}
                        <div className="flex items-center justify-start space-x-4 mt-6 pt-4 border-t border-gray-100 text-xs font-bold text-gray-600">
                          <button
                            type="button"
                            onClick={() => toggleLike(review.id)}
                            aria-pressed={isLiked}
                            tabIndex={idx !== currentIndex ? -1 : undefined}
                            className={`flex items-center space-x-1.5 py-2 px-3 rounded-lg transition-colors ${
                              isLiked ? 'text-blue-700 bg-blue-50' : 'hover:text-blue-700 hover:bg-gray-100'
                            }`}
                          >
                            <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                            <span>{isLiked ? 'Curtido' : 'Gostei'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleShare(review.id, review.author)}
                            tabIndex={idx !== currentIndex ? -1 : undefined}
                            className={`flex items-center space-x-1.5 py-2 px-3 rounded-lg transition-colors ${
                              isShared ? 'text-green-800 bg-green-50' : 'hover:text-green-800 hover:bg-gray-100'
                            }`}
                          >
                            <Share2 className="w-4 h-4" aria-hidden="true" />
                            <span>{isShared ? 'Link copiado!' : 'Compartilhar'}</span>
                          </button>
                        </div>

                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              type="button"
              onClick={prevReview}
              className="absolute top-1/2 -left-3 md:-left-5 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full shadow-lg border border-gray-300 z-10 transition-colors"
              aria-label="Avaliação anterior"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextReview}
              className="absolute top-1/2 -right-3 md:-right-5 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full shadow-lg border border-gray-300 z-10 transition-colors"
              aria-label="Próxima avaliação"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

        </div>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center space-x-1 mb-10">
          {REVIEWS.map((review, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir para avaliação ${idx + 1} de ${REVIEWS.length}`}
                aria-current={isCurrent ? 'true' : undefined}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 rounded-full transition-all duration-300 block ${
                    isCurrent ? 'w-8 bg-[#b8181f]' : 'w-2.5 bg-gray-400 hover:bg-gray-500'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* CTA Google Profile */}
        <div className="text-center">
          <a
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver perfil e avaliações no Google Maps (abre em nova aba)"
            className="inline-flex items-center space-x-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-extrabold text-sm py-4 px-8 rounded-2xl shadow-lg shadow-blue-700/20 transition-all duration-200"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span>Ver perfil e avaliações no Google Maps</span>
          </a>
        </div>

      </div>
    </section>
  );
}
