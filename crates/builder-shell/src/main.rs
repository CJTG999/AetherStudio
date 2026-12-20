use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component] fn App()->Element{rsx!{
 div{style:"font-family:system-ui;display:grid;grid-template-columns:220px 1fr 260px;height:100vh;color:#e8eaf0;background:#15171c;",
  aside{style:"padding:16px;background:#20232a;border-right:1px solid #343842;",h2{"AetherStudio"}p{"Project"}button{"New page"}h3{"Layers"}ul{li{"Hero section"}li{"Heading"}li{"Text block"}}}
  main{style:"padding:24px;overflow:auto;",header{h1{"Visual Canvas"}p{"Editor shell foundation; canvas rendering and drag/drop are planned for M4."}}div{style:"margin:auto;max-width:900px;min-height:520px;background:white;color:#222;padding:32px;border-radius:8px;",h1{"Welcome to your site"}p{"Readable project files are the source of truth."}}}
  aside{style:"padding:16px;background:#20232a;border-left:1px solid #343842;",h3{"Inspector"}label{"Block type"}p{"Heading"}label{"Text"}input{value:"Welcome to your site"}label{"Class"}input{value:"hero-title"}h3{"Code"}textarea{rows:10,value:"<h1 class=\"hero-title\">Welcome</h1>"}}
 }
}}
