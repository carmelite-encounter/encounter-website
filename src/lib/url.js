/** Prefix the site base onto a root-relative path. External, protocol-relative, hash, mailto and tel links stay as they are. */
export function url(path) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL || '/';
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  return `${prefix}${path}`;
}
