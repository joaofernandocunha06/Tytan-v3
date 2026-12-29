#[macro_use] extern crate rocket;

mod modules;

use modules::DiskInfo;
use rocket::serde::json::{json, Value};
use sysinfo::Disks;

#[get("/rocket")]
fn test() -> Value {
    let message = vec!["muitas", "palavras", "aqui"];
    json!(message)
}

#[get("/list-disks")]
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

#[rocket::main]
async fn main() {
    let _ = rocket::build()
        .mount("/", routes![test, disk_list])
        .launch()
        .await;
}