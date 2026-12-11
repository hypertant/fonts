import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <p className="eyebrow">Hypertant Fonts</p>
      <h1>မြန်မာစာ ဖောင့်များ</h1>
      <p className="lead">
        Self-hostable Myanmar fonts for the web, starting with Pyidaungsu.
      </p>
      <p className="note">
        Install with{" "}
        <a href="https://www.npmjs.com/package/@hypertant/pyidaungsu">
          @hypertant/pyidaungsu
        </a>
        .
      </p>
    </main>
  );
}
