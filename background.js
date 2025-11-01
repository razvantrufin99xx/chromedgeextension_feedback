// Minimal background service worker for potential future use.
// Currently only logs installation and can be extended to handle fetches or alarms.
chrome.runtime.onInstalled.addListener(() => {
  console.log('Page Feedback Sender installed');
});
