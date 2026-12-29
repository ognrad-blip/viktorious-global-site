# Tally forms to create

Create all of them in Tally (free plan includes file upload). Paste each form ID into `src/data/site.ts` (`forms.sales`, `forms.buyerRfq`, `forms.manufacturer`, `forms.ai`, `forms.studio`, `forms.us`). Send notifications to the company email.

Ask only for what is needed to answer. Every form ends with one required checkbox that is **not** ticked in advance:
"I have read the [privacy notice] and want you to contact me about this request." (NO: "Jeg har lest [personvernerklæringen] og vil at dere kontakter meg om dette." SR: "[Obaveštenje o privatnosti] mi je poznato i želim da me kontaktirate u vezi sa ovim.")
It covers this request only, not newsletters or other marketing. A new field here must also be added to the list on the site and to the privacy notice.

The site loads a form only after the visitor presses "Open the form", because Tally may store cookies.

## 0. Sales or customer service enquiry (main form, shown first)
- Name (required), Company (required)
- Email (required), Phone (optional)
- What do you need help with? (Sales / Customer service / Both)
- What do you sell, and who are your customers? (long text)
- Channels (Phone / Email / Chat / Social media) and rough volumes
- When would you like to start? (optional)
- The checkbox above (required)

## 1. Buyer request for quote
- Name (required), Company (required), Country (Norway / Sweden / Denmark / Finland / Iceland / Other)
- Email (required), Phone (optional)
- What do you need? (long text: part or product, material, quantities, target delivery)
- File upload: drawings and specifications (multiple files)
- Do you need an NDA before sharing drawings? Yes / No
- Second checkbox (required, not ticked in advance): "My request may be shared with suitable factories so they can quote."
- The checkbox above (required)

## 2. Manufacturer enquiry (EN now, SR in Phase 2)
- Name (required), Company (required)
- Email (required), Phone (optional)
- Products you make (long text)
- Certificates (e.g. ISO 9001, food-contact) (long text or multi-select + other)
- Which market are you interested in? (Norway / Sweden / Denmark / Finland / Not sure)
- The checkbox above (required)

## 3. Viktorious AI enquiry (Serbian, for the AI site)
Paste the ID into `forms.ai`.
- Name (required), Company (required)
- Email (required), Phone (optional)
- What the company does
- What takes up your time, or what do you want to build? (long text)
- Software and systems you already use (optional)
- When would you like to start? (optional)
- The checkbox above (required)

## 4. Viktorious Studio enquiry (Serbian, for the Studio site)
Paste the ID into `forms.studio`.
- Name (required), Company (required)
- Email (required), Phone (optional)
- What the company does
- The demo you liked
- What should be different in your version? (long text)
- The website or software you already use (optional)
- When would you like to start? (optional)
- The checkbox above (required)

## US site (Viktorious Sales): sales inquiry (`forms.us`, English)
- Name (required), Company (required)
- Email (required), Phone (optional)
- What do you sell, and who are your customers? (long text)
- Where do you want us to hand over? (Booked meetings / Sell together / Full sales cycle / Not sure)
- When would you like to start? (optional)
- The checkbox above (required)
