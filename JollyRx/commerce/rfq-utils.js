/* Shared reference utilities: browser global and CommonJS for Node tests. */
(function (root) {
  "use strict";
  const pattern = /^NODE-BD-\d{2}$/;
  function extractNodeId(text) {
    return String(text || "").match(/\bNODE-BD-\d{2}\b/)?.[0] || null;
  }
  function buildRfqUrl(base, id) {
    if (!pattern.test(id)) throw new Error("Invalid masked node ID");
    const url = new URL(base);
    if (url.protocol !== "https:" || url.username || url.password) {
      throw new Error("Use a secure, authorized Creator embed URL");
    }
    url.searchParams.set("masked_node_id", id);
    return url.toString();
  }
  const api = { extractNodeId, buildRfqUrl };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.JollyRxUtils = api;
})(globalThis);
