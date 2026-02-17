# 📘 A.1 HTML Fundamentals -- Revision Notes

------------------------------------------------------------------------

## 1️⃣ HTML Document Structure

### ✅ \<!DOCTYPE html\>

**Purpose:** - Declares HTML5 document type - Enables Standards Mode
rendering - Prevents Quirks Mode - Ensures consistent cross-browser
behavior

Interview Line: DOCTYPE forces the browser to use HTML5 parsing rules
and render in standards-compliant mode.

------------------------------------------------------------------------

\### ✅
```{=html}
<html>
```
**Purpose:** - Root element of the document - Wraps entire HTML
structure - Contains head and body

Common Attributes:

  Attribute   Purpose
  ----------- -------------------------------------------------
  lang="en"   Defines document language (SEO + accessibility)
  dir="ltr"   Defines text direction

------------------------------------------------------------------------

\### ✅
```{=html}
<head>
```
**Purpose:** - Contains metadata (not displayed) - SEO-related
information - External resources

Common Elements: - meta - title (mandatory) - link (CSS) - script -
style

------------------------------------------------------------------------

\### ✅
```{=html}
<body>
```
**Purpose:** - Contains visible content - UI elements rendered in
browser

Examples: - Headings - Forms - Images - Tables - Lists

------------------------------------------------------------------------

## 2️⃣ Meta Tags

### ✅ charset

```{=html}
<meta charset="UTF-8">
```
-   Defines character encoding
-   UTF-8 supports multilingual characters
-   Prevents encoding issues

------------------------------------------------------------------------

### ✅ viewport

```{=html}
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
-   Controls layout on mobile devices
-   Enables responsive design
-   Matches width to device screen

------------------------------------------------------------------------

### ✅ description

-   Used by search engines
-   Appears in SERP snippet

------------------------------------------------------------------------

### ✅ keywords

-   Previously used for SEO
-   Not significant in modern search engines

------------------------------------------------------------------------

## 3️⃣ Semantic HTML5 Elements

  Tag       Purpose
  --------- ---------------------------
  header    Introductory content
  nav       Navigation links
  main      Primary content
  section   Thematic grouping
  article   Self-contained content
  aside     Sidebar/secondary content
  footer    Footer information

Improves SEO, Accessibility, and Code Readability.

------------------------------------------------------------------------

## 4️⃣ Forms

### ✅ form Tag

  Attribute      Purpose
  -------------- ------------------------
  action         URL where data is sent
  method         GET / POST
  autocomplete   Enables autofill
  novalidate     Disables validation

------------------------------------------------------------------------

### ✅ input Tag

Common Types: text, email, password, number, date, radio, checkbox,
file, submit

Common Attributes:

  Attribute               Purpose
  ----------------------- -----------------------------
  type                    Defines input behavior
  name                    Used for backend processing
  id                      Unique identifier
  placeholder             Hint text
  value                   Default value
  required                Mandatory field
  readonly                Cannot edit
  disabled                Fully disabled
  min / max               Range control
  minlength / maxlength   Character limit
  pattern                 Regex validation

------------------------------------------------------------------------

### ✅ label Tag

  Attribute   Purpose
  ----------- ----------------------------
  for         Connects label to input id

Improves accessibility and usability.

------------------------------------------------------------------------

## 5️⃣ Tables

  Tag     Purpose
  ------- ----------------
  table   Container
  thead   Header section
  tbody   Main content
  tfoot   Footer summary
  tr      Row
  th      Header cell
  td      Data cell

Common Attributes:

  Attribute   Purpose
  ----------- ------------------------
  colspan     Merge columns
  rowspan     Merge rows
  scope       Improves accessibility

------------------------------------------------------------------------

## 6️⃣ Lists

### ✅ ul

Unordered list (bullets)

### ✅ ol

  Attribute   Accepts
  ----------- -----------------
  type        1, A, a, I, i
  start       Starting number
  reversed    Reverse order

### ✅ li

List item

### ✅ dl, dt, dd

Description list structure

------------------------------------------------------------------------

## 7️⃣ Media Elements

### ✅ img

  Attribute   Purpose
  ----------- ----------------------------------
  src         Image source (required)
  alt         Alternative text (accessibility)
  width       Width
  height      Height
  loading     lazy / eager
  srcset      Responsive images

------------------------------------------------------------------------

### ✅ audio

  Attribute   Purpose
  ----------- -------------------
  src         Audio file
  controls    Displays controls
  autoplay    Auto play
  loop        Repeat
  muted       Mute by default
  preload     Loading behavior

------------------------------------------------------------------------

### ✅ video

  Attribute        Purpose
  ---------------- -----------------------
  src              Video file
  controls         Display controls
  autoplay         Auto play
  loop             Repeat
  muted            Required for autoplay
  width / height   Size
  poster           Thumbnail image

------------------------------------------------------------------------

## 8️⃣ Links (a Tag)

  Attribute   Purpose
  ----------- --------------------
  href        Destination URL
  target      \_self / \_blank
  rel         Security attribute
  download    Download file

Security Best Practice: target="\_blank" rel="noopener noreferrer"

------------------------------------------------------------------------

## 9️⃣ class vs id

  class               id
  ------------------- --------------------
  Reusable            Unique
  Multiple allowed    Only once
  Lower specificity   Higher specificity

------------------------------------------------------------------------

## 🔟 data-\* Attributes

Custom data storage attributes.

Example:

::: {data-id="101"}
:::

Access in JavaScript: element.dataset.id

Used for dynamic JS behavior and DOM manipulation.

------------------------------------------------------------------------

## 🎯 Quick Interview Answers

### 1️⃣ Purpose of DOCTYPE?

Declares HTML5 and forces standards-compliant rendering instead of
quirks mode.

### 2️⃣ What is Semantic HTML?

Using meaningful tags like header, nav, main, section, and article to
improve SEO and accessibility.

### 3️⃣ Block vs Inline?

Block elements take full width and start on new line. Inline elements
take required width and stay inline.

### 4️⃣ How to make forms accessible?

Use label with for attribute, proper input types, validation attributes,
semantic structure, and ARIA when needed.

### 5️⃣ What are data attributes?

Custom attributes (data-\*) used to store extra data for JavaScript
interaction.
