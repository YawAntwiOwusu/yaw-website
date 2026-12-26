---
name: no-em-dashes
description: Never include em dashes in site copy, UI, metadata, emails, or generated text. Use when writing, editing, or reviewing any content for this website.
---

# No em dashes

Never include em dashes anywhere on this site.

## Rule

Do not write the em dash character (Unicode U+2014), `&mdash;`, `&#8212;`, or `&#x2014;` in:

- Page copy, headings, and UI labels
- Metadata, Open Graph tags, and JSON-LD
- Notes, First Domain pages, emails, and admin UI
- `llms.txt`, `llms-full.txt`, and other generated text files
- Comments that ship with the project

## Replacements

Use ordinary punctuation instead:

- Comma, period, colon, or parentheses for a break in a sentence
- A hyphen or colon in titles and labels
- A hyphen for empty table values
- A hyphen before a signature or attribution

## Check

After any copy or UI change, search the edited files for the em dash character and HTML entities. Remove every match before finishing.
