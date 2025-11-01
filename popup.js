// Replace with your actual server endpoint (HTTPS recommended)
const SERVER_URL = 'https://example.com/save_feedback.php';

function byId(id){return document.getElementById(id)}

async function getPageData() {
  return new Promise((resolve) => {
    chrome.tabs.query({active: true, lastFocusedWindow: true}, (tabs) => {
      const tab = tabs[0];
      if (!tab) return resolve({});
      // ask the content script for selection and page data
      chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_DATA' }, (response) => {
        resolve(Object.assign({ url: tab.url, title: tab.title }, response || {}));
      });
    });
  });
}

async function sendFeedback(payload){
  const status = byId('status');
  status.textContent = 'Sending...';
  try {
    const res = await fetch(SERVER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    if (!res.ok) throw new Error(text || res.statusText);
    status.textContent = 'Sent successfully.';
  } catch (err) {
    console.error(err);
    status.textContent = 'Error: ' + (err.message || err);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  const pageMetaEl = byId('pageMeta');
  const data = await getPageData();
  pageMetaEl.textContent = (data.title || '') + ' — ' + (data.url || '');
  // show a short selection preview if available
  if (data.selection && data.selection.trim()) {
    const preview = data.selection.length > 200 ? data.selection.slice(0,200) + '…' : data.selection;
    pageMetaEl.textContent += '\nSelection: "' + preview + '"';
  }

  byId('sendBtn').addEventListener('click', async () => {
    const feedback = byId('feedback').value.trim();
    const finalPayload = Object.assign({}, data, { feedback });
    await sendFeedback(finalPayload);
  });

  byId('clearBtn').addEventListener('click', () => {
    byId('feedback').value = '';
    byId('status').textContent = '';
  });
});
