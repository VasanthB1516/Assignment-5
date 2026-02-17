# 📘 A.2 CSS FUNDAMENTALS -- COMPLETE REVISION NOTES

------------------------------------------------------------------------

# 1️⃣ CSS Selectors

## 🔹 Element Selector

Targets all elements of that type.

Specificity: 1

------------------------------------------------------------------------

## 🔹 Class Selector (.class)

Reusable selector.

Specificity: 10

------------------------------------------------------------------------

## 🔹 ID Selector (#id)

Unique per page.

Specificity: 100

------------------------------------------------------------------------

## 🔹 Attribute Selectors

  Pattern          Meaning
  ---------------- --------------------
  \[attr\]         Has attribute
  \[attr=value\]   Exact match
  \[attr\^=val\]   Starts with
  \[attr\$=val\]   Ends with
  \[attr\*=val\]   Contains substring

Specificity: 10

------------------------------------------------------------------------

## 🔹 Pseudo-Classes

:hover, :focus, :active, :nth-child(n), :first-child, :last-child,
:not()

Used for element state styling.

Specificity: 10

------------------------------------------------------------------------

## 🔹 Pseudo-Elements

::before, ::after, ::first-letter, ::first-line

Specificity: 1

------------------------------------------------------------------------

# 2️⃣ Specificity & Cascade

## Specificity Calculation

  Selector                           Value
  ---------------------------------- -------
  Inline                             1000
  ID                                 100
  Class / Attribute / Pseudo-class   10
  Element / Pseudo-element           1

### Cascade Resolution Order

1.  !important
2.  Inline style
3.  Higher specificity
4.  Source order (last wins)
5.  Inheritance
6.  Browser default

Keywords: Cascade Algorithm, Selector Weight, Conflict Resolution,
Source Order

------------------------------------------------------------------------

# 3️⃣ CSS Box Model

Every element consists of:

-   Content
-   Padding
-   Border
-   Margin

Total width calculation (default content-box):

width = content + padding + border

## box-sizing

  Value         Meaning
  ------------- ------------------------------------
  content-box   Default
  border-box    Includes padding & border in width

------------------------------------------------------------------------

# 4️⃣ Margin vs Padding

  Margin                             Padding
  ---------------------------------- --------------------------
  Space outside element              Space inside element
  Transparent area                   Background applies
  Affects spacing between elements   Affects internal spacing

------------------------------------------------------------------------

# 5️⃣ Display Property

## Common Values

  Value          Description
  -------------- ---------------------------------
  block          Full width, new line
  inline         Content width only
  inline-block   Inline but accepts width/height
  none           Removed from layout
  flex           Flex container
  grid           Grid container
  table          Behaves like table
  contents       Removes box but keeps children

------------------------------------------------------------------------

# 6️⃣ Visibility vs Display

  display: none         visibility: hidden
  --------------------- ------------------------
  Removed from layout   Takes space but hidden
  No layout space       Layout space preserved

------------------------------------------------------------------------

# 7️⃣ Position Property

  Value      Meaning
  ---------- ----------------------------------------------------
  static     Default flow
  relative   Positioned relative to itself
  absolute   Positioned relative to nearest positioned ancestor
  fixed      Relative to viewport
  sticky     Scroll-based hybrid

Related: top, right, bottom, left, z-index

------------------------------------------------------------------------

# 8️⃣ Flexbox Basics

## Flex Container

display: flex

### Parent Properties

-   flex-direction (row, column)
-   justify-content (flex-start, center, space-between, space-around,
    space-evenly)
-   align-items (stretch, center, flex-start, flex-end)
-   flex-wrap (wrap, nowrap)
-   gap

### Child Properties

-   flex-grow
-   flex-shrink
-   flex-basis
-   align-self
-   order

Concept: Main Axis & Cross Axis

------------------------------------------------------------------------

# 9️⃣ Grid Basics

display: grid

## Parent Properties

-   grid-template-columns
-   grid-template-rows
-   gap
-   grid-template-areas

## Child Properties

-   grid-column
-   grid-row
-   grid-area

Concept: Two-dimensional layout system

------------------------------------------------------------------------

# 🔟 Units

  Unit   Relative To
  ------ ------------------
  px     Fixed pixel
  \%     Parent
  em     Parent font-size
  rem    Root font-size
  vw     Viewport width
  vh     Viewport height

------------------------------------------------------------------------

# 1️⃣1️⃣ Responsive Design

## Media Query Syntax

@media (max-width: 768px) { }

Concepts: - Breakpoints - Mobile-first approach - Fluid layout -
Relative units

------------------------------------------------------------------------

# 🔥 Quick Revision Answers (Interview Ready)

## 1️⃣ Explain CSS Box Model

CSS Box Model defines element layout as content, padding, border, and
margin. It controls spacing and total element dimensions. box-sizing
affects how width is calculated.

Keywords: Layout Rendering, content-box, border-box

------------------------------------------------------------------------

## 2️⃣ What is CSS Specificity?

CSS Specificity is a weight-based algorithm used by browsers to resolve
style conflicts. It assigns numeric weight: inline (1000), id (100),
class (10), element (1). Highest weight wins.

Keywords: Cascade Algorithm, Selector Weight Calculation

------------------------------------------------------------------------

## 3️⃣ Difference Between Margin and Padding

Margin creates external spacing and does not inherit background. Padding
creates internal spacing and background applies inside padding area.

------------------------------------------------------------------------

## 4️⃣ position: relative vs absolute

relative → element moves relative to itself without leaving normal
flow.\
absolute → removed from normal flow and positioned relative to nearest
positioned ancestor.

Keywords: Document Flow, Containing Block

------------------------------------------------------------------------

## 5️⃣ display: none vs visibility: hidden

display: none removes element from layout.\
visibility: hidden keeps layout space but hides element visually.

------------------------------------------------------------------------

## 6️⃣ How to Center Elements

### Horizontally:

margin: 0 auto (block elements)

### Using Flexbox:

display: flex; justify-content: center; align-items: center;

### Using Grid:

display: grid; place-items: center;

Keywords: Alignment, Flexbox Centering, Grid Centering
