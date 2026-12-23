# Setup and deployment guide

The source is reconstructed, not a backup that can be imported as a full Zoho app.

1. In an authorized Zoho Creator workspace, create the Plant Vault and RFQ Inquiries forms from the schema.
2. Apply mandatory/unique field settings, email type validation and default status/date. Configure private reports and internal-only access.
3. Attach the three Deluge snippets to their corresponding form events. Map field link names to your actual configuration and validate the scripts in Creator.
4. Add synthetic active and inactive nodes. Do not use real manufacturing plant data for demonstrations.
5. Configure a buyer-facing RFQ form that accepts the masked identifier but does not expose plant lookup choices or internal records. Verify submission permissions and approved embed URL.
6. In an authorized Zoho Commerce storefront, create masked-ID catalogue products. Inspect the theme DOM and adjust CSS and JavaScript selectors accordingly.
7. Install the CSS in the theme customization area and load the utilities before custom.js in the supported custom-code area. Replace the placeholder URL with the authorized HTTPS embed URL. Do not commit private or token-bearing links.
8. Confirm the product listing and individual product page both offer the RFQ flow. Check that no prices, purchase links or checkout paths remain accessible to buyers if the business requires RFQ-only access. CSS alone is insufficient.
9. Run the manual checklist in testing.md and verify that the storefront is published and accessible to a signed-out visitor before sharing a live link.

For original demo restoration, check the owner dashboard for storefront publication, account or trial status and site configuration. This repository does not renew or reactivate the Zoho service.
