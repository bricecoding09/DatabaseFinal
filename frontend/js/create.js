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

window.onload = async () => {
  await loadDivisions();
  await loadVenues();
  document.getElementById("btnCreate").addEventListener("click", createEvent);
};


async function createEvent() {
  const data = {
    EventID: EventID.value.trim(),
    EventName: EventName.value.trim(),
    EventDate: EventDate.value,
    Quota: Number(Quota.value) || 0,
    Cost: Number(Cost.value) || 0,
    Description: Description.value.trim(),
    DivisionID: DivisionID.value.trim(),
    VenueID: VenueID.value.trim(),
    Status: Status.value
  };

  if (!data.EventID || !data.EventName || !data.EventDate) {
    msg.innerText = "Please fill EventID, Name and Date.";
    return;
  }

  const result = await post("/events", data);

  if (result.error) {
    msg.innerText = "❌ " + result.error;
    return;
  }

  msg.innerText = "✔ Event created successfully!";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 600);
}
