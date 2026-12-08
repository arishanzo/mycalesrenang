export type AccountType = 'admin' | 'pelatih';

export interface AuthIdentity {
  id?: string | number;
  iduser?: string | number;
  email?: string;
  role?: string;
  type?: string;
  kode_pelatih?: string;
  kode_pendaftaran?: string;
  status_akun?: string;
}

export interface AuthSession {
  loggedIn: boolean;
  role?: string;
  type?: string;
  user?: AuthIdentity;
}

function normalizeAccountType(value: string): AccountType | null {
  const normalized = value.trim().toLowerCase().replace(/[\s_-]/g, '');
  if (['admin', 'administrator', 'superadmin'].includes(normalized)) return 'admin';
  if (['pelatih', 'coach', 'trainer'].includes(normalized)) return 'pelatih';
  return null;
}

export function resolveAccountType(
  identity: Pick<AuthSession, 'role' | 'type' | 'user'>,
  fallback?: AccountType,
): AccountType | null {
  const declaredType = [
    identity.role,
    identity.type,
    identity.user?.role,
    identity.user?.type,
  ].find((value) => typeof value === 'string' && value.trim().length > 0);

  if (declaredType) {
    const normalizedType = normalizeAccountType(declaredType);
    if (normalizedType) return normalizedType;
  }

  if (
    identity.user?.kode_pelatih ||
    identity.user?.kode_pendaftaran ||
    identity.user?.status_akun
  ) {
    return 'pelatih';
  }

  if (
    (identity.user?.iduser !== undefined && identity.user.iduser !== null) ||
    (identity.user?.id !== undefined && identity.user.id !== null)
  ) {
    return 'admin';
  }

  return fallback ?? null;
}
