[Skip to content](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/#main)

 [![](https://www.pbrumby.com/wp-content/themes/pbrumby/icons/peter-brumby-logo.svg)

 

Peter Brumby](https://www.pbrumby.com/)

- [Home](https://www.pbrumby.com/)
- [About](https://www.pbrumby.com/about/)
- [Blog](https://www.pbrumby.com/blog/)

# How DNS and domain names work

5 May 2018

![](https://www.pbrumby.com/wp-content/uploads/2018/05/DNS-how-domains-work-1200x600.png.webp)

A domain name is a website’s address on the internet. It helps your web browser find the web page you are looking for.

![What is a domain name](https://www.pbrumby.com/wp-content/uploads/2018/05/what-is-a-domain-name.png.webp)

Every domain name consists of at least two parts: The TLD (Top Level Domain) and the actual domain known as the SLD (second level domain). The SLD is also known as the apex domain, root domain and base domain.

For your web browser to display a web page it needs to translate the domain name into something called an IP address.

Every device connected to the internet has an IP address. An IP address looks something like this 74.125.224.72

For your web browser to find the IP address there could be 5 different places to check:

- [locally on the device](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/#local)
- [resolver server](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/#resolver)
- [root server](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/#root)
- [TLD server](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/#tld)
- [authoritative nameserver](https://www.pbrumby.com/2018/05/05/how-dns-and-domain-names-work/#nameserver)

The process of finding the IP address is called the Domain Name System (DNS) and this is how it works.

## Local check

Your web browser first checks if your computer knows the answer.

Everytime you go to a website your browser will remember it’s IP address for a little bit.

If the web browser can’t find the answer locally or has forgotten the answer it will ask the resolver server (also known as the recursive DNS servers).

## Resolver server

The resolver server is usually your internet service provider (ISP).

If the resolver doesn’t know the answer it will find the answer for you – starting with the root server.

## Root server

All resolvers must know one thing: where to find a root server. Root servers are scattered around the globe and operated by 13 independent organisations.

The root server doesn’t tell the resolver where to find the IP address. Instead it tells the resolver which top level domain (TLD) server to talk to. For example if you were trying to find wikipedia.org the root would tell the resolver to check with the .org TLD server.

## TLD server

There are over 1,000 TLD servers. There is one for .com domains, another for .gov domains, and so on.

The TLD servers job is to tell the resolver where it can find the authoritative nameserver for the domain you are looking for.

## Authoritative nameserver

The resolver has finally come to the right place. The authoritative nameserver knows the IP address and tells the resolver.

The resolver then tells your web browser, which then means you can see the webpage. This all happens in a few milliseconds.

At the same time the resolver remembers the IP address of the website you just went to so if anyone else asks for the same site it has the answer.

## Quick recap

If your browser doesn’t know a websites IP address it will:

1. Ask the resolver (the resolver is normally your internet provider).
2. If the answer is no the resolver will find the answer by asking the root. The root will give the correct TLD server.
3. The resolver asks the TLD server and gets told the correct authoritative nameserver.
4. The resolver asks the authoritative nameserver and gets the domain name’s IP address.
5. The resolver tells your machine the IP address and now you can see the website.

![How DNS works from resolver, root, TLD to nameserver](https://www.pbrumby.com/wp-content/uploads/2018/05/how-dns-works-1.png.webp)

## Time-to-live (TTL)

The resolver and your local machine won’t remember a domains IP address forever. Each domain name has something called a TTL (time-to-live). The TTL indicates how long until your computer, or resolver has before it should recheck with the authoritative nameserver.

---

Hopefully this post helped. If it still doesn’t make sense I found this website [howdns.works](https://howdns.works/ep1/) very useful and this video also gives a good summary.

## Tags

- [Domains](https://www.pbrumby.com/category/domains/)
- [Tutorial](https://www.pbrumby.com/category/tutorial/)
- [DNS](https://www.pbrumby.com/tag/dns/)

![Peter Brumby](https://www.pbrumby.com/wp-content/uploads/2016/02/Peter-Brumby-e1456666560667.jpg.webp)

## About the author

Hi, I'm [Peter Brumby](https://www.pbrumby.com/wp-content/themes/pbrumby/about/), a Digital Product Manager. This is my blog on web development and technology. It's my brain dump and personal library, where I share and save useful info. Hope it helps you too.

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