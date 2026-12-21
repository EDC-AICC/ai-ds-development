---
order: 2
title: Communicating Insights for Different Audiences
navLabel: Different Audiences
---

{% section "One finding, three audiences", "the-same-evidence" %}

AI can help you turn charts and summary tables into written messages for different roles in an organization. Each role needs something different from the same evidence.

{% sort "Which reader is most likely to need each part of the message?", "Technical colleague", "Manager", "Executive" %}
[1] Methods, data quality, and limitations
    A technical colleague may need this detail about how the finding was reached.
[2] A concise explanation of what the finding means for day-to-day operations
    A manager may need this to run day-to-day operations.
[3] The organizational significance, and what decision requires attention
    An executive may need this to see what decision requires attention.
{% endsort %}

AI can adapt the same evidence for each audience, but polished language can make unsupported claims sound convincing. Your job is to make sure every version stays faithful to the evidence.

{% section "AI drafts for two readers", "ai-output-critique" %}

A clinic network has four clinics and a 30-minute target for wait times. You ask AI to write about the Q3 wait times for two readers, the Chief Medical Officer and the Head Nurse of Clinic C, with this prompt.

> **Prompt**
>
> Using the clinic wait-time findings (Clinics A=14m, B=28m, C=42m, D=19m; target=30m), generate two distinct communication summaries:
>
> 1. An Executive Memo for the Chief Medical Officer (maximum 75 words, action-oriented, focused on resource allocation and compliance risks).
> 2. A Clinical Ops Update for the Head Nurse of Clinic C (empathetic, operational, diagnosing bottlenecks and staffing coverage).

Both outputs sound professional. Read them as a data practitioner and look for places where the AI moves beyond the evidence it was given.

> **Executive Memo Output (CMO Focus)**
>
> **Urgent Action Required: Q3 Patient Service-Level Compliance**
>
> Clinic C breached network service-level agreements this quarter with a median wait time of 42 minutes (+40% above the 30-minute ceiling). All other sites remained compliant (14-28 mins). Continued delays at Clinic C threaten patient retention and accreditation standards. We recommend immediate temporary nurse-triage reallocations from Clinic A to Clinic C during peak afternoon intake hours.

> **Operational Team Note Output (Clinic C Nursing Leadership Focus)**
>
> **Q3 Workflow Debrief: Intake & Patient Flow Analysis**
>
> Team, thank you for your ongoing commitment during a heavy summer intake period. Last quarter, our median wait times averaged 42 minutes, exceeding our 30-minute goal. Preliminary reviews suggest the primary bottleneck occurs between 1:00 PM and 3:30 PM due to overlapping check-ins and delayed digital record syncing. Over the next two weeks, we will test an intake-assist workflow during peak windows to streamline patient rooming.


{% reflect "The memo calls Clinic C's 42 minutes \"+40% above the 30-minute ceiling.\" Is that number supported by the data?" %}
The "+40%" figure is a correct calculation (42 is 40% above 30), so it is supported. Derived numbers should always be checked.
{% endreflect %}

{% sort "Sort each statement from the memo and the note by whether the four wait times and the target support it.", "Supported by the data", "Not in the data" %}
[1] Clinic C's median wait time was 42 minutes.
    The data give Clinic C's wait time as 42 minutes.
[2] The delays at Clinic C threaten patient retention and accreditation.
    The data say nothing about patient retention or accreditation.
[1] The other three clinics were within the 30-minute target.
    Their waits were 14, 28, and 19 minutes.
[2] Clinic A has triage nurses who could be moved to Clinic C.
    The data say nothing about nurse availability at any clinic.
[2] The main bottleneck is between 1:00 PM and 3:30 PM.
    This isn't in the four wait times.
[2] Delayed digital record syncing slows down intake.
    Record-syncing problems are not in the data.
[2] An intake-assist workflow will streamline patient rooming.
    Whether it would work needs additional evidence or stakeholder input.
{% endsort %}

{% reflect "Which words in the prompt invited the AI to go beyond the data?" %}
The prompt asked for "resource allocation and compliance risks" and for "diagnosing bottlenecks and staffing coverage." None of these appear in the data. Asking for content the data cannot provide invites AI to fill the gap, so it supplied plausible-sounding answers.
{% endreflect %}

{% reflect "The note says \"our median wait times averaged 42 minutes.\" What is wrong with that wording?" %}
It mixes two different statistics. The 42 minutes is a median, and "averaged" describes it as an average.
{% endreflect %}

{% section "Revising the prompt", "audience-centered-prompting" %}

A strong message about a clinic network's Q3 wait times communicates the observed finding, notes that the cause has not yet been established, and identifies the next question to investigate. This prompt asks AI for the two messages and limits it to the information provided.

> **Suggested AI Prompt**
>
> Using the clinic wait-time findings (Clinics A=14m, B=28m, C=42m, D=19m; target=30m), generate two distinct communication summaries: (1) an executive memo for the Chief Medical Officer, maximum 75 words, action-oriented and focused on the operational significance of the finding; and (2) a clinical operations update for the Head Nurse of Clinic C, written for an operational audience. Use only the information provided. Do not invent causes, staffing details, compliance consequences, or recommended interventions.

{% callout "checkpoint", "Communicating Uncertainty and Limitations" %}
Strong data communication makes clear where the evidence ends and interpretation begins. The clinic data support one statement: Clinic C had a median wait time of 42 minutes, above the 30-minute target. They do not tell you whether staffing, patient volume, record systems, or another factor caused the delay, or which intervention would improve it.

Before communicating a cause or recommendation, identify what is missing and say so. For example: "Clinic C exceeded the 30-minute target in Q3. Additional analysis is needed to determine which operational factors contributed to the higher wait time."
{% endcallout %}

{% section "Prototyping a dashboard", "using-ai-to-prototype-a-dashboard" %}

An interactive web dashboard lets stakeholders explore selected parts of the data and find answers for themselves. You still decide what users should be able to explore and which controls or displays could mislead them.

Streamlit is a Python framework that turns an ordinary Python script into an interactive web app with filters, dropdown menus, sliders, and tables. You describe the interaction you want, ask AI for starter code, and then run, test, and revise it.

> **Dashboard Prompt Example**
>
> Create a single-page interactive Streamlit dashboard that allows users to filter clinic wait-time data using a dropdown for clinic selection and a slider to adjust the SLA (service-level) target. Clearly label units and the selected target. Use neutral gray for clinics at or below the target and one accessible accent color for clinics above it. Include direct data labels and a table showing each clinic's status.

Streamlit reruns the whole script from top to bottom every time a user changes a control, so every calculation and chart reflects the current filter and slider values. Use the table below to locate each building block in the example code.

| Dashboard Building Block | Streamlit (Python) |
|---|---|
| Page title and layout | `st.set_page_config()`, `st.title()` |
| Dropdown filter | `st.multiselect()` |
| Threshold slider | `st.slider()` |
| Update results when a control changes | Script reruns automatically |
| Status flag for each clinic | `filtered['Status'] = filtered['Wait_Time'].apply(lambda ...)` |
| Chart output | `st.pyplot(fig)` |
| Table output | `st.dataframe()` |
| Run the app | `streamlit run app.py` (in a terminal) |

{% figure "module4-dashboard.webp", "The Regional Clinic Wait-Time Tracker dashboard running in a browser. A dropdown has Clinics A, B, C, and D selected and a slider sets the SLA target to 30 minutes. A table lists each clinic's wait time and status: A 14, B 28, and D 19 are Compliant, and C 42 is Exceeded. Below it, a bar chart shows the four clinics, with Clinic C in red above a dashed 30-minute target line and the others in gray.", "The dashboard built from the example code below, with every clinic selected and the target at 30 minutes." %}

{% callout "checkpoint", "Audit in Action: What Testing the Starter Code Revealed" %}
AI-generated dashboard code often runs, looks reasonable, and still contains problems. Testing the first draft of this dashboard turned up two:

1. The draft colored compliant clinics green and exceeded clinics red, the red/green pairing that many viewers cannot distinguish. It now uses neutral gray with one accent color.
2. The prompt asked for a clinic dropdown, but the draft included only the slider. A dropdown was added.

You find issues like these by running the code, trying the controls, and comparing the result with what you asked for.
{% endcallout %}

{% examplecode "module-4/app.py", "Python (Streamlit) · save as app.py, run with: streamlit run app.py" %}

{% section "Dashboard audit", "dashboard-audit" %}

Use these checks on a dashboard AI has written for you.

| Check | Questions |
|---|---|
| **Prompt alignment** | Does the dashboard include every control, label, and display the prompt asked for? Does anything appear that you did not request? |
| **Data and calculations** | Do filters, calculations, and status labels update correctly? |
| **Meaning and context** | Are definitions, units, thresholds, and time periods clear? |
| **Interactivity** | Can a control produce a misleading interpretation or hide important information? |
| **Privacy and access** | Does the dashboard expose information that this audience should not see? |
| **Accessibility and usability** | Can a user understand the core finding without knowing the code? Are color, labels, and controls accessible? |
| **Decision usefulness** | Does the interactivity help the user answer a real question or take an appropriate action? |

{% choice "The prompt for the clinic dashboard asked for a clinic dropdown. The first draft AI wrote had only the slider. Which check catches that?" %}
[ ] Data and calculations
    This check asks whether filters and status labels update correctly. The dropdown was never built.
[x] Prompt alignment
    This check asks whether the dashboard has every control the prompt asked for.
[ ] Interactivity
    This check asks whether a control can mislead or hide information. The dropdown was never built.
[ ] Decision usefulness
    This check asks whether the controls help the user answer a real question. It doesn't compare the draft with the prompt.
{% endchoice %}

{% section "Before you continue", "before-you-continue" %}

Clear communication is necessary, but it is not sufficient. Even an accurate chart or summary can create harm if the data, model, workflow, or use of AI is irresponsible. Part 3 focuses on the responsibilities that remain with people and organizations.
