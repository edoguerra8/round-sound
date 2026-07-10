const NAMES: Record<string, string> = {
  us: "United States",
  gb: "United Kingdom",
  jp: "Japan",
  br: "Brazil",
  jm: "Jamaica",
  et: "Ethiopia",
  ar: "Argentina",
  fr: "France",
  de: "Germany",
  it: "Italy",
  ca: "Canada",
  au: "Australia",
  se: "Sweden",
  no: "Norway",
  ie: "Ireland",
  be: "Belgium",
  pk: "Pakistan",
  pl: "Poland",
  gr: "Greece",
  kr: "South Korea",
  za: "South Africa",
  at: "Austria",
};

function flagEmoji(code: string): string {
  return code
    .toUpperCase()
    .split("")
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join("");
}

export default function Flag({ country }: { country?: string }) {
  if (!country) return null;
  return (
    <span className="flag-chip" title={NAMES[country] ?? country.toUpperCase()}>
      {flagEmoji(country)}
    </span>
  );
}
