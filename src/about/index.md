---
title: About
current_page: about
news_count: 0
layout: about.hbs
og_image: /res/img/og/about.png
og_description: Open source, built in the open — maintained by Nick Jennings, funded in part by NLnet.
---

## What is Sockethub?

Sockethub is a **protocol gateway for the web**. It lets browser apps talk to
IRC, XMPP, email, feeds, calendars, contacts, and other services using one
message format:
[ActivityStreams 2.0](https://www.w3.org/TR/activitystreams-core/).

## ActivityStreams 2.0 In/Out

Sockethub uses the same JSON envelope for every platform. Your app sends one
shape, Sockethub translates it, and you receive the same shape back.

<img
  class="theme-only-light"
  alt="ActivityStreams 2.0 send/receive examples — canonical AS2.0 @context array envelope"
  src="/res/img/activitystreams-send-receive.svg"
/>
<img
  class="theme-only-dark"
  alt="ActivityStreams 2.0 send/receive examples — canonical AS2.0 @context array envelope"
  src="/res/img/activitystreams-send-receive.dark.svg"
/>

## What You Can Do

- Send and receive chat messages (IRC, XMPP)
- Receive and send email (IMAP, SMTP)
- Fetch and parse feeds (RSS, Atom)
- Generate link previews and metadata
- Manage calendar events and tasks (CalDAV)
- Search and manage contacts (CardDAV)
- Send messages as a Facebook Page, Instagram professional account, or WhatsApp Business number (Messenger, Instagram, WhatsApp)
- Add new protocols as custom platforms

## Architecture

Sockethub runs each protocol in its own process and moves messages through
Redis so browsers can talk to long-lived connections safely.

- Main server handles Socket.IO, validation, routing
- Platform processes run per protocol
- Redis job queue handles delivery
- Encrypted, per-session credential storage

## Supported Protocols

Currently implemented platforms include:

- **IRC** – Internet Relay Chat
- **XMPP** – Extensible Messaging and Presence Protocol
- **Email** – Filtered IMAP receiving and SMTP sending
- **RSS/Atom** – Feed processing and aggregation
- **Metadata** – Link preview generation and metadata extraction
- **CalDAV** – Calendar, event, and task synchronization
- **CardDAV** – Address-book and contact synchronization
- **Messenger** – Outgoing Facebook Page text messages
- **Instagram** – Outgoing Instagram professional-account text messages
- **WhatsApp** – Outgoing WhatsApp Business text messages

## Origins

Originally conceived as a sister project to [RemoteStorage](https://remotestorage.io/),
Sockethub supported the development of [Unhosted](http://unhosted.org/) and
[noBackend](http://nobackend.org/). It also fits cleanly into traditional stacks
by removing protocol-specific code at the application layer.
