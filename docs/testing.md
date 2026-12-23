# Verification checklist

## Automated tests

Run npm test. These tests cover the pure JavaScript extraction and URL-building utilities only. They do not test Zoho's runtime, Deluge or live storefront.

## Manual integration checks (pending for this reconstruction)

| Scenario | Expected result |
| --- | --- |
| Valid active node | Correct internal lookup is assigned |
| Invalid or inactive node | Submission rejected |
| Duplicate masked ID | Creation prevented by unique constraint |
| Quantity 0, negative or empty | Submission rejected |
| Malformed buyer email | Submission rejected |
| Direct visit / tampered URL | Server-side validation still runs |
| RFQ button on dynamic card | One button is added, modal opens with matching node |
| Close dialog or press Escape | Modal closes |
| Mobile viewport | RFQ form and controls remain usable |
| Signed-out public viewer | Cannot read Plant Vault, confidential fields or RFQ reports |
| Direct cart and checkout routes | Purchase path disabled/restricted if required |
| Submit a valid RFQ | New inquiry date and status assigned |
| Public storefront visit | Site loads and form submission succeeds |

Record the actual result, date, screenshots with sensitive data redacted and any bugs before claiming integration tests passed.
