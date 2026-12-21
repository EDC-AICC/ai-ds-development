---
order: 1
title: Creating and Auditing AI-Assisted Visualizations
navLabel: AI-Assisted Visualizations
---

{% section "Charts shape what people see", "why-visualization-is-more-than-making-a-chart" %}

The choices you make about what to display, what to emphasize, how to label information, and what context to provide shape what an audience notices and how it interprets the evidence.

AI can help you write visualization code, and you will rarely get a finished product from the first prompt. You write a prompt, examine what AI produces, audit the code and the graphic, and then refine the prompt to fix problems or add insight.

{% callout "highlight" %}
**A useful working cycle:** Prompt → Create → Examine → Verify → Refine
{% endcallout %}

{% section "Choosing a chart type", "choose-the-visualization" %}

Before you ask AI to create a chart, decide what you want the audience to see. AI can suggest a chart type. You decide whether it fits the data and the communication goal.

{% figure "module4-chart-types.webp", "Common chart types and what they show. Bar chart: compare values across categories; shows how values differ across categories. Line chart: show change over time; shows how a value changes over time. Scatter plot: show a relationship between two numeric variables; shows whether two variables move together and the overall pattern, including outliers. Histogram with box plot: show the distribution or spread of values; shows how values are spread out, including the typical range and any outliers." %}

{% sort "Each chart type has its own things to check. Which chart type does each check belong to?", "Bar chart", "Line chart", "Scatter plot", "Histogram or box plot" %}
[1] Use a common baseline and clear labels.
    Bar charts compare values across categories, so the bars need a common baseline.
[2] Use consistent time intervals.
    Line charts show change over time.
[3] A relationship does not prove that one variable caused the other.
    Scatter plots show a relationship between two numeric variables.
[4] Check the bin choices so the display does not hide important variation.
    Histograms show the distribution or spread of values.
{% endsort %}

{% optional "Exploring Chart Types" %}
- **Financial Times Visual Vocabulary** ([Visual Vocabulary on GitHub](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary#readme)) organizes dozens of chart types by communication purpose, such as comparison, distribution, correlation, change over time, and part-to-whole.
- **The Python Graph Gallery** ([python-graph-gallery.com](https://python-graph-gallery.com/)) shows hundreds of charts built in Python, each with when to use it and example code you can adapt.
{% endoptional %}

{% section "Three ways AI can help", "three-ways-ai-can-support-data-communication" %}

Data practitioners use AI in three communication layers. At each one, your job is to make sure the output is correct and fits the organization's needs.

- **Code generation.** AI generates code such as Python plotting commands (matplotlib), labels, and formatting. You highlight critical thresholds, follow accessibility guidelines, frame the takeaway, verify the data, and decide whether the visual tells the truth.
- **Narrative creation.** AI frames the same finding for different audiences, such as a chief executive and a mid-level manager. You decide what evidence matters and remove invented explanations, recommendations, or certainty.
- **Dashboard creation.** AI writes starter code for interactive dashboards in a framework such as Streamlit. You decide what users need to explore, then run and test the dashboard.

This part practices the first layer. Part 2 covers the other two.

{% section "A first prompt", "see-it-in-practice" %}

A clinic network tracks the median wait time from patient arrival to consultation at four facilities. Its target maximum wait time is 30 minutes.

{% smalltable "Median wait time by clinic" %}
| Clinic | Median Wait Time |
|---|---|
| Clinic A | 14 minutes |
| Clinic B | 28 minutes |
| Clinic C | 42 minutes |
| Clinic D | 19 minutes |
{% endsmalltable %}

You ask AI for the chart with this prompt.

> **Naive Prompt**
>
> Write code to make a bar plot of patient wait times for Clinics A, B, C, and D.

A prompt like this typically produces default-colored bars with raw numbers. Nothing in the chart shows that Clinic C exceeded the target, because the prompt never mentioned the target. It also doesn't ask for presentation-ready titles, data labels, or an accessible palette.

{% reflect "The 30-minute target is company policy. How would you refine the prompt so the chart shows that standard and which clinic missed it?" %}
Name the specific elements the chart should include. A dashed reference line at 30 minutes labeled Target Threshold. Any clinic over 30 minutes in one accent color, and the rest in neutral gray. A y-axis that starts at zero, a data label above each bar, and a subtitle that states only the finding the data supports.
{% endreflect %}

{% section "A refined prompt", "refined-prompt" %}

This prompt asks for a chart of the four clinics' median wait times, with the network's 30-minute target.

> **Communicative (Refined) Prompt**
>
> Write a data visualization script using a clean, presentation-ready theme to plot median patient wait times for Clinics A-D. Include a horizontal dashed reference line at 30 minutes labeled Target Threshold. Color the bar for any clinic exceeding 30 minutes in a single accent color, soft red (#D9534F), and color clinics at or below the target in neutral gray (#6C757D). Start the y-axis at zero. Add direct data labels above each bar and a subtitle that states only the finding supported by the data: "Clinic C exceeded the network service-level target of 30 minutes in Q3." Write the code in Python using pandas and matplotlib.

It names the threshold, the colors, the labels, the axis, and the main takeaway.

{% figure "module4-clinic-wait-times.webp", "Bar chart titled Median Patient Wait Times by Facility, with the subtitle Clinic C exceeded the network service-level target of 30 minutes in Q3. Clinic A 14 minutes, Clinic B 28 minutes, and Clinic D 19 minutes are gray bars. Clinic C, 42 minutes, is a red bar. A dashed red line at 30 minutes is labeled Target Threshold (30m). The y-axis, Minutes to Consult, runs from 0 to 50.", "The chart produced by the communicative prompt." %}

A detailed prompt still doesn't guarantee a correct or responsible chart. You need to read the code and inspect the graphic.

{% section "Reading the code", "read-the-code" %}

This is the Python code AI generated for the clinic wait-time chart. You don't need to memorize it. You do need to find where each requirement from your prompt was carried out, because that is what makes an audit possible.

{% examplecode "module-4/clinic_chart.py", "Python (pandas + matplotlib)" %}

{% choice "Which requirement from the prompt does ax.set_ylim(0, 50) carry out?" %}
[ ] Include a dashed reference line at 30 minutes.
    The dashed line comes from `ax.axhline(threshold, ...)`.
[x] Start the y-axis at zero.
    It makes the y-axis run from 0 to 50.
[ ] Add direct data labels above each bar.
    The labels come from `ax.text(...)` inside a loop over the bars.
[ ] Use a clean, presentation-ready theme.
    The clean theme comes from `ax.spines[...]`.
{% endchoice %}

| Prompt requirement | Where it appears in the code |
|---|---|
| Store the clinic data | `df = pd.DataFrame(data)` |
| Define the 30-minute target once | `threshold = 30` |
| Accent color only for clinics above the target | `colors = ['#D9534F' if w > threshold else '#6C757D' for w in df['wait_time']]` |
| Dashed reference line | `ax.axhline(threshold, linestyle='--', label='Target Threshold ...')` |
| Direct data labels | `ax.text(...)` inside a loop over the bars |
| Title and evidence-based subtitle | `fig.suptitle(...)` and `ax.set_title(...)` |
| Y-axis that starts at zero | `ax.set_ylim(0, 50)` |
| Clean, uncluttered theme | `ax.spines[['top', 'right']].set_visible(False)` |

{% tip %}
**Why store the threshold in a variable?** The code defines the target once (`threshold = 30`) and reuses it for the reference line and the color rule. If the organization changes its target, you change one line and the chart stays consistent. In an interactive dashboard, a slider replaces the fixed value.
{% endtip %}

{% section "Auditing the chart", "audit-the-code-and-the-visualization" %}

Once you run the code, audit both the code and the graphic before you use or share the result. There are four areas to check.

- **Code-level data integrity.** What the code does to the data before it plots.
- **Graphic integrity and visual truth.** Whether the chart is drawn truthfully and matches what you asked for.
- **Semantic alignment and annotations.** Whether the title, subtitle, and labels match the data. The greatest risk in AI-generated graphics is text that contradicts or overstates the evidence.
- **Perceptual accessibility and usability.** Whether every viewer can read the chart. AI defaults often use red/green pairings that many people with color-vision differences can't distinguish.

{% sort "Which audit area does each question belong to?", "Data integrity", "Graphic integrity", "Semantic alignment", "Accessibility" %}
[1] How were missing values handled?
    Handling missing values is part of what the code does to the data.
[2] Was an axis truncated in a way that exaggerates a difference?
    A truncated axis changes what the graphic shows.
[3] Would the data justify the phrase "massive increase in wait times"?
    This asks whether the text overstates the evidence.
[4] Can the chart make its point without the viewer guessing units?
    Clear units make the chart usable.
[1] Did the filtering and aggregation work as intended?
    These are steps the code takes with the data before it plots.
[3] Are labels aligned with the correct bars?
    A label on the wrong bar no longer matches the data.
[2] Are the scales and reference lines accurate?
    Scales and reference lines are part of what the graphic shows.
[4] Are the palette and contrast clear?
    Viewers with color-vision differences need colors they can tell apart.
{% endsort %}

{% section "Choosing accessible colors", "accessible-colors" %}

{% callout %}
**Choosing accessible colors.** Avoid relying only on red/green distinctions. Use an accessible palette such as Viridis or ColorBrewer, or a neutral gray with a single accent color for the outlier. Pair color with a second cue, such as a direct label or a reference line. The clinic chart does this: gray bars, one accent bar, a labeled target line, and a value on every bar.
{% endcallout %}

{% section "What AI does and what you do", "where-ai-can-help" %}

{% sort "Which of these can AI help with, and which do you still need to do?", "AI can help", "You still need to do it" %}
[1] Generate Python plotting code
    AI wrote the code for the clinic chart.
[2] Verify the data and transformations
    That is the data integrity audit.
[1] Suggest labels, annotations, and accessible palettes
    You still check that they match the data and that the chart is accessible.
[2] Decide what the audience needs to see
    You decide this before you prompt.
[1] Revise a chart after you identify a problem
    Once you find the problem, a refined prompt gets AI to fix it.
[2] Take responsibility for what the chart communicates
    AI can speed up chart creation. The claims attached to the graphic are yours.
{% endsort %}

A chart is only one layer of communication. Next, you will use the same evidence to communicate with people who have different roles, needs, and levels of technical knowledge.
