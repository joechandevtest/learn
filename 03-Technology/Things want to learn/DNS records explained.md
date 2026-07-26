[Skip to content](https://www.pbrumby.com/2018/05/09/dns-records-explained/#main)

 [![](https://www.pbrumby.com/wp-content/themes/pbrumby/icons/peter-brumby-logo.svg)

 

Peter Brumby](https://www.pbrumby.com/)

- [Home](https://www.pbrumby.com/)
- [About](https://www.pbrumby.com/about/)
- [Blog](https://www.pbrumby.com/blog/)

# DNS records explained: A, AAAA, NS, MX and CNAME

9 May 2018

![](https://www.pbrumby.com/wp-content/uploads/2018/05/dns-ip-address-icon-1200x600.png.webp)

The domain name system and its many acronyms and letters made clear.

For your web browser to display a website it needs to translate the domain name into something called an IP address. This is all done by DNS (domain name system).

In my last blog post I explained [how DNS and domain names work](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/). This is the second part, taking a look at the main DNS record types and what they’re used for.

DNS record types:

- [nameserver (NS)](https://www.pbrumby.com/2018/05/09/dns-records-explained/#ns)
- [glue records](https://www.pbrumby.com/2018/05/09/dns-records-explained/#glue)
- [A record](https://www.pbrumby.com/2018/05/09/dns-records-explained/#a)
- [AAAA record](https://www.pbrumby.com/2018/05/09/dns-records-explained/#aaaa)
- [CNAME](https://www.pbrumby.com/2018/05/09/dns-records-explained/#cname)
- [MX](https://www.pbrumby.com/2018/05/09/dns-records-explained/#mx)
- [TXT record](https://www.pbrumby.com/2018/05/09/dns-records-explained/#txt)

For a full list check the [Wikipedia DNS record type list](https://en.wikipedia.org/wiki/List_of_DNS_record_types).

## Nameserver (NS)

Without nameserver (NS) records a website would not work.

The NS record is stored by the Top Level Domain (TLD) server.

There are over 1,000 TLD servers. There is one for .com domains, another for .gov domains, and so on.

You can update your NS record with the company you bought your domain from (also known as your domain registrar). The domain registrar will then update the TLD server.

NS records look something like this.

- andy.ns.cloudflare.com
- dave.ns.cloudflare.com

You normally have at least 2 NS records.

They look like a website URL, but Instead of linking to a website, they link to the domain names authoritative nameservers.

The authoritative nameservers store most of your DNS records with a few exceptions such as NS and glue records.

When you buy a domain name it normally has some default NS records managed by the domain registrar.

For example my websites registrar is hover.com. Their default NS records are:

- ns1.hover.com
- ns2.hover.com

You can use the domain registrars authoritative nameservers to add other DNS records such as a CNAME or A record.

However, as soon as you change NS records to point somewhere else any DNS records added with the domain registrar will be ignored.

Hopefully your domain registrar will say your DNS settings aren’t in use – 123-reg do.

![](https://www.pbrumby.com/wp-content/uploads/2018/05/123-reg.jpg.webp)

Unfortunately some don’t which can be confusing – it confused me.

Basically the NS record is king. They have ultimate control of where a domain should go.

## Glue record

Glue records are only needed if you are running your own nameservers – most people don’t.

A glue record is the IP address of the authoritative nameserver.  You create the glue record with your domain registrar.

## A record, also known as IPv4 address record

The A record is used to point the domain name at one or multiple IP addresses.

An IP address looks something like this 74.125.224.72

The IP address is the place where your website is hosted.

If you use a managed hosting provider, such as wordpress.com, and you are using the hosting providers nameservers you won’t need to create an A record.

If or when you create an A record there are three fields to fill in:

- [name](https://www.pbrumby.com/2018/05/09/dns-records-explained/#name)
- [destination](https://www.pbrumby.com/2018/05/09/dns-records-explained/#destination)
- [TTL](https://www.pbrumby.com/2018/05/09/dns-records-explained/#ttl)

### Name

I’ve seen the ‘name’ field called hostname, alias, prefix and DNS entry. Whatever it may be called there are three variations of what could go in the field:

- @
- *
- Subdomain such as www

An @ in the ‘name’ field means the A record will only affect the second level domain (SLD) – also known as the root domain.

![What is a domain name](https://www.pbrumby.com/wp-content/uploads/2018/05/what-is-a-domain-name.png.webp)

An * (asterisk) in the name field is a wildcard, and represents any subdomain / prefix. For example, creating the record *. pbrumby.com would affect all subdomains such as:

- ftp.pbrumby.com
- www.pbrumby.com
- preprod.www.pbrumby.com

The last option is to add the specific subdomain / prefix. For example www or preprod.www

### Destination

Just like the name field I’ve seen this called ‘IP’, ‘content’ and ‘target name’. This is where you add your website server IP address.

### Time-to-live (TTL)

All DNS records have a TTL (time-to-live) entry.

The TTL indicates how long until your computer, or resolver has before it should recheck with the authoritative nameserver.

For example if you set the TTL to be 5 minutes it would take 5 minutes for all the computers in the world to use your new setting.

You can check the TTL on any DNS record by using a DNS checker such as [Google’s dig](https://toolbox.googleapps.com/apps/dig/).

The format you get back looks something like this.

```
google.com. 300 IN A 173.194.222.101
```

The first number ‘300’ is the TTL. It is measured in seconds. So 300 seconds equals 5 minutes.

## AAAA record, also known as IPv6 address record

AAAA record does the same thing as the A record but the IP address is a longer.

Internet Protocol version 4 (IPv4) defines an IP address as a 32-bit number. However, because of the growth of the internet and the depletion of available IPv4 addresses, a new version of IP (IPv6), using 128 bits for the IP address was created.

## CNAME record

If you are already using an A or AAAA record for a subdomain you wouldn’t use a CNAME.

The Canonical Name record (CNAME) tells anyone visiting that subdomain to use the same DNS records as another domain / subdomain.

This can be convenient when running multiple services from a single IP address.

CNAME records must always point to another domain / subdomain, never directly to an IP address.

CNAME records also only work for subdomains.

For example you couldn’t use a CNAME for pbrumby.com.

But you could for a subdomain like www.pbrumby.com.

Using a CNAME record can cause a very minor delay of a few milliseconds as there is an additional request sent to the DNS servers.

## MX record

Mail Exchanger (MX) records are used to create email addresses from that domain.

The MX record is used to tell the world which mail servers accept incoming mail for your domain and where emails sent to your domain should be routed to.

MX records consist of four parts:

- name
- Priority (number)
- destination
- TTL

The name, destination and TTL fields do the same thing as the A record fields. The only difference is the priority number which is used to indicate which server should be attempted to be used first. The lower the number the higher the priority.

In the example below for google.com the first number, 600, is the TTL. The second number (10, 20 or 30) is the priority. The first record (alt1.aspmx.l.google.com.) has the highest priority as it has the lowest number.

```
google.com. 600 IN MX 10 alt1.aspmx.l.google.com.
google.com. 600 IN MX 20 alt2.aspmx.l.google.com.
google.com. 600 IN MX 30 alt3.aspmx.l.google.com.
```

## TXT record

A TXT record (short for text record) is used to add arbitrary text.

It’s often used to include verification of domain ownership.

---

This is by no means a complete list. It does however cover the most common uses.

## Tags

- [Domains](https://www.pbrumby.com/category/domains/)
- [Tutorial](https://www.pbrumby.com/category/tutorial/)
- [DNS](https://www.pbrumby.com/tag/dns/)

![Peter Brumby](https://www.pbrumby.com/wp-content/uploads/2016/02/Peter-Brumby-e1456666560667.jpg.webp)

## About the author

Hi, I'm [Peter Brumby](https://www.pbrumby.com/wp-content/themes/pbrumby/about/), a Digital Product Manager. This is my blog on web development and technology. It's my brain dump and personal library, where I share and save useful info. Hope it helps you too.

## Comments

1. ![](https://secure.gravatar.com/avatar/de8a523539ca9eb8a1c499160ed1cdaa?s=56&d=mm&r=g) flo says:
    
    21 September, 2020 at 9:00 am
    
    good explanation thank you very much
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=2867#respond)
    
2. ![](https://secure.gravatar.com/avatar/ebe78d9d58c06cb3f4f057d4cefcfb3b?s=56&d=mm&r=g) Said says:
    
    15 January, 2021 at 9:45 pm
    
    Thank u.
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=3879#respond)
    
3. ![](https://secure.gravatar.com/avatar/ea930122368759310760b19c6abbfee1?s=56&d=mm&r=g) Sami says:
    
    4 May, 2021 at 10:17 am
    
    Hi,
    
    Thanks for the good explanation.
    
    Is there a way to set priority for A and AAAA ? i.e. : I’d like to force all my clients to connect to my site usin ipv6, and if it fails then use ipv4. Is it possible ?
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=4380#respond)
    
    - ![](https://secure.gravatar.com/avatar/36dda9b644dd190fec2f2bdd4c714d40?s=56&d=mm&r=g) Peter Brumby says:
        
        5 May, 2021 at 8:21 pm
        
        Hi Sami. A records (ipv4) and AAAA records (ipv6) can live alongside each other. The clients resolver library will request A or AAAA records as appropriate for the type of IP addressing in use by the operating system.
        
4. ![](https://secure.gravatar.com/avatar/04fb90336c829fb0bce74b0d18bb2f33?s=56&d=mm&r=g) Charybdis.ch says:
    
    8 May, 2021 at 6:54 pm
    
    So must I put in; *.my-domaine.com or only *my-domaine.com  
    for the first Field?  
    [Kind Regards Charybdis](https://charybdis.ch/)
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=4397#respond)
    
5. ![](https://secure.gravatar.com/avatar/7d23ff107282b3338ac479beee3a991c?s=56&d=mm&r=g) Dasun says:
    
    10 November, 2021 at 7:04 am
    
    Nice explaination
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=5060#respond)
    
6. ![](https://secure.gravatar.com/avatar/62bab8effb6f8b433a0165c3f08b1973?s=56&d=mm&r=g) Marc says:
    
    13 August, 2022 at 12:02 pm
    
    Thanks for great explanation!!
    
    I have one question.
    
    Can You point MX of a domain to one email like to ProtonMail account and second to Gmail?
    
    Two possibilities:  
    (I prefer these one if possible)  
    [he@name.com](mailto:he@name.com) – at Proton  
    [she@name.com](mailto:she@name.com) – Gmail
    
    or
    
    [mail@he.name.com](mailto:mail@he.name.com) – Proton  
    [mail@she.name.com](mailto:mail@she.name.com) – Gmail
    
    I’m new, discovering.
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=6806#respond)
    
7. ![](https://secure.gravatar.com/avatar/ba0ad4d333a7b366e5517446b70afc0e?s=56&d=mm&r=g) Hector A. says:
    
    22 August, 2023 at 3:49 pm
    
    You could not have explained it any simpler. Great job!
    
    [Reply](https://www.pbrumby.com/2018/05/09/dns-records-explained/?replytocom=9657#respond)
    

## Leave a comment

Comment

Name

Email

Email not displayed

## More posts

- [![](https://www.pbrumby.com/wp-content/uploads/2023/12/phone-grave.png.webp)Preparing to pass on your digital access after death or illness
    
    1 January 2024
    
    ](https://www.pbrumby.com/2024/01/01/preparing-to-pass-on-your-digital-access-after-death-or-illness/)
- [![](https://www.pbrumby.com/wp-content/uploads/2023/11/QR-fail-distance.png.webp)How QR codes fail
    
    6 November 2023
    
    ](https://www.pbrumby.com/2023/11/06/how-qr-codes-fail/)

## Categories

- [Accessibility](https://www.pbrumby.com/category/accessibility/)
- [AI](https://www.pbrumby.com/category/ai/)
- [Analytics](https://www.pbrumby.com/category/analytics/)
- [Co-op work blog](https://www.pbrumby.com/category/work-blog/co-op-work-blog/)
- [Copyrighting](https://www.pbrumby.com/category/copyrighting/)
- [Domains](https://www.pbrumby.com/category/domains/)
- [Performance](https://www.pbrumby.com/category/performance/)
- [Security](https://www.pbrumby.com/category/security/)
- [SEO](https://www.pbrumby.com/category/seo/)
- [Testing](https://www.pbrumby.com/category/testing/)
- [Tutorial](https://www.pbrumby.com/category/tutorial/)
- [Work blog](https://www.pbrumby.com/category/work-blog/)

Search 

- [Tweet me](https://twitter.com/PeterBrumby)
- [Linkedin](https://www.linkedin.com/in/peterbrumby)

Peter Brumby © 2024