# Security Policy

## Supported version

Security reports should target the latest version deployed from the `main` branch.

## Reporting a vulnerability

Please do not publish credentials, personal data, exploit details, or an unpatched vulnerability in a public issue.

Send a private report to **baouyouness3@gmail.com** with:
- A short description of the issue and its impact.
- The affected page, feature, or workflow.
- Reproduction steps that do not access another person's data.
- A suggested mitigation, if known.

Do not include Firebase ID tokens, API keys used as secrets, passwords, or private conversation contents in the report.

## Scope

This repository contains a static GitHub Pages frontend. Firebase Authentication, the Cloudflare Worker, and Cloudflare D1 are separate services; reports affecting those services should identify the affected component without sharing live secrets.

Please allow time for investigation and a fix before public disclosure.
