export type PageId = 'inicio' | 'sobre' | 'servicos' | 'cobertura' | 'como-aderir' | 'drive';

export type OnboardingPlanId =
  | 'residencial-economico'
  | 'residencial-completo'
  | 'comercial';

export type LegalModalType = 'privacidade' | 'termos' | 'contactos' | null;

export interface CoverageZone {
  id: string;
  name: string;
  description: string;
  schedule: string;
  focus: string;
  ecopontos: number;
  isExpansionHighlight?: boolean;
  mapCoords: { x: number; y: number };
}

export interface OnboardingSubmission {
  referenceId: string;
  nome: string;
  contacto: string;
  email: string;
  localizacao: string;
  plano: OnboardingPlanId;
  planoDetalhe?: string;
  mensagem: string;
  submittedAt: string;
}
