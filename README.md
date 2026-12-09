# Pluck MCP + API Starter Kit

A clean, runnable starter for building ecommerce / TikTok Shop agents on
[Pluck](https://plucklive.com) — via its official MCP server
(`https://plucklive.com/api/mcp`, registry name `com.plucklive/pluck`) or its
live HTTP APIs. See [Pluck for Agents](https://plucklive.com/agents) for the
full endpoint catalogue (URL-to-Markdown, Shopify extract, SEO/GEO audit,
TikTok 3-second hook scorer, and 12 more).

## Option A — Connect the MCP server (fastest)

Claude Code, one line:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Claude Desktop / Cursor / Codex — paste [`mcp-config.json`](mcp-config.json):

```json
{
  "mcpServers": {
    "pluck": {
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

You get 16 tools, e.g. `extract_url_markdown`, `score_hook`-style TikTok
retention scoring, `detect_store_tech_stack`, `audit_seo_geo_meta`,
`verify_email`, `inspect_domain_intel`, `inspect_github_repo`.

## Option B — Call the HTTP APIs from code (this repo)

Zero dependencies, Node 18+:

```bash
node pluck.mjs score-hook "Stop buying bitter matcha"
node pluck.mjs url-markdown https://example.com
node pluck.mjs domain-intel plucklive.com
node pluck.mjs seo-audit https://plucklive.com/agents
```

`pluck.mjs` calls Pluck's free preview endpoints under `/api/v1/*`. The same
data is available per call under `/api/x402/*`, settled in Base USDC via
x402 v2 (or on Tempo via MPP), and a Pluck Pro `x-pluck-key` unlocks all
endpoints without a wallet.

Real output captured live from this script is in
[`examples/sample-output.json`](examples/sample-output.json) — e.g. the hook
scorer returned `score 1.62, verdict "strong"` for the example above.

## Links

- Pluck: https://plucklive.com
- Pluck for Agents: https://plucklive.com/agents
- MCP endpoint: https://plucklive.com/api/mcp

## License

MIT — see [LICENSE](LICENSE).

---

Built as an open-source example for a Pluck Taskmarket bounty.
