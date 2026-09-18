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
    --beyond-paper: #fcfcfb;
    --beyond-ink: #303433;
    --beyond-muted: #707269;
    --beyond-rule: #dfdfd8;
    --beyond-accent: #63694e;
    background-color: var(--beyond-paper);
  }

  html[data-theme="dark"] body:has(.beyond-index) {
    --beyond-paper: #20211f;
    --beyond-ink: #e4e3db;
    --beyond-muted: #96978e;
    --beyond-rule: #3e4038;
    --beyond-accent: #b8c39b;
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
    padding-top: clamp(24px, 4vh, 44px);
    padding-bottom: 80px;
  }

  .post:has(.beyond-index) .post-header { margin-bottom: 40px; }
  .post:has(.beyond-index) .post-title {
    margin: 0;
    color: var(--beyond-ink);
  }
  .post:has(.beyond-index) .post-description { display: none; }
  .beyond-index { display: grid; margin: 0 0 64px; }

  .beyond-entry {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    padding: 22px 3px 24px 0;
    border-bottom: 1px solid var(--beyond-rule);
    color: var(--beyond-ink) !important;
    text-decoration: none !important;
    -webkit-tap-highlight-color: transparent;
    transition: border-color 220ms ease;
  }
  .beyond-entry:first-child { border-top: 1px solid var(--beyond-rule); }
  .beyond-entry-name {
    font-family: "Beyond Serif", "Iowan Old Style", Georgia, serif;
    font-size: clamp(27px, 3.3vw, 32px);
    font-weight: 400;
    font-optical-sizing: auto;
    line-height: 1.35;
    letter-spacing: -0.012em;
    transition: color 220ms ease;
  }
  .beyond-entry-direction {
    font-family: system-ui, sans-serif;
    font-size: 16px;
    line-height: 1;
    color: var(--beyond-muted);
    transition: color 220ms ease, transform 220ms ease;
  }
  .beyond-entry:is(:hover, :focus-visible) { border-bottom-color: var(--beyond-accent); }
  .beyond-entry:is(:hover, :focus-visible) .beyond-entry-name {
    color: var(--beyond-accent);
  }
  .beyond-entry:is(:hover, :focus-visible) .beyond-entry-direction {
    color: var(--beyond-accent);
    transform: translateX(2px);
  }
  .beyond-entry:focus-visible {
    outline: 1px solid var(--beyond-accent);
    outline-offset: 6px;
  }

  @media (max-width: 600px) {
    body:has(.beyond-index) > .container[role="main"] {
      padding-left: 28px;
      padding-right: 28px;
    }
    .post:has(.beyond-index) .post-header { margin-bottom: 34px; }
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
