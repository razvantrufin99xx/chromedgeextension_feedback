// Listens for messages from the popup and returns selected text and light page data
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === 'GET_PAGE_DATA') {
    try {
      const selection = (window.getSelection && window.getSelection().toString()) || '';
      const title = document.title || '';
      const url = location.href;
      // meta description if present
      let desc = '';
      const md = document.querySelector('meta[name="description"]');
      if (md) desc = md.content || '';

      // extract up to first 3 small tables as JSON (cells text only) to give structure info
      const tables = [];
      const tableEls = Array.from(document.querySelectorAll('table')).slice(0,3);
      tableEls.forEach((t) => {
        const rows = [];
        const rEls = Array.from(t.querySelectorAll('tr'));
        rEls.slice(0,10).forEach((r) => {
          const cells = Array.from(r.querySelectorAll('th,td')).map(c => c.innerText.trim());
          rows.push(cells);
        });
        tables.push(rows);
      });

      sendResponse({ selection, title, url, description: desc, tables });
    } catch (err) {
      sendResponse({ error: String(err) });
    }
    // return true to indicate we will send a response asynchronously (not needed here but safe)
    return true;
  }
});
