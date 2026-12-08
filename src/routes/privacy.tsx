import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy — Abd El-Rahman Links" }, { name: "description", content: "How this links page measures visits." }] }),
  component: Privacy,
});

function Privacy() {
  return <article className="mx-auto min-h-dvh max-w-2xl space-y-5 px-5 py-14 text-foreground">
    <Link to="/" className="text-sm underline">← Back to links</Link>
    <h1 className="font-display text-3xl font-bold">Privacy</h1>
    <p>Last updated 7 December 2026. This links page uses Cloudflare Web Analytics and our own tracker to measure visits, page views, approximate active time, countries, devices, referring websites and clicks to external links.</p>
    <p>Our tracker uses a temporary session identifier in your browser tab. It does not store visitor IP addresses, names, email addresses or URL query strings. Raw records are deleted after 180 days. Browser settings and content blockers may prevent some visits from being counted.</p>
    <p>Questions about this tracking can be sent to <a className="underline" href="mailto:clippzaofficial@gmail.com">clippzaofficial@gmail.com</a>.</p>
  </article>;
}
