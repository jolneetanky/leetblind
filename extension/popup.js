const checkbox = document.getElementById("enabled");

async function initialize() {
  const result = await chrome.storage.local.get({ enabled: true });
  checkbox.checked = Boolean(result.enabled);
}

checkbox.addEventListener("change", async (event) => {
  await chrome.storage.local.set({
    enabled: event.target.checked,
  });
});

initialize();
