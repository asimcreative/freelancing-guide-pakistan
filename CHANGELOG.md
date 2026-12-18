# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `npm test` now fails when a chapter section is missing from its "In this chapter" list, or a template is missing from its file's "## Templates" list, so the in-page contents cannot drift from the headings.

### Fixed

- README: the email templates row now mentions the "Check-in after the project" template, which was missing from the list.

## [1.0.0] - 2026-12-16

### Added

- 14 chapters for Pakistani developers starting and growing a freelancing career: choosing a niche, building a portfolio, Upwork, Fiverr and Freelancer.com profiles, writing proposals, pricing and estimates, contracts and scope, client communication, delivery and revisions, getting reviews, receiving payments in Pakistan, a general taxes overview, avoiding scams, time management, and growing into an agency.
- 27 templates: 8 proposal templates, 15 client email and message templates, and scope, estimate, milestone plan and change request templates with a filled-in example.
- Payments and taxes chapters written without fees, rates or limits, with clear pointers to check current terms and consult a tax adviser.
- `scripts/check.mjs` (`npm test`): validates relative links and heading anchors, required files, chapter and template structure, the template count badge, and the absence of figures in the payments and taxes chapters.
- Contributing guide.
- Text and templates licensed under CC BY 4.0; scripts under MIT.
