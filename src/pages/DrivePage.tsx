import { FormEvent, ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Folder,
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  File,
  Upload,
  FolderPlus,
  Search,
  RefreshCw,
  Download,
  ExternalLink,
  Pencil,
  Trash2,
  ChevronRight,
  LogOut,
  AlertCircle,
  CheckCircle2,
  X,
  HardDrive,
} from 'lucide-react';
import {
  initAuth,
  googleSignIn,
  getAccessToken,
  logout,
} from '../services/googleAuth';
import {
  DriveAuthError,
  DriveFile,
  createDriveFolder,
  downloadDriveFile,
  listDriveFiles,
  renameDriveFile,
  trashDriveFile,
  uploadFileToDrive,
} from '../services/googleDrive';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

interface BreadcrumbItem {
  id: string;
  name: string;
}

type PendingMutation =
  | { type: 'trash'; file: DriveFile }
  | { type: 'rename'; file: DriveFile; nextName: string };

function formatFileSize(bytesStr?: string): string {
  if (!bytesStr) return '—';
  const bytes = Number(bytesStr);
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso?: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('pt-AO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getFileIcon(mimeType: string) {
  if (mimeType === 'application/vnd.google-apps.folder') {
    return <Folder className="w-5 h-5 text-primary" aria-hidden="true" />;
  }
  if (mimeType === 'application/vnd.google-apps.spreadsheet' || mimeType.includes('csv')) {
    return <FileSpreadsheet className="w-5 h-5 text-secondary" aria-hidden="true" />;
  }
  if (mimeType.startsWith('image/')) {
    return <ImageIcon className="w-5 h-5 text-on-tertiary-container" aria-hidden="true" />;
  }
  if (mimeType === 'application/vnd.google-apps.document' || mimeType.includes('pdf') || mimeType.startsWith('text/')) {
    return <FileText className="w-5 h-5 text-primary-container" aria-hidden="true" />;
  }
  return <File className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />;
}

export function DrivePage() {
  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [files, setFiles] = useState<DriveFile[]>([]);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { id: 'root', name: 'O Meu Drive' },
  ]);
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const currentFolderId = breadcrumbs[breadcrumbs.length - 1].id;

  const loadFiles = useCallback(
    async (folderId: string, search: string, appendPageToken?: string) => {
      const token = await getAccessToken();
      if (!token) {
        setNeedsAuth(true);
        return;
      }

      setIsLoading(true);
      setErrorMessage(null);
      try {
        const result = await listDriveFiles({
          folderId,
          searchQuery: search,
          pageToken: appendPageToken,
        });
        setFiles((prev) => (appendPageToken ? [...prev, ...(result.files || [])] : result.files || []));
        setNextPageToken(result.nextPageToken);
      } catch (err) {
        if (err instanceof DriveAuthError) {
          setNeedsAuth(true);
          setErrorMessage(err.message);
        } else {
          setErrorMessage(err instanceof Error ? err.message : 'Erro ao carregar ficheiros do Drive.');
        }
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      },
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!needsAuth) {
      loadFiles(currentFolderId, activeSearch);
    }
  }, [needsAuth, currentFolderId, activeSearch, loadFiles]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Não foi possível concluir a autenticação com o Google.',
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setFiles([]);
    setBreadcrumbs([{ id: 'root', name: 'O Meu Drive' }]);
    setActiveSearch('');
    setSearchInput('');
    setNeedsAuth(true);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setActiveSearch('');
  };

  const handleOpenFolder = (folder: DriveFile) => {
    setActiveSearch('');
    setSearchInput('');
    setBreadcrumbs((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleBreadcrumbClick = (index: number) => {
    setActiveSearch('');
    setSearchInput('');
    setBreadcrumbs((prev) => prev.slice(0, index + 1));
  };

  const handleCreateFolder = async (e: FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    setIsMutating(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const created = await createDriveFolder(newFolderName.trim(), currentFolderId);
      setNewFolderName('');
      setShowNewFolder(false);
      setStatusMessage(`Pasta "${created.name}" criada com sucesso.`);
      await loadFiles(currentFolderId, activeSearch);
    } catch (err) {
      if (err instanceof DriveAuthError) setNeedsAuth(true);
      setErrorMessage(err instanceof Error ? err.message : 'Erro ao criar pasta.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleUploadChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    e.target.value = '';
    if (!selectedFile) return;

    setIsMutating(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const uploaded = await uploadFileToDrive(selectedFile, currentFolderId);
      setStatusMessage(`Ficheiro "${uploaded.name}" carregado para o Google Drive.`);
      await loadFiles(currentFolderId, activeSearch);
    } catch (err) {
      if (err instanceof DriveAuthError) setNeedsAuth(true);
      setErrorMessage(err instanceof Error ? err.message : 'Erro ao carregar ficheiro.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDownload = async (file: DriveFile) => {
    setErrorMessage(null);
    try {
      await downloadDriveFile(file);
    } catch (err) {
      if (err instanceof DriveAuthError) setNeedsAuth(true);
      setErrorMessage(err instanceof Error ? err.message : 'Erro ao transferir o ficheiro.');
    }
  };

  const handleConfirmMutation = async () => {
    if (!pendingMutation) return;
    setIsMutating(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      if (pendingMutation.type === 'trash') {
        await trashDriveFile(pendingMutation.file.id);
        setStatusMessage(`"${pendingMutation.file.name}" foi movido para o lixo do Google Drive.`);
      } else if (pendingMutation.type === 'rename') {
        if (!pendingMutation.nextName.trim()) return;
        const updated = await renameDriveFile(
          pendingMutation.file.id,
          pendingMutation.nextName.trim(),
        );
        setStatusMessage(`Ficheiro renomeado para "${updated.name}".`);
      }
      setPendingMutation(null);
      await loadFiles(currentFolderId, activeSearch);
    } catch (err) {
      if (err instanceof DriveAuthError) setNeedsAuth(true);
      setErrorMessage(err instanceof Error ? err.message : 'Erro ao atualizar o ficheiro no Drive.');
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <div className="animate-page-enter relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-20 pt-12 md:pt-16 pb-20">
      {/* Header */}
      <section className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-secondary font-display text-sm font-semibold mb-3">
            <HardDrive className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Arquivo Digital da Cooperativa</span>
          </div>
          <h1
            className="font-display text-primary text-3xl md:text-[44px] md:leading-[52px] font-extrabold tracking-[-0.02em]"
            style={{ textWrap: 'balance' }}
          >
            Documentos no Google Drive
          </h1>
          <p className="text-on-surface-variant mt-2 max-w-2xl text-base">
            Aceda, organize e guarde contratos, rotas de recolha, certificados e registos de
            adesão diretamente no seu Google Drive.
          </p>
        </div>

        {!needsAuth && user && (
          <div className="flex items-center gap-3 bg-surface-container-lowest px-4 py-2.5 rounded-xl border border-outline-variant/40 soft-shadow shrink-0">
            <div className="text-right">
              <div className="font-display text-sm font-bold text-primary leading-tight">
                {user.displayName || 'Conta Google'}
              </div>
              <div className="text-xs text-on-surface-variant">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Terminar sessão"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-display font-semibold text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sair</span>
            </button>
          </div>
        )}
      </section>

      {/* Alerts */}
      {errorMessage && (
        <div
          role="alert"
          className="mb-6 bg-error-container/60 border border-error/30 text-on-error-container rounded-xl px-5 py-4 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-sm font-medium">
            <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            aria-label="Fechar aviso"
            className="p-1 rounded-md hover:bg-error/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {statusMessage && (
        <div className="mb-6 bg-secondary/10 border border-secondary/30 text-secondary rounded-xl px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Fechar notificação"
            className="p-1 rounded-md hover:bg-secondary/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Auth Gate vs Drive Workspace */}
      {needsAuth ? (
        <section className="bg-surface-container-lowest rounded-2xl p-8 md:p-14 soft-shadow border border-outline-variant/40 text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-primary-fixed/60 text-primary flex items-center justify-center mx-auto mb-6">
            <HardDrive className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-primary mb-3">
            Ligar ao Google Drive
          </h2>
          <p className="text-on-surface-variant text-base leading-relaxed mb-8">
            Inicie sessão com a sua conta Google para consultar pastas, carregar documentos da
            cooperativa e guardar cópias dos pedidos de adesão com a sua permissão.
          </p>
          <GoogleSignInButton
            onClick={handleLogin}
            disabled={isLoggingIn}
            label={isLoggingIn ? 'A autenticar...' : 'Sign in with Google'}
          />
        </section>
      ) : (
        <section className="bg-surface-container-lowest rounded-2xl soft-shadow border border-outline-variant/40 overflow-hidden">
          {/* Toolbar */}
          <div className="p-5 md:p-6 border-b border-outline-variant/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-surface-container-low/50">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Pesquisar ficheiros no Drive..."
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-8 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Limpar pesquisa"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-primary text-on-primary font-display text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                Pesquisar
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowNewFolder((prev) => !prev)}
                disabled={isMutating}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-primary font-display text-sm font-semibold hover:border-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <FolderPlus className="w-4 h-4" aria-hidden="true" />
                <span>Nova Pasta</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                onChange={handleUploadChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isMutating}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-on-secondary font-display text-sm font-semibold hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>{isMutating ? 'A enviar...' : 'Carregar Ficheiro'}</span>
              </button>

              <button
                type="button"
                onClick={() => loadFiles(currentFolderId, activeSearch)}
                disabled={isLoading}
                aria-label="Atualizar lista"
                className="inline-flex items-center justify-center p-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-primary hover:border-primary transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Inline New Folder Form */}
          {showNewFolder && (
            <form
              onSubmit={handleCreateFolder}
              className="px-5 md:px-6 py-4 bg-primary-fixed/20 border-b border-outline-variant/30 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Nome da nova pasta (ex: Relatórios Zango)"
                className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-sm outline-none focus:border-primary"
                autoFocus
              />
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={isMutating || !newFolderName.trim()}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary font-display text-sm font-semibold hover:bg-primary-container disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Criar Pasta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewFolder(false);
                    setNewFolderName('');
                  }}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface-variant text-sm font-display font-semibold hover:bg-surface-container cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* Breadcrumbs */}
          <div className="px-5 md:px-6 py-3 border-b border-outline-variant/25 flex items-center flex-wrap gap-1 text-sm text-on-surface-variant">
            {activeSearch ? (
              <div className="flex items-center gap-2">
                <span>Resultados para</span>
                <strong className="text-primary">"{activeSearch}"</strong>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="text-xs font-display font-semibold text-secondary hover:underline ml-2 cursor-pointer"
                >
                  Voltar à pasta
                </button>
              </div>
            ) : (
              breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <span key={crumb.id} className="inline-flex items-center gap-1">
                    {index > 0 && (
                      <ChevronRight className="w-4 h-4 text-outline" aria-hidden="true" />
                    )}
                    <button
                      type="button"
                      onClick={() => handleBreadcrumbClick(index)}
                      disabled={isLast}
                      className={`font-display px-1.5 py-0.5 rounded transition-colors ${
                        isLast
                          ? 'font-bold text-primary cursor-default'
                          : 'hover:text-primary hover:bg-surface-container cursor-pointer'
                      }`}
                    >
                      {crumb.name}
                    </button>
                  </span>
                );
              })
            )}
          </div>

          {/* File List */}
          {isLoading && files.length === 0 ? (
            <div className="p-12 text-center text-on-surface-variant text-sm">
              A carregar ficheiros do Google Drive...
            </div>
          ) : files.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="font-display font-semibold text-primary">
                {activeSearch
                  ? 'Nenhum ficheiro encontrado para esta pesquisa.'
                  : 'Esta pasta não contém ficheiros.'}
              </p>
              <p className="text-sm text-on-surface-variant">
                Pode criar uma pasta ou carregar ficheiros utilizando os botões acima.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-outline-variant/25">
              {files.map((file) => {
                const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
                return (
                  <div
                    key={file.id}
                    className="px-5 md:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-container-low/50 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                        {getFileIcon(file.mimeType)}
                      </div>
                      <div className="min-w-0">
                        {isFolder ? (
                          <button
                            type="button"
                            onClick={() => handleOpenFolder(file)}
                            className="font-display font-semibold text-primary hover:text-secondary transition-colors text-left truncate block max-w-full cursor-pointer"
                          >
                            {file.name}
                          </button>
                        ) : (
                          <span className="font-display font-semibold text-primary truncate block">
                            {file.name}
                          </span>
                        )}
                        <div className="flex items-center gap-2 text-xs text-on-surface-variant mt-0.5 tabular-nums">
                          <span>{isFolder ? 'Pasta' : formatFileSize(file.size)}</span>
                          <span aria-hidden="true">·</span>
                          <span>Atualizado em {formatDate(file.modifiedTime)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Abrir no Google Drive"
                          className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      {!isFolder && (
                        <button
                          type="button"
                          onClick={() => handleDownload(file)}
                          title="Transferir"
                          className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setPendingMutation({ type: 'rename', file, nextName: file.name })
                        }
                        title="Renomear"
                        className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingMutation({ type: 'trash', file })}
                        title="Mover para o lixo"
                        className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {nextPageToken && (
            <div className="p-4 border-t border-outline-variant/25 text-center">
              <button
                type="button"
                onClick={() => loadFiles(currentFolderId, activeSearch, nextPageToken)}
                disabled={isLoading}
                className="px-5 py-2 rounded-lg border border-outline-variant text-primary font-display text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer"
              >
                {isLoading ? 'A carregar...' : 'Carregar mais ficheiros'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Confirmation Dialog for Destructive / Mutating Operations */}
      {pendingMutation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/50 backdrop-blur-sm"
          onClick={() => !isMutating && setPendingMutation(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 md:p-7 soft-shadow border border-outline-variant/40 text-on-surface space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 id="drive-confirm-title" className="font-display text-lg font-bold text-primary">
                {pendingMutation.type === 'trash'
                  ? 'Mover para o Lixo do Google Drive?'
                  : 'Confirmar Alteração de Nome'}
              </h2>
              <button
                type="button"
                onClick={() => !isMutating && setPendingMutation(null)}
                aria-label="Cancelar"
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {pendingMutation.type === 'trash' ? (
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Tem a certeza de que pretende mover{' '}
                <strong className="text-primary">"{pendingMutation.file.name}"</strong> para o lixo
                do seu Google Drive?
              </p>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-on-surface-variant">
                  Introduza o novo nome para{' '}
                  <strong className="text-primary">"{pendingMutation.file.name}"</strong>:
                </p>
                <input
                  type="text"
                  value={pendingMutation.nextName}
                  onChange={(e) =>
                    setPendingMutation({
                      ...pendingMutation,
                      nextName: e.target.value,
                    })
                  }
                  className="w-full border border-outline-variant rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  autoFocus
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                disabled={isMutating}
                onClick={() => setPendingMutation(null)}
                className="px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface-variant font-display text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={
                  isMutating ||
                  (pendingMutation.type === 'rename' && !pendingMutation.nextName.trim())
                }
                onClick={handleConfirmMutation}
                className={`px-5 py-2.5 rounded-lg font-display text-sm font-semibold transition-colors cursor-pointer ${
                  pendingMutation.type === 'trash'
                    ? 'bg-error text-on-error hover:opacity-90'
                    : 'bg-primary text-on-primary hover:bg-primary-container'
                }`}
              >
                {isMutating
                  ? 'A processar...'
                  : pendingMutation.type === 'trash'
                    ? 'Confirmar e Mover'
                    : 'Confirmar Alteração'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
