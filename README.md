# JollyRx — B2B Pharmaceutical Catalogue & RFQ Workflow

A portfolio demonstration of a B2B pharmaceutical plant catalogue and Request for Quotation (RFQ) workflow, built with HTML, CSS, JavaScript, Zoho Creator and GitHub Pages.

**Live Demo:** [Open JollyRx](https://tanyamishrat044-hue.github.io/JollyRx/)

**Source Code:** [View GitHub Repository](https://github.com/tanyamishrat044-hue/JollyRx)

---

## Project Overview

JollyRx is a B2B pharmaceutical manufacturing prototype designed to demonstrate a catalogue-based product discovery and quotation request process.

The original prototype used **Zoho Commerce for the storefront** and **Zoho Creator for the internal plant catalogue and RFQ workflow**.

After the original Zoho Commerce storefront became unavailable following the trial/session period, a separate portfolio frontend was created and deployed through GitHub Pages to keep the project accessible for demonstration.

The current demo retains the catalogue presentation and connects the Request Quote flow to the Zoho Creator RFQ form.

## Project Status

- **Portfolio frontend:** Live on GitHub Pages.
- **RFQ integration:** A test submission from the live demo was verified in Zoho Creator.
- **Original Zoho Commerce storefront:** Currently unavailable.
- **Current implementation:** A demonstration frontend, not a restored copy of the original Zoho Commerce storefront.
- **Production status:** Portfolio demonstration only; not presented as a production-ready pharmaceutical commerce platform.

## Problem Statement

B2B pharmaceutical procurement often requires more than a conventional product listing. Buyers may need to identify a product, reference an internal catalogue identifier and submit a quotation request for further processing.

JollyRx demonstrates a simple workflow for this process:

1. Browse a sample B2B catalogue.
2. Identify a product using its masked node ID.
3. Select **Request Quote**.
4. Open the connected Zoho Creator RFQ form.
5. Submit a quotation request for recording in the connected Creator application.

## Key Features

- **B2B catalogue interface:** Displays sample plant/product information.
- **Request Quote workflow:** Provides a quotation request action from the catalogue.
- **Zoho Creator form integration:** Opens the connected RFQ form from the demo.
- **Masked node ID handling:** Passes the selected catalogue identifier through URL parameters.
- **Separate frontend and workflow:** Keeps the portfolio presentation separate from the Creator form.
- **GitHub Pages deployment:** Makes the demonstration frontend publicly accessible.
- **Documentation and utility tests:** Includes setup information and tests for supported URL and identifier-handling utilities.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Layout and styling |
| JavaScript | Catalogue interactions and RFQ URL handling |
| Zoho Creator | Internal catalogue and RFQ form workflow |
| Deluge | Workflow logic configured in Zoho Creator |
| Git and GitHub | Version control and source-code hosting |
| GitHub Pages | Hosting the portfolio demonstration frontend |

Zoho Commerce was used for the original storefront configuration. The original storefront is currently unavailable and is not the live hosting environment for this demo.

## Architecture

The current demonstration workflow can be represented as follows:

```mermaid
flowchart TD
    A[Visitor] --> B[GitHub Pages Demo]
    B --> C[Sample B2B Catalogue]
    C --> D[Request Quote]
    D --> E[JavaScript URL Handling]
    E --> F[Zoho Creator RFQ Form]
    F --> G[RFQ Submission]
    G --> H[Zoho Creator Application]
```

The diagram describes the current demonstration flow. It does not represent a restored Zoho Commerce storefront.

## Request Quote Workflow

The RFQ integration follows these steps:

1. The visitor selects **Request Quote** for a
