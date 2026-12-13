const tableBody = document.getElementById("client-table-body");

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
  }
  catch (error){
    console.error(error);
  }
}

init();
