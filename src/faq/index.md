---
title: Frequently asked questions
eyebrow: Answers
lede: Straight answers on hosting, security, protocol boundaries, and upgrading to Sockethub 5.0.
current_page: faq
layout: doc.hbs
og_description: Answers to common questions about hosting Sockethub, credential security, Redis, server-side clients, Meta outbound limits, and upgrading to 5.0.
outro_text: Still have a question?
outro_secondary_href: https://github.com/sockethub/sockethub/issues
outro_secondary_label: Ask on GitHub
---

## What is Sockethub?

Sockethub is an open-source protocol gateway that lets web applications talk to
multiple services through an ActivityStreams 2.0 API. It runs as a server
between your app and those services.

## Which protocols and services does Sockethub support?

Sockethub supports IRC and XMPP chat, email over IMAP and SMTP, RSS and Atom
feeds, CalDAV calendars and tasks, CardDAV contacts, metadata extraction for
link previews, article extraction, image downloads, Web Push notifications,
and outgoing Messenger, Instagram, and WhatsApp messages. You can also
build custom platforms. See the [platforms guide](/platforms/) for details.

## How does Sockethub compare with using each protocol's client directly?

A direct client talks to one service using that protocol's own library and
connection requirements. Sockethub runs the protocol connections on a gateway
and gives your app a shared message format and API. This is useful for browser
apps and apps combining services, but adds a server and Redis to operate and
still requires credentials and protocol-specific configuration.

## Is Sockethub a hosted service or do I self-host it?

You self-host it. There is no public multi-tenant `sockethub.org` gateway for
production apps. Run your own instance alongside your application (or on a
personal server for your own apps) so you control network egress, allowed
origins, and enabled platforms.

## How are credentials stored and protected?

When a client connects, Sockethub generates an ephemeral per-session encryption
key. Credentials submitted for that session are encrypted with that key in
Redis; reconnects get a fresh key and Sockethub attempts to delete the old
credential records on disconnect. Separately, BullMQ job payloads are encrypted
with a server-instance key before enqueueing in Redis as temporary queue
storage; Sockethub does not maintain a user database, long-term secret vault,
or persistent message archive. [Scheduled Web Push](/get-started/#webpush)
uses a separate, persistent server secret to encrypt pending schedules in Redis.

## Why does Sockethub require Redis?

Redis backs BullMQ, which queues jobs between the Socket.IO gateway
and the isolated per-platform worker processes, and holds encrypted per-session
credentials for the lifetime of a connection. Keeping workers out-of-process
means a stalled IRC connection or malformed feed cannot crash the gateway or stall
other protocols.

## Can I use Sockethub from Node.js or server-side code, not just browsers?

Yes. `@sockethub/client` speaks standard Socket.IO and works in Node.js, Bun,
or browser runtimes. Browser apps are the primary motivator because browsers
cannot open raw TCP sockets or bypass CORS, but bots, scripts, and backend
services can use the same client and envelope format.

## Why are Messenger, Instagram, and WhatsApp outbound-only?

Meta delivers incoming messages by posting webhooks to a public HTTPS endpoint
verified for your Meta developer app, which is tightly coupled to your app's
own routing, verification tokens, and message store. Sockethub stays focused on
stateless outbound text replies over Meta's Graph / Cloud APIs and leaves
webhook hosting and OAuth token management in your app.

## How do I upgrade from Sockethub 4.x to 5.0?

Sockethub 5.0 is a major release: the old `context: "irc"` string field is
replaced by the canonical three-element JSON-LD `@context` array, `@sockethub/client`
uses `SockethubClient.connect(baseUrl)` with service discovery, and the runtime
moves to Node.js 20.19+ / Bun with BullMQ. Review the [beta release notes](/news/release-500-beta/),
[schemas &amp; error handling](/get-started/#schemas), and [Get started](/get-started/) guide before migrating.

## How do I self-host Sockethub?

Run Sockethub with Redis using npm, Docker Compose, or a source checkout.
The [get-started guide](/get-started/) covers the prerequisites, commands,
a client example, and [production deployment &amp; configuration](/get-started/#deployment).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Sockethub?",
      "acceptedAnswer": { "@type": "Answer", "text": "Sockethub is an open-source protocol gateway that lets web applications talk to multiple services through an ActivityStreams 2.0 API. It runs as a server between your app and those services." }
    },
    {
      "@type": "Question",
      "name": "Which protocols and services does Sockethub support?",
      "acceptedAnswer": { "@type": "Answer", "text": "Sockethub supports IRC and XMPP chat, email over IMAP and SMTP, RSS and Atom feeds, CalDAV calendars and tasks, CardDAV contacts, metadata extraction for link previews, article extraction, image downloads, Web Push notifications, and outgoing Messenger, Instagram, and WhatsApp messages. You can also build custom platforms." }
    },
    {
      "@type": "Question",
      "name": "How does Sockethub compare with using each protocol's client directly?",
      "acceptedAnswer": { "@type": "Answer", "text": "A direct client talks to one service using that protocol's own library and connection requirements. Sockethub runs the protocol connections on a gateway and gives your app a shared message format and API. This is useful for browser apps and apps combining services, but adds a server and Redis to operate and still requires credentials and protocol-specific configuration." }
    },
    {
      "@type": "Question",
      "name": "Is Sockethub a hosted service or do I self-host it?",
      "acceptedAnswer": { "@type": "Answer", "text": "You self-host it. There is no public multi-tenant sockethub.org gateway for production apps. Run your own instance alongside your application so you control network egress, allowed origins, and enabled platforms." }
    },
    {
      "@type": "Question",
      "name": "How are credentials stored and protected?",
      "acceptedAnswer": { "@type": "Answer", "text": "When a client connects, Sockethub generates an ephemeral per-session encryption key. Credentials submitted for that session are encrypted with that key in Redis; reconnects get a fresh key and Sockethub attempts to delete the old credential records on disconnect. Separately, BullMQ job payloads are encrypted with a server-instance key in Redis as temporary queue storage. Scheduled Web Push uses a separate, persistent server secret to encrypt pending schedules in Redis." }
    },
    {
      "@type": "Question",
      "name": "Why does Sockethub require Redis?",
      "acceptedAnswer": { "@type": "Answer", "text": "Redis backs BullMQ, which queues jobs between the Socket.IO gateway and the isolated per-platform worker processes, and holds encrypted per-session credentials for the lifetime of a connection." }
    },
    {
      "@type": "Question",
      "name": "Can I use Sockethub from Node.js or server-side code, not just browsers?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. @sockethub/client speaks standard Socket.IO and works in Node.js, Bun, or browser runtimes." }
    },
    {
      "@type": "Question",
      "name": "Why are Messenger, Instagram, and WhatsApp outbound-only?",
      "acceptedAnswer": { "@type": "Answer", "text": "Meta delivers incoming messages by posting webhooks to a public HTTPS endpoint verified for your Meta developer app. Sockethub focuses on stateless outbound text replies over Meta's APIs and leaves webhook hosting and OAuth token management in your app." }
    },
    {
      "@type": "Question",
      "name": "How do I upgrade from Sockethub 4.x to 5.0?",
      "acceptedAnswer": { "@type": "Answer", "text": "Sockethub 5.0 replaces the old context string with the canonical three-element JSON-LD @context array, uses SockethubClient.connect(baseUrl) with service discovery, and runs on Node.js 20.19+ or Bun with BullMQ." }
    },
    {
      "@type": "Question",
      "name": "How do I self-host Sockethub?",
      "acceptedAnswer": { "@type": "Answer", "text": "Run Sockethub with Redis using npm, Docker Compose, or a source checkout. The get-started guide covers the prerequisites, commands, and a client example." }
    }
  ]
}
</script>
