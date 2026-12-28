# Tally forms to create

Create all of them in Tally (free plan includes file upload). Paste each form ID into `src/data/site.ts` (`forms.sales`, `forms.buyerRfq`, `forms.manufacturer`, `forms.ai`, `forms.studio`, `forms.us`). Send notifications to the company email.

## 0. Sales or customer service enquiry (main form, shown first)
- Name (required), Company (required), Role
- Email (required), Phone
- What do you need help with? (Sales / Customer service / Both)
- What do you sell, and who are your customers? (long text)
- Channels (Phone / Email / Chat / Social media) and rough volumes
- When would you like to start?
- Checkbox (required): privacy notice acknowledgement

## 1. Buyer request for quote
- Name (required), Company (required), Role, Country (Norway / Sweden / Denmark / Finland / Iceland / Other)
- Email (required), Phone
- What do you need? (long text: part or product, material, quantities, target delivery)
- File upload: drawings and specifications (multiple files)
- Do you need an NDA before sharing drawings? Yes / No
- Checkbox (required): "I agree that my request may be shared with suitable factories so they can quote. See the privacy notice."

## 2. Manufacturer enquiry (EN now, SR in Phase 2)
- Name (required), Company (required), PIB (required), Role
- Email (required), Phone
- Products you make (long text)
- Certificates (e.g. ISO 9001, food-contact) (long text or multi-select + other)
- Which market are you interested in? (Norway / Sweden / Denmark / Finland / Not sure)
- Checkbox (required): privacy notice acknowledgement

## 3. Viktorious AI enquiry (Serbian, for the AI site)
Paste the ID into `forms.ai`.
- Name (required), Company (required), Role
- Email (required), Phone
- What the company does and how many people it has
- What takes up your time, or what do you want to build? (long text)
- Software and systems you already use
- When would you like to start?
- Checkbox (required): privacy notice acknowledgement

## 4. Viktorious Studio enquiry (Serbian, for the Studio site)
Paste the ID into `forms.studio`.
- Name (required), Company (required)
- Email (required), Phone
- What the company does
- The demo you liked
- What should be different in your version? (long text)
- The website or software you already use
- When would you like to start?
- Checkbox (required): privacy notice acknowledgement

## US site (Viktorious Sales): sales inquiry (`forms.us`, English)
- Name (required), Company (required), Role
- Email (required), Phone
- What do you sell, and who are your customers? (long text)
- Where do you want us to hand over? (Booked meetings / Sell together / Full sales cycle / Not sure)
- Which CRM do you use, if any?
- When would you like to start?
- Checkbox (required): privacy notice acknowledgement
