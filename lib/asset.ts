const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefixes a file from /public so it also loads when the site is served from a subfolder. */
export function asset(path: string) {
  return `${basePath}${path}`;
}
