# JollyRx — B2B Pharmaceutical Manufacturing Prototype

Portfolio source reference for a cloud-hosted request-for-quotation (RFQ) prototype built with Zoho Creator and Zoho Commerce.

> Status: Functional Zoho-based prototype previously demonstrated. The original storefront returned "Store unavailable" (HTTP 503) on 23 December 2026. This repository contains reconstructed and cleaned-up custom code, not an export of the original hosted applications. The original Zoho deployment has not been restored or retested.

## Problem

A B2B buyer needs to identify relevant manufacturing capabilities and request a quotation without exposing the manufacturing plant's real identity or confidential business details.

## Features

- Internal Plant Vault with masked node IDs, molecule, dosage form, certification, MOQ and active status.
- Public catalogue showing masked node IDs and public manufacturing capabilities.
- RFQ flow in place of retail prices and cart controls.
- Embedded Creator form with the masked node ID prefilled.
- Validation of positive quantities and active, uniquely matched plant records.
- Internal lookup linking each inquiry to the appropriate plant record.
- Inquiry status initialized to New and date set automatically through Creator configuration.

## Technology

| Layer | Technology |
| --- | --- |
| Storefront | Zoho Commerce, JavaScript, CSS |
| Internal data and forms | Zoho Creator |
| Workflows | Deluge |
| Integration | Embedded RFQ form, URL parameters, DOM customization |

The original project was developed and configured by Tanya Mishra with AI-assisted coding and debugging. This repository packages the available coding-task reference with additional documentation, tests and a separate simulated demo.

## Architecture

```mermaid
flowchart LR
    B[Buyer] --> S[Zoho Commerce storefront]
    S -->|Masked node ID| F[Creator RFQ form]
    F --> V[Server-side validation and lookup]
    V --> P[Private Plant Vault]
    V --> I[Internal RFQ Inquiries]
```

Public identifiers are not authorization credentials. Confidential fields and internal reports must be restricted by platform permissions; hiding UI controls with CSS is not access control.

## Repository layout

- `commerce/` — storefront CSS and RFQ JavaScript (reference; configure for your theme).
- `creator/` — reconstructed Deluge workflows and form schema.
- `docs/` — architecture, setup, testing and publishing checklist.
- `demo/` — independent, local browser simulation using synthetic data only.
- `tests/` — automated tests for the JavaScript helper logic.

## Try the local demo

This is a portfolio simulation, not the Zoho deployment. It does not save personal information, send requests or contact Zoho.

From the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000/demo/ in your browser.

## Run tests

Requires Node.js 20 or newer. No npm dependencies.

```sh
npm test
```

For Zoho configuration and manual integration tests, see [Setup](docs/setup.md) and [Testing](docs/testing.md).

## Deployment and sharing

The original demo was hosted on Zoho Commerce, with internal workflows in Zoho Creator. The original storefront is currently unavailable, so this README does not advertise it as an active live demo. The local simulation can be hosted independently as static files, but it is not a production application.

Do not publish the original client data, screenshots, video, credentials, private form links or proprietary assets without authorization. This repository intentionally excludes these. Confirm permission before making it public. No open-source license is granted by this repository.
