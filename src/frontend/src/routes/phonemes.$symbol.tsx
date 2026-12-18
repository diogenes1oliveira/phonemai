import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { orpc } from "../lib/api.ts";

export const Route = createFileRoute("/phonemes/$symbol")({
  // Start fetching while the route loads; the component reads it from the cache.
  loader: ({ context, params }) =>
    context.queryClient.prefetchQuery(orpc.phonemes.find.queryOptions({ input: { symbol: params.symbol } })),
  component: PhonemeDetail,
});

function PhonemeDetail() {
  const { symbol } = Route.useParams();
  const { data, isPending, error } = useQuery(orpc.phonemes.find.queryOptions({ input: { symbol } }));

  return (
    <article className="detail">
      <Link to="/" className="muted">
        ← All sounds
      </Link>
      {isPending && <p className="muted">Loading…</p>}
      {error && <p className="error">{error.message}</p>}
      {data && (
        <>
          <p className="big ipa">{data.symbol}</p>
          <h1>{data.description}</h1>
          <p>
            As in <strong>{data.example}</strong> <span className="ipa">{data.exampleIpa}</span>
          </p>
          <p className="muted">{data.kind}</p>
        </>
      )}
    </article>
  );
}
