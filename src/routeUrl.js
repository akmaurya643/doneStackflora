export function canonicalRoutePath(pathname = '/') {
  const path = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return path || '/';
}

export function normalizeInternalUrl(to) {
  if (typeof to !== 'string' || !to.startsWith('/') || to.startsWith('//')) return to;

  const suffixStart = to.search(/[?#]/);
  const pathname = suffixStart === -1 ? to : to.slice(0, suffixStart);
  const suffix = suffixStart === -1 ? '' : to.slice(suffixStart);
  return `${canonicalRoutePath(pathname)}${suffix}`;
}
