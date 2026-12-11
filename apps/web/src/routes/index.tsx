import { createFileRoute } from "@tanstack/react-router";

const FONTS = [
  { name: "Aka01", package: "@hypertant/aka01" },
  { name: "Myanmar3", package: "@hypertant/myanmar3" },
  { name: "Padauk", package: "@hypertant/padauk" },
  { name: "Pyidaungsu", package: "@hypertant/pyidaungsu" }
];

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <p className="eyebrow">Hypertant Fonts</p>
      <h1>မြန်မာစာ ဖောင့်များ</h1>
      <p className="lead">
        A collection of standardized Myanmar fonts, each available as a small
        npm package with simple CSS imports.
      </p>

      <h2>Fonts</h2>
      <ul className="fonts">
        {FONTS.map((font) => (
          <li key={font.package}>
            <a href={`https://www.npmjs.com/package/${font.package}`}>
              {font.name}
            </a>
          </li>
        ))}
      </ul>

      <h2>License</h2>
      <p>
        Repository code uses the MIT license. Font files use the SIL Open Font
        License 1.1.
      </p>

      <p className="note">
        Built by <a href="https://github.com/sithu-khant">Sithu Khant</a> at{" "}
        <a href="https://hypertant.com">Hypertant</a>.
      </p>
    </main>
  );
}
