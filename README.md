# JollyRx — B2B Pharmaceutical Manufacturing Prototype

**Live Demo:** [Open JollyRx Website](https://tanyamishrat044-hue.github.io/JollyRx/)

**Source Code:** [View GitHub Repository](https://github.com/tanyamishrat044-hue/JollyRx)

JollyRx is a portfolio project demonstrating a B2B pharmaceutical manufacturing catalogue and request-for-quotation (RFQ) workflow. It explores how buyers can discover manufacturing capabilities and submit quotation requests without displaying confidential plant identities on the public catalogue.

> **Project Status:** The GitHub Pages portfolio demo is live. Its Request Quote workflow opens an embedded Zoho Creator form, and a test submission from the hosted demo was verified in the connected Creator application. This is a reconstructed portfolio demo, not the restored original Zoho Commerce storefront.

## Problem Statement

B2B pharmaceutical buyers need a way to identify relevant manufacturing capabilities and request quotations while protecting internal plant identities and confidential business information.

A conventional retail shopping flow with public prices and cart controls may not be appropriate for manufacturing businesses that require quotation-based enquiries.

## Features

- **Masked Plant Catalogue:** Displays sample manufacturing nodes and public-facing manufacturing details.
- **Internal Plant Vault:** Models plant records containing masked node IDs, molecule, dosage form, certification, minimum order quantity (MOQ), and active status.
- **Request for Quotation (RFQ):** Provides a Request Quote workflow instead of a conventional retail checkout.
- **Zoho Creator Form Integration:** Opens an embedded RFQ form from the hosted frontend.
- **Masked Node ID Handling:** Passes the selected node ID through the form URL.
- **Validation Workflow:** Includes reference logic for positive quantities and active, uniquely matched plant records.
- **Internal Record Lookup:** Models linking RFQ enquiries to the relevant internal plant record.
- **Inquiry Tracking:** Includes a New status and automatic inquiry-date configuration in the Creator workflow reference.

Some features describe the reconstructed workflow and configuration reference; they should not be interpreted as proof that every original Zoho Commerce feature remains deployed and operational.

## Live Demo

**[Open the JollyRx Live Website](https://tanyamishrat044-hue.github.io/JollyRx/)**

The hosted portfolio demo includes a sample B2B catalogue and a Request Quote workflow. Selecting Request Quote opens the connected Zoho Creator RFQ form.

A test submission from the hosted demo was verified in the connected Creator application.

**Important notes:**
- This is a portfolio demonstration, not the original live Zoho Commerce storefront.
- The original Zoho Commerce storefront became unavailable and has not been restored.
- Form availability and submission behavior depend on the connected Zoho Creator application and its permissions.
- Use dummy test details only. Do not submit real customer or sensitive information.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Public hosting | GitHub Pages |
| Internal data and forms | Zoho Creator |
| Workflow logic | Deluge |
| Integration | Embedded form, URL parameters, DOM customization |
| Testing | JavaScript utility tests, manual integration verification |
| Source control | Git and GitHub |

## Architecture

The portfolio demo uses a public-facing frontend to display sample manufacturing nodes. When a buyer requests a quote, the frontend opens an embedded Zoho Creator form associated with the selected node.

```mermaid
flowchart TD
    A[Buyer] --> B[GitHub Pages Frontend]
    B --> C[Sample Plant Catalogue]
    C --> D[Request Quote]
    D --> E[Embedded Zoho Creator RFQ Form]
    E --> F[Creator Validation and Lookup]
    F --> G[Internal Plant Vault]
    F --> H[RFQ Inquiry Record]
```

The diagram represents the intended workflow. Actual validation, access permissions, and data relationships depend on the connected Creator configuration.

**Security consideration:** A masked node ID is an identifier, not an authorization credential. Confidential fields and internal reports must be protected using platform permissions and server-side validation. Hiding UI controls with CSS is not access control.

## Repository Structure

```text
JollyRx/
├── commerce/    # Storefront CSS and RFQ JavaScript reference
├── creator/     # Creator form schema and Deluge workflow references
├── demo/        # Hosted portfolio demo
├── docs/        # Setup, architecture and testing documentation
├── tests/       # JavaScript helper tests
├── index.html   # GitHub Pages homepage redirect
├── README.md
└── package.json
```

## Run the Demo Locally

You can run the demo locally using Python.

### Prerequisites

- Python 3 installed
- Git, if cloning the repository

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/tanyamishrat044-hue/JollyRx.git
   ```

2. Enter the project directory:

   ```bash
   cd JollyRx
   ```

3. Start a local HTTP server:

   ```bash
   python -m http.server 8000
   ```

   On some Windows installations, use `py -m http.server 8000` instead.

4. Open the demo in your browser:

   http://localhost:8000/demo/

Keep the terminal open while using the local demo. Press `Ctrl + C` to stop the server.

The embedded Zoho Creator form still depends on the connected application being available.

## Run Tests

From the repository root, install the project's dependencies if required by the package configuration, then run:

```bash
npm test
```

The JavaScript utility tests cover masked node ID extraction, RFQ URL configuration, and query parameter handling.

These tests do not automatically verify the complete Zoho Creator form submission flow or the original Zoho Commerce storefront.

## Deployment and Sharing

The portfolio demo is published using GitHub Pages.

- **Live website:** [JollyRx on GitHub Pages](https://tanyamishrat044-hue.github.io/JollyRx/)
- **Source code:** [JollyRx on GitHub](https://github.com/tanyamishrat044-hue/JollyRx)

The original Zoho Commerce storefront is currently unavailable and has not been restored. The hosted frontend should therefore be treated as a portfolio demonstration rather than the original production storefront.

## Project Attribution

The original project was developed and configured by Tanya Mishra, with AI-assisted coding and debugging. This repository contains cleaned-up reference code, documentation, utility tests, and a separate portfolio demo.

## Privacy and Licensing

Do not publish client data, credentials, private form links, confidential screenshots, or proprietary assets without authorization.

This repository does not grant an open-source license. All rights remain with their respective owners unless explicitly stated otherwise.
