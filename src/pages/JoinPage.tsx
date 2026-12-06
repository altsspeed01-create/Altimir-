import { FormEvent, useEffect, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  ArrowRight,
  MessageCircle,
  CreditCard,
  HardDrive,
} from 'lucide-react';
import { OnboardingPlanId, OnboardingSubmission, PageId } from '../types';
import {
  PLAN_LABEL_MAP,
  ZONE_LABEL_MAP,
  WHATSAPP_DISPLAY,
  PAYMENT_METHODS,
  buildWhatsAppUrl,
} from '../data/cooperativeData';
import { getAccessToken, googleSignIn } from '../services/googleAuth';
import { DriveFile, saveTextDocumentToDrive } from '../services/googleDrive';

interface JoinPageProps {
  initialPlan: OnboardingPlanId;
  initialPlanDetail?: string;
  initialZone?: string;
  onNavigate: (page: PageId) => void;
}

const STEPS = [
  {
    number: 1,
    title: 'Escolha o Plano',
    description:
      'Selecione o plano que melhor se adapta às suas necessidades (Residencial ou Comercial).',
  },
  {
    number: 2,
    title: 'Preencha o Formulário',
    description:
      'Forneça os seus dados para podermos registar a sua adesão no nosso sistema.',
  },
  {
    number: 3,
    title: 'Receba o Equipamento',
    description:
      'Entregaremos os contentores apropriados na sua morada (Zango 1-5 e arredores).',
  },
  {
    number: 4,
    title: 'Comece a Reciclar',
    description:
      'Iniciamos as recolhas regulares e você passa a contribuir para um ambiente melhor.',
  },
];

export function JoinPage({
  initialPlan,
  initialPlanDetail,
  initialZone,
  onNavigate,
}: JoinPageProps) {
  const [nome, setNome] = useState('');
  const [contacto, setContacto] = useState('');
  const [email, setEmail] = useState('');
  const [localizacao, setLocalizacao] = useState(initialZone || '');
  const [plano, setPlano] = useState<OnboardingPlanId>(initialPlan);
  const [mensagem, setMensagem] = useState(
    initialPlanDetail ? `Interesse no plano: ${initialPlanDetail}.` : '',
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<OnboardingSubmission | null>(null);
  const [isSavingDrive, setIsSavingDrive] = useState(false);
  const [savedDriveFile, setSavedDriveFile] = useState<DriveFile | null>(null);
  const [driveSaveError, setDriveSaveError] = useState<string | null>(null);

  useEffect(() => {
    setPlano(initialPlan);
  }, [initialPlan]);

  useEffect(() => {
    if (initialZone) {
      setLocalizacao(initialZone);
    }
  }, [initialZone]);

  useEffect(() => {
    if (initialPlanDetail) {
      setMensagem(`Interesse no plano: ${initialPlanDetail}.`);
    }
  }, [initialPlanDetail]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (nome.trim().length < 2) {
      nextErrors.nome = 'Por favor, indique o seu nome completo ou o nome da entidade.';
    }
    const digitsOnly = contacto.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.contacto = 'Indique um número de telefone angolano válido (ex: +244 923 000 000).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'O endereço de email introduzido não é válido.';
    }
    if (!localizacao) {
      nextErrors.localizacao = 'Selecione a sua zona de recolha.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const result: OnboardingSubmission = {
      referenceId: `RPB-2026-${randomNum}`,
      nome: nome.trim(),
      contacto: contacto.trim(),
      email: email.trim(),
      localizacao,
      plano,
      planoDetalhe: initialPlanDetail,
      mensagem: mensagem.trim(),
      submittedAt: new Date().toLocaleDateString('pt-AO', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };
    setSavedDriveFile(null);
    setDriveSaveError(null);
    setSubmission(result);
  };

  const handleSaveToDrive = async () => {
    if (!submission) return;
    setIsSavingDrive(true);
    setDriveSaveError(null);
    try {
      let token = await getAccessToken();
      if (!token) {
        const authResult = await googleSignIn();
        token = authResult?.accessToken ?? null;
      }
      if (!token) {
        throw new Error('Autenticação Google necessária para guardar no Drive.');
      }
      const receiptText = [
        'COOPERATIVA AMBIENTAL RECICLAR PARA BRILHAR ANGOLA',
        'Comprovativo de Pedido de Adesão',
        '==================================================',
        `Referência: ${submission.referenceId}`,
        `Data do Registo: ${submission.submittedAt}`,
        `Nome / Entidade: ${submission.nome}`,
        `Telefone: ${submission.contacto}`,
        submission.email ? `Email: ${submission.email}` : '',
        `Zona de Recolha: ${ZONE_LABEL_MAP[submission.localizacao] || submission.localizacao}`,
        `Plano: ${submission.planoDetalhe || PLAN_LABEL_MAP[submission.plano]}`,
        `Formas de Pagamento: ${PAYMENT_METHODS.join(', ')}`,
        submission.mensagem ? `Observações: ${submission.mensagem}` : '',
        `WhatsApp Oficial: ${WHATSAPP_DISPLAY}`,
      ]
        .filter(Boolean)
        .join('\n');

      const created = await saveTextDocumentToDrive(
        `Adesao_${submission.referenceId}.txt`,
        receiptText,
        'text/plain',
      );
      setSavedDriveFile(created);
    } catch (err) {
      setDriveSaveError(
        err instanceof Error ? err.message : 'Não foi possível guardar o comprovativo no Drive.',
      );
    } finally {
      setIsSavingDrive(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setSavedDriveFile(null);
    setDriveSaveError(null);
    setNome('');
    setContacto('');
    setEmail('');
    setMensagem('');
    setErrors({});
  };

  return (
    <div className="animate-page-enter z-10 relative px-5 md:px-20 w-full max-w-[1280px] mx-auto pt-14 pb-20 md:pb-28">
      {/* Header Section */}
      <div className="text-center mb-14 md:mb-20">
        <h1
          className="font-display text-3xl md:text-[56px] md:leading-[64px] font-extrabold text-primary mb-5 tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          Junte-se à Nossa Causa Ambiental
        </h1>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          Faça parte da mudança. Adira aos nossos planos de recolha e ajude a transformar Angola num
          país mais limpo e sustentável.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Steps */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h2 className="font-display text-primary text-xl md:text-[28px] font-semibold">
            Como Funciona
          </h2>

          <div className="bg-surface-container-low rounded-xl p-8 soft-shadow border border-outline-variant/25 relative overflow-hidden">
            {STEPS.map((step, index) => {
              const isLast = index === STEPS.length - 1;
              return (
                <div
                  key={step.number}
                  className={`flex items-start gap-4 relative ${isLast ? '' : 'mb-8'}`}
                >
                  <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-display font-bold shrink-0 z-10 tabular-nums">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="font-display text-primary mb-1 text-base md:text-lg font-semibold">
                      {step.title}
                    </h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {!isLast && (
                    <div
                      className="absolute left-5 top-10 bottom-[-34px] w-0.5 bg-outline-variant/40"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 soft-shadow border border-outline-variant/25 space-y-3">
            <h3 className="font-display text-base font-bold text-primary">
              Atendimento Direto via WhatsApp
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Prefere falar diretamente com a equipa? Envie uma mensagem para o nosso WhatsApp
              oficial.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Olá! Gostaria de obter mais informações sobre os planos da Cooperativa Reciclar Para Brilhar Angola.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-on-secondary font-display text-sm font-bold px-4 py-3 rounded-lg transition-colors tabular-nums"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
            </a>

            <div className="pt-3 border-t border-outline-variant/25 flex items-start gap-2.5 text-xs text-on-surface-variant">
              <CreditCard className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-display font-semibold text-primary block">
                  Formas de pagamento
                </span>
                <span>{PAYMENT_METHODS.join(' · ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Registration Form */}
        <div className="lg:col-span-7">
          <div className="bg-surface-container-lowest rounded-xl p-8 md:p-10 soft-shadow border border-outline-variant/35">
            {submission ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-display font-semibold text-secondary tracking-wide mb-1 tabular-nums">
                      Pedido registado · Referência {submission.referenceId}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-primary">
                      Pedido de Adesão Recebido
                    </h2>
                    <p className="text-on-surface-variant text-sm md:text-base mt-2 leading-relaxed">
                      Obrigado, <strong className="text-primary">{submission.nome}</strong>. A nossa
                      equipa operacional entrará em contacto através do número{' '}
                      <span className="font-semibold text-primary tabular-nums">
                        {submission.contacto}
                      </span>{' '}
                      para agendar a entrega dos contentores.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/30 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-outline-variant/25 pb-2.5">
                    <span className="text-on-surface-variant">Plano Selecionado</span>
                    <span className="font-display font-semibold text-primary text-right">
                      {PLAN_LABEL_MAP[submission.plano]}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-outline-variant/25 pb-2.5">
                    <span className="text-on-surface-variant">Zona de Recolha</span>
                    <span className="font-display font-semibold text-primary text-right">
                      {ZONE_LABEL_MAP[submission.localizacao] || submission.localizacao}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-outline-variant/25 pb-2.5">
                    <span className="text-on-surface-variant">Data do Registo</span>
                    <span className="font-display font-semibold text-primary text-right tabular-nums">
                      {submission.submittedAt}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Formas de Pagamento</span>
                    <span className="font-display font-semibold text-primary text-right">
                      {PAYMENT_METHODS.join(' · ')}
                    </span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    [
                      `*Novo Pedido de Adesão — Reciclar Para Brilhar Angola*`,
                      `Referência: ${submission.referenceId}`,
                      `Nome / Entidade: ${submission.nome}`,
                      `Telefone: ${submission.contacto}`,
                      submission.email ? `Email: ${submission.email}` : '',
                      `Zona: ${ZONE_LABEL_MAP[submission.localizacao] || submission.localizacao}`,
                      `Plano: ${submission.planoDetalhe || PLAN_LABEL_MAP[submission.plano]}`,
                      submission.mensagem ? `Observações: ${submission.mensagem}` : '',
                    ]
                      .filter(Boolean)
                      .join('\n'),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-secondary text-on-secondary font-display font-bold px-6 py-4 rounded-lg hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors shadow-sm text-base"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Enviar Pedido pelo WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>

                {savedDriveFile ? (
                  <div className="bg-primary-fixed/30 border border-primary/20 rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                    <span className="font-display font-semibold text-primary">
                      Guardado no Drive: {savedDriveFile.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('drive')}
                      className="text-secondary font-display font-bold hover:underline text-left cursor-pointer"
                    >
                      Ver no Google Drive
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleSaveToDrive}
                    disabled={isSavingDrive}
                    className="w-full inline-flex items-center justify-center gap-2 border border-primary text-primary font-display font-semibold px-6 py-3 rounded-lg hover:bg-primary/5 transition-colors text-sm cursor-pointer disabled:opacity-60"
                  >
                    <HardDrive className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isSavingDrive
                        ? 'A guardar no Google Drive...'
                        : 'Guardar Comprovativo no Google Drive'}
                    </span>
                  </button>
                )}

                {driveSaveError && (
                  <p className="text-xs text-error flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{driveSaveError}</span>
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 border border-outline-variant text-primary font-display text-sm font-semibold px-6 py-3 rounded-lg hover:bg-surface-container transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Nova Adesão</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('cobertura')}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-display text-sm font-semibold px-6 py-3 rounded-lg hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    <span>Consultar Rotas e Cobertura</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="font-display text-primary mb-6 text-xl md:text-[28px] font-semibold">
                  Formulário de Adesão
                </h2>

                <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                  {/* Name Field */}
                  <div>
                    <label
                      className="block font-display text-sm font-semibold text-on-surface-variant mb-2"
                      htmlFor="name"
                    >
                      Nome Completo / Entidade
                    </label>
                    <input
                      className={`w-full bg-transparent border rounded-lg px-4 py-3 outline-none transition-colors ${
                        errors.nome
                          ? 'border-error focus:border-error focus:ring-1 focus:ring-error'
                          : 'border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary'
                      }`}
                      id="name"
                      name="nome"
                      placeholder="Insira o seu nome ou da sua empresa"
                      type="text"
                      value={nome}
                      onChange={(e) => {
                        setNome(e.target.value);
                        if (errors.nome) setErrors((prev) => ({ ...prev, nome: '' }));
                      }}
                    />
                    {errors.nome && (
                      <p className="mt-1.5 text-xs text-error flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.nome}</span>
                      </p>
                    )}
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block font-display text-sm font-semibold text-on-surface-variant mb-2"
                        htmlFor="phone"
                      >
                        Contacto Telefónico
                      </label>
                      <input
                        className={`w-full bg-transparent border rounded-lg px-4 py-3 outline-none transition-colors ${
                          errors.contacto
                            ? 'border-error focus:border-error focus:ring-1 focus:ring-error'
                            : 'border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary'
                        }`}
                        id="phone"
                        name="contacto"
                        placeholder="+244 923 000 000"
                        type="tel"
                        value={contacto}
                        onChange={(e) => {
                          setContacto(e.target.value);
                          if (errors.contacto) setErrors((prev) => ({ ...prev, contacto: '' }));
                        }}
                      />
                      {errors.contacto && (
                        <p className="mt-1.5 text-xs text-error flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contacto}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className="block font-display text-sm font-semibold text-on-surface-variant mb-2"
                        htmlFor="email"
                      >
                        Email (Opcional)
                      </label>
                      <input
                        className={`w-full bg-transparent border rounded-lg px-4 py-3 outline-none transition-colors ${
                          errors.email
                            ? 'border-error focus:border-error focus:ring-1 focus:ring-error'
                            : 'border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary'
                        }`}
                        id="email"
                        name="email"
                        placeholder="seu@email.com"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-error flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label
                      className="block font-display text-sm font-semibold text-on-surface-variant mb-2"
                      htmlFor="location"
                    >
                      Morada / Localização
                    </label>
                    <select
                      className={`w-full bg-surface-container-lowest border rounded-lg px-4 py-3 outline-none transition-colors ${
                        errors.localizacao
                          ? 'border-error focus:border-error focus:ring-1 focus:ring-error'
                          : 'border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary'
                      }`}
                      id="location"
                      name="localizacao"
                      value={localizacao}
                      onChange={(e) => {
                        setLocalizacao(e.target.value);
                        if (errors.localizacao) setErrors((prev) => ({ ...prev, localizacao: '' }));
                      }}
                    >
                      <option disabled value="">
                        Selecione a sua zona
                      </option>
                      <option value="zango1">Zango 1</option>
                      <option value="zango2">Zango 2</option>
                      <option value="zango3">Zango 3</option>
                      <option value="zango4">Zango 4</option>
                      <option value="zango5">Zango 5</option>
                      <option value="calumbo">Calumbo-Icolo e Bengo</option>
                      <option value="other">Outra (especificar nas observações)</option>
                    </select>
                    {errors.localizacao && (
                      <p className="mt-1.5 text-xs text-error flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.localizacao}</span>
                      </p>
                    )}
                  </div>

                  {/* Plan Selection */}
                  <div>
                    <span className="block font-display text-sm font-semibold text-on-surface-variant mb-3">
                      Selecione o Plano
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label
                        className={`border rounded-lg p-4 cursor-pointer transition-colors flex flex-col gap-1.5 relative ${
                          plano === 'residencial-economico'
                            ? 'border-secondary bg-secondary/5 ring-1 ring-secondary'
                            : 'border-outline-variant hover:border-primary'
                        }`}
                      >
                        <input
                          className="absolute top-4 right-4 accent-secondary w-4 h-4"
                          name="plano"
                          type="radio"
                          value="residencial-economico"
                          checked={plano === 'residencial-economico'}
                          onChange={() => setPlano('residencial-economico')}
                        />
                        <span className="font-display text-sm font-bold text-primary pr-6">
                          Residencial Económico
                        </span>
                        <span className="text-xs font-semibold text-secondary tabular-nums">
                          3.500 Kz/mês · 3x/semana
                        </span>
                        <span className="text-sm text-on-surface-variant">
                          Recolha básica para habitações unifamiliares.
                        </span>
                      </label>

                      <label
                        className={`border rounded-lg p-4 cursor-pointer transition-colors flex flex-col gap-1.5 relative ${
                          plano === 'residencial-completo'
                            ? 'border-secondary bg-secondary/5 ring-1 ring-secondary'
                            : 'border-outline-variant hover:border-primary'
                        }`}
                      >
                        <input
                          className="absolute top-4 right-4 accent-secondary w-4 h-4"
                          name="plano"
                          type="radio"
                          value="residencial-completo"
                          checked={plano === 'residencial-completo'}
                          onChange={() => setPlano('residencial-completo')}
                        />
                        <span className="font-display text-sm font-bold text-primary pr-6">
                          Residencial Completo
                        </span>
                        <span className="text-xs font-semibold text-secondary tabular-nums">
                          5.000 Kz/mês · Seg a Sáb
                        </span>
                        <span className="text-sm text-on-surface-variant">
                          Inclui separação e maior frequência.
                        </span>
                      </label>

                      <label
                        className={`border rounded-lg p-4 cursor-pointer transition-colors flex flex-col gap-1.5 relative sm:col-span-2 ${
                          plano === 'comercial'
                            ? 'border-secondary bg-secondary/5 ring-1 ring-secondary'
                            : 'border-outline-variant hover:border-primary'
                        }`}
                      >
                        <input
                          className="absolute top-4 right-4 accent-secondary w-4 h-4"
                          name="plano"
                          type="radio"
                          value="comercial"
                          checked={plano === 'comercial'}
                          onChange={() => setPlano('comercial')}
                        />
                        <span className="font-display text-sm font-bold text-primary pr-6">
                          Comercial / Empresarial
                        </span>
                        <span className="text-xs font-semibold text-secondary tabular-nums">
                          10.000 – 25.000 Kz/mês · Restaurantes, Cantinas e Lojas
                        </span>
                        <span className="text-sm text-on-surface-variant">
                          Soluções à medida para negócios e grandes geradores.
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Observations */}
                  <div>
                    <label
                      className="block font-display text-sm font-semibold text-on-surface-variant mb-2"
                      htmlFor="message"
                    >
                      Mensagem / Observações
                    </label>
                    <textarea
                      className="w-full bg-transparent border border-outline-variant rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                      id="message"
                      name="mensagem"
                      placeholder="Detalhes adicionais sobre a morada ou necessidades específicas..."
                      rows={4}
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    className="w-full bg-secondary text-on-secondary font-display font-bold px-6 py-4 rounded-lg hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors shadow-sm text-base md:text-lg mt-2 flex items-center justify-center gap-2 cursor-pointer"
                    type="submit"
                  >
                    <span>Submeter Pedido de Adesão</span>
                    <Send className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <p className="text-xs text-center text-on-surface-variant">
                    Após submeter, poderá enviar os dados diretamente para o WhatsApp{' '}
                    <span className="font-semibold text-primary tabular-nums">{WHATSAPP_DISPLAY}</span>.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
