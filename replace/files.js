// Published overlays use panel IDs without extensions. Offline copies discover files directly.
const publishedPanelFiles = new Set([]);
function hasPanelFile(id) {
  return location.protocol === 'file:' || publishedPanelFiles.has(id);
}
