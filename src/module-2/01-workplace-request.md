---
order: 1
title: From a Workplace Request to a Clear Data Problem
navLabel: Workplace Request
---
{% callout "highlight" %}
A one-line request can point to a dozen different problems, and AI can't tell which one your organization actually has. In this section, you'll start with a grocery chain's request to "use AI to reduce produce waste" and figure out what to ask before anyone opens the data. Then you'll learn six framing questions, write a problem statement of your own, and finish by sorting which parts of framing AI can help with and which still need you.
{% endcallout %}
{% section "The request", "the-request" %}

A grocery chain with 60 stores is losing money on produce that spoils and gets thrown away. The chief operating officer sends the analytics team one line: "Use AI to reduce produce waste."

You are on that team. Store employees tell you that earlier attempts to cut waste often left shelves empty and brought customer complaints.

{% reflect "Before anyone opens the data, what are three questions you would want the chief operating officer or the stores to answer?" %}
A few good ones. Which stores and which products are included? When does someone need the information in order to act on it? What limits do the stores work within, such as supplier minimum orders or fixed delivery days? What would count as success?
{% endreflect %}

The team writes its own questions on a whiteboard. Some help the team understand the problem. Others are about how to build something, and nobody knows yet what needs building.

{% sort "Which questions should the team ask now, and which should wait until it understands the problem?", "Ask it now", "Ask it later" %}
[1] Which decision should change: ordering, pricing, or markdown timing?
    This is about the decision or action. Until it is answered, nobody knows what the work is supposed to improve.
[1] Who decides how much produce each store orders?
    This is about users and decision owners. The result has to reach the person who can act on it.
[2] Should we use a neural network or a simpler forecasting model?
    This is a choice about how to build a forecast. Nobody has said yet that a forecast is what the stores need.
[1] What does the chain count as waste: spoiled produce only, or marked-down produce too?
    This is about definitions. Two people who mean different things by "waste" will measure different amounts of it.
[2] Which stores should try out the new ordering system first?
    This is about rolling out an ordering system. Nobody knows yet which decision should change, so nobody knows whether the stores need one.
[2] How many years of sales history can we give the model?
    This is a technical detail about a model. Which data matters depends on which decision should change.
[1] What must not get worse while waste goes down?
    This is about what the work has to protect. The stores have already seen waste fall and empty shelves rise.
{% endsort %}

Moving to a particular tool or solution before you understand the problem is called **solution-jumping**.

{% section "A clearer request", "a-clearer-request" %}

The chief operating officer's request left the team with a whiteboard full of questions. Here it is again, followed by three other ways the same request could have been written.

{% choice "Which version gives the data team the clearest starting point?" %}
[ ] Use AI to reduce produce waste.
    This is the original. It names a technology and a goal. It doesn't say which decision should change, for whom, or what must not get worse.
[ ] Report each month which stores and products lose the most money to spoilage, so the chief operating officer can see where the waste is.
    This names a scope and a reader. It doesn't say what action would change or what must not get worse.
[x] For inventory planners, identify perishable store-product combinations likely to spoil during the next two weeks so order quantities can be adjusted without increasing out-of-stock products.
    This version names five things.

    - **Who will use the result:** inventory planners.
    - **What action may change:** order quantities.
    - **What is in scope:** perishable products at particular stores.
    - **When the information is needed:** within the next two weeks.
    - **What must not get worse:** out-of-stock products.

    It is still incomplete. The team would need to ask about the data, definitions, constraints, and measures of success before starting an analysis.
[ ] Build a machine-learning model on five years of sales, weather, and promotion data that forecasts daily demand for every product in every store, shown on a dashboard that updates every hour.
    This is detailed, and all of the detail is about a solution. It doesn't say who would use the forecasts, what they would change, or what to protect.
{% endchoice %}

On the whiteboard, the team asked what must not get worse while waste goes down. The answer to a question like that is called a guardrail.

{% iconbox "guardrail-icon.png" %}
A **guardrail** is a limit or condition that helps prevent an unwanted outcome. For example, reducing grocery-store waste may be a goal, but increasing empty shelves would be an important guardrail to avoid.
{% endiconbox %}

{% section "Six framing questions", "six-framing-questions" %}

Framing a problem means answering six questions about it before choosing a tool, a model, or an analysis technique.

1. **Organizational concern.** What is happening, and why does the organization care?
2. **Decision or action.** What decision or action could change because of the data work?
3. **User and stakeholders.** Who will use the result, who owns the decision, and who may be affected?
4. **Analytical question and outcomes.** What needs to be described, explained, predicted, evaluated, or modeled?
5. **Evidence and context.** What data, definitions, policies, and outside information are needed?
6. **Success and guardrails.** How will success be measured, and what harm or unwanted tradeoff must not increase?

{% choice 'The owner of a gym chain tells the analytics team, "Too many members quit after January." Which framing question does that request already answer?' %}
[x] Organizational concern
    It says what is happening. Why the owner cares is easy to work out, since members who quit stop paying.
[ ] Decision or action
    The request doesn't say what the gym would do differently, such as changing prices, classes, or how staff follow up.
[ ] User and stakeholders
    The request doesn't say who would use the result or who decides what to do with it.
[ ] Success and guardrails
    The request doesn't say how many fewer members quitting would count as success, or what must not get worse.
{% endchoice %}

{% choice "A college wants students to wait less time for financial aid decisions. Which of these is a guardrail for that project?" %}
[ ] No student waits more than 10 days for a decision by next fall.
    This is how success would be measured. A guardrail is something that must not get worse along the way.
[ ] Staff review the oldest applications first each morning.
    This is an action the college could take.
[x] The share of applications decided incorrectly does not go up.
    Faster decisions could mean more mistakes. This sets a limit on that.
[ ] Two years of application dates and decision dates are on file.
    This is evidence the team could use.
{% endchoice %}

{% section "A framing statement", "a-framing-statement" %}

A problem framing statement says in one sentence who needs to act, on what, within what limits, and how success will be measured. You can use this template to organize what you know.

> **[User/Decision Owner] needs to [take an action/make a decision] for [scope], subject to [constraints and policies], with success measured by [outcome/target], so that [workplace benefit], requiring [data, definitions, timing, and context].**

Here is one written for the marketing team at a subscription company.

> The marketing team needs to identify and re-engage customers who are at risk of canceling their subscriptions across active paid accounts, subject to budget and privacy limits, with success measured by a 15% reduction in cancellations during the quarter, so that recurring revenue increases, requiring customer viewing history, billing records, and a clear definition of when a customer is considered to have canceled.

{% tip %}
In business and data work, you may hear customer cancellations referred to as **customer churn**.
{% endtip %}

The chief operating officer of a 60-store grocery chain asked your analytics team to "use AI to reduce produce waste." After asking questions, your team knows this much.

{% smalltable "What the grocery team learned by asking" %}
| question | answer |
| --- | --- |
| Who will use the result? | Store planners |
| What can they change? | Order quantities and markdown timing |
| Which stores and products? | Fresh produce, all 60 stores |
| How will it start? | With a trial run in a few stores |
| What limits apply? | Supplier lead times, minimum orders, and fixed delivery days |
| How far ahead? | 14 days |
| How is success measured? | Lower spoilage cost |
| What must not get worse? | Stockouts, time planners spend checking orders by hand, and some stores improving while others get worse |
{% endsmalltable %}

{% reflect "Write a problem framing statement for the grocery chain from what your team learned." %}
Here is one draft. It is written as three sentences in place of the template's one.

> For grocery store planners, identify store-produce-week combinations that are at high risk of spoiling during the next 14 days so planners can adjust order quantities or markdown timing. Evaluate the trial run by reduction in spoilage cost, while guarding against increased stockouts, excessive manual review, or uneven performance across stores. Before choosing an analytical approach, validate the definition of waste, inventory accuracy, supplier lead-time rules, and which actions planners can actually take.

Yours will be worded differently. Check that it names the user, the action, the scope, the measure of success, and at least one guardrail.
{% endreflect %}

A statement like this is still a **draft**. Before the data work begins, your team would validate it with the people who will use the results and others who may be affected by the project.

{% section "Where AI can help", "where-ai-can-help" %}

Your team now has a whiteboard full of questions, and an AI tool could take on some of this work. AI is good at widening the set of questions you consider and organizing them. What it doesn't know is your organization: its data, its rules, and the tradeoffs its leaders are willing to make. That part of the work needs to be done by you.

{% sort "Sort each job: can AI help with it, or do you need to decide?", "AI can help", "You decide" %}
[1] List twenty questions someone might ask about produce waste
    AI is quick at generating possible clarifying questions, including ones you hadn't thought of.
[2] Decide which five questions to take to the chief operating officer
    An AI can propose an order. It ranks by what is typical for a grocery chain, so someone who knows this chain makes the final choice.
[2] Confirm that the stores record spoilage and that the team may use the records
    Whether the data exist, and whether they can appropriately be used, is something you find out inside the organization.
[1] Suggest kinds of data that often help with spoilage problems
    AI can suggest common types of data, such as deliveries, shelf life, and weather.
[1] Identify gaps in the request
    AI can identify areas where information may be missing, such as who the result is for.
[1] Group the questions by topic or by kind of stakeholder
    AI can organize questions by stakeholder or category once you tell it who the stakeholders are.
[2] Decide how many empty shelves are acceptable in exchange for less waste
    This is a tradeoff, and the people accountable for the stores have to make it.
{% endsort %}

{% section "Assignment: Generate Questions", "assignment-generate-questions" %}

{% assignment %}
For this assignment, you will practice framing a workplace problem yourself.

{% accordion %}
{% fold "Step 1: Choose One Workplace Request" %}
Choose one of these three workplace requests.

- A streaming company wants to reduce the number of customers who cancel their subscriptions.
- A manufacturer wants to reduce unexpected machine downtime.
- A hospital network wants to reduce missed outpatient appointments.
{% endfold %}
{% fold "Step 2: Think Without AI First" %}
In a document that you will complete and submit, note **three questions** that you believe need to be answered before you could create a draft problem statement. **Do this before asking AI.**
{% endfold %}
{% fold "Step 3: Ask AI for Additional Questions" %}
Next, copy the prompt below into an AI tool of your choice (for example, ChatGPT, Copilot, or Claude):

> Act as a skeptical data analytics team member. The workplace request is: [paste your selected workplace request here]. Do not recommend a model or write code. Ask the questions a data practitioner must answer before generating a draft problem statement.
>
> A well-defined problem statement should loosely follow this template: [User/Decision Owner] needs to [take an action/make a decision] for [scope], subject to [constraints and policies], with success measured by [outcome/target], so that [workplace benefit], requiring [data, definitions, timing, and context].
>
> Organize the questions under: Essential, Useful Later, Premature/Solution-Jumping, and Unsupported/Unverifiable. Put the questions in priority order and briefly explain why each matters.

{% tip %}
**Solution-jumping** means moving too quickly to a particular tool or solution before you fully understand the problem.
{% endtip %}
When the AI responds, copy the full conversation (your prompt and its response) into your document.
{% endfold %}
{% fold "Step 4: Audit the AI's Questions" %}
Do not assume AI's priorities are correct! Read the AI response carefully and use your judgment to decide which questions **you** would use and why. Add your new questions and justification to the document with your original questions.
{% endfold %}
{% fold "Step 5: Reflect and Respond" %}
Add the following two questions to your document and respond to each of them thoughtfully based on your experience with the activity.
- Did an AI-generated question make you think about something you had missed?
- Did any AI question sound useful but depend on an assumption that was not supported by the scenario?
{% endfold %}
{% endaccordion %}

### What to Submit

Turn in one document that includes:

1. **Your pre-thinking:** the workplace request you chose and your three questions from Step 2, written before you used AI.
2. **Your AI conversation:** the full prompt and response from Step 3, or a share link to it.
3. **Your AI audit:** the questions you chose to keep from the AI's list, and why (Step 4).
4. **Your reflection:** your answers to the two questions in Step 5.

{% endassignment %}
