---
order: 2
title: Stakeholders, Users, Goals, and Success Criteria
navLabel: Stakeholders and Success
---

{% section "A pilot that cut waste", "a-pilot-that-cut-waste" %}

You are on the analytics team at a 60-store grocery chain that wants to reduce the produce it throws away. Before changing anything across all its stores, the chain runs a pilot. For one month, one store cuts its produce orders. These are that store's weekly numbers before and during the pilot.

{% smalltable "One store's weekly numbers" %}
| measure | before the pilot | during the pilot |
| --- | --- | --- |
| Produce thrown away | $4,000 | $1,000 |
| Produce sales | $50,000 | $44,000 |
| Products out of stock at closing | 2% | 9% |
| Complaints about empty shelves | 5 | 40 |
| Staff hours spent on markdowns | 10 | 6 |
{% endsmalltable %}

{% answer "By how many dollars a week did the pilot cut the produce the store throws away?", "3000 | 3k | 3 thousand" %}
Hint: Subtract the amount thrown away during the pilot from the amount thrown away before it.
If 1000: $1,000 is what the store still throws away each week. Subtract it from the $4,000 before the pilot.
If 6000: $6,000 is how far weekly produce sales fell. Use the row for produce thrown away.
If 75: 75% is the size of the cut as a percentage. The question asks for dollars.
$3,000 a week. The store went from throwing away $4,000 of produce to $1,000, which is a cut of 75%.
{% endanswer %}

{% reflect "The request was to reduce produce waste, and the pilot cut it by 75%. Would you tell the chain to roll the pilot out to all 60 stores?" %}
I wouldn't yet. Weekly produce sales fell by $6,000. Products out of stock at closing went from 2% to 9%, and complaints about empty shelves went from 5 to 40.

Waste improved, and the store got worse for its customers. Whether that counts as a success depends on who you ask.
{% endreflect %}

{% choice "Under which goal would the pilot not count as a success?" %}
[ ] Reduce the cost of produce waste by at least half.
    The pilot cut waste by 75%, so it meets this goal. Sales and empty shelves aren't part of it.
[x] Minimize the cost of avoidable produce waste while maintaining the required level of product availability.
    Products out of stock at closing went from 2% to 9% during the pilot, so availability was not maintained. A project can improve one number and still fail overall. This goal protects what customers find on the shelves as well as cutting waste, and a goal worded this way would have caught the problem before a rollout.
[ ] Reduce the cost of produce waste by at least half while keeping staff hours spent on markdowns from rising.
    This goal protects staff time as well as cutting waste. Markdown hours fell from 10 to 6, so the pilot meets it. Sales and empty shelves aren't part of it.
[ ] Reduce the cost of produce waste by at least half while keeping empty-shelf complaints under 50 a week in each store.
    Complaints rose from 5 a week to 40, which is still under 50, so the pilot meets this goal. The number chosen for the limit decides the verdict.
{% endchoice %}

{% section "Stakeholders and users", "stakeholders-and-users" %}

You are on the analytics team at a grocery chain that wants to reduce produce waste. Your team plans to send each store a daily list of products that are likely to spoil, so the store's orders can be adjusted.

{% reflect "List everyone you can think of who would be affected by that daily list, or who would have a say in it." %}
The person in each store who places the produce order and would work from the list. The director who decides how stores are allowed to order. The data team that produces the numbers behind the list. Food-safety staff, who set rules about what can be sold. Customers, who find the shelves full or empty. Store employees, who restock the shelves and hear the complaints.
{% endreflect %}

You will often hear the word **stakeholder** in workplace data projects. A stakeholder is someone who has an interest in the work or may be affected by its outcome. A **user** is the person or group who will actually use the analysis, recommendation, or tool to take an action or make a decision. The user and the other stakeholders are often different people.

Here are five kinds of stakeholder to look for when you frame a data problem. Each one comes with a question to ask.

- **Decision owner.** Who can approve or change what happens? At the grocery chain this is the Regional Inventory Director, who cares whether ordering, markdown, or other practices should change.
- **Data owner or steward.** Who manages or defines the data? This is the Retail Data/IT Team, who care whether the data are valid and whether terms such as "waste" are correctly understood.
- **Affected parties.** Who experiences the real-world effects? Customers may find empty shelves, and store employees may face added work or complaints.
- **Risk or compliance owner.** Who sets limits on what is allowed? Food-safety or compliance staff care about food safety, regulations, privacy, and other unacceptable risks.
- **Primary user.** Who will actually use the analysis or recommendation? This is the Store Inventory Manager, who needs useful recommendations that can be acted on during day-to-day work.

{% choice "Each store gives produce that is near the end of its shelf life to a local food bank. If the daily list works, the stores will have less to give. Which kind of stakeholder is the food bank?" %}
[ ] Decision owner
    The food bank has no say in how the stores order.
[ ] Data owner or steward
    The food bank doesn't manage or define the chain's data.
[x] Affected party
    The food bank never sees the list, and what it receives changes because of it. Affected parties can be outside the organization, which makes them easy to leave out.
[ ] Risk or compliance owner
    The food bank doesn't set limits on what the stores are allowed to do.
[ ] Primary user
    The primary user works from the list. The food bank never sees it.
{% endchoice %}

{% section "Success criteria", "success-criteria" %}

A grocery chain wants to reduce produce waste. In a one-month pilot, one store cut its produce orders. These are that store's weekly numbers before and during the pilot.

{% smalltable "One store's weekly numbers" %}
| measure | before the pilot | during the pilot |
| --- | --- | --- |
| Produce thrown away | $4,000 | $1,000 |
| Produce sales | $50,000 | $44,000 |
| Products out of stock at closing | 2% | 9% |
| Complaints about empty shelves | 5 | 40 |
| Staff hours spent on markdowns | 10 | 6 |
{% endsmalltable %}

Over the pilot, produce thrown away fell by 75% and produce sales fell by 12%.

{% sort "Suppose the chain had agreed on these five success criteria before the pilot began. Did the pilot meet each one?", "The pilot met it", "The pilot missed it" %}
[1] Produce thrown away falls by 70% or more
    It fell by 75%.
[2] Products out of stock at closing stay under 5%
    Out-of-stock products were at 9% during the pilot.
[1] Produce sales fall by 15% or less
    Sales fell by 12%.
[1] Complaints about empty shelves stay under 50 a week
    Complaints rose from 5 a week to 40, which is still under 50.
[2] Produce sales fall by 5% or less
    Sales fell by 12%, which is more than 5%.
{% endsort %}

**Success criteria** are measurable conditions that tell you whether the project actually worked. Instead of saying simply "reduce waste," you decide what successful improvement would look like.

The pilot passes a sales criterion set at 15% and misses one set at 5%. The number matters as much as the measure, and the stakeholders have to agree on it before the work starts. Criteria about sales, stock, and complaints are guardrails. They limit what the project is allowed to make worse.

These are kinds of success criteria the grocery project could use. Each X is a number the stakeholders would agree on.

- **Waste reduction.** Reduction in produce discarded because of spoilage or overstock. Example: at least X% reduction in waste.
- **Waste cost reduction.** Financial value of avoided waste. Example: at least $X in annual savings.
- **Availability maintained.** Whether customers can still find expected products. Example: stockout rate does not increase by more than X%.
- **Sales maintained.** Whether waste reduction causes lost sales. Example: produce sales remain within +/- X% of previous sales.
- **Decision adoption.** Whether inventory planners actually use the recommendations. Example: at least X% of eligible recommendations are reviewed or acted upon.
- **Prediction performance.** Whether the analytical system is reliable enough to be useful. Example: meets an agreed accuracy or reliability target.
- **Operational feasibility.** Whether the recommendations can actually be carried out. Example: recommendations respect supplier, shelf-life, and ordering limits.

Success criteria should reflect real organizational conditions. A recommendation that cannot reach the user in time to act, for example, may not be useful even if the analysis itself is accurate.

{% section "Try It: Public Transport Reliability", "try-it-public-transport-reliability" %}

{% tryit %}
A metropolitan transit agency wants to improve bus reliability. Leadership asks the data team to analyze on-time performance and recommend where schedules should change. The current metric counts a bus as "on time" if it arrives within an approved time window at selected locations. An AI system might recommend:

- shortening the time buses spend at stops;
- removing lightly used stops; or
- adding more time to the schedule.

Those actions might improve the **on-time percentage** while making the service worse for riders who depend on predictable transfers, use mobility devices, or rely on stops with low average ridership but high individual importance.

### Consider the Stakeholders

{% tablename "Consider the Stakeholders" %}
| Stakeholder | Primary Goal | Possible Risk |
|---|---|---|
| **Operations director** | Reliable service within budget | Overall averages may hide problems on particular routes. |
| **Dispatchers** | Timely, useful information | Too many alerts may become difficult to manage. |
| **Bus operators** | Realistic schedules and safe operations | Performance measures may unfairly become individual blame. |
| **Riders** | Predictable travel and clear communication | On-time averages may ignore cancellations or buses that pass riders without stopping. |
| **Accessibility advocates** | Reliable, accessible service | A stop with few riders may still be essential to people who need it. |
| **Data and IT teams** | Stable definitions, good data coverage, and reliable systems | Missing data may affect some routes or equipment more than others. |
| **City or regulator** | Equitable and accountable public service | Budget goals may outweigh access needs. |
{% endtablename %}

### Stakeholder, User, Goal, and Success Criterion Activity

Click on each item below and follow the instructions to complete the activity.

{% accordion %}
{% fold "Step 1", "of the Stakeholder, User, Goal, and Success Criterion Activity" %}
Review the stakeholder table above. Notice how the goal and risk change depending on whose perspective you consider.
{% endfold %}
{% fold "Step 2", "of the Stakeholder, User, Goal, and Success Criterion Activity" %}
Ask AI to identify:

- stakeholders that may be missing;
- additional stakeholder goals;
- concerns about the current on-time metric; and
- one issue that requires human discussion or negotiation rather than simply more data.

Use the suggested prompt:

> For this public transit reliability problem, generate a stakeholder map that distinguishes decision owners, primary users, affected people, data owners, and oversight groups. For each, list one goal, one concern, and one possible success measure. Then identify where the measures may conflict. Do not assume that improving the current on-time percentage automatically improves the rider experience.
{% endfold %}
{% endaccordion %}

{% callout "checkpoint", "Data Practitioner Audit" %}
Check whether AI:

- focuses mainly on organizational leaders;
- treats all riders as if they have the same needs;
- overlooks accessibility or worker impacts; or
- presents a stakeholder disagreement as if it were simply a technical problem.
{% endcallout %}

### Reflect

- Where do stakeholder goals conflict?
- Which conflict might be helped by better data?
- Which conflict requires a human value, policy, or organizational decision?
{% endtryit %}

{% section "Critique: removing bus stops", "critique-removing-bus-stops" %}

A city transit agency wants its buses to be on time more often. A bus counts as on time if it arrives within an approved time window at selected locations.

The agency gives an AI assistant each bus's arrival and departure times at every stop and the daily boardings at each stop. It asks for the two changes that would raise the on-time percentage most. This is the AI's recommendation.

> To improve on-time performance, remove stops with fewer than 10 daily boardings and limit dwell time at each stop to 30 seconds. Check the effect on riders with limited mobility before removing stops.

Dwell time is how long a bus waits at a stop.

{% reflect "The recommendation treats a stop with fewer than 10 daily boardings as one the route can lose. What does a boarding count leave out about a stop, and who should be asked before any stop is removed?" %}
It leaves out who uses the stop, and whether the stop gives someone essential access to work, health care, school, or another service.

To understand whether a stop is important, you might look at when people use it, transfer connections, accessibility needs, nearby destinations, other ways to make the trip, cancellations, and whether particular riders depend heavily on that stop.

The people to ask include riders, people with disabilities, bus operators, accessibility advocates, and city or regulatory representatives.
{% endreflect %}

The recommendation would raise the number the AI was asked to raise, and the AI flagged a risk to riders with limited mobility. It had arrival times and boarding counts. It had nothing on who uses each stop, so it couldn't say which stops those riders depend on.

Some of the open questions about this recommendation could be settled with more data. Others stay open however much data the agency collects.

{% sort "Sort each open question about the recommendation.", "More data could settle it", "People have to decide it" %}
[1] How many riders at each low-ridership stop use a wheelchair or another mobility device
    The agency could count this, by survey or from ramp use.
[1] How long a rider using a wheelchair ramp takes to board
    Boarding times can be measured.
[2] Whether a faster trip for most riders is worth a longer walk for a few
    Data can show how many riders gain and how many lose. Whether the trade is acceptable is a judgment about values.
[2] How few daily boardings a stop can have and still be kept
    The cutoff is a rule the agency sets. Data can show what each cutoff would remove, and someone still has to pick one.
[2] Which riders' stops are kept even when few people board there
    This is a decision about whose needs the service protects. The agency and the public it answers to have to make it.
[1] Whether removing the stops would raise the on-time percentage at all
    The agency could try it on one route and measure the result.
[2] How much lateness is acceptable in order to keep every stop
    This is a tradeoff between two things the agency wants. Someone accountable for the service has to choose.
[1] Which low-ridership stops are places where riders change to another route
    Transfers can be counted at each stop.
{% endsort %}

AI should not decide whose access is important enough to protect, or what tradeoff between efficiency, accessibility, cost, and public service is acceptable. Those decisions require human judgment and organizational accountability.

{% section "Pause and answer", "pause-and-answer" %}

These are just for you. They aren't saved or turned in.

{% reflect "A college plans to use an AI tool that flags students who are at risk of failing a course, so advisors can contact them early. Name a decision owner, a primary user, and one person or group who is affected without using the tool." %}
The decision owner could be the dean who approves using the tool. The primary users are the advisors, who get the flags and contact students. The students who are flagged are affected without using the tool, and so are the instructors whose courses produce the flags.

There are two more to find. An office that manages student records would be the data owner, and whoever handles student privacy rules would be the risk or compliance owner.
{% endreflect %}

{% reflect "Think of a number that a job, a class, or a team of yours was judged by. What did people do to improve the number that didn't improve the real thing?" %}
Any real example works. A restaurant judged on how fast its tables turn over can rush people through their meals. A class judged on its completion rate can pass work that isn't finished. A warehouse judged on boxes packed per hour can pack them badly.
{% endreflect %}
