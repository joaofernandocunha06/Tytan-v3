#[macro_use] extern crate rocket;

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
    let disks_mount_points: Vec<_> = disks.iter().map(|disk| disk.mount_point()).collect();

    json!(disks_mount_points)
}

#[rocket::main]
async fn main() {
    let _ = rocket::build()
        .mount("/", routes![test, disk_list])
        .launch()
        .await;
}