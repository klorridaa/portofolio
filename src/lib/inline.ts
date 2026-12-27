// Markdown sebaris sederhana untuk teks singkat (paragraf): [teks](url), **tebal**, `kode`.
// Cukup untuk summary di resume; teks dirender setelah di-escape sebagai HTML.
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const safeUrl = (url: string) => (/^(https?:\/\/|\/|mailto:)/.test(url) ? url : "#");

export function renderInline(src: string): string {
  return escapeHtml(src)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => {
      const external = /^https?:\/\//.test(url);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${safeUrl(url)}"${attrs}>${text}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}
