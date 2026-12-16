# 6. Freelance Contracts and Project Scope: Avoiding Scope Creep

"Just one small change" repeated twenty times is how a profitable fixed-price project becomes unpaid work. A clear scope and a simple written agreement protect both you and the client, and they make you look more professional, not less friendly.

[Home](../README.md#table-of-contents) | Previous: [Pricing and Estimates](05-pricing-and-estimates.md) | Next: [Client Communication](07-client-communication.md)

## In this chapter

- [Platform contracts vs direct contracts](#platform-contracts-vs-direct-contracts)
- [What a good scope document contains](#what-a-good-scope-document-contains)
- [Milestones and upfront payments](#milestones-and-upfront-payments)
- [What to put in a direct-client agreement](#what-to-put-in-a-direct-client-agreement)
- [Handling scope creep politely](#handling-scope-creep-politely)
- [Access, credentials and ownership](#access-credentials-and-ownership)
- [Key takeaways](#key-takeaways)

> ⚠️ This chapter is practical guidance, not legal advice. For large contracts, unusual terms or anything you do not understand, consult a qualified lawyer.

---

## Platform contracts vs direct contracts

**On a platform** (Upwork, Fiverr, Freelancer.com), the platform's terms of service form the base agreement, and the platform offers payment protection and dispute processes, as long as you follow its rules. Even so, the job post and messages are your scope, so get the details in writing **inside the platform's messages** before starting.

**With a direct client**, there is no platform in between. You need your own written agreement, your own invoices and your own way to collect payment. A short, clear agreement signed (or explicitly approved by email) before work begins is essential.

## What a good scope document contains

Whether it is a message on Upwork or a PDF for a direct client, write down:

1. **Goal:** what the project should achieve, in one or two sentences.
2. **Deliverables:** a list of exactly what you will deliver (pages, features, integrations, documentation).
3. **Out of scope:** what is explicitly not included. This list prevents most arguments.
4. **Assumptions:** what you expect from the client (designs, content, access, timely feedback) and technical assumptions (hosting, versions).
5. **Timeline:** milestones with dates, and a note that dates move if client feedback or materials are late.
6. **Revisions:** how many rounds are included and what counts as a revision versus a new feature.
7. **Price and payment schedule:** total, milestones, and when each payment is due.
8. **Acceptance:** how the client confirms a milestone is complete (for example, within 5 working days of delivery).

A fill-in template is in [templates/scope-and-estimate-template.md](../templates/scope-and-estimate-template.md).

> 💡 **Tip:** "Out of scope" likhna rude nahi hai. Yeh client ko bhi clarity deta hai ke kya mil raha hai aur kya nahi. Zyada tar jhagre isi list ke na hone se hote hain.

## Milestones and upfront payments

- **On platforms with fixed-price contracts,** do not start work on a milestone until the client has funded it through the platform. A funded milestone means the money is held by the platform for that milestone; an unfunded one is just a promise.
- **On hourly contracts,** follow the platform's rules for time tracking and work logs so your hours are covered by its payment protection. Read the current rules in the platform's help pages.
- **With direct clients,** ask for an upfront payment before starting. Many freelancers ask for a meaningful deposit (often a third to a half) and split the rest into milestones. For small jobs, full payment upfront is common.
- **Deliver after payment** for the final milestone with direct clients: share a demo or staging link for review, and transfer final files or deploy to production once the payment arrives.

## What to put in a direct-client agreement

A simple agreement for small projects can be one or two pages. Common sections:

- **Parties:** your name and the client's name or company.
- **Scope:** reference the scope document (deliverables, out of scope, assumptions).
- **Fees and payment:** amounts, currency, due dates, accepted payment methods, what happens if payment is late.
- **Timeline:** milestones and dependencies on the client.
- **Changes:** new requests are quoted separately and added in writing.
- **Intellectual property:** who owns the code and when. A common approach is that ownership transfers to the client once full payment is received, while you keep ownership of your pre-existing tools and generic code.
- **Confidentiality:** both sides keep each other's private information confidential.
- **Portfolio use:** whether you may show the project in your portfolio.
- **Warranty or support:** for example, free bug fixes for a defined period after delivery, excluding new features or changes made by others.
- **Termination:** how either side can end the project and how completed work is paid for.

Keep the language plain. A contract that both sides understand is better than a complicated one copied from the internet.

## Handling scope creep politely

New requests during a project are normal. Clients learn what they want by seeing the work. Handle them with a simple, friendly process:

1. **Acknowledge** the idea.
2. **Clarify** that it is outside the agreed scope.
3. **Offer options:** add it with a price and time estimate, swap it for something in the current scope, or schedule it for a later phase.
4. **Get written approval** before doing the work.

Example reply:

```text
Thanks Ali, adding WhatsApp notifications is a great idea and will help your
customers. It wasn't part of the original scope, so here are two options:

1. Add it to this project: about 6 hours, which adds USD 120 and around two
   working days to the timeline.
2. Finish the current milestones first and do it as a small follow-up job.

Let me know which you prefer and I'll update the plan.
```

Small favours are fine when you choose to give them. Just say so ("I've added this small tweak at no charge"), so the client knows it was extra and does not expect it every time.

## Access, credentials and ownership

- **Ask for the minimum access you need** (a staging site, a limited user, repository access) instead of the client's main passwords.
- **Store credentials securely,** in a password manager, never in plain text files, chat screenshots or your code.
- **Use the client's accounts for their services** (hosting, domain, payment gateway, app store) wherever possible, so they keep control. Avoid registering their domain or hosting under your own name.
- **Work in a Git repository the client can access,** or deliver the full source at agreed milestones.
- **Remove your access** or ask the client to revoke it when the project ends.

## Key takeaways

- Write down deliverables, out-of-scope items, assumptions, revisions and payment terms before starting.
- On platforms, only start work on funded milestones; with direct clients, take a deposit.
- Use a short, plain-language agreement for direct clients, and get legal advice for anything significant.
- Handle new requests with options and written approval, not silent extra work.
- Treat client credentials and ownership carefully.

---

[Home](../README.md#table-of-contents) | Previous: [Pricing and Estimates](05-pricing-and-estimates.md) | Next: [Client Communication](07-client-communication.md)
