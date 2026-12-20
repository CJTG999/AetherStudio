use serde::{Deserialize,Serialize};
use std::collections::BTreeMap;

#[derive(Debug,Clone,Serialize,Deserialize,Default)]
pub struct SiteConfig {
 pub name:String, #[serde(default)] pub title:String,
 #[serde(default)] pub routes:Vec<String>,
 #[serde(default)] pub theme:BTreeMap<String,String>,
 #[serde(default)] pub extra:BTreeMap<String,serde_json::Value>,
}
#[derive(Debug,Clone,Serialize,Deserialize)]
pub struct Page {
 pub title:String, #[serde(default)] pub path:String,
 #[serde(default)] pub blocks:Vec<Block>,
 #[serde(default)] pub extra:BTreeMap<String,serde_json::Value>,
}
#[derive(Debug,Clone,Serialize,Deserialize)]
#[serde(tag="type",rename_all="snake_case")]
pub enum Block {
 Section { #[serde(default)] children:Vec<Block>, #[serde(default)] class:String },
 Heading { text:String, #[serde(default)] level:u8, #[serde(default)] class:String },
 Text { text:String, #[serde(default)] class:String },
 Image { src:String, #[serde(default)] alt:String, #[serde(default)] class:String },
 Html { html:String, #[serde(default)] class:String },
}
#[derive(Debug,thiserror::Error)]
pub enum ModelError {
 #[error("TOML parse error: {0}")] Toml(#[from]toml::de::Error),
 #[error("JSON parse error: {0}")] Json(#[from]serde_json::Error),
 #[error("page title is empty")] EmptyTitle,
}
pub fn parse_site(s:&str)->Result<SiteConfig,ModelError>{Ok(toml::from_str(s)?)}
pub fn parse_page(s:&str)->Result<Page,ModelError>{Ok(serde_json::from_str(s)?)}
pub fn serialize_page(p:&Page)->Result<String,ModelError>{Ok(serde_json::to_string_pretty(p)?)}
pub fn validate_page(p:&Page)->Result<(),ModelError>{if p.title.trim().is_empty(){Err(ModelError::EmptyTitle)}else{Ok(())}}
#[cfg(test)] mod tests {
 use super::*;
 #[test] fn json_round_trip(){let p=Page{title:"Home".into(),path:"/".into(),blocks:vec![Block::Heading{text:"Hello".into(),level:1,class:String::new()}],extra:BTreeMap::new()};let s=serialize_page(&p).unwrap();assert_eq!(parse_page(&s).unwrap().title,"Home");}
}
