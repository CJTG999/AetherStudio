# AetherStudio
Rust workspace starter for a local-first visual site builder. Readable project files are the source of truth; canvas and export are derived views.

## Architecture
- `core-model`: AST/IR, page/block schemas, validation, history
- `vfs-sync`: filesystem read/write, change detection, conflict foundation
- `compiler-export`: semantic HTML and static output
- `script-sandbox`: preview CSP policy and imported-code checks
- `builder-shell`: Dioxus desktop editor shell
- `cli-packager`: check/export CLI and release automation

Data flow: project files -> parser -> validated model -> canvas/inspector; canvas command -> model -> serialize to project files; compiler -> dist/. Sync should transition Clean -> ExternalChanged/CanvasChanged -> Conflict if both changed -> Resolved -> Clean.

Security: custom site JavaScript belongs in exported pages or an isolated preview iframe, never the privileged editor origin. CSP/iframe isolation reduces risk but is not a perfect sandbox.

## Milestones
- M1 core schemas, parser/serializer, validation and tests
- M2 native/browser VFS, watcher, hash comparison, diff/conflict resolution and diagnostics
- M3 HTML/CSS/JS exporter, repeaters, assets, routing and SEO
- M4 canvas selection, drag/drop, inspector, layers, code pane, breakpoints and preview
- M5 Tauri/native packaging, CLI, Git integration, release matrix and signing

## Build
Install Rust via rustup. Desktop Dioxus requires WebView2 on Windows, system WebKit on macOS, and WebKitGTK development packages on Linux.
```sh
cargo test --workspace
cargo run -p aether-cli -- check ./example-site
cargo run -p aether-cli -- export ./example-site ./example-site/dist
cargo run -p aether-builder
rustup target add wasm32-unknown-unknown
cargo check --target wasm32-unknown-unknown -p aether-core
```

Targets: Windows x64 MSVC, macOS Apple Silicon and Intel, Linux x64 GNU, and browser WASM. Native runners are recommended for macOS universal builds/signing/notarization and platform installers. A desktop WebView build and browser-hosted WASM studio are separate deployment profiles.

Trade-offs: serde_json doesn't preserve comments/whitespace; a format-preserving editor is needed for true lossless edits. Native WebViews differ. Rust speeds model and compiler logic, while browser CSS/DOM remains the canvas renderer. Cross-compiling libraries is easier than packaging/signing full desktop apps.
