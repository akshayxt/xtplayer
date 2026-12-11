import { ArrowLeft, BookOpen, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

type Endpoint = {
  method: 'GET' | 'POST' | 'DELETE';
  path: string;
  auth: 'No' | 'Bearer token';
  description: string;
};

const catalogEndpoints: Endpoint[] = [
  { method: 'GET', path: '/v1/health', auth: 'No', description: 'API and catalog status' },
  { method: 'GET', path: '/v1/search?q=...&limit=20&offset=0', auth: 'No', description: 'Search catalog tracks' },
  { method: 'GET', path: '/v1/suggestions?q=...&limit=5', auth: 'No', description: 'Search suggestions' },
  { method: 'GET', path: '/v1/trending?limit=20&offset=0', auth: 'No', description: 'Trending catalog tracks' },
  { method: 'GET', path: '/v1/tracks/{trackId}', auth: 'No', description: 'Track metadata and attribution' },
  { method: 'GET', path: '/v1/tracks/{trackId}/recommendations', auth: 'No', description: 'Related catalog tracks' },
  { method: 'GET', path: '/v1/tracks/{trackId}/stream', auth: 'No', description: 'Provider-authorized playback URL' },
  { method: 'GET', path: '/v1/tracks/{trackId}/download', auth: 'No', description: 'Disabled; returns 403' },
];

const accountEndpoints: Endpoint[] = [
  { method: 'GET', path: '/v1/playlists', auth: 'Bearer token', description: 'List your playlists' },
  { method: 'POST', path: '/v1/playlists', auth: 'Bearer token', description: 'Create a playlist' },
  { method: 'GET', path: '/v1/playlists/{playlistId}', auth: 'Bearer token', description: 'Get an ordered playlist' },
  { method: 'DELETE', path: '/v1/playlists/{playlistId}', auth: 'Bearer token', description: 'Delete your playlist' },
  { method: 'POST', path: '/v1/playlists/{playlistId}/tracks', auth: 'Bearer token', description: 'Add a catalog track' },
  { method: 'DELETE', path: '/v1/playlists/{playlistId}/tracks/{trackRecordId}', auth: 'Bearer token', description: 'Remove a playlist track' },
  { method: 'GET', path: '/v1/history', auth: 'Bearer token', description: 'Read your listening history' },
  { method: 'POST', path: '/v1/history', auth: 'Bearer token', description: 'Record a catalog play' },
];

function EndpointTable({ endpoints }: { endpoints: Endpoint[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            <th className="px-3 py-3 font-medium">Method</th>
            <th className="px-3 py-3 font-medium">Path</th>
            <th className="px-3 py-3 font-medium">Access</th>
            <th className="px-3 py-3 font-medium">Purpose</th>
          </tr>
        </thead>
        <tbody>
          {endpoints.map((endpoint) => (
            <tr key={`${endpoint.method}-${endpoint.path}`} className="border-b border-border/70 last:border-0">
              <td className="px-3 py-3">
                <span className={`inline-flex min-w-16 justify-center rounded px-2 py-1 text-xs font-semibold ${
                  endpoint.method === 'GET'
                    ? 'bg-primary/10 text-primary'
                    : endpoint.method === 'POST'
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-destructive/10 text-destructive'
                }`}>
                  {endpoint.method}
                </span>
              </td>
              <td className="px-3 py-3 font-mono text-xs text-foreground">{endpoint.path}</td>
              <td className="px-3 py-3 text-muted-foreground">{endpoint.auth}</td>
              <td className="px-3 py-3 text-muted-foreground">{endpoint.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ApiDocumentation = () => {
  const navigate = useNavigate();
  const baseUrl = 'https://<project-host>/functions/v1/music-api';

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to XTPlayer
          </Button>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <BookOpen className="h-4 w-4 text-primary" />
            API Documentation
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="border-b border-border pb-8 sm:pb-10">
          <p className="mb-3 text-sm font-semibold text-primary">XTPLAYER DEVELOPERS</p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold sm:text-4xl">Music API</h1>
            <span className="rounded border border-border px-2 py-1 text-sm text-muted-foreground">v1</span>
          </div>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Search the licensed music catalog and manage playlists and listening history for the signed-in XTPlayer account.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-4">
            <span className="text-sm font-medium">Base URL</span>
            <code className="block overflow-x-auto rounded-md border border-border bg-muted/50 px-3 py-2 text-xs sm:text-sm">
              {baseUrl}
            </code>
          </div>
        </section>

        <section className="grid gap-6 border-b border-border py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:py-10">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Authentication</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Catalog reads are public. Playlist and history requests use your current XTPlayer account access token as a Bearer token.
              Copy it from Settings; it expires with your sign-in session and is not a permanent developer key.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-md border border-border bg-muted/50 p-4 text-xs leading-6 sm:text-sm"><code>{'Authorization: Bearer $XTPLAYER_ACCESS_TOKEN'}</code></pre>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Quick start</h2>
            <p className="mt-3 text-sm text-muted-foreground">Public catalog search:</p>
            <pre className="mt-2 overflow-x-auto rounded-md border border-border bg-muted/50 p-4 text-xs leading-6 sm:text-sm"><code>{`curl --get "$XTPLAYER_API_BASE_URL/v1/search" \\\n  --data-urlencode "q=night drive"`}</code></pre>
            <p className="mt-4 text-sm text-muted-foreground">Private playlist request:</p>
            <pre className="mt-2 overflow-x-auto rounded-md border border-border bg-muted/50 p-4 text-xs leading-6 sm:text-sm"><code>{`curl "$XTPLAYER_API_BASE_URL/v1/playlists" \\\n  -H "Authorization: Bearer $XTPLAYER_ACCESS_TOKEN"`}</code></pre>
          </div>
        </section>

        <section className="border-b border-border py-8 sm:py-10">
          <h2 className="text-xl font-semibold">Public catalog</h2>
          <p className="mt-2 mb-5 text-sm text-muted-foreground">All responses are JSON. Track IDs use the form `jamendo:&lt;numeric-id&gt;`.</p>
          <EndpointTable endpoints={catalogEndpoints} />
        </section>

        <section className="border-b border-border py-8 sm:py-10">
          <h2 className="text-xl font-semibold">Your library</h2>
          <p className="mt-2 mb-5 text-sm text-muted-foreground">Every endpoint below is restricted to the account that owns the access token.</p>
          <EndpointTable endpoints={accountEndpoints} />
        </section>

        <section className="border-b border-border py-8 sm:py-10">
          <h2 className="text-xl font-semibold">Usage and safeguards</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <li>No monthly account quota or separate developer API key is configured.</li>
            <li>A temporary abuse-prevention throttle remains: up to 60 requests per minute for signed-in accounts and 30 per minute for public requests. A throttled response is `429 rate_limited` and includes `Retry-After`.</li>
            <li>Pagination accepts up to 100 results per request; request bodies are limited to 16 KiB.</li>
            <li>Music downloads and redistribution are disabled. Playback URLs are controlled by the licensed catalog provider and should be played directly.</li>
          </ul>
        </section>

        <section className="pt-8 sm:pt-10">
          <h2 className="text-xl font-semibold">Errors and catalog setup</h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-muted-foreground">
            Common responses include `400` for invalid input, `401` for a missing or expired account token, `404` for unavailable tracks,
            `429` for the temporary request throttle, and `503` when the licensed catalog is not configured. See the project API reference
            for full request and response schemas, the OpenAPI definition, and the Postman collection.
          </p>
          <Button className="mt-6" variant="outline" onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to XTPlayer
          </Button>
        </section>
      </main>
    </div>
  );
};

export default ApiDocumentation;