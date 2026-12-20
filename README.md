# AetherStudio
Rust + Dioxus browser-based visual site builder starter. For now, AetherStudio is built and deployed as a web app on GitHub Pages only; native desktop packaging is deferred.

## Architecture
- `core-model`: AST/IR, page/block schemas, validation, history
- `vfs-sync`: filesystem read/write, change detection, conflict foundation
- `compiler-export`: semantic HTML and static output
- `script-sandbox`: preview CSP policy and imported-code checks
- `builder-shell`: Dioxus web editor shell
- `cli-packager`: check/export CLI foundation (not part of the browser build)

Data flow: project files -> parser -> validated model -> canvas/inspector; canvas command -> model -> serialize to project files; compiler -> dist/. Sync should transition Clean -> ExternalChanged/CanvasChanged -> Conflict if both changed -> Resolved -> Clean.

Security: custom site JavaScript belongs in exported pages or an isolated preview iframe, never the privileged editor origin. CSP/iframe isolation reduces risk but is not a perfect sandbox.

## Web build
GitHub Actions builds the Dioxus app for `wasm32-unknown-unknown` and deploys the generated static site to GitHub Pages on pushes to `main` and manual workflow dispatch.

To build locally:
```sh
rustup target add wasm32-unknown-unknown
cargo install dioxus-cli --version 0.6.3 --locked
cd crates/builder-shell
dx build --platform web --release --out-dir ../../dist
```

Enable GitHub Pages for the repository with **GitHub Actions** as its deployment source in Settings > Pages. Native builds and installers are intentionally disabled for now.

## Milestones
- M1 core schemas, parser/serializer, validation and tests
- M2 browser VFS, change detection, hash comparison, diff/conflict resolution and diagnostics
- M3 HTML/CSS/JS exporter, repeaters, assets, routing and SEO
- M4 canvas selection, drag/drop, inspector, layers, code pane, breakpoints and preview
- M5 native packaging and desktop release targets (later)

Trade-offs: serde_json doesn't preserve comments/whitespace; a format-preserving editor is needed for true lossless edits. Rust speeds model and compiler logic, while browser CSS/DOM remains the canvas renderer.
