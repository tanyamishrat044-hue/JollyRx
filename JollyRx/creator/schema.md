# Form configuration reference

Field link names are illustrative: verify them in Creator before installing workflow scripts.

## Plant Vault (internal only)

| Field | Type / settings |
| --- | --- |
| Real Plant Name | Text, required, private |
| Factory Address | Text, required, private |
| License Number | Text, required, private |
| Masked Node ID | Text, required, unique |
| Molecule | Text, required |
| Dosage Form | Text/dropdown, required |
| Certification | Dropdown, required |
| MOQ | Number, required, greater than 0 |
| Active | Boolean, required |

## RFQ Inquiries

| Field | Type / settings |
| --- | --- |
| Buyer Name | Text, required |
| Buyer Email | Email, required, validate format |
| Target Quantity | Number, required, greater than 0 |
| masked_node_id | Text, required |
| linked_plant | Internal lookup to Plant Vault; resolve in workflow |
| Inquiry Status | Default New; prevent public editing |
| Inquiry Date | Automatically populated; prevent public editing |

Ensure the public form does not expose internal lookup labels or private fields and that buyer submission permissions do not allow public browsing of inquiry records. Use only synthetic records during testing.
