---
title: About Sockethub
eyebrow: The project
lede: An open-source protocol gateway built in the open since 2012, maintained by Nick Jennings and funded in part by NLnet.
current_page: about
news_count: 0
layout: doc.hbs
og_image: /res/img/og/about.png
og_description: Open source, built in the open — maintained by Nick Jennings, funded in part by NLnet.
outro_text: Want to see how the gateway works under the hood?
outro_secondary_href: /how-it-works/
outro_secondary_label: How it works
---

## Origins

Sockethub started in 2012 alongside [remoteStorage](https://remotestorage.io/) as part of the [Unhosted](https://unhosted.org/) and [noBackend](https://nobackend.org/) movements. The goal was straightforward: give browser applications a clean way to talk to open messaging and data protocols without forcing every app author to build and maintain a custom backend per protocol.

Today Sockethub works just as well in traditional web stacks as it does in local-first apps. For technical details on the architecture and supported networks, see [How it works](/how-it-works/), [Supported platforms](/platforms/), and the [FAQ](/faq/).

## Maintainer & funding

Sockethub is developed and maintained by [Nick Jennings](https://silverbucket.net).

Major work on Sockethub 5.0 — including the ActivityStreams 2.0 context/schema overhaul, worker isolation, and new platforms such as Email, CalDAV, CardDAV, and Metadata — has been funded in part through grants from the [NLnet Foundation](https://nlnet.nl/).

## License

Sockethub is free and open-source software released under the [GNU Lesser General Public License 3.0 (LGPL-3.0)](https://github.com/sockethub/sockethub/blob/master/LICENSE). You can self-host it, embed the client in commercial or open-source applications, and write custom platforms under your own license.

## Community & support

- **Source & issue tracker:** [github.com/sockethub/sockethub](https://github.com/sockethub/sockethub)
- **Bug reports & feature requests:** [GitHub Issues](https://github.com/sockethub/sockethub/issues)
- **IRC channel:** `#sockethub` on `irc.libera.chat`
- **Release updates:** [Project news](/news/) and the [RSS feed](/feed.xml)

## Security

Sockethub encrypts session credentials with an ephemeral per-session key and encrypts queued BullMQ job payloads in Redis with a separate server-instance key. Redis holds those jobs only as temporary queue storage — Sockethub does not maintain a persistent message archive or mailbox database (see [Session isolation](/how-it-works/#isolation)).

If you find a security vulnerability, please email [nick@silverbucket.net](mailto:nick@silverbucket.net) directly rather than opening a public issue.

<div class="sister-logos" aria-label="Related open-web projects">
  <a href="https://unhosted.org" target="_blank" rel="noopener">
    <img src="/res/img/unhosted_logo.png" alt="Unhosted">
  </a>
  <a href="https://remotestorage.io" target="_blank" rel="noopener">
    <img src="/res/img/remotestorage_text_logo.png" alt="remoteStorage">
  </a>
  <a href="https://nobackend.org" target="_blank" rel="noopener">
    <img src="/res/img/nobackend_logo.png" alt="noBackend">
  </a>
</div>
