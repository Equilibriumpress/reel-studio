# Original OpenMotion Motion Package checker

Source: https://github.com/nexu-io/openmotion/tree/0a0e36bd1b683647501817726e18f5b7693d7c2c/packages/motion-package

index.mjs, cli.mjs, schema.json are unchanged. Apache-2.0 licence from upstream is retained in LICENSE. Agent-side tooling only; no browser dependency or lifecycle hooks. Node built-ins only. Use `node cli.mjs check <directory>` on a deliberately prepared package.