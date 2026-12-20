use std::{fs,path::Path};
#[derive(Debug,thiserror::Error)]
pub enum SyncError { #[error("I/O: {0}")] Io(#[from]std::io::Error), #[error("model: {0}")] Model(#[from]aether_core::ModelError) }
pub fn read_page(p:&Path)->Result<aether_core::Page,SyncError>{Ok(aether_core::parse_page(&fs::read_to_string(p)?)?)}
pub fn write_page_atomic(p:&Path,page:&aether_core::Page)->Result<(),SyncError>{let tmp=p.with_extension("page.json.tmp");fs::write(&tmp,aether_core::serialize_page(page)?)?;fs::rename(tmp,p)?;Ok(())}
/// FNV-1a change fingerprint; fast and stable, but not cryptographic.
pub fn content_hash(bytes:&[u8])->String{let mut h:u64=0xcbf29ce484222325;for b in bytes{h^=*b as u64;h=h.wrapping_mul(0x100000001b3);}format!("{h:016x}")}
