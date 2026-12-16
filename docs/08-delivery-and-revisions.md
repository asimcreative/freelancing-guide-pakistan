# 8. Delivering Freelance Projects and Handling Revisions

How you deliver shapes how the client remembers the whole project. A tested, documented, well-presented delivery gets approved quickly. A zip file with "please check" gets a list of complaints.

[Home](../README.md#table-of-contents) | Previous: [Client Communication](07-client-communication.md) | Next: [Getting Reviews](09-getting-reviews.md)

## In this chapter

- [Deliver in small pieces, not one big bang](#deliver-in-small-pieces-not-one-big-bang)
- [Pre-delivery checklist](#pre-delivery-checklist)
- [How to present a delivery](#how-to-present-a-delivery)
- [Revisions vs new features](#revisions-vs-new-features)
- [Handling revision requests](#handling-revision-requests)
- [Handover: code, documentation and access](#handover-code-documentation-and-access)
- [After delivery: support and follow-up](#after-delivery-support-and-follow-up)
- [Key takeaways](#key-takeaways)

---

## Deliver in small pieces, not one big bang

Show work early and often. A staging link after the first few days lets the client correct direction while changes are still cheap. Disappearing for three weeks and then revealing everything at once is how projects end in long revision lists.

- Use a **staging environment** (a subdomain or a separate server) for client review.
- Match **milestones to visible results** the client can click through.
- Ask for **feedback on each milestone** before moving to the next.

## Pre-delivery checklist

Before you send anything to the client, go through a checklist like this:

- [ ] Every deliverable in the scope is done (compare item by item)
- [ ] Tested on the browsers and devices that matter for this client, including mobile
- [ ] Forms, emails, payments and integrations tested end to end with test data
- [ ] No debug output, test data or placeholder text left ("Lorem ipsum", `dd()`, `console.log`)
- [ ] Error pages and empty states look acceptable
- [ ] Reasonable performance (pages load quickly, no obvious slow queries)
- [ ] Basic security checked: no secrets in the repository, debug mode off in production, inputs validated
- [ ] Code committed and pushed, with a clear README
- [ ] You have used the feature yourself as the client would

> 💡 **Tip:** Client ko bhejne se pehle khud client ban kar poora flow chala kar dekhein. Jo bug aap ko 5 minute mein mil sakta hai, wo client ko pehle minute mein mil jayega.

## How to present a delivery

Make the delivery message easy to review:

```text
Hi Daniel, milestone 2 (customer dashboard) is ready for your review.

Where to look
- Staging: https://staging.example.com/dashboard
- Demo login: the details are in the private note on the contract

What's included
- Orders list with search and status filters
- Order detail page with invoice download
- Profile settings (name, password, notification preferences)

How to test
1. Log in with the demo account
2. Search for order #1042 and open it
3. Download the invoice PDF

Notes
- Invoice design follows the Figma file; the logo is a placeholder until
  you send the final version.

Please review and let me know any changes within the included revision
round. Once approved, I'll deploy to production.
```

Include a short screen recording for complex features. It saves a lot of back-and-forth.

## Revisions vs new features

Agree on this distinction in the scope and remind the client when needed:

| Revision (included) | New feature or change (quoted separately) |
| --- | --- |
| Something doesn't match the agreed scope or design | Something that wasn't in the scope or design |
| A bug in the delivered work | A new page, report or integration |
| Small text, colour or spacing adjustments | Changing the agreed flow or design direction |
| Fixing behaviour that was specified but works differently | "Now that I see it, can it also do X?" |

Bugs in your own work should be fixed without charging, during and after the project within the agreed support period. That is part of professional work.

## Handling revision requests

- **Ask for all feedback in one list,** rather than one item every few hours. A shared document or a numbered message works well.
- **Confirm your understanding** of unclear items before changing anything.
- **Number each item and reply with its status:** done, question, or out of scope with a quote.
- **Stay polite when the client is wrong** about scope. Show the agreed scope, offer options, and leave the decision with them.
- **Do not argue in public reviews or messages.** Calm, factual messages protect you if there is ever a dispute.

## Handover: code, documentation and access

At the end of the project, the client should be able to continue without you:

- **Source code** in the client's repository (or a full archive), including database migrations.
- **README** with setup steps, environment variables (names only, never values in the repository), deployment steps and any scheduled jobs or queue workers.
- **Credentials** for accounts you created for them, shared through a secure method, and a reminder to change passwords.
- **A short handover note:** what was built, known limitations, suggestions for next steps.
- **Remove or hand over your access** to their servers and services.

A good handover is also your best sales tool. Clients come back to freelancers who leave things in order.

## After delivery: support and follow-up

- **Offer a short support window** for bugs in your work (agree the period in the scope).
- **Check in a week or two later:** "Is everything working well? Any issues with the export?" This shows care and often leads to the next project.
- **Offer ongoing help** if it makes sense: maintenance, updates, monitoring, or a monthly retainer.
- **Ask for a review and a testimonial** once the client is happy (see [Getting Reviews](09-getting-reviews.md)).

## Key takeaways

- Deliver in small, reviewable milestones on a staging environment.
- Use a pre-delivery checklist and test as the client would.
- Present deliveries with links, what's included and how to test.
- Separate revisions from new features, and fix your own bugs without charge.
- Hand over code, documentation and access so the client can continue without you.

---

[Home](../README.md#table-of-contents) | Previous: [Client Communication](07-client-communication.md) | Next: [Getting Reviews](09-getting-reviews.md)
