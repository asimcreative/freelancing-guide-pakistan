# 4. How to Write Freelance Proposals That Get Replies

Most proposals are ignored because they are about the freelancer ("I have 5 years of experience in PHP, HTML, CSS...") instead of the client's problem. A good proposal proves in the first two lines that you read the job post and know how to solve it.

[Home](../README.md#table-of-contents) | Previous: [Platform Profiles](03-platform-profiles.md) | Next: [Pricing and Estimates](05-pricing-and-estimates.md)

## In this chapter

- [Choosing which jobs to apply for](#choosing-which-jobs-to-apply-for)
- [The structure of a winning proposal](#the-structure-of-a-winning-proposal)
- [The first two lines matter most](#the-first-two-lines-matter-most)
- [Ask smart questions](#ask-smart-questions)
- [Bad vs good proposal example](#bad-vs-good-proposal-example)
- [Following up and handling the interview](#following-up-and-handling-the-interview)
- [Track your proposals](#track-your-proposals)
- [Key takeaways](#key-takeaways)

Ready-to-adapt proposal templates are in [templates/proposal-templates.md](../templates/proposal-templates.md).

---

## Choosing which jobs to apply for

Applying to everything wastes time (and, on Upwork, Connects). Apply when most of these are true:

- **You can clearly do the work** and have a relevant portfolio item or experience.
- **The job post is specific.** A clear description usually means a client who knows what they want.
- **The budget is realistic** for the scope, or the client seems open to discussion.
- **The client looks genuine:** verified payment method, some hiring history, reasonable reviews from other freelancers. A new client is not automatically bad, but take extra care.
- **The job is recent.** Early, high-quality proposals have a better chance.

Skip jobs that ask for free work beyond a small question, demand huge scope for a tiny budget, ask you to contact them outside the platform, or show any of the warning signs in [Avoiding Scams](12-avoiding-scams.md).

## The structure of a winning proposal

Keep it short: most good proposals fit on one screen.

1. **Hook (1-2 lines):** show you understood their specific problem.
2. **Relevant proof (1-3 lines):** a similar project, with a link.
3. **Plan (3-5 bullets):** how you would approach this job.
4. **Questions (1-3):** smart questions that show expertise and start a conversation.
5. **Call to action (1 line):** suggest a next step, like a short call or a reply with details.

Do not paste your whole profile. The client can click on it.

## The first two lines matter most

On many platforms, the client sees only the first line or two of your proposal in the list of applicants. Those lines decide whether they open the rest.

❌ Weak openings:

```text
Hello Sir/Madam, I have read your job post and I am interested.
Dear Hiring Manager, I am a professional developer with 5+ years of experience.
Hi, I can do this job. Please check my profile.
```

✅ Strong openings:

```text
Your checkout probably fails because the payment webhook is not verified
after the Laravel upgrade. I fixed the same issue for a store last month.

You need the Shopify product page to show size charts per collection.
I can build this as a reusable theme section so you can edit it yourself.
```

The strong openings repeat the client's problem in specific words and hint at a solution. That is impossible to write without reading the job post, which is exactly the point.

> 💡 **Tip:** "Dear Sir" se shuru hone wali proposals client ko copy-paste lagti hain. Seedha client ke problem se shuru karein. Agar job post mein client ka naam hai to naam se mukhatib karein.

## Ask smart questions

Good questions show experience and make the client reply, which starts a conversation:

- "Is the site on shared hosting or a VPS? That changes how we handle the queue workers."
- "Do you already have the designs in Figma, or should I work from the reference site?"
- "Should existing customer data be migrated, or does the new system start empty?"
- "Which payment gateway are you using, and do you have test credentials?"

Avoid questions already answered in the job post. That shows you did not read it.

## Bad vs good proposal example

Job post (summary): *"Need a Laravel developer to add an export to CSV feature to our orders page. Around 50,000 orders. Laravel 11 app. Should not slow down the server."*

❌ **Bad proposal**

```text
Dear Sir,

I have read your job and I am very interested. I have 5 years of experience
in PHP, Laravel, CodeIgniter, WordPress, React, Vue, Node.js, MySQL, HTML,
CSS and Bootstrap. I have done many projects. I am hard-working and honest
and I will give you 100% satisfaction. Please check my profile and give me
a chance. I can start immediately.

Thanks
```

✅ **Good proposal**

```text
Hi Sarah,

Exporting 50,000 orders in the normal request will time out or freeze the
server, so I would generate the CSV in a background job and email the
download link when it is ready.

Plan:
- Queue job that streams orders in chunks, so memory stays low
- Filters (date range, status) that match your current orders page
- Signed, expiring download link sent by email
- A feature test so the export keeps working after future changes

I built a similar export for an inventory system (around 200k rows):
[portfolio link]

Two questions:
1. Is a queue worker already running on your server, or should I set one up?
2. Which columns do you need in the export?

I can share a short timeline once I know the columns.
```

The good proposal names the real technical risk, offers a plan, proves relevant experience and ends with questions the client wants to answer.

## Following up and handling the interview

- **Follow up once** if the client viewed your proposal but did not reply after a few days. One polite, short message with something useful (an idea, a question) is fine. More than that feels pushy.
- **Prepare for calls.** Re-read the job post, open your relevant portfolio item, and write down questions. Test your microphone and internet beforehand, and have a backup (mobile data) in case of load shedding or an outage.
- **Summarise in writing after a call:** "As discussed: scope is X, timeline Y, budget Z. Please confirm." This prevents misunderstandings later.
- **Do not start work before the contract is in place** and, for fixed-price work, before the first milestone is funded.

## Track your proposals

Treat proposals as a process you can improve. Keep a simple spreadsheet:

| Date | Job title | Niche | Budget | Opening line used | Viewed? | Replied? | Hired? |
| --- | --- | --- | --- | --- | --- | --- | --- |

After 20-30 proposals you will see which niches, budgets and openings get replies. Do more of what works.

## Key takeaways

- Apply selectively to jobs that fit your niche and look genuine.
- Open with the client's specific problem, not your biography.
- Keep it short: hook, proof, plan, questions, next step.
- Summarise calls in writing and never start before the contract and payment protection are in place.
- Track your proposals and improve based on data.

---

[Home](../README.md#table-of-contents) | Previous: [Platform Profiles](03-platform-profiles.md) | Next: [Pricing and Estimates](05-pricing-and-estimates.md)
