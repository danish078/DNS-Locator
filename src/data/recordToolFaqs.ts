// Answer-first FAQs for each record lookup page. Shown on the page and emitted as
// FAQPage JSON-LD, so search engines and AI answer engines can quote a direct answer.
// Keep every answer self-contained (it may be quoted without the question context).

export interface ToolFaqItem {
  q: string;
  a: string;
}

export const RECORD_TOOL_FAQS: Record<string, ToolFaqItem[]> = {
  'a-record-lookup': [
    {
      q: 'What is an A record?',
      a: 'An A record maps a domain or subdomain to an IPv4 address, such as 93.184.216.34. Browsers and other clients use it to find the server that hosts a website.',
    },
    {
      q: 'How long does an A record change take to propagate?',
      a: 'Most resolvers pick up a new A record once the old record’s TTL expires. With a 300-second TTL that is about 5 minutes; with an 86,400-second TTL it can take up to 24 hours.',
    },
    {
      q: 'Can a domain have more than one A record?',
      a: 'Yes. Publishing several A records for the same name spreads visitors across multiple servers (DNS round-robin). Resolvers usually return them in rotating order.',
    },
  ],
  'aaaa-record-lookup': [
    {
      q: 'What is an AAAA record?',
      a: 'An AAAA record maps a domain to an IPv6 address, such as 2606:2800:220:1:248:1893:25c8:1946. It is the IPv6 equivalent of an A record.',
    },
    {
      q: 'Do I need an AAAA record?',
      a: 'It is optional, but recommended if your server or CDN supports IPv6. If you publish one, keep it pointed at the same site as your A record, or IPv6 visitors may reach an old server.',
    },
    {
      q: 'Why does my site load on Wi-Fi but not on mobile data?',
      a: 'Many mobile networks prefer IPv6. If your AAAA record points to a server that no longer hosts the site, mobile users fail while IPv4-only networks work. Check both A and AAAA records.',
    },
  ],
  'mx-lookup': [
    {
      q: 'What is an MX record?',
      a: 'An MX (mail exchanger) record tells other mail servers which hosts accept email for your domain. Each MX record has a priority number; lower numbers are tried first.',
    },
    {
      q: 'Can an MX record point to an IP address or a CNAME?',
      a: 'No. RFC 2181 and RFC 5321 require MX records to point to a hostname that has its own A or AAAA record, not to a bare IP address or a CNAME alias.',
    },
    {
      q: 'How long do MX record changes take?',
      a: 'New MX records are used once the old record’s TTL expires on each resolver, often between 5 minutes and a few hours. Keep the old mail server running until the change has propagated everywhere.',
    },
  ],
  'txt-spf-checker': [
    {
      q: 'What is an SPF record?',
      a: 'An SPF record is a TXT record that starts with v=spf1 and lists the servers allowed to send email for your domain. Receiving servers use it to spot forged senders.',
    },
    {
      q: 'Can a domain have two SPF records?',
      a: 'No. A domain must publish exactly one v=spf1 TXT record. Two SPF records cause a permanent error (permerror), and many receivers then treat your mail as unauthenticated. Merge them into one.',
    },
    {
      q: 'What is the SPF 10-lookup limit?',
      a: 'SPF evaluation may trigger at most 10 DNS lookups (from include, a, mx, ptr, exists and redirect). Going over the limit makes SPF fail, so flatten or remove unused includes.',
    },
    {
      q: 'Where is the DMARC record published?',
      a: 'DMARC is a TXT record at _dmarc.yourdomain.com, for example v=DMARC1; p=none; rua=mailto:reports@yourdomain.com. It tells receivers what to do when SPF and DKIM checks fail.',
    },
  ],
  'cname-lookup': [
    {
      q: 'What is a CNAME record?',
      a: 'A CNAME record makes one hostname an alias of another, for example www.example.com pointing to example.netlify.app. Resolvers then look up the target name’s records.',
    },
    {
      q: 'Can I use a CNAME on my root domain?',
      a: 'Not in standard DNS. A CNAME cannot sit alongside other records, and the root (apex) domain always has SOA and NS records. Some DNS providers offer CNAME flattening or ALIAS records as a workaround.',
    },
    {
      q: 'Why does my CNAME show the wrong target in some regions?',
      a: 'Resolvers that cached the old CNAME keep returning it until its TTL expires. Checking from many regions shows which resolvers still hold the old value.',
    },
  ],
  'ns-lookup': [
    {
      q: 'What is an NS record?',
      a: 'NS records list the authoritative nameservers for a domain. The registry for the domain’s TLD (such as .com) points resolvers to these servers.',
    },
    {
      q: 'Why do nameserver changes take up to 48 hours?',
      a: 'NS records at the TLD registry often have TTLs of 1 to 2 days, and resolvers cache them for that long. That is why changing DNS providers is slower than editing a record.',
    },
    {
      q: 'What should I check before changing nameservers?',
      a: 'Copy every record to the new DNS provider first, and if DNSSEC is enabled, remove or update the DS record at your registrar. A stale DS record makes validating resolvers return SERVFAIL.',
    },
  ],
  'soa-lookup': [
    {
      q: 'What is an SOA record?',
      a: 'The SOA (start of authority) record holds a zone’s metadata: the primary nameserver, the administrator email, a serial number, refresh and retry timers, and the negative-caching TTL.',
    },
    {
      q: 'What does the SOA serial number mean?',
      a: 'The serial number goes up each time the zone changes. Secondary nameservers compare it to decide whether to fetch a new copy of the zone. Many providers use a date format like 2026113001.',
    },
    {
      q: 'Why does a new subdomain still show as not found?',
      a: 'Resolvers cache “does not exist” (NXDOMAIN) answers for the SOA’s negative-caching TTL, its last field. Until that expires, a resolver that looked up the name too early keeps saying it does not exist.',
    },
  ],
  'caa-lookup': [
    {
      q: 'What is a CAA record?',
      a: 'A CAA record lists which certificate authorities may issue TLS/SSL certificates for your domain, for example 0 issue "letsencrypt.org". CAs must check it before issuing.',
    },
    {
      q: 'Do I need a CAA record?',
      a: 'No. Without one, any public CA may issue for your domain. Adding one limits issuance to the CAs you use, which reduces the risk of a mis-issued certificate.',
    },
    {
      q: 'Why did my SSL certificate renewal fail after adding CAA?',
      a: 'If your CAA record does not list the CA that issues your certificate (for example your CDN’s CA), the renewal is refused. Add an issue entry for every CA you rely on.',
    },
  ],
  'ptr-lookup': [
    {
      q: 'What is a PTR record?',
      a: 'A PTR record maps an IP address back to a hostname (reverse DNS). For IPv4, it lives under in-addr.arpa, for example 1.1.1.1.in-addr.arpa pointing to one.one.one.one.',
    },
    {
      q: 'Who controls my PTR record?',
      a: 'The owner of the IP address, usually your hosting provider or ISP, not your domain’s DNS host. Set it in your server provider’s control panel or ask their support.',
    },
    {
      q: 'Why does reverse DNS matter for email?',
      a: 'Many receiving mail servers reject or flag mail from IPs without a PTR record, or whose PTR hostname does not resolve back to the same IP (forward-confirmed reverse DNS).',
    },
  ],
};

export function getRecordToolFaqs(slug: string): ToolFaqItem[] {
  return RECORD_TOOL_FAQS[slug] ?? [];
}
