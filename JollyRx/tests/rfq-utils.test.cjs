const test = require('node:test');
const assert = require('node:assert/strict');
const {extractNodeId, buildRfqUrl} = require('../commerce/rfq-utils.js');

test('extracts a masked node from product content', () => {
  assert.equal(extractNodeId('Product NODE-BD-01 MOQ 100'), 'NODE-BD-01');
});
test('rejects malformed and missing node IDs', () => {
  for (const input of ['NODE-BD-1', 'NODE-BD-123', 'nothing', null]) assert.equal(extractNodeId(input), null);
});
test('prefills correct masked node while preserving other parameters', () => {
  const url = new URL(buildRfqUrl('https://example.com/rfq?source=catalog', 'NODE-BD-02'));
  assert.equal(url.searchParams.get('masked_node_id'), 'NODE-BD-02');
  assert.equal(url.searchParams.get('source'), 'catalog');
});
test('rejects invalid node and unsafe or missing URL configuration', () => {
  assert.throws(() => buildRfqUrl('https://example.com/rfq', 'invalid'));
  for (const url of ['http://example.com/rfq', 'javascript:alert(1)', 'REPLACE_WITH_AUTHORIZED_CREATOR_FORM_EMBED_URL', 'https://u:p@example.com/']) {
    assert.throws(() => buildRfqUrl(url, 'NODE-BD-01'));
  }
});
test('replaces any preexisting masked node value', () => {
  const url = new URL(buildRfqUrl('https://example.com/rfq?masked_node_id=wrong', 'NODE-BD-03'));
  assert.deepEqual(url.searchParams.getAll('masked_node_id'), ['NODE-BD-03']);
});
