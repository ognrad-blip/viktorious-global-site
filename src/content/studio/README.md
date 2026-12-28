# Viktorious Studio demos

Every file in this folder is one demo card on the Studio page of Viktorious AI. To publish a demo,
copy one of the files, rename it, and fill it in:

```yaml
---
order: 1                # lower numbers come first
url: https://...        # link to the demo; leave empty until it is public
status: live            # live = has a working link, soon = shown as "coming"
tags: [AI, Chat]        # short labels, at most three
draft: false            # true hides the card
choices:                # optional: several examples, listed with photos on the Studio page
  - { url: https://..., image: ../../assets/studio/file.jpg, en: "Plumber", no: "Rørlegger", sr: "Vodoinstalater" }
en: { title: "...", summary: "..." }
no: { title: "...", summary: "..." }
sr: { title: "...", summary: "..." }
---
```

Text in [square brackets] is a placeholder and is highlighted on the site.
The first three cards by `order` also show on that site's home page.
