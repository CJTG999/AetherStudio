/// Preview CSP. Run imported content on a separate, unprivileged origin/iframe.
pub fn preview_csp()->&'static str{"default-src 'none'; img-src https: data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src https:; font-src https: data:; frame-src https:; base-uri 'none'; form-action 'self'"}
/// Basic heuristic only; production should use a real HTML parser and isolated origin.
pub fn has_inline_event_attribute(html:&str)->bool{let s=html.to_ascii_lowercase();[" onclick="," onload="," onerror="," onmouseover="].iter().any(|x|s.contains(x))}
