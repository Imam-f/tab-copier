document.getElementById("copyTabs").addEventListener("click", async () => {
  const status = document.getElementById("status");

  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const urls = tabs.map((tab) => tab.url).join("\n");

    await navigator.clipboard.writeText(urls);

    status.textContent = `✅ Copied ${tabs.length} tab(s) to clipboard!`;
    status.style.color = "#34a853";
  } catch (err) {
    status.textContent = "❌ Failed to copy tabs";
    status.style.color = "#ea4335";
  }
});

document.getElementById("openTabs").addEventListener("click", async () => {
  const status = document.getElementById("status");
  const input = document.getElementById("urlInput").value.trim();

  if (!input) {
    status.textContent = "⚠️ Please paste some URLs first";
    status.style.color = "#fbbc04";
    return;
  }

  const urls = input
    .split("\n")
    .map((url) => url.trim())
    .filter((url) => url && (url.startsWith("http") || url.startsWith("file")));

  if (urls.length === 0) {
    status.textContent = "⚠️ No valid URLs found";
    status.style.color = "#fbbc04";
    return;
  }

  for (const url of urls) {
    await chrome.tabs.create({ url, active: false });
  }

  status.textContent = `✅ Opened ${urls.length} tab(s)!`;
  status.style.color = "#34a853";
});