import type { BlogPost } from './blogs';

// Long-form, answer-first guides. Each opens with a short direct answer so search
// engines and AI answer engines can quote it, then gives the full walkthrough.
// Commands and record values here were checked against vendor docs and RFCs;
// keep them exact when editing.

export const GUIDE_POSTS: BlogPost[] = [
  {
    slug: 'fix-dns-probe-finished-nxdomain',
    title: 'How to Fix DNS_PROBE_FINISHED_NXDOMAIN in Chrome',
    metaDescription:
      'DNS_PROBE_FINISHED_NXDOMAIN means the domain name did not resolve. Find out whether the problem is your device or the domain, and fix it on Windows, Mac, Android and your DNS settings.',
    excerpt:
      'What Chrome’s DNS_PROBE_FINISHED_NXDOMAIN error actually means, a quick test to see whether it is your device or the website, and the fixes for each case.',
    category: 'Troubleshooting',
    authorId: 'site-owner',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    readTimeMinutes: 7,
    shareImage: '/images/dns-resolution-diagram.jpg',
    shareImageAlt: 'A browser asking a resolver for a domain and receiving a does-not-exist answer',
    keywords: [
      'dns_probe_finished_nxdomain',
      'nxdomain error',
      'this site can’t be reached server ip address could not be found',
      'fix nxdomain chrome',
    ],
    suggestedDomain: 'www.dnslocator.online',
    suggestedRecordType: 'A',
    relatedRecordSlugs: ['a-record-lookup', 'ns-lookup', 'soa-lookup', 'cname-lookup'],
    sections: [
      {
        heading: 'What the error means',
        paragraphs: [
          'NXDOMAIN is the DNS response code for “non-existent domain”. Chrome shows DNS_PROBE_FINISHED_NXDOMAIN, usually under “This site can’t be reached” and “server IP address could not be found”, when the resolver your device uses replied that the name you typed does not exist.',
          'That reply can be correct (a typo, an expired domain, a subdomain nobody created) or it can come from something between you and the internet that is answering wrongly: a stale cache, a VPN, a filtering DNS service, or a broken resolver. The first job is to find out which.',
        ],
      },
      {
        heading: 'Test: is it you or the domain?',
        paragraphs: [
          'Look the domain up on DNS Locator. It asks resolvers in 18 locations for the domain’s A record at the same moment.',
        ],
        bullets: [
          'If resolvers around the world return an IP address, the domain is fine and the problem is on your side. Skip to the device fixes below.',
          'If every region returns no answer or NXDOMAIN, the domain itself is not resolving. Skip to the section for site owners.',
          'If some regions answer and others do not, a recent change is still propagating, or a nameserver is misconfigured. Check the NS and SOA records.',
        ],
        tip: 'Also try the site on your phone using mobile data, with Wi-Fi turned off. If it loads there, the problem is your network or computer, not the website.',
      },
      {
        heading: 'Fixes when the problem is on your device',
        paragraphs: [
          'Work through these in order and reload the page after each one; most people are done after the second or third step.',
        ],
        bullets: [
          'Check the spelling of the address, including the ending (.com, .co, .online). An NXDOMAIN for a typo is the correct answer.',
          'Clear Chrome’s DNS cache: open chrome://net-internals/#dns, click Clear host cache, then flush socket pools at chrome://net-internals/#sockets.',
          'Flush your computer’s DNS cache: ipconfig /flushdns on Windows (Command Prompt as administrator), or sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder on a Mac.',
          'Turn off any VPN, proxy or DNS-filtering app for a moment. Ad blockers that work at the DNS level, parental controls and some security suites answer NXDOMAIN on purpose for domains they block.',
          'Switch to a public resolver. On Windows, go to Settings > Network & internet > your connection > DNS server assignment > Edit, choose Manual, and enter 1.1.1.1 and 8.8.8.8. On a Mac, use System Settings > Network > your connection > Details > DNS.',
          'Check your hosts file for a line that mentions the domain: C:\\Windows\\System32\\drivers\\etc\\hosts on Windows, /etc/hosts on Mac and Linux.',
          'Restart the router. Many routers cache DNS answers, including bad ones.',
          'On Windows, if nothing else works, reset the network stack in an administrator Command Prompt with netsh winsock reset and netsh int ip reset, then restart.',
        ],
      },
      {
        heading: 'On Android and iPhone',
        paragraphs: [
          'Toggle airplane mode to drop the cached answers. If the error remains, check Private DNS on Android (Settings > Network & internet > Private DNS); a mistyped hostname there makes every lookup fail. On iPhone, look for an installed DNS or VPN profile under Settings > General > VPN & Device Management.',
        ],
      },
      {
        heading: 'If you own the domain',
        paragraphs: [
          'When DNS Locator shows NXDOMAIN from every region, resolvers are telling the truth: the name has no records they can find. The cause is almost always one of the following.',
        ],
        bullets: [
          'The domain registration has expired. Registries remove an expired domain’s nameservers, so every lookup fails. Check the expiry date at your registrar and renew.',
          'The nameservers at the registrar do not match the DNS provider where your records live. This happens after moving DNS to Cloudflare or a new host without updating the registrar. Compare the NS lookup result with the nameservers your DNS provider asks you to use.',
          'The record you need does not exist. The root domain may have an A record while www does not, or the other way round. Add the missing A or CNAME record.',
          'The subdomain was created very recently, and resolvers cached a “does not exist” answer from before. They keep it for the negative-caching time in your SOA record (its last field), often 5 minutes to an hour.',
          'DNSSEC is broken after a nameserver change. That usually shows as SERVFAIL rather than NXDOMAIN, but it is worth checking that the DS record at your registrar matches your current DNS provider.',
        ],
      },
      {
        heading: 'How to confirm it is fixed',
        paragraphs: [
          'Run the lookup again on DNS Locator after each change. Once every region returns your server’s IP address, any remaining NXDOMAIN on one computer is a local cache, and clearing Chrome’s host cache and the system cache will clear it. From a terminal, nslookup example.com 1.1.1.1 or dig example.com @8.8.8.8 shows what a public resolver returns, without your local cache in the way.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-flush-dns-cache',
    title: 'How to Flush DNS Cache on Windows, Mac, Linux, Chrome, Android and iPhone',
    metaDescription:
      'Exact commands to flush the DNS cache on Windows, macOS, Linux, Chrome, Firefox, Android and iPhone, plus how to tell whether the problem is your cache or the domain.',
    excerpt:
      'Still seeing an old website after a DNS change? The commands to clear the DNS cache on Windows, macOS, Linux, Chrome, Firefox and phones, and how to tell whether your cache is the problem at all.',
    category: 'Troubleshooting',
    authorId: 'site-owner',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    readTimeMinutes: 8,
    shareImage: '/images/blog-isp-cache-guide.jpg',
    shareImageAlt: 'Layers of DNS caching between a device, its router, the ISP resolver and the authoritative nameserver',
    keywords: [
      'flush dns cache',
      'clear dns cache',
      'ipconfig flushdns',
      'flush dns mac',
      'chrome net internals dns',
    ],
    suggestedDomain: 'www.dnslocator.online',
    suggestedRecordType: 'A',
    relatedRecordSlugs: ['a-record-lookup', 'aaaa-record-lookup', 'cname-lookup'],
    sections: [
      {
        heading: 'The command for each system',
        paragraphs: [
          'On Windows, open Command Prompt as administrator and run ipconfig /flushdns. On a Mac, open Terminal and run sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder. On Linux with systemd-resolved, run sudo resolvectl flush-caches. In Chrome, go to chrome://net-internals/#dns and click Clear host cache. On a phone, turning airplane mode on and off clears the cache.',
          'Flushing only clears the copy on your own device. If your router or your internet provider’s resolver still holds the old answer, you will keep seeing it until that record’s TTL runs out, so check the domain from outside your network before you start typing commands.',
        ],
      },
      {
        heading: 'First, check whether flushing will help',
        paragraphs: [
          'DNS answers are cached in several places: your browser, your operating system, your home router, and the recursive resolver run by your ISP or a public service such as 1.1.1.1 or 8.8.8.8. Each layer keeps an answer until the record’s TTL (time to live) expires.',
          'Before clearing anything, look the domain up on DNS Locator. If resolvers around the world already return the new IP address but your computer still opens the old site, the stale copy is local and flushing will fix it. If many regions still return the old IP, the change simply has not propagated yet, and flushing your device will not speed it up.',
        ],
        bullets: [
          'New value everywhere, old site on your device: flush your browser and OS cache.',
          'New value on public resolvers, old value from your ISP: wait for the TTL, or switch your device to a public resolver.',
          'Old value in most regions: the change has not propagated; check the record at your DNS host and its TTL.',
        ],
      },
      {
        heading: 'Windows 10 and Windows 11',
        paragraphs: [
          'Windows keeps a resolver cache in the DNS Client service. Clearing it takes one command.',
        ],
        bullets: [
          'Press the Windows key, type cmd, right-click Command Prompt and choose Run as administrator.',
          'Run: ipconfig /flushdns',
          'You should see “Successfully flushed the DNS Resolver Cache.”',
          'Optional: run ipconfig /displaydns before and after to see what was cached.',
          'In PowerShell, Clear-DnsClientCache does the same thing.',
        ],
      },
      {
        heading: 'macOS (Ventura, Sonoma, Sequoia and later)',
        paragraphs: [
          'macOS caches DNS in the mDNSResponder service. Run both parts of the command so the directory cache and mDNSResponder are reset together. Terminal will ask for your Mac password and will not print anything on success.',
        ],
        bullets: [
          'Open Terminal (Applications > Utilities > Terminal).',
          'Run: sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder',
          'Enter your password when prompted. No output means it worked.',
        ],
      },
      {
        heading: 'Linux',
        paragraphs: [
          'Most desktop Linux distributions (Ubuntu 18.04 and later, Fedora, Debian with systemd) use systemd-resolved as a local cache. Older setups may use nscd or dnsmasq instead, and some servers do not cache at all.',
        ],
        bullets: [
          'systemd-resolved: sudo resolvectl flush-caches (older versions: sudo systemd-resolve --flush-caches)',
          'Check it worked: resolvectl statistics shows “Current Cache Size: 0”.',
          'nscd: sudo systemctl restart nscd',
          'dnsmasq: sudo systemctl restart dnsmasq',
        ],
      },
      {
        heading: 'Google Chrome, Edge and other Chromium browsers',
        paragraphs: [
          'Chromium browsers keep their own host cache on top of the operating system’s. Clearing it is often the fix when one browser shows the old site and another shows the new one.',
        ],
        bullets: [
          'Chrome: open chrome://net-internals/#dns and click Clear host cache.',
          'Edge: open edge://net-internals/#dns and click Clear host cache.',
          'Then open chrome://net-internals/#sockets (or edge://…) and click Flush socket pools, so existing connections to the old server are closed.',
          'If you use “Secure DNS” in the browser settings, the browser queries its chosen DoH provider directly, which can explain why it differs from other apps.',
        ],
      },
      {
        heading: 'Firefox',
        paragraphs: [
          'Firefox has its own DNS cache too. Open about:networking#dns and click Clear DNS Cache. Firefox may also use DNS over HTTPS if it is turned on in Settings > Privacy & Security, in which case it ignores your system resolver.',
        ],
      },
      {
        heading: 'Android and iPhone',
        paragraphs: [
          'Phones do not offer a command for this, but they clear their DNS cache whenever the network connection resets.',
        ],
        bullets: [
          'Turn airplane mode on, wait about ten seconds, and turn it off again.',
          'Or switch between Wi-Fi and mobile data.',
          'In Chrome on Android, chrome://net-internals/#dns works the same as on desktop.',
          'Android “Private DNS” and iOS DNS profiles send queries to a specific resolver, so the answer you get may differ from your carrier’s.',
        ],
      },
      {
        heading: 'Your router and your ISP',
        paragraphs: [
          'Many home routers run a small DNS cache. Restarting the router clears it. Your ISP’s resolver is outside your control: it keeps the old answer until the TTL expires, and some ISPs keep answers a little longer than the TTL asks.',
          'To get around a slow ISP resolver, point your device or router at a public resolver such as Cloudflare (1.1.1.1), Google (8.8.8.8) or Quad9 (9.9.9.9), then flush your local cache once more.',
        ],
        tip: 'If you are changing DNS records yourself, lower the record’s TTL to 300 seconds a day before the change. Caches everywhere then expire within about five minutes of the switch.',
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'Is it safe to flush the DNS cache? Yes. It only deletes cached lookups; your device fetches fresh answers the next time it needs them. The first visit to each site may be a few milliseconds slower.',
          'How often should I flush DNS? Only when you are troubleshooting, such as after a website or email migration. There is no benefit to doing it routinely.',
          'Why does the old site still load after flushing? Either the change has not propagated to your resolver yet, your browser has its own cache or open connection, or the old server is still answering through a CDN. Check the domain from several regions to see which.',
        ],
      },
    ],
  },
  {
    slug: 'spf-record-syntax-explained',
    title: 'SPF Record Syntax Explained, With Examples for Google Workspace and Microsoft 365',
    metaDescription:
      'Learn how an SPF record works: v=spf1, include, ip4, a, mx, ~all vs -all, the 10-lookup limit, and ready-to-copy SPF examples for common email providers.',
    excerpt:
      'A plain-English walkthrough of every part of an SPF record, with working examples for common email providers and fixes for the errors that send mail to spam.',
    category: 'Email Authentication',
    authorId: 'site-owner',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    readTimeMinutes: 9,
    shareImage: '/images/blog-security-guide.jpg',
    shareImageAlt: 'Email authentication checks: SPF, DKIM and DMARC records protecting a domain',
    keywords: ['spf record', 'spf record syntax', 'spf example', 'v=spf1', 'spf include', 'spf too many dns lookups'],
    suggestedDomain: 'dnslocator.online',
    suggestedRecordType: 'TXT',
    relatedRecordSlugs: ['txt-spf-checker', 'mx-lookup'],
    sections: [
      {
        heading: 'What an SPF record looks like',
        paragraphs: [
          'An SPF record is a single TXT record on your domain that lists which servers may send email for it. It always starts with v=spf1, then lists allowed senders (for example include:_spf.google.com or ip4:203.0.113.10), and ends with an all rule such as ~all or -all that says what to do with everyone else.',
          'A typical record for a domain that sends through Google Workspace looks like this: v=spf1 include:_spf.google.com ~all',
        ],
      },
      {
        heading: 'How SPF works',
        paragraphs: [
          'When a mail server receives a message, it looks at the domain in the envelope sender (the Return-Path address, not necessarily the From address you see). It then looks up that domain’s SPF record and checks whether the IP address that delivered the message is on the list.',
          'The result is pass, fail, softfail, neutral, none, temperror or permerror. SPF on its own does not decide whether a message reaches the inbox; receivers combine it with DKIM, DMARC and reputation. But a missing or broken SPF record makes legitimate mail much more likely to land in spam.',
        ],
      },
      {
        heading: 'The parts of an SPF record',
        paragraphs: [
          'An SPF record is read left to right, and the first part that matches the sending IP decides the result. Each part is called a mechanism, and it can be preceded by a qualifier: + pass (the default), - fail, ~ softfail, or ? neutral.',
        ],
        bullets: [
          'v=spf1: the version tag. It must come first, exactly like this.',
          'include:example.com: also allow every sender listed in example.com’s SPF record. This is how you authorize email providers. Costs one DNS lookup, plus any lookups inside that record.',
          'ip4:203.0.113.10 or ip4:203.0.113.0/24: allow one IPv4 address or a range. No DNS lookup.',
          'ip6:2001:db8::/32: allow an IPv6 address or range. No DNS lookup.',
          'a: allow the IP addresses in the domain’s own A and AAAA records. Costs one lookup.',
          'mx: allow the servers in the domain’s MX records. Costs one lookup, plus one per MX host.',
          'redirect=example.com: use another domain’s SPF record in place of this one. Only used when nothing else matched.',
          '~all: everything else softfails (accepted but marked suspicious). -all: everything else fails. ?all: neutral, which gives no protection. Avoid +all, which allows anyone to send as you.',
        ],
      },
      {
        heading: 'Examples for common email setups',
        paragraphs: [
          'Use the include value your provider documents; the ones below are the providers’ published values at the time of writing. Combine several senders in one record by adding their mechanisms before the all rule.',
        ],
        bullets: [
          'Google Workspace only: v=spf1 include:_spf.google.com ~all',
          'Microsoft 365 only: v=spf1 include:spf.protection.outlook.com -all',
          'Google Workspace plus a newsletter tool: v=spf1 include:_spf.google.com include:servers.mcsv.net ~all (Mailchimp’s include, as an example)',
          'Your own mail server at one IP: v=spf1 ip4:203.0.113.10 -all',
          'A domain that never sends email: v=spf1 -all',
        ],
        tip: 'Publish the record as a TXT record on the root of the domain (often entered as @ in your DNS host). Do not create a record of the old “SPF” type; it was retired in RFC 7208.',
      },
      {
        heading: '~all or -all?',
        paragraphs: [
          'With ~all, mail from unlisted servers softfails: most receivers accept it but treat it as suspicious. With -all, it fails, and receivers that enforce SPF may reject it.',
          'Start with ~all while you confirm that every service that sends for your domain (your mailbox provider, website contact forms, invoicing tools, CRM) is listed. Once DMARC reports show only legitimate senders passing, you can tighten to -all. In practice, a DMARC policy controls enforcement more reliably than the all qualifier.',
        ],
      },
      {
        heading: 'Common SPF mistakes',
        paragraphs: [
          'When mail from a correctly set up provider still fails SPF, the record usually has one of these problems. The first two show up straight away in DNS Locator’s TXT & SPF checker.',
        ],
        bullets: [
          'Two SPF records on one domain. RFC 7208 allows only one record starting with v=spf1; two cause a permerror. Merge them into one.',
          'More than 10 DNS lookups. Every include, a, mx, ptr, exists and redirect counts, including those nested inside included records. Going over 10 causes a permerror. Remove services you no longer use, or replace includes with ip4/ip6 ranges where the provider allows it.',
          'Typos such as v=spf1 written as v=spf 1, or include:_spf.google.com missing its leading underscore.',
          'Listing the From domain’s web host instead of the service that actually sends the mail.',
          'Forgetting subdomains. SPF is checked for the exact domain in the envelope sender, so mail.example.com needs its own record if mail is sent from it.',
        ],
      },
      {
        heading: 'How to check your SPF record',
        paragraphs: [
          'Enter your domain in DNS Locator’s TXT & SPF checker. It shows the TXT records that resolvers around the world currently return, so you can confirm the new SPF value has propagated and that only one v=spf1 record exists. From a terminal you can run dig +short TXT example.com or, on Windows, nslookup -type=TXT example.com.',
          'To see the result a receiver actually got, open a message you sent in Gmail, choose Show original, and look for the SPF line in the Authentication-Results header.',
        ],
      },
      {
        heading: 'Where SPF stops and DMARC starts',
        paragraphs: [
          'SPF checks the envelope sender, which recipients never see, so on its own it does not stop someone from forging the From address in a message. DMARC closes that gap by requiring SPF or DKIM to pass for the same domain shown in From. Publish SPF and DKIM first, then add a DMARC record; since February 2024 Google and Yahoo require all three from anyone sending more than 5,000 messages a day to their users.',
          'After editing the record, expect the change to take as long as the old TXT record’s TTL, often between 5 minutes and an hour, before every receiver sees it.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-set-up-dmarc',
    title: 'How to Set Up DMARC Step by Step: From p=none to p=reject',
    metaDescription:
      'Set up DMARC safely: publish a p=none record, read the reports, fix SPF and DKIM alignment, then move to quarantine and reject. Includes example DMARC records.',
    excerpt:
      'A safe, staged way to publish DMARC on your domain, with example records for each stage and the alignment problems to fix before you enforce.',
    category: 'Email Authentication',
    authorId: 'site-owner',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    readTimeMinutes: 9,
    shareImage: '/images/blog-security-guide.jpg',
    shareImageAlt: 'DMARC policy stages from monitoring to quarantine to reject',
    keywords: ['dmarc', 'how to set up dmarc', 'dmarc record example', 'p=reject', 'dmarc alignment', '_dmarc txt record'],
    suggestedDomain: '_dmarc.dnslocator.online',
    suggestedRecordType: 'TXT',
    relatedRecordSlugs: ['txt-spf-checker', 'mx-lookup'],
    sections: [
      {
        heading: 'The record to publish first',
        paragraphs: [
          'Create a TXT record at _dmarc.yourdomain.com with the value v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com. That starts DMARC in monitoring mode and sends you daily reports. Once the reports show all your legitimate mail passing SPF or DKIM with alignment, change p=none to p=quarantine, and later to p=reject.',
        ],
      },
      {
        heading: 'What DMARC does',
        paragraphs: [
          'DMARC (Domain-based Message Authentication, Reporting and Conformance) connects SPF and DKIM to the From address people actually see. A message passes DMARC if it passes SPF or DKIM, and the domain that passed matches (“aligns with”) the From domain.',
          'Your DMARC policy tells receivers what to do with mail that fails: nothing (none), send it to spam (quarantine), or refuse it (reject). It also asks them to send you reports, so you can see every server sending mail as your domain.',
        ],
      },
      {
        heading: 'Before you start: SPF and DKIM',
        paragraphs: [
          'DMARC only works on top of SPF and DKIM. Make sure both are in place for every service that sends email for your domain.',
        ],
        bullets: [
          'SPF: one TXT record on the root domain listing your senders, for example v=spf1 include:_spf.google.com ~all.',
          'DKIM: turn on signing in each sending service (Google Workspace, Microsoft 365, your newsletter or CRM tool) and publish the TXT or CNAME record it gives you, usually at selector._domainkey.yourdomain.com.',
          'Check both with DNS Locator’s TXT lookup so you know they resolve worldwide before adding DMARC.',
        ],
      },
      {
        heading: 'Step 1: Publish a monitoring record (p=none)',
        paragraphs: [
          'Add a TXT record with the host _dmarc (your DNS host may show it as _dmarc.yourdomain.com) and this value, replacing the address with a mailbox you read or a DMARC report service:',
          'v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com',
          'p=none changes nothing about delivery. It only turns on aggregate (rua) reports, which receivers such as Google, Microsoft and Yahoo send roughly once a day as XML files.',
        ],
        tip: 'If the report address is on a different domain, that domain must publish an authorization record (yourdomain.com._report._dmarc.otherdomain.com). Hosted DMARC report services set this up for you.',
      },
      {
        heading: 'Step 2: Read the reports for two to four weeks',
        paragraphs: [
          'Each aggregate report lists the IP addresses that sent mail using your domain, how many messages they sent, and whether SPF and DKIM passed and aligned. The raw XML is hard to read, so most people use a free or paid DMARC report viewer.',
          'Sort the senders into three groups: your own services that pass, your own services that fail, and senders you do not recognize. Unrecognized senders failing DMARC are usually spoofing or forwarding, and those are exactly what enforcement will block.',
        ],
      },
      {
        heading: 'Step 3: Fix alignment for your legitimate senders',
        paragraphs: [
          'The most common reason real mail fails DMARC is alignment, not a missing record. For example, a newsletter tool may pass SPF using its own bounce domain, which does not match your From domain.',
        ],
        bullets: [
          'Turn on DKIM signing with your own domain in every sending tool. DKIM alignment is the most reliable way to pass DMARC, and it survives forwarding.',
          'Where a tool supports a custom return-path or bounce domain (for example bounce.yourdomain.com), set it up so SPF aligns too.',
          'Stop any old system that sends as your domain but cannot be authenticated, or move it to a subdomain with its own records.',
        ],
      },
      {
        heading: 'Step 4: Move to quarantine, then reject',
        paragraphs: [
          'When the reports show your legitimate mail passing, tighten the policy in stages. The pct tag lets you apply the policy to a share of failing mail first.',
        ],
        bullets: [
          'v=DMARC1; p=quarantine; pct=25; rua=mailto:dmarc@yourdomain.com',
          'v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com',
          'v=DMARC1; p=reject; rua=mailto:dmarc@yourdomain.com',
          'Wait a week or two at each stage and keep reading the reports before the next step.',
        ],
      },
      {
        heading: 'DMARC tags you might use',
        paragraphs: [
          'Only v and p are required. The rest are optional and have sensible defaults.',
        ],
        bullets: [
          'v=DMARC1: version; must be first.',
          'p=none | quarantine | reject: the policy for your domain.',
          'sp=: a separate policy for subdomains. If omitted, subdomains follow p.',
          'rua=mailto:…: where to send daily aggregate reports.',
          'pct=: the percentage of failing mail the policy applies to (default 100).',
          'adkim=r|s and aspf=r|s: relaxed (default) or strict alignment. Relaxed lets mail.yourdomain.com align with yourdomain.com.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'Will DMARC p=none affect my email delivery? No. It only requests reports. Google and Yahoo have required at least p=none from bulk senders since February 2024.',
          'Can I go straight to p=reject? You can, but any legitimate service you forgot to authenticate will have its mail rejected. Monitoring first avoids that.',
          'How do I check my DMARC record? Look up the TXT record for _dmarc.yourdomain.com in DNS Locator’s TXT & SPF checker. You should see exactly one record starting with v=DMARC1.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-dns-ttl',
    title: 'What Is DNS TTL, and What Should You Set It To?',
    metaDescription:
      'DNS TTL explained: what time to live means, how it controls propagation, recommended TTL values for A, MX, TXT and NS records, and how to lower TTL before a migration.',
    excerpt:
      'TTL sets how long resolvers cache your DNS records. How it works, sensible values for each record type, and when to lower it before a migration.',
    category: 'DNS Propagation',
    authorId: 'site-owner',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    readTimeMinutes: 7,
    shareImage: '/images/dns-resolution-diagram.jpg',
    shareImageAlt: 'How a recursive resolver caches a DNS answer until its TTL expires',
    keywords: ['dns ttl', 'what is ttl in dns', 'recommended ttl', 'lower ttl before migration', 'ttl 300 vs 3600'],
    suggestedDomain: 'www.dnslocator.online',
    suggestedRecordType: 'A',
    relatedRecordSlugs: ['a-record-lookup', 'mx-lookup', 'ns-lookup', 'soa-lookup'],
    sections: [
      {
        heading: 'What TTL means',
        paragraphs: [
          'TTL (time to live) is the number of seconds a resolver may cache a DNS record before asking for it again. A TTL of 3600 means one hour. For most records, 3600 seconds is a good default. Lower it to 300 seconds about a day before you plan to change a record, then raise it again once the change has settled.',
        ],
      },
      {
        heading: 'How TTL works',
        paragraphs: [
          'Every DNS record has a TTL set by whoever runs the domain’s authoritative nameservers. When a recursive resolver, such as your ISP’s or 8.8.8.8, looks up the record, it stores the answer and counts the TTL down. Until it reaches zero, the resolver answers from its cache without asking your nameservers again.',
          'Nothing pushes a DNS change out to the world. Each resolver keeps the old answer until its cached copy expires, which is why the old record’s TTL sets the worst-case wait after a change.',
        ],
        bullets: [
          'A TTL of 300 (5 minutes) means changes reach most users within about 5 minutes.',
          'A TTL of 86400 (24 hours) means some users may see the old value for up to a day.',
          'The TTL you see in a lookup counts down: if DNS Locator shows 1,800 for a record with a TTL of 3,600, that resolver cached it 30 minutes ago.',
        ],
      },
      {
        heading: 'Recommended TTL values',
        paragraphs: [
          'A short TTL means changes take effect quickly; a long one means fewer queries to your nameservers and slightly faster lookups for visitors. These values are common, safe starting points.',
        ],
        bullets: [
          'A, AAAA and CNAME for websites: 3600 (1 hour). Use 300 if you change them often or rely on DNS-based failover.',
          'MX: 3600 to 14400 (1 to 4 hours). Mail servers rarely change, and retries cover short outages.',
          'TXT for SPF, DKIM and DMARC: 3600. Lower temporarily while you are testing changes.',
          'Verification TXT records (Google, Microsoft and so on): 300 to 3600; they are only read once.',
          'NS at your DNS host: 86400 (1 day) is typical. The NS TTL at the TLD registry is set by the registry, not you.',
          'Cloudflare’s “Auto” TTL is 300 seconds for proxied records.',
        ],
      },
      {
        heading: 'The TTL routine for a migration',
        paragraphs: [
          'Lowering TTL only helps if you do it before the change, because resolvers keep honoring the old TTL they already cached.',
        ],
        bullets: [
          'At least one old-TTL period before the change (usually 24 to 48 hours), lower the record’s TTL to 300.',
          'Wait until the old TTL has fully expired. Resolvers that cached the record with the long TTL need that long to refresh.',
          'Make the change. Most resolvers pick it up within about 5 minutes.',
          'Check the new value from several regions with DNS Locator, and keep the old server running until all of them show it.',
          'Once everything has settled, raise the TTL back to 3600 or your normal value.',
        ],
        tip: 'Changing the TTL is itself a DNS change: resolvers only learn the new, shorter TTL after their copy with the old, longer TTL expires. That is why the first step has to happen a full day ahead.',
      },
      {
        heading: 'TTL and “not found” answers',
        paragraphs: [
          'Resolvers also cache negative answers, for example when you look up a subdomain before creating it. How long they keep that “does not exist” answer is set by the last field of your zone’s SOA record, often 300 to 3600 seconds. If a newly created subdomain still fails to resolve, a resolver may be holding an earlier negative answer; DNS Locator’s SOA lookup shows the value.',
        ],
      },
      {
        heading: 'Why some resolvers ignore your TTL',
        paragraphs: [
          'Public resolvers such as Cloudflare’s 1.1.1.1 and Google’s 8.8.8.8 generally respect the TTL closely. Some ISP resolvers and corporate DNS servers impose their own minimum cache times, or keep serving a stale answer if your nameservers are briefly unreachable. Browsers and operating systems also cache for short periods. These are the stragglers you see after the TTL should have expired.',
        ],
        tip: 'Very low TTLs (under 60 seconds) rarely help: some resolvers raise them to a minimum anyway, and they add latency because more lookups miss the cache.',
      },
    ],
  },
];
