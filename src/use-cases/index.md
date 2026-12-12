---
title: What can you build with Sockethub?
eyebrow: Practical guides
lede: Choose a task to see where Sockethub fits, what the first request looks like, and which parts of the application you still own.
current_page: use-cases
layout: doc.hbs
wide: true
og_description: Practical guides for adding IRC and XMPP chat, RSS/Atom feed readers, link previews, and ICS calendars to web apps with Sockethub.
outro_text: Need another protocol?
outro_secondary_href: /platforms/
outro_secondary_label: All platforms
---

<div class="use-case-cards">
  <a class="use-case-card" href="/use-cases/web-chat/">
    <div class="use-case-card__top">
      <span class="use-case-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 6h16v10h-6l-4 4v-4H4V6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="use-case-card__chip">IRC · XMPP</span>
    </div>
    <h2 class="use-case-card__title">Add IRC and XMPP chat to your web app</h2>
    <p class="use-case-card__desc">Let people join an existing IRC channel or message their XMPP contacts from a web interface you control. Useful for a community chat page or a custom messaging client.</p>
  </a>

  <a class="use-case-card" href="/use-cases/rss-reader/">
    <div class="use-case-card__top">
      <span class="use-case-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="5.5" cy="18.5" r="1.5" fill="currentColor"/>
        </svg>
      </span>
      <span class="use-case-card__chip">RSS / Atom</span>
    </div>
    <h2 class="use-case-card__title">Build a web-based RSS reader</h2>
    <p class="use-case-card__desc">Fetch RSS and Atom feeds that block cross-origin browser requests, then use the parsed entries in a reader or a project news dashboard.</p>
  </a>

  <a class="use-case-card" href="/use-cases/link-previews/">
    <div class="use-case-card__top">
      <span class="use-case-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M10 14l-2 2a3 3 0 0 1-4.2-4.2l3-3a3 3 0 0 1 4.2 0M14 10l2-2a3 3 0 0 1 4.2 4.2l-3 3a3 3 0 0 1-4.2 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="use-case-card__chip">Metadata</span>
    </div>
    <h2 class="use-case-card__title">Show link previews in your chat or bookmark app</h2>
    <p class="use-case-card__desc">Turn shared URLs into cards with a title, description, and image. Use the metadata in a conversation, a reading list, or a saved-links collection.</p>
  </a>

  <a class="use-case-card" href="/use-cases/ics-calendar/">
    <div class="use-case-card__top">
      <span class="use-case-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" stroke-width="1.8"/>
          <path d="M4 10h16M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="use-case-card__chip">CalDAV · ICS</span>
    </div>
    <h2 class="use-case-card__title">Show upcoming events from an ICS calendar</h2>
    <p class="use-case-card__desc">Read a published calendar link and use its events on a community website or personal dashboard. Your app controls the display and refresh schedule.</p>
  </a>
</div>
