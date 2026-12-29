use serde::Serialize;

#[derive(Serialize)]
pub struct DiskInfo{
    pub name: String,
    pub storage_total: u64,
    pub storage_available: u64,
    pub mount_point: String,
}