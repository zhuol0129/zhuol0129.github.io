---
layout: page
title: Beyond
permalink: /beyond/
description: ""
nav: false
---

<link rel="stylesheet" href="{{ '/assets/css/beyond-type.css' | relative_url }}">

<style>
  body:has(.beyond-index) {
    --beyond-paper: #f0f2eb;
    --beyond-ink: #2e3e36;
    --beyond-muted: #737b70;
    --beyond-rule: #d3d9cd;
    --beyond-accent: #426453;
    --beyond-clay: #91674f;
    background-color: var(--beyond-paper);
  }

  html[data-theme="dark"] body:has(.beyond-index) {
    --beyond-paper: #222822;
    --beyond-ink: #e5e8dc;
    --beyond-muted: #a0aa98;
    --beyond-rule: #424b3d;
    --beyond-accent: #b5c8a7;
    --beyond-clay: #d5ae94;
  }

  body:has(.beyond-index) #navbar {
    background-color: var(--beyond-paper);
    border-bottom-color: var(--beyond-rule);
    box-shadow: none;
  }

  body:has(.beyond-index) footer.fixed-bottom {
    background-color: var(--beyond-paper);
  }

  body:has(.beyond-index) footer.fixed-bottom .container,
  body:has(.beyond-index) footer.fixed-bottom a {
    color: var(--beyond-muted);
  }

  body:has(.beyond-index) > .container[role="main"] {
    max-width: 712px;
    padding-top: clamp(36px, 6vh, 64px);
    padding-bottom: 80px;
  }

  .post:has(.beyond-index) .post-header { margin-bottom: 46px; }
  .post:has(.beyond-index) .post-title {
    margin: 0;
    font-size: clamp(40px, 4.5vw, 46px);
    color: var(--beyond-ink);
  }
  .post:has(.beyond-index) .post-description { display: none; }
  .beyond-index { display: grid; margin: 0 0 64px; }

  .beyond-entry {
    --entry-accent: var(--beyond-accent);
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    padding: 24px 3px 26px 0;
    color: var(--beyond-ink) !important;
    text-decoration: none !important;
    -webkit-tap-highlight-color: transparent;
  }
  .beyond-entry:last-child { --entry-accent: var(--beyond-clay); }
  .beyond-entry-name {
    font-family: "Beyond Serif", "Iowan Old Style", Georgia, serif;
    font-size: clamp(22px, 2.5vw, 26px);
    font-weight: 400;
    font-optical-sizing: auto;
    line-height: 1.35;
    letter-spacing: -0.012em;
    transition: color 220ms ease;
  }
  .beyond-entry-direction {
    font-family: system-ui, sans-serif;
    font-size: 15px;
    line-height: 1;
    color: var(--entry-accent);
    transition: color 220ms ease, transform 220ms ease;
  }
  .beyond-entry:is(:hover, :focus-visible) .beyond-entry-name {
    color: var(--entry-accent);
  }
  .beyond-entry:is(:hover, :focus-visible) .beyond-entry-direction {
    color: var(--entry-accent);
    transform: translateX(2px);
  }
  .beyond-entry:focus-visible {
    outline: 1px solid var(--entry-accent);
    outline-offset: 6px;
  }

  @media (max-width: 600px) {
    body:has(.beyond-index) > .container[role="main"] {
      padding-left: 28px;
      padding-right: 28px;
    }
    .post:has(.beyond-index) .post-header { margin-bottom: 38px; }
    .beyond-entry { padding-top: 22px; padding-bottom: 24px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .beyond-entry, .beyond-entry span { transition: none; }
    .beyond-entry:is(:hover, :focus-visible) span { transform: none; }
  }
</style>

<nav class="beyond-index" aria-label="Beyond">
  <a class="beyond-entry" href="{{ '/beyond/hiking/' | relative_url }}">
    <span class="beyond-entry-name">Hiking</span>
    <span class="beyond-entry-direction" aria-hidden="true">↗</span>
  </a>
  <a class="beyond-entry" href="{{ '/beyond/basketball/' | relative_url }}">
    <span class="beyond-entry-name">Basketball</span>
    <span class="beyond-entry-direction" aria-hidden="true">↗</span>
  </a>
</nav>
