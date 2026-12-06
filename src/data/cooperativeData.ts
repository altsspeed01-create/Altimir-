import { CoverageZone } from '../types';

export const ASSET_PATHS = {
  logo: '/assets/aistudio/logotipo_03f384e3.png',
  ambientEmblem: '/assets/aistudio/Generated_Image_August_12__2026_-_7_14PM_88fe91bb.png',
  heroAngola: '/src/assets/images/hero_angola_recycling_1796582617772.jpg',
  pelletsTexture: '/src/assets/images/recycled_pellets_texture_1796582617846.jpg',
  luandaMap: '/src/assets/images/luanda_zango_map_1796582618101.jpg',
};

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    id: 'zango1',
    name: 'Zango 1',
    description: 'Recolha diária de resíduos sólidos recicláveis.',
    schedule: 'Segunda a Sábado · 07:30 – 13:00',
    focus: 'Porta a porta residencial e cantinas locais',
    ecopontos: 6,
    mapCoords: { x: 70, y: 45 },
  },
  {
    id: 'zango2',
    name: 'Zango 2',
    description: 'Serviços de ecoponto e recolha agendada.',
    schedule: 'Seg, Qua, Sex e Sáb · 08:00 – 14:00',
    focus: 'Ecopontos comunitários e comércio de proximidade',
    ecopontos: 5,
    mapCoords: { x: 64, y: 63 },
  },
  {
    id: 'zango3',
    name: 'Zango 3',
    description: 'Parcerias com condomínios para gestão de resíduos.',
    schedule: 'Segunda a Sábado · 07:00 – 15:00',
    focus: 'Condomínios fechados, lojas e restauração',
    ecopontos: 8,
    mapCoords: { x: 79, y: 54 },
  },
  {
    id: 'zango4',
    name: 'Zango 4',
    description: 'Postos de recolha comunitária ativos.',
    schedule: 'Segunda a Sábado · 08:00 – 16:00',
    focus: 'Recolha seletiva doméstica e educação ambiental',
    ecopontos: 4,
    mapCoords: { x: 76, y: 69 },
  },
  {
    id: 'zango5',
    name: 'Zango 5',
    description: 'Cobertura total para reciclagem de plásticos e papel.',
    schedule: 'Seg, Qua, Sex (Económico) · Seg–Sáb (Completo)',
    focus: 'Separação na origem de plásticos, papel e cartão',
    ecopontos: 5,
    mapCoords: { x: 83, y: 74 },
  },
  {
    id: 'calumbo',
    name: 'Calumbo-Icolo e Bengo',
    description: 'Nova expansão com foco em sustentabilidade local.',
    schedule: 'Terça, Quinta e Sábado · 08:30 – 15:30',
    focus: 'Operação de expansão regional e estabelecimentos',
    ecopontos: 3,
    isExpansionHighlight: true,
    mapCoords: { x: 90, y: 61 },
  },
];

export const FUTURE_EXPANSION_AREAS = [
  'Talatona e Belas (Fase 2)',
  'Viana Centro (Fase 3)',
  'Cazenga (Estudo de Viabilidade)',
];

export const ZONE_LABEL_MAP: Record<string, string> = {
  zango1: 'Zango 1',
  zango2: 'Zango 2',
  zango3: 'Zango 3',
  zango4: 'Zango 4',
  zango5: 'Zango 5',
  calumbo: 'Calumbo-Icolo e Bengo',
  other: 'Outra zona (especificada nas observações)',
};

export const PLAN_LABEL_MAP: Record<string, string> = {
  'residencial-economico': 'Residencial Económico (3.500 Kz/mês)',
  'residencial-completo': 'Residencial Completo (5.000 Kz/mês)',
  comercial: 'Comercial / Empresarial',
};

export const WHATSAPP_NUMBER = '244957449281';
export const WHATSAPP_DISPLAY = '+244 957 449 281';
export const CONTACT_EMAIL = 'reciclarbrilhar@gmail.com';
export const PAYMENT_METHODS = ['Transferência bancária', 'Multicaixa Express'];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

