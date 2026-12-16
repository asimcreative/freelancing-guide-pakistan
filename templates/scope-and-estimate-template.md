# Project Scope and Estimate Template for Freelancers

A fill-in template for writing a clear project scope and estimate before you start work. Send it as a PDF or document to direct clients, or paste the key parts into platform messages and the contract description. It works together with the [Pricing and Estimates](../docs/05-pricing-and-estimates.md) and [Contracts and Scope](../docs/06-contracts-and-scope.md) chapters.

[Home](../README.md#table-of-contents)

> ⚠️ This template is a practical starting point, not a legal contract. For large projects or unusual terms, have a qualified lawyer review your agreement.

## Templates

- [1. Scope document](#1-scope-document)
- [2. Estimate worksheet](#2-estimate-worksheet)
- [3. Milestone and payment plan](#3-milestone-and-payment-plan)
- [4. Change request](#4-change-request)
- [Example: a filled-in scope](#example-a-filled-in-scope)

---

### 1. Scope document

```text
PROJECT SCOPE
Project:        [Project name]
Client:         [Client name / company]
Prepared by:    [Your name]
Date:           [Date]
Version:        [1.0]

1. GOAL
[One or two sentences: what the project should achieve for the client.]

2. DELIVERABLES
- [Deliverable 1, specific and measurable]
- [Deliverable 2]
- [Deliverable 3]

3. OUT OF SCOPE
- [Item not included, e.g. content writing]
- [Item not included, e.g. logo design]
- [Item not included, e.g. hosting costs and third-party licences]

4. ASSUMPTIONS
- [Client provides designs / content / access by date]
- [Technical assumption, e.g. existing hosting supports PHP 8.3]
- [Client feedback within X working days of each delivery]

5. TIMELINE
- Milestone 1: [name] - [date]
- Milestone 2: [name] - [date]
- Milestone 3: [name] - [date]
Dates move by the same amount if client materials or feedback are late.

6. REVISIONS
[Number] round(s) of revisions per milestone are included. A revision is a
change that keeps the agreed scope and design. New features or changes to
the agreed scope are quoted separately.

7. PRICE AND PAYMENT
Total: [amount and currency]
Payment schedule: see the milestone and payment plan.

8. ACCEPTANCE
Each milestone is accepted when the client confirms in writing, or after
[X] working days without a reported issue.

9. SUPPORT
Bugs in delivered work are fixed free of charge for [X] days after final
delivery. New features and changes are quoted separately.

Approved by client: ____________________   Date: __________
```

### 2. Estimate worksheet

Use this for your own calculation. You do not need to send the hours to the client, but the breakdown makes your price easy to defend.

```text
ESTIMATE WORKSHEET: [Project name]

Task                                        Best case   Realistic
------------------------------------------- ----------- -----------
Discovery and requirements                  [ ] h       [ ] h
Setup (repo, environments, deployment)      [ ] h       [ ] h
[Feature 1]                                 [ ] h       [ ] h
[Feature 2]                                 [ ] h       [ ] h
[Feature 3]                                 [ ] h       [ ] h
Testing                                     [ ] h       [ ] h
Client review and revisions                 [ ] h       [ ] h
Deployment and handover                     [ ] h       [ ] h
------------------------------------------- ----------- -----------
Subtotal                                    [ ] h       [ ] h
Buffer for unknowns and communication       [ ] h
Total hours                                 [ ] h
x Rate                                      [rate]
= Price (rounded)                           [amount]

Assumptions and risks:
- [e.g. Payment gateway sandbox access provided by client]
- [e.g. Legacy code quality unknown until review]
```

### 3. Milestone and payment plan

```text
MILESTONE AND PAYMENT PLAN: [Project name]

#  Milestone                     Deliverables                   Due       Amount
-- ----------------------------- ------------------------------ --------- --------
0  Deposit                       Project start                  [date]    [amount]
1  [Milestone name]              [What the client can see/use]  [date]    [amount]
2  [Milestone name]              [What the client can see/use]  [date]    [amount]
3  Launch and handover           Production deploy, docs, code  [date]    [amount]
                                                                 Total:   [amount]

Work on each milestone starts after the previous milestone is approved and
[the next milestone is funded / the invoice is paid].
```

### 4. Change request

```text
CHANGE REQUEST #[number]
Project:          [Project name]
Requested by:     [Client name], on [date]

Description:      [What the client asked for]
Reason:           [Why it is needed, if known]

Impact
- Extra work:     [X] hours
- Extra cost:     [amount]
- Timeline:       [+Y working days / no change]
- Affects:        [Milestones or features affected]

Options:          [Add now / swap with item Z / do later as a separate job]

Approved by client: ____________________   Date: __________
```

---

## Example: a filled-in scope

A shortened example for a small Laravel project, to show the level of detail that prevents misunderstandings.

```text
PROJECT SCOPE
Project:   Order export for Example Store admin panel
Client:    Example Store Ltd.
Date:      [Date]

1. GOAL
Let admin users export orders to CSV without slowing down the server.

2. DELIVERABLES
- "Export CSV" button on the existing orders page
- Filters: date range and order status, matching the current page filters
- Export runs as a background job and handles 100,000+ orders
- Email to the requesting admin with a download link valid for 24 hours
- Columns: order number, date, customer name, email, status, total
- Automated tests for the export
- Deployment to production, including queue worker setup

3. OUT OF SCOPE
- Excel (.xlsx) format
- Scheduled or automatic exports
- Changes to the orders page design

4. ASSUMPTIONS
- Laravel 12 application, access to the Git repository and staging server
- Mail sending is already configured
- Feedback within 2 working days of each delivery

5. TIMELINE
- Milestone 1: export job, filters and tests on staging
- Milestone 2: email link, production deploy and handover

6. REVISIONS
One round of revisions per milestone.
```

---

[Home](../README.md#table-of-contents)
