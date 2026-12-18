import { PhonemeKind } from "@ipa/common";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { orpc } from "../lib/api.ts";

export const Route = createFileRoute("/")({
  // ?kind=vowel is validated with the shared zod schema, so the filter lives in the URL, fully typed.
  validateSearch: (search: Record<string, unknown>): { kind?: PhonemeKind } => {
    const kind = PhonemeKind.safeParse(search.kind);
    return kind.success ? { kind: kind.data } : {};
  },
  component: PhonemeList,
});

const filters = [
  { label: "all", kind: undefined },
  { label: "vowels", kind: "vowel" },
  { label: "consonants", kind: "consonant" },
] as const;

function PhonemeList() {
  const { kind } = Route.useSearch();
  const { data, isPending, error } = useQuery(orpc.phonemes.list.queryOptions({ input: { kind } }));

  return (
    <>
      <nav className="filters" aria-label="Filter phonemes">
        {filters.map((f) => (
          <Link
            key={f.label}
            to="/"
            search={f.kind ? { kind: f.kind } : {}}
            className={f.kind === kind ? "chip active" : "chip"}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      {isPending && <p className="muted">Loading…</p>}
      {error && <p className="error">Could not reach the API: {error.message}</p>}

      <ul className="grid">
        {data?.map((p) => (
          <li key={p.symbol}>
            <Link to="/phonemes/$symbol" params={{ symbol: p.symbol }} className="card">
              <span className="symbol ipa">{p.symbol}</span>
              <span className="example">
                {p.example} <span className="ipa muted">{p.exampleIpa}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
