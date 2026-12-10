import { createFileRoute } from "@tanstack/react-router";

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === '"') return "&quot;";
    return "&apos;";
  });
}

export const Route = createFileRoute("/api/og")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { searchParams } = new URL(request.url);
        const title = escapeXml(
          (searchParams.get("title") ?? "KanProkaGno Innovation Private Limited").slice(0, 100),
        );
        const description = escapeXml(
          (
            searchParams.get("description") ?? "Technology solutions, products, and training."
          ).slice(0, 180),
        );
        const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="white" />
  <rect x="72" y="72" width="12" height="486" rx="6" fill="orange" />
  <text x="128" y="190" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="green">KANPROKAGNO INNOVATION PRIVATE LIMITED</text>
  <text x="128" y="290" font-family="Arial, sans-serif" font-size="58" font-weight="700" fill="black">${title}</text>
  <foreignObject x="128" y="340" width="950" height="170">
    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Arial,sans-serif;font-size:30px;line-height:1.4;color:dimgray">${description}</div>
  </foreignObject>
</svg>`;
        return new Response(svg, {
          headers: {
            "content-type": "image/svg+xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
