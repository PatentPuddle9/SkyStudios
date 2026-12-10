(() => {
  const input = document.getElementById("archive-query");
  const list = document.getElementById("record-list");
  const count = document.getElementById("archive-count");
  const empty = document.getElementById("archive-empty");
  if (!input || !list || !count || !empty) return;

  const records = Array.from(list.querySelectorAll(".record-entry"));
  const update = () => {
    const query = input.value.trim().toLocaleLowerCase();
    let visible = 0;
    records.forEach((record) => {
      const haystack = (record.dataset.search + " " + record.textContent).toLocaleLowerCase();
      const match = !query || haystack.includes(query);
      record.hidden = !match;
      if (match) visible++;
    });
    count.textContent = query
      ? visible + " OF " + records.length + " RECORDS MATCH"
      : records.length + " RECORDS INDEXED";
    empty.hidden = visible !== 0;
  };

  input.addEventListener("input", update);
  update();
})();