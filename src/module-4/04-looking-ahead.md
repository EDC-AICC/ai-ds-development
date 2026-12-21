---
order: 4
title: "Looking Ahead: What Data Practitioners See Coming"
navLabel: Looking Ahead
---

{% section "What practitioners see coming", "what-practitioners-see-coming" %}

In June 2026, nine experienced data practitioners from city government, public safety, banking, consulting, manufacturing, e-commerce, healthcare, and enterprise technology met for a two-day workshop on how they use AI in their work. Their discussion helped shape the AI-Enhanced Data Practitioner profile that informs this course. At the end, the group named five changes they expect to shape data science and AI.

- **AI becomes part of larger, more agentic systems.** Data science models increasingly run inside systems that combine data, domain knowledge, tools, decision support, and process automation. Practitioners expect more work customizing, evaluating, maintaining, and connecting these systems.
- **Business and domain knowledge become essential.** The lines between data analyst, data scientist, engineer, and business practitioner may keep blurring. As AI handles more technical tasks, practitioners need to understand users, workflows, organizational goals, and the real-world consequences of the work.
- **Routine work gets easier, and higher-level work grows.** Less time may go to routine coding, queries, and historical reporting. More may go to defining problems, preparing and architecting data, evaluating AI outputs, documenting systems, and making forward-looking decisions.
- **Foundational data knowledge and critical thinking matter more.** AI can produce persuasive code, explanations, and analyses that are wrong. Practitioners stressed understanding the underlying data, questioning outputs, and knowing when not to use AI.
- **Accountability, trust, and responsible use become more important.** More capable systems increase the importance of governance, documentation, authenticity, privacy, intellectual property, regulation, data rights, environmental impacts, and clear responsibility when an AI-supported decision causes harm.

{% section "Three terms to know", "three-terms" %}

You will hear these three terms more often.

- **Agentic AI.** AI systems designed to carry out a sequence of steps toward a goal, often by using tools, data sources, and software rather than producing only a single response.
- **Context engineering.** Designing the instructions, data, examples, tools, and organizational information available to an AI system so it can work more reliably in a particular setting.
- **Production-ready solution.** A tool or system reliable enough for real users and workflows, with testing, documentation, security, monitoring, support, and clear accountability.

{% section "What changes, what stays", "what-changes-and-what-remains-central" %}

AI may do more of some data work. Other work stays with you.

{% sort "Sort each task: will AI do more of it, or do you still need to do it?", "AI may do more of it", "You still need to do it" %}
[1] Generate code, queries, charts, summaries, and prototypes
    AI may do more of this.
[2] Understand the data and organizational problem well enough to verify the work
    You need this to verify what AI generates.
[1] Connect models to tools and multistep workflows
    AI may do more of this.
[2] Decide which decisions should be automated, which require approval, and where human review belongs
    AI can run the workflow. Where people step in is your call.
[1] Produce polished explanations and recommendations quickly
    AI may do more of this.
[2] Test whether claims are supported, communicate uncertainty, and reject persuasive but incorrect output
    A polished explanation can still be wrong.
[1] Automate repeated analytical tasks
    AI may do more of this.
[2] Maintain documentation, evaluation, monitoring, and accountability over time
    Automated tasks still need someone accountable over time.
[1] Make advanced analytical capabilities available to more roles
    AI may do more of this.
[2] Keep learning, understand your domain, communicate across audiences, and use professional judgment
    These stay with you as more roles get advanced tools.
{% endsort %}

These trends are practitioner perspectives. What matters is the direction of change. More automation and more capable AI increase the need for strong data foundations, organizational understanding, evaluation, communication, and accountable human judgment.

{% section "Try It: Which trend matters?", "try-it-what-trend-matters-most" %}

{% tryit %}
Choose one of the five practitioner trends in "What practitioners see coming" and answer the following:

1. How could this trend change a task, role, or responsibility in your future work?
2. What human knowledge, judgment, or responsibility becomes more important?
3. What is one knowledge or skill area you would want to continue developing?
{% endtryit %}

{% section "Hands-on lab", "hands-on-lab" %}

This lab brings together all four parts of the module. You will use [college_data.csv]({{ '/data/college_data.csv' | url }}), a raw summary table of fictional course completion data for five community college campuses, with a district completion target of 75%. Your goal is a clear communication for a college dean that makes no claims the dataset cannot support.

{% notebook "Module 4 Lab", "m4-lab.ipynb" %}
Opens in Colab and loads college_data.csv for you.
{% endnotebook %}

{% accordion %}
{% fold "Start with the evidence" %}
Without AI, identify the campus with the lowest completion rate, two facts the dataset supports, and one question the dataset cannot answer.
{% endfold %}
{% fold "Prompt the AI" %}
Write a structured prompt that asks AI for a Python bar chart of campus completion rates. Make the lowest-performing campus stand out with one accessible accent color, and use neutral colors for the others. Include a 75% target reference line and direct labels. Run the code, compare the result with your prompt, and refine the prompt at least once.
{% endfold %}
{% fold "Polish the narrative" %}
Ask AI for a three-sentence summary for a college dean. Edit it to remove generic filler, fit a realistic academic advising context, and cut any causes or interventions the data cannot support.
{% endfold %}
{% fold "Audit the scaffolding" %}
Check the code, values, labels, axis, target line, accessibility, and every claim in the narrative. Document the styling errors, missing labels, unclear phrasing, or unsupported claims you had to fix by hand before presenting, including at least two changes you made to AI output.
{% endfold %}
{% fold "Apply responsible judgment" %}
Identify one responsible AI concern that could matter if this analysis were used for real students or campuses, and name one control that would reduce the risk.
{% endfold %}
{% fold "Look ahead" %}
Choose one trend identified by the practitioner panel and name one knowledge or skill area you would need to keep developing if that trend becomes more important in your work.
{% endfold %}
{% endaccordion %}

{% callout "checkpoint", "Data Practitioner Audit Reminder" %}
The dataset includes variables such as primary modality and percentage of first-generation students. Do not treat those variables as explanations for completion differences unless you have evidence that supports the relationship. Description is not causation.
{% endcallout %}

{% section "Module deliverable", "module-deliverable" %}

{% assignment "Prompt, Polish, Present, and Audit" %}
Your deliverable should include:

- One visualization and the Python code that produced it.
- Your initial prompt and at least one refined prompt.
- A three-sentence audience-appropriate summary.
- A short audit note documenting the issues that required human intervention, including at least two changes you made to AI output.
- One responsible AI concern and control.
- One future-ready skill you want to continue developing.
{% endassignment %}

{% section "Before you move on", "before-you-move-on" %}

Across this course, you have worked through a professional workflow of Understand → Explore → Prepare → Analyze → Share. AI can support work at every stage. The knowledge, context, verification, communication, and judgment in that work are still yours to bring.

As an AI-Enhanced Data Practitioner, your goal is to know when AI adds value, how to evaluate what it produces, and when a decision, explanation, or responsibility must remain with people.
