#[macro_use] extern crate rocket;

mod modules;

use std::{path::Path, vec};

use modules::DiskInfo;
use rocket::{request, serde::json::{Value, json}};
use std::fs;
use sysinfo::Disks;

use crate::modules::{ContentSegment, FileType::{self, Directory, File, Symlink}};

#[get("/rocket")]
fn test() -> Value {
    let message = vec!["muitas", "palavras", "aqui"];
    json!(message)
}

#[get("/trigger-list-disks")]
fn disk_list() -> Value {
    let disks = Disks::new_with_refreshed_list().unwrap();

    serde_json::to_value(
    disks.iter().map(|disk| DiskInfo {
            name: disk.name().to_string_lossy().to_string(),
            storage_total: disk.total_space(),
            storage_available: disk.available_space(),
            mount_point: disk.mount_point().display().to_string()
        }).collect::<Vec<DiskInfo>>() 
    ).unwrap()
}

#[post("/trigger-content-request?<q>")]
fn content_request(q: String) -> Value {
    let requested_path = fs::read_dir(Path::new(&q)).unwrap();

    serde_json::to_value(
        requested_path.map(|obj| {

            let obj = obj.unwrap();
            ContentSegment {
                name: obj.file_name().to_string_lossy().to_string(),
                path: obj.path().display().to_string(),
                file_type: {
                    let file =  obj.file_type().unwrap();

                    if file.is_dir(){
                        Directory
                    } else if file.is_file(){
                        File
                    } else{
                        Symlink
                    }
                },
                extension: obj.path()
                    .extension()
                    .and_then(|ext| ext.to_str())
                    .map(|ext| ext.to_string()),

            }
        }).collect::<Vec<ContentSegment>>()
    ).unwrap()
}

#[rocket::main]
async fn main() {
    let _ = rocket::build()
        .mount("/", routes![test, disk_list, content_request])
        .launch()
        .await;
}