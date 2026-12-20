use aether_core::{Block,Page};
fn esc(s:&str)->String{s.replace('&',"&amp;").replace('<',"&lt;").replace('>',"&gt;").replace('"',"&quot;").replace('\'',"&#39;")}
fn block(b:&Block,o:&mut String){match b{
 Block::Section{children,class}=>{o.push_str(&format!("<section class=\"{}\">",esc(class)));for c in children{block(c,o)}o.push_str("</section>")},
 Block::Heading{text,level,class}=>{let n=(*level).clamp(1,6);o.push_str(&format!("<h{n} class=\"{}\">{}</h{n}>",esc(class),esc(text)))},
 Block::Text{text,class}=>o.push_str(&format!("<p class=\"{}\">{}</p>",esc(class),esc(text))),
 Block::Image{src,alt,class}=>o.push_str(&format!("<img class=\"{}\" src=\"{}\" alt=\"{}\" loading=\"lazy\">",esc(class),esc(src),esc(alt))),
 Block::Html{html,..}=>o.push_str(html),
}}
pub fn export_page(p:&Page)->String{let mut body=String::new();for b in &p.blocks{block(b,&mut body)}format!("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>{}</title><link rel=\"stylesheet\" href=\"styles.css\"></head><body><main>{}</main><script type=\"module\" src=\"site.js\"></script></body></html>",esc(&p.title),body)}
