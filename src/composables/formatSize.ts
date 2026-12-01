/** Installer size in binary megabytes, or '' when there is nothing sensible to show. */
export function formatSize(bytes: number | undefined): string {
  if (!bytes || bytes < 0) return ''
  const mb = bytes / 1048576
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`
}
