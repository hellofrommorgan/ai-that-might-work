---
name: AI that might work
description: An evidence-backed atlas of agent systems
colors:
  ground: "#edf3f5"
  surface: "#ffffff"
  ink: "#142d47"
  muted: "#4d6376"
  line: "#c7d5dd"
  soft: "#e2ebef"
  rail: "#102b43"
  rail-text: "#eaf2f6"
  rail-muted: "#b7c9d6"
  focus: "#0068a0"
  agent: "#006a83"
  factory: "#96502b"
  mcp: "#6c50a0"
  durable: "#296e50"
  observe: "#9a3f61"
  eval: "#48638e"
typography:
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "30px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  control: "4px"
  badge: "3px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 10px"
  badge:
    textColor: "{colors.muted}"
    rounded: "{rounded.badge}"
    padding: "3px 7px"
  navigation:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.rail-text}"
    rounded: "{rounded.control}"
    padding: "10px 8px"
---

# Design system: AI that might work

## Overview

The transit service atlas is the visual system. A cool pale working ground sits between a midnight navigation rail and a white evidence inspector. Route colors identify topics. Station shapes distinguish design and concept pages from historical archive records.

This is a reading tool used by engineers comparing research at a desk under ordinary room light. Dense navigation stays compact; prose gets more space. The system uses installed UI fonts and no external font requests. The relationship map comes from the actual graph, not an illustrative network.

Key characteristics:
- Topic routes with station symbols and persistent selection.
- Flat panels, clear borders, and explicit evidence states.
- Sources and typed relationships beside the reading text.

## Colors

Midnight ink carries headings and body text. Muted slate carries supporting text. The rail has its own pale foreground and secondary text. All six route colors have at least 5.3:1 contrast against the pale ground at full opacity.

The agent, factory, MCP, durable, observe, and eval colors identify their respective topic routes. They do not indicate confidence. Status badges and dashed station outlines communicate gaps and upcoming records independently of color. Focus blue marks links, keyboard focus, and active relationship evidence.

The evidence rule. A route color never creates a relationship. Map lines must come from a recorded edge; relation types remain readable in the inspector.

## Typography

The installed system sans stack is a workhorse reading face, not a display treatment. Brand text is compact at 21px. Panel headings are 30px. Inspector titles are 24px. Reader titles use a fluid 28px to 39px size. Reader paragraphs are 16px with 1.8 line height and a 70ch maximum measure. Compact UI text uses 12px to 14px. Monospace is limited to code, keyboard hints, and technical error text.

Reader text becomes 15px on mobile. A balanced heading may wrap; it must not truncate the full page title. Map labels are abbreviated visually, with complete accessible names and full text in the inspector and station list.

## Layout

At standard desktop widths the working grid is a 244px navigation rail, a fluid central panel, and a 304px inspector. The central panel has 28px vertical and 30px horizontal padding. Above 1600px the side panels expand to 264px and 344px. A wider central column remains fluid.

Between 761px and 1180px, navigation stays at the left and the inspector moves below the central panel. At 760px and below, the page becomes a single ordered column. Navigation and search appear first, followed by the selected main view and the inspector. Route navigation becomes two columns. A map can scroll horizontally inside its own frame; a station list offers the same selection without spatial navigation. The archive uses a compact chronology table rather than cards.

## Elevation & Depth

Panels are flat. Ground, white surface, midnight rail, and one-pixel borders define depth. Only the active segmented control has a small diffuse shadow of `0 2px 5px #00000012`. Focus rings use a three-pixel outline with a three-pixel offset. The search field has a pale blue focus outline on the dark rail.

Selection changes route emphasis rather than moving content through decorative entrance effects. Edge opacity transitions over 320ms with `cubic-bezier(0.16, 1, 0.3, 1)`. Stroke width changes immediately. Reduced-motion mode removes the edge transition and spinner rotation and uses immediate scrolling. Content is visible by default.

## Shapes

Inputs and buttons use small four-pixel corners; badges use three-pixel corners. The map frame and panel dividers are square. Design and concept stations are circles. Archive stations are compact squares. Dashed outlines mark unavailable evidence or upcoming records. The authored icon family uses unfilled SVG paths with a consistent stroke, not character glyphs.

## Components

### Navigation

The persistent rail contains search, views, topic routes, and expandable coverage. Selected links use a lighter midnight fill. Route colors appear inside small station markers against pale interiors. Every route retains a text label.

### Search and filters

Search is a pale field inside the rail with an SVG search icon and a slash keyboard hint. Filters use native select controls with explicit labels. Search terms are escaped before they reach rendered markup. Empty results name the absence and offer a filter reset.

### Reading action

The primary action is a dark, compact link with pale text and an authored arrow icon. Secondary buttons have a white ground and one-pixel border. Hover changes fill; visible focus remains independent of hover.

### Evidence badges

Badges are small bordered labels, not colored chips that imply certainty. Evidence gaps use a dashed border and a pale warning ground. Upcoming records retain their literal status. Confidence is always written out.

### Relationship map and inspector

The map arranges design guides, concepts and systems, and archive records into three station columns. Real edges connect actual endpoints. Selected-station edges are emphasized; unrelated edges recede. Clicking a line or a relationship button opens the typed edge and its evidence. The inspector provides the complete title, summary, captured and original sources, backlinks, and date metadata.

### Reader

A reading page has a full title, status and confidence, summary, compiled prose, and captured sources. Code blocks use a midnight background. Tables scroll within their reading area. Backlinks remain in the inspector. Hash routes preserve page links and browser navigation.

## Do's and Don'ts

- Do use the existing route names, colors, and station shapes consistently.
- Do expose original URLs and captured source files as separate links.
- Do write evidence status and confidence in text.
- Do keep keyboard focus visible and provide a non-graph station list.
- Don't add decorative graph links, fabricated coverage, or invented episode claims.
- Don't turn archive chronology or design navigation into a uniform card grid.
- Don't use the route palette to imply evidence quality.
- Don't add external fonts or runtime dependencies to the shipped static site.
