---
layout: base.njk
isHome: true
title: AI in Data Science
kicker: Community college course · four modules
standfirst: >
  Preparing AI-enhanced data practitioners. Students learn to direct AI tools on real data
  work, and to tell whether the result is any good.
description: A four-module course introducing community college students to the role of the AI-enhanced data practitioner.
---

## Modules

<div class="cards">
{% for u in collections.all | units %}
<a class="lcard" href="{{ u.url | url }}">
  <p class="num">{{ u.data.module.kicker }}</p>
  <h3>{{ u.data.module.title }}</h3>
  <p>{{ u.data.module.blurb }}</p>
  <div class="meta"><span><b>{{ u.data.module.status }}</b></span></div>
</a>
{% endfor %}
</div>

## Instructor resources

<div class="cards">
<a class="lcard" href="{{ '/review/' | url }}">
  <p class="num">For course staff</p>
  <h3>Review mode</h3>
  <p>Leave comments and suggested edits directly on the course pages, then download your review and send it to the author.</p>
  <div class="meta"><span><b>Reviewers</b></span></div>
</a>
</div>

