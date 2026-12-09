---
order: 3
title: Data, Context, Constraints, Assumptions, and Risk
navLabel: Data, Constraints, and Risk
---

{% section "Contracts that ended", "contracts-that-ended" %}

You are on the data team at a streaming company. The customer-retention team asks how many customers have let their contracts end. You tell an AI assistant the column names in the contract table and ask for code that counts the contracts with an end date before today. Today is June 1, 2025.

You run the code on the contract table. Here are six of the table's rows. The code counts five of these six contracts as ended.

{% smalltable "Six rows from the contract table" %}
| Customer ID | Contract End Date | Contract Length | Contract Price |
| --- | --- | --- | --- |
| C1042 | 1970-01-01 | Annual | 199.50 |
| C1050 | 2025-03-10 | Annual | 199.50 |
| C1061 | 1970-01-01 | Annual | 199.50 |
| C1077 | 2025-02-15 | Monthly | 19.95 |
| C1088 | 2025-11-20 | Annual | 199.50 |
| C1093 | 1970-01-01 | Monthly | 19.95 |
{% endsmalltable %}

{% reflect "Three of the end dates are 1970-01-01. Where would you look to find out what that date means?" %}
In the table's documentation, if it has any, and then with the people who maintain the table. A date that old, repeated three times, was probably put there on purpose.
{% endreflect %}

The contract table has documentation. Its entry for Contract End Date reads: "End date in YYYY-MM-DD format; 1970-01-01 is used for an existing customer."

{% answer "How many of the six contracts have ended?", "2 | two" %}
Hint: Leave out the customers whose end date is 1970-01-01. Count the others whose end date is before June 1, 2025.
If 5: 5 is the code's count. It treats 1970-01-01 as a real end date.
If 3: Three customers have 1970-01-01, which marks an existing customer. Count the contracts with a real end date before June 1, 2025.
If 4: Four of the six are still customers. The question asks how many contracts have ended.
Two contracts have ended. C1050's ended on 2025-03-10 and C1077's on 2025-02-15. The three customers with 1970-01-01 are existing customers, and C1088's contract runs until November.
{% endanswer %}

The code did what you asked. You gave the AI the column names. The meaning of 1970-01-01 is in the table's documentation, which the AI never saw. Give the AI that documentation entry, and the code can leave those rows out.

{% section "What the fields mean", "what-the-fields-mean" %}

You are on the data team at a streaming company. Its table of customer contracts comes with this documentation.

{% smalltable "Documentation for the contract table" %}
| Column | Description | Example |
| --- | --- | --- |
| **Customer ID** | Anonymous identifier for each customer | C1042 |
| **Contract Start Date** | Start date in YYYY-MM-DD format | 2015-12-31 |
| **Contract End Date** | End date in YYYY-MM-DD format; 1970-01-01 is used for an existing customer | 1970-01-01 |
| **Contract Length** | Monthly or Annual | Annual |
| **Contract Price** | Contract price amount | 199.50 |
{% endsmalltable %}

{% reflect "The finance team asks how much money the company's contracts bring in. Look at the entry for Contract Price. What would you need to find out before adding up that column?" %}
What 199.50 means. It could be US dollars, euros, or Canadian dollars, and the documentation doesn't say.

I'd also want to know whether the price covers the whole contract or one month of it. A Monthly contract and an Annual contract may not record it the same way.
{% endreflect %}

{% sort "Each of these is something you need to know before using the contract table. Does the documentation answer it, or do you have to ask someone?", "The documentation answers it", "You have to ask someone" %}
[1] What format the contract dates are written in
    The format is given as YYYY-MM-DD.
[2] Whether Customer ID matches the ID used in the company's viewing data
    The entry says the ID is an anonymous identifier. It doesn't say whether other tables use the same one.
[2] Whether the data team may use this table to choose who gets marketing messages
    Permission to use data for a purpose comes from the company's policies and the people responsible for them.
[1] How an existing customer's end date is recorded
    The entry for Contract End Date says 1970-01-01 is used for an existing customer.
[1] Which values Contract Length can hold
    The entry for Contract Length lists two values, Monthly and Annual.
[2] Whether the table was last updated this week or last year
    Nothing in the documentation says how current the table is.
{% endsort %}

Before you use organizational data, you need to understand:

- what each field represents;
- whether definitions are clear;
- whether the data are complete and accurate enough;
- whether they are current enough for the decision; and
- whether you have permission to use them for this purpose.

{% section "Data quality", "data-quality" %}

You are checking a streaming company's contract table before anyone uses it. The table's documentation says that dates are written as YYYY-MM-DD and that Contract Length is Monthly or Annual. Today is June 1, 2025.

There are three kinds of data quality issue to look for.

- **Accuracy.** A value is impossible or unrealistic, such as a negative contract price.
- **Completeness.** An important value is missing, such as a contract with no start date.
- **Consistency.** The same idea is recorded in different ways, such as Annual in one row and Yearly in another.

{% smalltable "Six more rows from the contract table" %}
| Customer ID | Contract Start Date | Contract Length | Contract Price |
| --- | --- | --- | --- |
| C2101 | 2024-02-11 | Annual | 199.50 |
| C2102 | 2023-08-02 | (blank) | 19.95 |
| C2103 | 06/18/2024 | Annual | 199.50 |
| C2104 | 2024-06-05 | Monthly | 1995.00 |
| C2105 | 2031-01-09 | Annual | (blank) |
| C2106 | 2022-12-01 | Month-to-month | 19.95 |
{% endsmalltable %}

{% sort "Find each of these values in the table. Which kind of data quality concern does it raise?", "Accuracy", "Completeness", "Consistency" %}
[3] The Contract Start Date for C2103
    This date is written month first. The other dates are written year first.
[1] The Contract Price for C2104
    A Monthly contract at 1995.00 costs ten times the Annual price of 199.50. The price may be real, and it is unusual enough that someone should check it.
[2] The Contract Length for C2102
    The value is missing.
[2] The Contract Price for C2105
    The value is missing, so nobody knows what this customer pays.
[1] The Contract Start Date for C2105
    The contract starts in 2031, and today is June 1, 2025.
[3] The Contract Length for C2106
    "Month-to-month" means the same as Monthly, recorded a different way.
{% endsort %}

AI can draft preliminary data definitions, generate code to check data accuracy, validity, and completeness, and suggest other places where useful information might exist. You still check whether the AI's work is correct, confirm what local data actually mean, and resolve unclear definitions or conflicts with people who understand the data and the organization.

{% section "Needed, available, usable", "needed-available-usable" %}

You are on the data team at a streaming company. The company wants to identify subscribers who may not renew within the next 30 days, so its customer-retention team can decide who to contact. Your team writes down information that could help, and what the company knows about each piece.

{% smalltable "Information that could help the renewal project" %}
| information | company stores it | last updated | permitted for outreach |
| --- | --- | --- | --- |
| Viewing activity, nightly log | yes | last night | yes |
| Viewing activity, old device log | yes | 4 months ago | yes |
| Subscribers' phone numbers | yes | last week | no |
| Contract dates | yes | last night | yes |
| Why a subscriber might leave | no | n/a | n/a |
| Other services a subscriber pays for | no | n/a | n/a |
{% endsmalltable %}

{% answer "The project can use a piece of information when the company stores it, it is current, and it is permitted for this purpose. How many of the six can the renewal project use?", "2 | two" %}
Hint: Go down the table one row at a time. A usable row says yes twice and was updated recently.
If 4: Four are stored. One of those was last updated four months ago, and one isn't permitted for outreach.
If 3: Three are stored and permitted. One of them was last updated four months ago.
If 6: Two of the six aren't stored at all, and two more are stored and can't be used.
Two of them: the nightly viewing log and the contract dates. The old device log is four months out of date, the phone numbers aren't permitted for outreach, and the last two rows are things the company doesn't have.
{% endanswer %}

The data a project needs, the data the organization has, and the data the project can use are three different lists.

- **Data needed** is information that would ideally help answer the question. It may not exist, may be too expensive to collect, or may be inappropriate to collect.
- **Data available** is information the organization currently stores or can access. Available data may still have unclear definitions, poor quality, incomplete coverage, or restrictions on use.
- **Data usable** is data that are accurate enough, timely, relevant, understandable, and permitted for this purpose. You need to confirm usability with people who understand the data and the work.

You may also need **contextual information**: policies, workflows, incentives, outside events, coding conventions, and other real-world conditions. Important context may exist in documentation, in other systems, or in the knowledge of people, and may not be in the dataset itself.

{% section "Constraints, assumptions, risks", "constraints-assumptions-and-risks" %}

Your data team at a streaming company has been asked to identify subscribers who may not renew within the next 30 days, so the retention team can decide who to contact. Before choosing an approach, your team needs to know whether the project can work in practice. Three concepts help.

- A **constraint** is a known boundary or condition the project must respect. Example: the customer-retention team can review no more than 5,000 accounts each week.
- An **assumption** is something you are currently treating as true but have not yet verified. Example: a Contract End Date later than today means the account is still active.
- A **risk** is something that might happen or go wrong and could reduce success or cause harm. Example: outreach could be sent to customers who did not agree to receive marketing messages.

{% sort "Each of these came up while your team planned the renewal project. Sort it.", "Constraint", "Assumption", "Risk" %}
[2] A subscriber who watched nothing last month is thinking about canceling
    The team is treating this as true, and nobody has checked it against past renewals.
[1] No subscriber may get more than two messages from the company in a month
    This is a rule the project has to work within.
[3] A discount goes to thousands of subscribers who were going to renew anyway
    This might happen, and it would cost the company money for nothing.
[2] The team expects the viewing log to cover every device a subscriber watches on
    The team is relying on this, and nobody has confirmed it with the people who run the log.
[3] Repeated messages could annoy subscribers enough that some cancel
    This is something that could go wrong and cause harm.
[1] The retention team's budget for this quarter pays for four people
    This is a known limit on how much outreach is possible.
{% endsort %}

AI can help you:

- brainstorm constraints or risks you may have overlooked;
- turn vague assumptions into questions you can investigate;
- organize a risk and feasibility checklist;
- suggest ways to validate information; and
- generate possible scenarios for the team to consider.

You still need to:

- verify local facts with the people who own or understand the data;
- interpret policies and permissions;
- decide which tradeoffs are acceptable;
- determine who is accountable; and
- change or stop a project if evidence shows that it is not practical, appropriate, or ethical.

{% section "Try It: Subscription Renewal Outreach", "try-it-subscription-renewal-outreach" %}

{% tryit %}
A streaming company asks its data team to identify subscribers who may not renew within the next 30 days so the customer-retention team can decide who to contact. Available data include:

- customer and contract identifiers;
- contract dates;
- contract length;
- price; and
- viewing activity.

The retention team can review only **5,000 accounts each week**, and any outreach must follow consent, privacy, and customer-contact policies. Before choosing an analytical approach, you need to separate what you **know** from what you only **think you know**.

{% accordion %}
{% fold "Step 1: Work Without AI" %}
Identify:

- one **data question**;
- one **constraint**;
- one **assumption**; and
- one **risk**.
{% endfold %}
{% fold "Step 2: Plan How to Verify Your Assumption" %}
For the assumption you identified:

- How would you check whether it is true?
- What would change if it turns out to be false?
{% endfold %}
{% fold "Step 3: Use AI to Expand Your List" %}
Use the prompt below. Where the prompt says [insert scenario], you'll need to provide the context, which is the text under the Try It heading above.

> Act as a skeptical data practitioner reviewing a proposed subscription-renewal outreach project. Using only the scenario information provided [insert scenario], create a preliminary list with four categories: data or context needed, constraints, assumptions, and risks.
>
> For each item, explain why it matters and how it could be verified or addressed. Clearly label anything that cannot be known from the scenario. Do not invent company policies, data fields, thresholds, or legal conclusions. Do not recommend a model or write code.
{% endfold %}
{% fold "Step 4: Audit the AI Output" %}
Label each AI suggestion:

- **New and Useful**
- **Duplicate**
- **Unsupported**
- **Not Relevant**

Then choose the **three issues that should be resolved first** and explain why.
{% endfold %}
{% endaccordion %}

{% callout "checkpoint", "Data Practitioner Audit" %}
Check whether AI:

- treats an assumption as if it were a fact;
- treats a policy as something that can simply be ignored or changed;
- recommends collecting unnecessary personal information; or
- presents something as certain without evidence.

Keep only items that are relevant and can be verified.
{% endcallout %}
{% endtryit %}

{% section "Critique: a confident plan", "critique-a-confident-plan" %}

You are on the data team at a streaming company that wants to contact subscribers who may not renew within the next 30 days. The retention team can review 5,000 accounts each week, and any outreach must follow the company's consent, privacy, and customer-contact policies.

A coworker tells an AI tool that the data have already been checked, and asks for a one-paragraph plan with no caveats. This is what comes back.

> Customers with fewer than five viewing hours in the past 30 days should automatically receive a discount offer. Because the dataset includes contract dates and viewing history, no additional validation is needed.

{% reflect "What does this plan treat as true that nobody has checked?" %}
That watching fewer than five hours means a customer is likely to cancel. That a discount would be useful. That five hours is an appropriate cutoff. None of those claims has been established.
{% endreflect %}

The viewing log shows 40,000 subscribers with fewer than five viewing hours in the past 30 days.

{% answer "At 5,000 accounts a week, how many weeks would the retention team need to review 40,000 accounts?", "8 | eight | 8 weeks" %}
Hint: Divide the number of accounts by the number the team can review each week.
If 35000: 35,000 is how many accounts would be left after one week. Divide 40,000 by 5,000.
If 8000: Divide the 40,000 accounts by the 5,000 the team can review each week.
Eight weeks. The renewals in question come within 30 days, so the team can't review every account in time.
{% endanswer %}

{% reflect "The plan sends the offers automatically. Which of the project's constraints and permissions does it leave out?" %}
The retention team's limit of 5,000 reviews a week. The plan gets around it by removing the review.

The consent, privacy, and customer-contact policies. Nothing in the plan checks whether a subscriber agreed to receive offers.
{% endreflect %}

{% choice "Which check would test the five-hour rule?" %}
[ ] Find what share of last year's cancellations came from subscribers under five hours.
    That share means little by itself. Without the same share among subscribers who renewed, there is nothing to compare it with.
[x] Compare past renewal rates for subscribers above and below five hours.
    If the two groups renewed at about the same rate in the past, viewing hours say little about who will leave. It's also worth checking whether the relationship differs among customer groups, and whether the viewing data are accurate and current.
[ ] Ask the AI tool how confident it is in the five-hour cutoff.
    The AI tool was given a request and no record of who renewed. Its confidence isn't evidence about this company's subscribers.
[ ] Check that viewing hours are recorded for every subscriber's account.
    That is worth checking. It is a question about data quality. Complete viewing hours could still have nothing to do with renewals.
{% endchoice %}

The key warning sign is the statement "no additional validation is needed." The coworker said the data were checked, and the AI repeated that. Nobody had checked whether viewing hours have anything to do with renewing.

{% section "Pause and answer", "pause-and-answer" %}

These are just for you. They aren't saved or turned in.

{% reflect 'A coworker says, "We already have five years of customer data, so we can start the analysis today." What would you ask about that data first?' %}
A few good ones. What does each field mean, and who can confirm it? How complete and accurate are the data? Are they current enough for the decision? Does the team have permission to use them for this purpose?
{% endreflect %}

{% reflect "Think of a project you have worked on, at a job or in a class. Name one constraint it had, one assumption you made, and one risk." %}
Any real example works. For a group presentation, a constraint could be a ten-minute time limit. An assumption could be that every group member can meet on Thursday. A risk could be that the person holding the slides is out sick on the day.
{% endreflect %}
