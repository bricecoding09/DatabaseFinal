const API = "http://localhost:3000/api";

//get data from backend
async function get(url) {
  const res = await fetch(API + url);
  return res.json();
}

//send new data to server
async function post(url, data) {
  const res = await fetch(API + url, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  return res.json();
}

//update data
async function put(url, data) {
  const res = await fetch(API + url, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  return res.json();
}

//delete data
async function del(url) {
  const res = await fetch(API + url, { method: "DELETE" });
  return res.json();
}
