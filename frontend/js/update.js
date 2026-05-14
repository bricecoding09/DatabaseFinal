const params = new URLSearchParams(location.search);
const id = params.get("id");

window.onload = async () => {
  await loadDivisions();
  await loadVenues();
  await loadData();   
  document.getElementById("btnSave").addEventListener("click", saveEvent);
};


async function loadDivisions() {
  const divisions = await get("/divisions");
  const sel = document.getElementById("DivisionID");
  sel.innerHTML = `<option value="">Select Division</option>`;

  divisions.forEach(d => {
    sel.innerHTML += `<option value="${d.DivisionID}">${d.DivisionID} - ${d.DivisionName}</option>`;
  });
}

async function loadVenues() {
  const venues = await get("/venues");
  const sel = document.getElementById("VenueID");
  sel.innerHTML = `<option value="">Select Venue</option>`;

  venues.forEach(v => {
    sel.innerHTML += `<option value="${v.VenueID}">${v.VenueID} - ${v.VenueName}</option>`;
  });
}


async function loadData() {
  const data = await get(`/events?search=${encodeURIComponent(id)}`);
  const ev = data.find(e => e.EventID === id);

  if (!ev) {
    msg.innerText = "Event not found.";
    return;
  }

  EventID.value = ev.EventID;
  EventName.value = ev.EventName;
  EventDate.value = (ev.EventDate || "").toString().substring(0,10);
  Quota.value = ev.Quota;
  Cost.value = ev.Cost;
  Description.value = ev.Description || "";
  DivisionID.value = ev.DivisionID;
  VenueID.value = ev.VenueID;
  Status.value = ev.Status;
}

async function saveEvent() {
  const body = {
    EventName: EventName.value.trim(),
    EventDate: EventDate.value,
    Quota: Number(Quota.value) || 0,
    Cost: Number(Cost.value) || 0,
    Description: Description.value.trim(),
    DivisionID: DivisionID.value.trim(),
    VenueID: VenueID.value.trim(),
    Status: Status.value
  };

  const result = await put(`/events/${id}`, body);

  if (result.error) {
    msg.innerText = "❌ " + result.error;
    return;
  }

  msg.innerText = "✔ Event updated!";
}
