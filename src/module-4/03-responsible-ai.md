---
order: 3
title: Responsible AI in Data Practice
navLabel: Responsible AI
---

{% section "When AI gets it wrong", "who-is-responsible" %}

In 2022, an Air Canada customer relied on the airline's chatbot for information about a bereavement fare. The chatbot gave instructions that conflicted with the airline's actual policy. When the customer sought reimbursement, Air Canada argued that the chatbot was responsible for its own actions. The case went to a British Columbia tribunal.

{% choice "Who did the tribunal hold responsible for the chatbot's information?" %}
[ ] The chatbot, which gave the instructions
    This was Air Canada's argument, and the tribunal rejected it.
[x] Air Canada, whose website the chatbot was on
    The tribunal held the airline responsible for information provided through its website.
{% endchoice %}

The same holds in data work. AI can help you prepare data, write code, and communicate findings. Responsibility does not transfer to the tool. If an AI-supported result goes into a report, dashboard, or workflow, someone still needs to verify it and be answerable for what happens next.

{% section "A deepfake video call", "a-deepfake-video-call" %}

In the Arup deepfake fraud, a finance worker joined a video call that appeared to include senior colleagues. The other participants were AI-generated.

{% choice "Which control fits the Arup case?" %}
[ ] Remove identifiers from the data, or use synthetic data.
    This is a privacy control.
[ ] Break outcomes down by group and investigate disparities.
    This is a bias control.
[x] Verify a high-risk request through an independent channel.
    Voice, video, and generated documents are potentially spoofable, so a high-risk request gets verified through an independent channel.
[ ] Check licenses and terms before reusing any material.
    This is an intellectual property control.
{% endchoice %}

{% section "Seven concerns", "seven-responsible-ai-concerns" %}

Seven responsible AI concerns come up in data work. For each: a real-world reminder, then your role.

- **Accountability.** Air Canada and its chatbot. Verify AI-supported results, document what you checked, and make sure a person or team owns review before work is released.
- **Privacy.** Italy's data protection authority fined OpenAI after investigating how ChatGPT handled personal data. Do not paste personal or restricted data into an unapproved AI tool.
- **Bias.** A federal case involving Workday's applicant-screening tools raised claims about race, age, and disability discrimination. New York City requires bias audits for certain automated employment tools. Break outcomes down by relevant groups. Do not assume past decisions represent fair ground truth.
- **Authenticity.** The Arup deepfake video call. Treat voice, video, and generated documents as potentially spoofable.
- **Intellectual property.** Litigation over AI training data has shown that how data were obtained can matter as much as how they are used. Check licenses and terms before scraping, reusing, or distributing AI-generated material.
- **Regulation.** AI obligations come from laws and rules that vary by place and use case. Raise possible legal obligations early, and check current official sources.
- **Environmental impact.** AI depends on data centers that consume substantial electricity and water. Use the smallest appropriate tool, test on small samples, and reuse results when you can.

{% section "Where a risk enters", "responsible-ai-across-the-lifecycle" %}

Responsible AI is easier to manage when you ask where a risk enters the work. The same concern can appear at more than one stage.

{% smalltable "Stages of the work" %}
| Stage | Examples of concerns |
|---|---|
| Data | Privacy, intellectual property, bias |
| Model | Bias, environmental impact |
| Deployment | Accountability, regulation |
| Use | Authenticity, transparency, accountability |
{% endsmalltable %}

{% sort "At which stage would you ask each question?", "Data", "Model", "Deployment", "Use" %}
[1] Where did the data come from?
[3] Who reviews the output?
[2] What is the model optimizing for?
[4] Can people tell what is real?
[1] Who is represented?
[3] What policies or laws apply?
[4] Do people know AI was involved?
[2] What does it cost to run?
{% endsort %}

{% section "Where AI can help", "where-ai-can-help" %}

AI can help with parts of a responsible AI review. Other parts need you to decide.

{% sort "Sort each task.", "AI can help", "You need to decide" %}
[1] Generate a preliminary risk checklist
[2] Verify local facts
[1] Suggest validation steps
[2] Protect restricted data
[1] Help compare outputs across groups
[2] Interpret your organization's policies
[1] Organize documentation
[2] Consult legal or compliance experts when needed
[1] Summarize policies or framework requirements
[2] Decide which tradeoffs are acceptable
[2] Stop or change work that is not feasible or responsible
{% endsort %}

{% section "Frameworks", "frameworks" %}

Responsible AI frameworks are useful checklists. They do not replace judgment or local policy.

- **NIST AI Risk Management Framework.** Four functions: Govern, Map, Measure, Manage. Set accountability, understand context and risks, test for problems, then act and monitor.
- **Singapore Model AI Governance Framework for Generative AI.** Nine dimensions include accountability, data, trusted development and deployment, incident reporting, testing and assurance, security, content provenance, safety and alignment, and AI for public good.

{% section "Try It: Responsible AI Case Analysis", "try-it-responsible-ai-case-analysis" %}

{% tryit %}
**Purpose:** Practice identifying responsible AI concerns and translating them into concrete controls.

Choose **one** of the scenarios below. More than one responsible AI concern may apply.

{% accordion %}
{% fold "The Helpful Summary" %}
You paste a client-services spreadsheet into a public AI chatbot to summarize usage trends. You place two figures from the response into a funder report. A week later, you cannot reproduce one of the numbers.
{% endfold %}
{% fold "The Automated Screen" %}
A workforce organization asks you to automate the first pass of job-training applications using an AI model trained on five years of past admissions decisions. Applications below a threshold are automatically rejected.
{% endfold %}
{% fold "The Urgent Request" %}
You receive an urgent Teams message and short video from your director asking you to send a full enrollment dataset, including names and dates of birth, to an external consultant by the end of the day.
{% endfold %}
{% endaccordion %}

### For the Scenario You Chose, Answer Three Questions

1. Which responsible AI concerns apply?
2. Who should be accountable for reviewing or approving the action?
3. What is one practical control that could prevent or reduce the problem?
{% endtryit %}

{% section "Coming next", "before-you-continue" %}

The rules and technologies will continue to change. The final part of this module focuses on what is changing in data work and which responsibilities remain central even as AI becomes more capable.
