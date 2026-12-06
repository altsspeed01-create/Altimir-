import { getAccessToken, clearAccessToken } from './googleAuth';

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  parents?: string[];
  trashed?: boolean;
}

export class DriveAuthError extends Error {
  constructor(message = 'A sessão do Google Drive expirou. Inicie sessão novamente.') {
    super(message);
    this.name = 'DriveAuthError';
  }
}

async function requireToken(): Promise<string> {
  const token = await getAccessToken();
  if (!token) {
    throw new DriveAuthError('Inicie sessão com o Google para aceder ao Google Drive.');
  }
  return token;
}

async function handleDriveResponse(res: Response): Promise<Response> {
  if (res.status === 401) {
    clearAccessToken();
    throw new DriveAuthError();
  }
  if (!res.ok) {
    let message = `Erro na API do Google Drive (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error?.message) {
        message = data.error.message;
      }
    } catch {
      // Ignore non-JSON error bodies
    }
    throw new Error(message);
  }
  return res;
}

export async function listDriveFiles(options: {
  folderId?: string;
  searchQuery?: string;
  pageToken?: string;
} = {}): Promise<{ files: DriveFile[]; nextPageToken?: string }> {
  const token = await requireToken();
  const qParts: string[] = ['trashed = false'];

  if (options.searchQuery && options.searchQuery.trim()) {
    const escaped = options.searchQuery.trim().replace(/'/g, "\\'");
    qParts.push(`name contains '${escaped}'`);
  } else {
    const parentId = options.folderId || 'root';
    qParts.push(`'${parentId}' in parents`);
  }

  const params = new URLSearchParams({
    q: qParts.join(' and '),
    fields: 'nextPageToken,files(id,name,mimeType,size,modifiedTime,webViewLink,parents,trashed)',
    orderBy: 'folder,modifiedTime desc',
    pageSize: '25',
  });

  if (options.pageToken) {
    params.set('pageToken', options.pageToken);
  }

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleDriveResponse(res);
  return res.json();
}

export async function createDriveFolder(name: string, parentId?: string): Promise<DriveFile> {
  const token = await requireToken();
  const metadata: Record<string, unknown> = {
    name: name.trim(),
    mimeType: 'application/vnd.google-apps.folder',
  };
  if (parentId && parentId !== 'root') {
    metadata.parents = [parentId];
  }

  const res = await fetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,modifiedTime,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metadata),
    },
  );
  await handleDriveResponse(res);
  return res.json();
}

export async function uploadFileToDrive(file: File, parentId?: string): Promise<DriveFile> {
  const token = await requireToken();
  const metadata: Record<string, unknown> = {
    name: file.name,
  };
  if (parentId && parentId !== 'root') {
    metadata.parents = [parentId];
  }

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', file);

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    },
  );
  await handleDriveResponse(res);
  return res.json();
}

export async function saveTextDocumentToDrive(
  filename: string,
  content: string,
  mimeType = 'text/plain',
  parentId?: string,
): Promise<DriveFile> {
  const token = await requireToken();
  const metadata: Record<string, unknown> = {
    name: filename,
    mimeType,
  };
  if (parentId && parentId !== 'root') {
    metadata.parents = [parentId];
  }

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', new Blob([content], { type: mimeType }));

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    },
  );
  await handleDriveResponse(res);
  return res.json();
}

export async function renameDriveFile(fileId: string, newName: string): Promise<DriveFile> {
  const token = await requireToken();
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: newName.trim() }),
    },
  );
  await handleDriveResponse(res);
  return res.json();
}

export async function trashDriveFile(fileId: string): Promise<void> {
  const token = await requireToken();
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ trashed: true }),
    },
  );
  await handleDriveResponse(res);
}

const GOOGLE_WORKSPACE_EXPORT_MAP: Record<string, { mimeType: string; extension: string }> = {
  'application/vnd.google-apps.document': {
    mimeType: 'application/pdf',
    extension: '.pdf',
  },
  'application/vnd.google-apps.spreadsheet': {
    mimeType: 'text/csv',
    extension: '.csv',
  },
  'application/vnd.google-apps.presentation': {
    mimeType: 'application/pdf',
    extension: '.pdf',
  },
};

export async function downloadDriveFile(file: DriveFile): Promise<void> {
  const token = await requireToken();
  const exportTarget = GOOGLE_WORKSPACE_EXPORT_MAP[file.mimeType];

  const url = exportTarget
    ? `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent(exportTarget.mimeType)}`
    : `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleDriveResponse(res);

  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = exportTarget ? `${file.name}${exportTarget.extension}` : file.name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}
