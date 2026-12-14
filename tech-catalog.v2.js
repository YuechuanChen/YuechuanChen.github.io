---
layout: null
---
const techNotes = [
{% for note in site.notes %}
  {% assign body = note.content | markdownify | strip_html %}
  {
    slug: {{ note.url | split: '/' | last | remove: '.json' | jsonify }},
    url: {{ note.url | relative_url | jsonify }},
    date: {{ note.date | date: '%Y-%m-%d' | jsonify }},
    field: {{ note.field | jsonify }},
    topic: {{ note.topic | jsonify }},
    type: {{ note.kind | jsonify }},
    cover: {{ note.cover | jsonify }},
    coverAlt: {{ note.cover_alt | jsonify }},
    source: [{{ note.source_zh | default: note.source | jsonify }}, {{ note.source | jsonify }}, {{ note.source_ja | default: note.source | jsonify }}],
    title: [{{ note.title_zh | default: note.title | jsonify }}, {{ note.title | jsonify }}, {{ note.title_ja | default: note.title | jsonify }}],
    body: [
      {{ note.body_zh | default: body | markdownify | strip_html | jsonify }},
      {{ body | jsonify }},
      {{ note.body_ja | default: body | markdownify | strip_html | jsonify }}
    ]
  }{% unless forloop.last %},{% endunless %}
{% endfor %}
]
