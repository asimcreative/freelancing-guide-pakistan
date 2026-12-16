# Contributing to the Freelancing Guide for Pakistani Developers

Thank you for helping other developers. Real experience from working freelancers is what makes this guide useful, so corrections, tips and new templates are all welcome.

## What makes a good contribution

- **Practical and specific.** "Send a done / next / blockers update every two days" helps. "Communicate well" does not.
- **Based on experience,** yours or widely shared in the freelancing community, not on rumours.
- **Honest.** No promises of guaranteed income, no shortcuts that break platform rules.
- **Useful across niches,** or clearly labelled when it applies to one niche or platform.

## What we do not accept

- **Fees, charges, exchange rates, limits, tax rates or legal requirements** stated as facts. They change often and differ between people. Describe the option and tell readers to check current terms instead. The checker blocks percentages and currency amounts in the payments and taxes chapters.
- **Promotion** of paid courses, agencies, referral links or specific paid services.
- **Advice that breaks platform terms,** such as multiple accounts, account renting, buying reviews or moving platform clients off-platform against the rules.
- **Real personal data** in examples: use placeholders like `[client name]` and example domains.

## Style

- Write in plain, clear English. Short sentences and bullet points are preferred.
- A short Roman Urdu tip in a `> 💡 **Tip:**` block is welcome where it adds a local perspective. Keep the rest in English.
- Platform names are written as the platforms write them: Upwork, Fiverr, Freelancer.com, Payoneer.
- Templates go in a `text` code block, with placeholders in `[square brackets]`.

## Structure

Every chapter in `docs/` has:

1. a `# ` title on the first line,
2. navigation links, including `[Home](../README.md#table-of-contents)`,
3. an `## In this chapter` list with anchor links,
4. a `## Key takeaways` section at the end.

Every template file in `templates/` has a `## Templates` list, and each template is a `### ` heading followed by a code block. If you add a template, update the template count badge in the README.

## Before opening a pull request

```bash
npm test
```

It checks links and anchors, chapter and template structure, the template count, and the payments and taxes chapters for figures. No `npm install` is needed.

## License of contributions

By contributing, you agree that your text and templates are licensed under [CC BY 4.0](LICENSE) and any scripts under the [MIT License](LICENSE-CODE), the same as the rest of the repository.
