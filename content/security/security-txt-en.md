Title: security.txt: one file that saves reporters the search
Date: 2026-12-06 12:00
Tags: disclosure, security.txt, vdp
slug: security-txt
lang: en
Summary: Anyone who finds a vulnerability often fails at the first question: who do I report this to? A small text file following RFC 9116 solves that. What goes in it, common mistakes, and how to set it up in five minutes.

When I report a vulnerability, the hardest part is often not the finding but the question: **who do I tell?** The contact form goes to sales, the info address to the press office, and days pass before the report reaches someone who understands it. Sometimes the only way is a detour through a national or regional CERT.

That is exactly what **security.txt** is for. Since April 2022 it has been standardised as [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116){:target="_blank"}: a plain text file at `/.well-known/security.txt` that says where security reports should go.

### What goes in it

Only two fields are required:

- **Contact:** an e-mail address (`mailto:`), a phone number or an HTTPS URL to a reporting form. Several are allowed; the first one is preferred.
- **Expires:** an expiry date. After it, the file counts as stale. The standard recommends setting it less than a year into the future.

Also useful:

- **Policy:** a link to your disclosure policy: what you allow, what you expect and how you respond.
- **Preferred-Languages:** which languages reports are welcome in.
- **Canonical:** the URL where the file officially lives. This makes it harder to pass off a copied file.
- **Encryption:** a link to a public key if reports should be encrypted.
- **Acknowledgments:** a page where you thank reporters. It costs nothing and motivates.

### A minimal example

This is the file for this website:

```text
Contact: mailto:mail@k11h.de
Expires: 2027-12-01T00:00:00.000Z
Preferred-Languages: de, en
Canonical: https://k11h.de/.well-known/security.txt
Policy: https://k11h.de/disclosure.html#k11h
```

See it live: [k11h.de/.well-known/security.txt](/.well-known/security.txt){:target="_blank"}

### Common mistakes

- **Expired:** `Expires` is the most forgotten field. An expired file signals exactly what you want to avoid: nobody looks after this. Put the renewal in your calendar as a recurring task.
- **Personal address:** If you list one employee's address, reports get lost as soon as that person leaves. A role mailbox such as `security@…` that someone actually reads is better.
- **Wrong place or format:** The file belongs in `/.well-known/`, must be reachable over HTTPS and be served as `text/plain`. Redirects to an HTML page or a login screen help nobody.
- **Main domain only:** Every domain that runs applications needs its own file. Otherwise a shop on a separate domain gets overlooked.
- **No response:** The best file is useless if reports sit unread in the inbox. A short acknowledgement within a few days is enough.

### Check whether you have one

One request is enough:

```bash
curl -si https://your-domain.com/.well-known/security.txt
```

If you get a `404` or an HTML page, the file is missing. A generator and validator are available at [securitytxt.org](https://securitytxt.org/){:target="_blank"}.

### My take

A security.txt takes five minutes to create and costs nothing. It does not replace a process, but it makes sure the first report ends up where it belongs and not in spam or with sales. To be honest: until today, k11h.de did not have one either. Now it does.

Want more than the file, a whole reporting process with policy and workflows? That is part of my [services]({filename}/pages/bug-bounty-en.md).
