import { Product, Review, FAQ, ServiceArea, PaymentMethod, DepotLocation } from './types';

export const COMPANY_NAME = 'Gomes Gás';
export const INSTAGRAM_HANDLE = '@gomesgasrf';
export const INSTAGRAM_LINK = 'https://www.instagram.com/gomesgasrf/';

// Número geral da página: Unidade Cidade Estrutural
export const PHONE_NUMBER = '(61) 3465-7618';
export const PHONE_TEL = '6134657618';
export const WHATSAPP_NUMBER_DISPLAY = '(61) 98424-5025';
export const WHATSAPP_NUMBER = '5561984245025';
export const EMAIL_ADDRESS = 'contato@gomesgas.com.br';
export const WHATSAPP_LINK =
  'https://wa.me/5561984245025?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20g%C3%A1s%20na%20Gomes%20G%C3%A1s.';
export const GOOGLE_MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Gomes+G%C3%A1s+Cidade+Estrutural+St.+Leste+Quadra+01+Conjunto+04+Lote+23+Bras%C3%ADlia+DF';
export const PROMO_BANNER_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-08_at_18.25.25_585b71ad.jpeg';
export const ABOUT_IMAGES = {
  yard: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_18.27.31_7f8627e0.jpeg',
  entrance: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_18.28.25_bc8a6bbf.jpeg',
  facade: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_18.27.55_3d9902c4.jpeg',
};

export const BUSINESS_HOURS = {
  weekdays: 'Segunda a Sábado das 8h às 20h',
  sunday: 'Domingo das 8h às 15h',
  fullText: 'Segunda a Sábado das 8h às 20h | Domingo das 8h às 15h (Ceilândia 24h)',
};

export const DEPOT_LOCATIONS: DepotLocation[] = [
  {
    id: 'estrutural',
    unitLabel: 'Unidade Geral',
    shortLabel: 'Cidade Estrutural',
    name: 'Gomes Gás - Cidade Estrutural',
    region: 'Cidade Estrutural - DF',
    address: 'St. Leste Quadra 01, Conj. 04, Lote 23 — Cidade Estrutural, Brasília - DF, 71266-030',
    hours: 'Seg a Sáb: 08:00–20:00 | Dom: 08:00–15:00',
    phone: '(61) 3465-7618',
    phoneTel: '6134657618',
    whatsapp: '(61) 98424-5025',
    whatsappLink:
      'https://wa.me/5561984245025?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20na%20unidade%20Cidade%20Estrutural.',
    isMain: true,
    mapQuery: 'St. Leste Quadra 01 conjunto 04 lote 23, Cidade Estrutural, Brasília - DF, 71266-030',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=St.+Leste+Quadra+01+conjunto+04+lote+23+Cidade+Estrutural+Bras%C3%ADlia+DF+71266-030',
  },
  {
    id: 'riacho-fundo',
    unitLabel: 'Unidade 02',
    shortLabel: 'Riacho Fundo I',
    name: 'Gomes Gás - Riacho Fundo I',
    region: 'Riacho Fundo I - DF',
    address: 'Riacho Fundo I, CLN 5 Bloco K, Lotes 3/4 — Riacho Fundo, Brasília - DF, 71805-531',
    hours: 'Seg a Sáb: 07:00–20:30 | Dom: 07:00–15:00',
    phone: '(61) 3399-6898',
    phoneTel: '6133996898',
    whatsapp: '(61) 98491-1805',
    whatsappLink:
      'https://wa.me/5561984911805?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20na%20unidade%20Riacho%20Fundo%20I.',
    mapQuery: 'Riacho Fundo I CLN 5 Bloco K, Brasília - DF, 71805-531',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Riacho+Fundo+I+CLN+5+Bloco+K+lotes+3%2F4+Bras%C3%ADlia+DF+71805-531',
  },
  {
    id: 'vicente-pires',
    unitLabel: 'Unidade 03',
    shortLabel: 'Vicente Pires',
    name: 'Gomes Gás - Vicente Pires',
    region: 'Vicente Pires - DF',
    address: 'St. Hab. Vicente Pires — Vicente Pires, Brasília - DF, 72006-200',
    hours: 'Seg a Sáb: 08:00–20:00 | Dom: 08:00–14:00',
    phone: '(61) 3397-4191',
    phoneTel: '6133974191',
    whatsapp: '(61) 99883-4757',
    whatsappLink:
      'https://wa.me/5561998834757?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20para%20Vicente%20Pires.',
    extraPhone: '(61) 3397-2323',
    extraPhoneTel: '6133972323',
    mapQuery: 'Setor Habitacional Vicente Pires, Brasília - DF, 72006-200',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=St.+Hab.+Vicente+Pires+Bras%C3%ADlia+DF+72006-200',
  },
  {
    id: 'asa-sul-norte',
    unitLabel: 'Unidade 04',
    shortLabel: 'Asa Sul e Norte',
    name: 'Gomes Gás - Asa Sul e Norte',
    region: 'Asa Sul e Asa Norte - DF',
    category: 'Companhia de gás',
    rating: '5,0',
    ratingCount: 16,
    address: 'Atendimento dedicado para Asa Sul e Asa Norte — Plano Piloto, Brasília - DF',
    hours: 'Seg a Sáb: 08:00–18:00 | Dom: 08:00–14:00',
    phone: '(61) 3397-4191',
    phoneTel: '6133974191',
    whatsapp: '(61) 99883-4757',
    whatsappLink:
      'https://wa.me/5561998834757?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20para%20Asa%20Sul%20%2F%20Asa%20Norte.',
    extraPhone: '(61) 3397-2323',
    extraPhoneTel: '6133972323',
    mapQuery: 'Asa Sul, Brasília - DF',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=GOMES+G%C3%81S+ASA+SUL+e+NORTE+Bras%C3%ADlia+DF',
  },
  {
    id: 'park-way',
    unitLabel: 'Unidade 05',
    shortLabel: 'Park Way',
    name: 'Gomes Gás - Park Way',
    region: 'Park Way - DF',
    category: 'Fornecedor de gás industrial',
    rating: '5,0',
    ratingCount: 4,
    address: 'Atendimento rápido para o Park Way e região — Brasília - DF',
    hours: 'Seg a Sáb: 08:00–19:00 | Dom: 08:00–14:00',
    phone: '(61) 3397-4191',
    phoneTel: '6133974191',
    whatsapp: '(61) 99883-4757',
    whatsappLink:
      'https://wa.me/5561998834757?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20para%20Park%20Way.',
    extraPhone: '(61) 3397-2323',
    extraPhoneTel: '6133972323',
    mapQuery: 'Park Way, Brasília - DF',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gomes+G%C3%A1s+Park+Way+Bras%C3%ADlia+DF',
  },
  {
    id: 'ceilandia',
    unitLabel: 'Unidade 06 • 24h',
    shortLabel: 'Ceilândia (24h)',
    name: 'Gomes Gás - Ceilândia',
    region: 'Ceilândia - DF',
    category: 'Companhia de gás',
    rating: '5,0',
    ratingCount: 2,
    address: 'St. N QNN 05, Conj. E, Lote 03 — Ceilândia, Brasília - DF, 72225-055',
    hours: 'Aberto 24 horas',
    phone: '(61) 99420-3082',
    phoneTel: '61994203082',
    whatsapp: '(61) 99420-3082',
    whatsappLink:
      'https://wa.me/5561994203082?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20na%20unidade%20Ceil%C3%A2ndia.',
    mapQuery: 'QNN 5 Conjunto E Lote 3, Ceilândia, Brasília - DF, 72225-055',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=St.+N+Qnn+05+Conj.+E+Lote+03+Ceil%C3%A2ndia+Bras%C3%ADlia+DF+72225-055',
  },
  {
    id: 'guara-lucio-costa',
    unitLabel: 'Unidade 07',
    shortLabel: 'Guará e Lúcio Costa',
    name: 'Gomes Gás - Guará I e II / Lúcio Costa',
    region: 'Guará I e II / Lúcio Costa - DF',
    address: 'Atendimento rápido para Guará I, Guará II e Lúcio Costa — Brasília - DF',
    hours: 'Seg a Sáb: 08:00–20:00 | Dom: 08:00–14:00',
    phone: '(61) 3397-2323',
    phoneTel: '6133972323',
    whatsapp: '(61) 99883-4757',
    whatsappLink:
      'https://wa.me/5561998834757?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20g%C3%A1s%20para%20Guar%C3%A1%20%2F%20L%C3%BAcio%20Costa.',
    mapQuery: 'Guará, Brasília - DF',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Guar%C3%A1+Bras%C3%ADlia+DF',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p13',
    name: 'Gás P13',
    badge: '★ MAIS VENDIDO',
    subtitle: 'IDEAL PARA USO RESIDENCIAL!',
    description: 'Gás de cozinha residencial tradicional - 13kg com selo de segurança e lacre inviolável.',
    image: '/images/opt/p13.jpg',
    availability: 'Pronta Entrega',
    popular: true,
  },
  {
    id: 'p20',
    name: 'Gás P20',
    badge: 'EMPILHADEIRAS',
    subtitle: 'ESPECIALMENTE PROJETADO PARA EMPILHADEIRAS!',
    description: 'Cilindro de 20kg com válvula específica para empilhadeiras industriais, garantindo rendimento e segurança certificada pela ANP.',
    image: '/images/opt/p20.jpg',
    availability: 'Pronta Entrega',
    popular: true,
  },
  {
    id: 'p45',
    name: 'Gás P45',
    badge: 'ALTA DURABILIDADE',
    subtitle: 'PERFEITO PARA FOGÕES INDUSTRIAIS E COMÉRCIOS!',
    description: 'Cilindro de alta capacidade - 45kg, ideal para fogões industriais, restaurantes, padarias e condomínios.',
    image: '/images/opt/p45.jpg',
    availability: 'Pronta Entrega',
    popular: true,
  },
  {
    id: 'p8',
    name: 'Gás P8',
    subtitle: 'PRÁTICO E NA MEDIDA CERTA!',
    description: 'Recarga residencial intermediária - 8kg, ideal para espaços compactos e menor consumo.',
    image: '/images/opt/p8.jpg',
    availability: 'Pronta Entrega',
  },
  {
    id: 'kit-registro',
    name: 'Kit Registro e Regulador',
    subtitle: 'SEGURANÇA ABSOLUTA CONTRA VAZAMENTOS!',
    description: 'Regulador de pressão certificado e mangueira normatizada ABNT NBR 8613.',
    image: '/images/opt/kit-registro.jpg',
    availability: 'Pronta Entrega',
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  { id: '1', name: 'Cidade Estrutural' },
  { id: '2', name: 'Riacho Fundo I' },
  { id: '3', name: 'Vicente Pires' },
  { id: '4', name: 'Ceilândia' },
  { id: '5', name: 'Asa Sul e Asa Norte' },
  { id: '6', name: 'Park Way' },
  { id: '7', name: 'Guará I e II' },
  { id: '8', name: 'Lúcio Costa' },
  { id: '9', name: 'Setor de Chácaras e Condomínios' },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'pix', name: 'PIX', iconType: 'pix' },
  { id: 'money', name: 'Dinheiro', iconType: 'money' },
  { id: 'card', name: 'Débito/Crédito', iconType: 'card' },
  { id: 'social_gas', name: 'Cartão Gás', iconType: 'social_gas', badgeText: 'GÁS DO POVO' },
  { id: 'brb_gas', name: 'Auxílio Gás', iconType: 'brb_gas', badgeText: 'CARTÃO GÁS BRB' },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Luiza Da Silva',
    reviewsCount: 5,
    stars: 5,
    date: 'Recentemente',
    comment: 'Melhor atendimento da região! Entrega super rápida e entregador muito gentil.',
  },
  {
    id: '2',
    author: 'Yoshio Freire Kataoka',
    reviewsCount: 3,
    stars: 5,
    date: 'Recentemente',
    comment: 'Excelente atendimento! Top! O botijão chegou novinho e instalado com teste de vazamento.',
  },
  {
    id: '3',
    author: 'Wellington Silva',
    reviewsCount: 8,
    stars: 5,
    date: '1 mês atrás',
    comment: 'Sempre peço na Gomes Gás. O atendimento é rápido, o preço é justo e a entrega é imbatível! Recomendo!',
  },
  {
    id: '4',
    author: 'Ana Paula Souza',
    reviewsCount: 4,
    stars: 5,
    date: '3 meses atrás',
    comment: 'Super recomendo! O rapaz instalou o botijão, fez o teste com espuma e foi muito atencioso. Nota 10!',
  },
  {
    id: '5',
    author: 'Bruno Mendes',
    reviewsCount: 6,
    stars: 5,
    date: '5 meses atrás',
    comment: 'Entrega rápida de verdade, chegou em cerca de 15 minutos. E aceitam o cartão auxílio gás do DF e PIX sem complicação.',
  },
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'Qual o tempo médio de entrega da Gomes Gás no DF?',
    answer: 'Nosso tempo médio de entrega é de 15 a 25 minutos na Cidade Estrutural, Riacho Fundo I, Vicente Pires, Ceilândia, Asa Sul, Asa Norte, Park Way, Guará e Lúcio Costa. Temos depósitos estratégicos para garantir entrega imediata.',
  },
  {
    id: 'faq-2',
    question: 'Quais os horários de funcionamento da Gomes Gás?',
    answer: 'Na Cidade Estrutural atendemos de Segunda a Sábado das 08h às 20h e Domingo das 08h às 15h. No Riacho Fundo I das 07h às 20h30 (Dom 07h às 15h), em Vicente Pires das 08h às 20h (Dom até 14h), Park Way até 19h, Asa Sul e Norte até 18h, e na unidade Ceilândia atendimento 24 horas!',
  },
  {
    id: 'faq-3',
    question: 'Como posso confirmar a procedência e segurança do gás?',
    answer: 'Somos revendedor autorizado Nacional Gás. Todos os nossos botijões e cilindros são inspecionados, pesados eletronicamente e entregues com lacre inviolável certificado pela ANP. Realizamos a instalação e o teste de segurança no local sem custo adicional.',
  },
  {
    id: 'faq-4',
    question: 'Vocês aceitam o Cartão Gás do GDF (Auxílio Gás) e Vale Gás?',
    answer: 'Sim! Aceitamos o Cartão Gás do GDF (BRB Valor Social / Auxílio Gás), Gás do Povo, PIX, dinheiro e as principais bandeiras de cartões de débito e crédito diretamente na maquininha móvel.',
  },
  {
    id: 'faq-5',
    question: 'Vocês fornecem cilindros P20 e P45 para empilhadeiras e comércios?',
    answer: 'Sim! O Gás P45 é perfeito para fogões industriais e comércios, enquanto o Gás P20 é especialmente projetado para empilhadeiras industriais, além do P13 residencial. Todos com pronta entrega nas nossas unidades.',
  },
];
