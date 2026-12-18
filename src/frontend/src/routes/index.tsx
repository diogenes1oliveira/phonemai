import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { orpc } from "../lib/api.ts";

export const Route = createFileRoute("/")({
  component: PhonemeList,
});

function PhonemeList() {
  const { data, isPending, error } = useQuery(orpc.phonemes.list.queryOptions());

  return (
    <>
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
