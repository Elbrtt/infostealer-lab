    const tableBody   = document.getElementById("client-table-body");
    const toggleAllBtn = document.getElementById("toggle-all-btn");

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

    toggleAllBtn.addEventListener("click", () => {
      const shouldExpand = toggleAllBtn.dataset.state !== "expanded";

      tableBody.querySelectorAll("tr").forEach((row) => setExpanded(row, shouldExpand));
      toggleAllBtn.dataset.state = shouldExpand ? "expanded" : "collapsed";
      toggleAllBtn.textContent   = shouldExpand ? "Tutup semua" : "Buka semua";
    });
