use serde::Serialize;

#[derive(Serialize)]
pub enum FileType{
    File,
    Directory,
    Symlink,
}

#[derive(Serialize)]
pub struct DiskInfo{
    pub name: String,
    pub storage_total: u64,
    pub storage_available: u64,
    pub mount_point: String,
}

#[derive(Serialize)]
pub struct ContentSegment{
    pub name: String,
    pub path: String,
    pub file_type: FileType,
    pub extension: Option<String>
}