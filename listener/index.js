const tableBody = document.getElementById("client-table-body");
const totalClient = document.getElementById("stat-total");
const connectedClient = document.getElementById("stat-connected")

function setExpanded(row, expanded) {
  const btn = row.querySelector('[data-action="toggle"]');

  row.dataset.expanded = String(expanded);
  btn.setAttribute("aria-expanded", String(expanded));
  btn.setAttribute("aria-label", expanded ? "Sembunyikan detail" : "Tampilkan detail");
  expandedState[row.dataset.id] = expanded;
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

const expandedState = {}
const renderClient = (list) => {
  const template = document.getElementById("client-row-template");

  tableBody.replaceChildren();

  list.forEach((item) => {
    const row = template.content.cloneNode(true);
    const tr = row.querySelector("tr")
    tr.dataset.id = item.ip;

    for (const field of ["ip", "connect", "commands", "os-release"]){
      if (field === "commands")
      {
        const ol = document.createElement("ol")
        for (let i of item["commands"])
        {
          const li = document.createElement("li");
          li.textContent = i;
          ol.appendChild(li);
        }
        row.querySelector(`[data-field="${field}"]`).appendChild(ol);
      }
      else
        row.querySelector(`[data-field="${field}"]`).textContent = item[field];

    }
    setExpanded(tr, expandedState[item.ip] === true);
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

}

init();
setInterval(init,3000)
