export function normalizeBasePath(base?: string): string {
  if (!base || base === '/' || base === './' || base === '.') {
    return '/';
  }
  const trimmed = base.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

export function isHomePath(pathname: string, base?: string): boolean {
  const cleanPath = pathname.split('?')[0].split('#')[0] || '/';
  if (base === './' || base === '.') {
    return !cleanPath.endsWith('/404') && !cleanPath.endsWith('/404.html');
  }

  const normalizedBase = normalizeBasePath(base);

  if (normalizedBase === '/') {
    return cleanPath === '/' || cleanPath === '/index.html' || cleanPath === '';
  }

  const baseWithoutTrailingSlash = normalizedBase.slice(0, -1);
  return (
    cleanPath === normalizedBase ||
    cleanPath === baseWithoutTrailingSlash ||
    cleanPath === `${normalizedBase}index.html`
  );
}

export function getHomeRoute(base?: string): string {
  if (base === './' || base === '.') {
    return './';
  }
  return normalizeBasePath(base);
}

export function getNotFoundRoute(base?: string): string {
  if (base === './' || base === '.') {
    return './404';
  }
  return `${normalizeBasePath(base)}404`;
}
