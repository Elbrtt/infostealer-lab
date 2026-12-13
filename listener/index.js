const tableBody = document.getElementById("client-table-body");
const totalClient = document.getElementById("stat-total");
const connectedClient = document.getElementById("stat-connected")

function setExpanded(row, expanded) {
  const btn = row.querySelector('[data-action="toggle"]');

  row.dataset.expanded = String(expanded);
  btn.setAttribute("aria-expanded", String(expanded));
  btn.setAttribute("aria-label", expanded ? "Sembunyikan detail" : "Tampilkan detail");
}

tableBody.addEventListener("click", (event) => {
  const btn = event.target.closest('[data-action="toggle"]');
  if (!btn) return;

  const row = btn.closest("tr");
  setExpanded(row, row.dataset.expanded !== "true");
});

const fetchData = async () => {
  const response = await fetch('/data.json');
  if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
  return response.json();
}

const renderClient = (list) => {
  const template = document.getElementById("client-row-template");
  tableBody.replaceChildren();

  list.forEach((item) => {
    const row = template.content.cloneNode(true);
    row.querySelector("tr").dataset.id = item.id;

    for (const field of ["id", "nama", "umur", "description"]){
      row.querySelector(`[data-field="${field}"]`).textContent = item[field];
    }

    tableBody.appendChild((row));
  });
}

const init = async () => {
  try {
    const arr = await fetchData();
    renderClient(arr);
    totalClient.textContent = arr.length;
    connectedClient.textContent = arr.length;
  }
  catch (error){
    console.error(error);
  }

  console.log("foo");
}

// {
//     "ip_address": 192.168.1.1,
//     "latest_connect": "00:00 UTC",
//     "latest_command": "echo hello",
//     "os_release": "Windows 11 22H2"
// }
init();
setInterval(init,3000)
