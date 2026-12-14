(() => {
  const storageKey = "whiteboard-export-filename-format";
  const supported = ["date-location", "original"];
  let format = "date-location";
  const readFormat = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (supported.includes(saved)) format = saved;
    } catch (_) { /* Keep the current choice when storage is unavailable. */ }
    return format;
  };
  const clean = (value) => String(value || "")
    .replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g, "_")
    .trim().replace(/[. ]+$/g, "").slice(0, 80);

  window.whiteboardExportFilename = (original, batchIndex) => {
    if (readFormat() === "original") return original;
    const now = new Date();
    const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")].join("-");
    const date = clean(document.getElementById("inputTestDate")?.value) || today;
    const location = clean(document.getElementById("inputInspectionLocation")?.value) || "未填位置";
    const sequence = Number.isInteger(batchIndex) && batchIndex > 0
      ? `_${String(batchIndex).padStart(2, "0")}` : "";
    return `${date}_${location}${sequence}.jpg`;
  };

  const label = document.createElement("label");
  label.className = "panel-control";
  label.style.margin = "12px 0";
  const title = document.createElement("span");
  title.textContent = "匯出檔名";
  const select = document.createElement("select");
  select.id = "exportFilenameFormat";
  select.setAttribute("aria-label", "匯出檔名格式");
  for (const [value, text] of [["date-location", "日期_檢查位置"], ["original", "原始格式（whiteboard_照片名稱_時間）"]]) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    select.append(option);
  }
  const sync = () => { select.value = readFormat(); };
  sync();
  select.addEventListener("change", () => {
    format = select.value;
    try { localStorage.setItem(storageKey, format); } catch (_) { /* Use for this session. */ }
  });
  window.addEventListener("focus", sync);
  window.addEventListener("storage", sync);
  label.append(title, select);
  const exportButton = document.getElementById("exportBtn");
  exportButton?.parentNode.insertBefore(label, exportButton);
})();
