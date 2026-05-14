//load events
async function loadEvents() {
  const search = document.getElementById("search").value || "";
  const status = document.getElementById("filter").value || "";

  const data = await get(`/events?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`);

  const tbody = document.querySelector("#eventTable tbody");
  tbody.innerHTML = "";

  data.forEach(ev => {
    tbody.innerHTML += `
      <tr>
        <td>${ev.EventID}</td>
        <td>${ev.EventName}</td>
        <td>${(ev.EventDate || "").toString().substring(0,10)}</td>
        <td>${ev.DivisionName}</td>
        <td>${ev.VenueName}</td>
        <td>${ev.Status}</td>
        <td class="action-btns">
          <button onclick="showDetails('${ev.EventID}')">View</button>
          <button onclick="location.href='update.html?id=${ev.EventID}'">Edit</button>
          <button onclick="deleteEvent('${ev.EventID}')">Delete</button>
        </td>
      </tr>
    `;
  });

  loadHistory();
}

async function loadHistory() {
  const data = await get("/history");
  const tbody = document.querySelector("#historyTable tbody");
  tbody.innerHTML = "";

  data.forEach(h => {
    tbody.innerHTML += `
      <tr>
        <td>${h.EventID}</td>
        <td>${h.Action}</td>
        <td>${formatDateTime(h.ActionDate)}</td>
        <td>${h.Detail}</td>
      </tr>
    `;
  });
}

async function deleteEvent(id) {
  if (!confirm(`Delete event ${id}?`)) return;

  const result = await del(`/events/${id}`);

  if (result.error) {
    alert("Error: " + result.error);
    return;
  }

  alert("Event deleted!");
  loadEvents();
}

window.onload = () => {
  loadEvents();
};

let cachedEvents = []; // simpan data supaya View Details mudah

// Override loadEvents sedikit supaya menyimpan data:
async function loadEvents() {
  const search = document.getElementById("search").value || "";
  const status = document.getElementById("filter").value || "";

  cachedEvents = await get(`/events?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`);

  const tbody = document.querySelector("#eventTable tbody");
  tbody.innerHTML = "";

  cachedEvents.forEach(ev => {
    tbody.innerHTML += `
      <tr>
        <td>${ev.EventID}</td>
        <td>${ev.EventName}</td>
        <td>${(ev.EventDate || "").toString().substring(0,10)}</td>
        <td>${ev.DivisionName}</td>
        <td>${ev.VenueName}</td>
        <td>${ev.Status}</td>
        <td class="action-btns">
          <button onclick="showDetails('${ev.EventID}')">View</button>
          <button onclick="location.href='update.html?id=${ev.EventID}'">Edit</button>
          <button onclick="deleteEvent('${ev.EventID}')">Delete</button>
        </td>
      </tr>
    `;
  });

  loadHistory();
}

// View Details function
function showDetails(id) {
  const ev = cachedEvents.find(e => e.EventID === id);
  if (!ev) return;

  document.getElementById("dQuota").innerText = ev.Quota;
  document.getElementById("dCost").innerText = "$" + ev.Cost;
  document.getElementById("dDesc").innerText = ev.Description || "-";

  document.getElementById("detailModal").style.display = "block";
}
async function openHistoryView() {
  const data = await get("/history-view");
  const tbody = document.getElementById("historyViewBody");
  tbody.innerHTML = "";

  data.forEach(h => {
    tbody.innerHTML += `
      <tr>
        <td>${h.HistoryID}</td>
        <td>${h.EventName || h.EventID}</td>
        <td>${h.Action}</td>
        <td>${formatDateTime(h.ActionDate)}</td>
        <td>${h.Detail}</td>
      </tr>
    `;
  });

  document.getElementById("historyViewModal").style.display = "flex";
}

function closeHistoryView() {
  document.getElementById("historyViewModal").style.display = "none";
}


// Close modal
function closeDetails() {
  document.getElementById("detailModal").style.display = "none";
}

function formatDateTime(dt) {
  if (!dt) return "-";

  // convert ke JS date
  const d = new Date(dt);

  // format YYYY-MM-DD HH:mm:ss
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}
