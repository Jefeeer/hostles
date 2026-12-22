# Getting Host Lester found on Google

A step-by-step guide for **hostlester.com**: the domain, Google Search Console, the Google Business Profile, and what moves the site up in search.

Last updated: 22 December 2026

---

## Where things stand

| Item | Status |
|---|---|
| Domain `hostlester.com` (GoDaddy) | ✅ Points at Vercel; HTTPS works |
| `www.hostlester.com`, `http://` | ✅ Redirect to `https://hostlester.com` |
| Old addresses `hostles.vercel.app`, `lestereventshost.vercel.app` | ✅ Redirect permanently to `https://hostlester.com` |
| Google Search Console (domain property) | ✅ Verified |
| Sitemap `https://hostlester.com/sitemap.xml` | ✅ Submitted: Success, 5 pages |
| Indexing requested for `/`, `/videos`, `/gallery` | ✅ Requested; Google takes days to ~2 weeks |
| Bing Webmaster Tools (feeds ChatGPT and Copilot) | ✅ Verified 22 Dec 2026 |
| Website emails (Resend) | ✅ Sending from inquiry@hostlester.com |
| inquiry@hostlester.com forwarding (ImprovMX) | ✅ Working (tested 22 Dec 2026) |
| Google Business Profile | ⏳ In progress |
| Google reviews | ⏳ Not started |

### What the site already does for SEO

- **Search title:** "Host Lester | Wedding Host & Emcee in Tagaytay, Cavite"
- **Search description:** "Host Lester is a professional wedding host, emcee and voice-over talent in Tagaytay, Cavite and Batangas. Watch his videos and check your date online."
- Each page (`/`, `/videos`, `/gallery`) has its own canonical address and description.
- Structured data that tells Google this is a professional service named "Host Lester" (also "Mark Lester S. Agellon"), serving Tagaytay, Cavite and Batangas, offering wedding host, emcee, debut and corporate hosting and voice-over, with links to his Facebook, Instagram and TikTok.
- Facebook/Messenger link previews with his photo, plus a `robots.txt` that keeps the admin pages out of Google.

**Target searches:** "host lester", "wedding host Tagaytay", "wedding emcee Cavite", "events host Tagaytay", "emcee Batangas", "debut host Cavite".

> **Be realistic:** no one can guarantee a #1 spot on Google. Searches for his name ("host lester") usually reach #1 within days to weeks of indexing. Broader searches ("wedding host Tagaytay") take weeks to months. For those, the Google Business Profile, reviews and links from other sites matter more than anything on the website itself.

---

## Part 1: Domain DNS in GoDaddy (done; keep it this way)

GoDaddy → **My Products → hostlester.com → DNS → DNS Records**:

| Type | Name | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `hostlester.com.` (or `24666c8d147429c1.vercel-dns-017.com`) |
| MX | `@` | `mx1.improvmx.com` (priority 10): inquiry@ forwarding, see Part 10 |
| MX | `@` | `mx2.improvmx.com` (priority 20) |
| TXT | `@` | `v=spf1 include:spf.improvmx.com ~all` |
| TXT | `@` | `google-site-verification=…` (Search Console) |
| TXT | `resend._domainkey` | Resend signing key (website emails) |
| MX / TXT | `send` | Resend sending records (website emails) |
| TXT | `_dmarc` | GoDaddy default email security policy |

- **Don't** touch the NS, SOA or `_domainconnect` records.
- **Don't** turn on GoDaddy *Website Builder*, *Forwarding* or *Airo* for this domain. They replace the A record and the site goes down.
- If the site ever stops loading, check this table first. The A record must be `216.198.79.1`.

---

## Part 2: Google Search Console (done)

Search Console: <https://search.google.com/search-console> → property **hostlester.com**

### How it was set up (for reference)

1. **Add property → Domain** → `hostlester.com`.
2. Verify through GoDaddy (*Domain Connect* → **Authorize**). Google adds a TXT record automatically.
3. **Sitemaps** → enter the **full** address `https://hostlester.com/sitemap.xml` → **Submit**.
   - Typing only `sitemap.xml` gives "Invalid sitemap address" on a domain property.
4. **URL inspection** (search bar at the top) → paste each address → **Request indexing**:
   - `https://hostlester.com/`
   - `https://hostlester.com/videos`
   - `https://hostlester.com/gallery`

### What to expect

- "URL is not on Google" right after requesting is normal. That panel shows Google's *last* visit. "✓ Indexing requested" means it worked.
- **Don't** click "Request again" repeatedly; it doesn't speed things up.
- Check **Indexing → Pages** after a few days. The pages should move to **Indexed**.
- **Performance** shows real search data (which searches show the site, clicks, position) after 2–3 days of indexing.

### Monthly check (5 minutes)

- **Performance:** which searches bring people in, and the average position.
- **Pages:** anything "Not indexed" with an error.
- After a big site change, request indexing for the changed page.

---

## Part 3: Google Business Profile (in progress)

This is what puts Host Lester in the **map results** for "wedding host near me" or "emcee Tagaytay". It's the biggest single boost for local searches.

Start here: <https://business.google.com> → **Manage now**. Sign in with the Google account Lester will keep long-term (his own Gmail is best).

### Step 1: Name and category

- **Business name:** `Host Lester` and nothing more.
  - Google bans keywords in the name. "Host Lester – Wedding Host & Emcee" can get the profile **suspended**. Keywords go in the category and description instead.
- **Business category:** type `master of ceremonies` and choose the closest match Google offers. If there's no such option, choose **Wedding service**.

### Step 2: Business type

Tick **only "Service business"** ("Your business makes visits to customers").

- Leave **Local store** unticked: that would publish an address, and clients don't visit him.
- Leave **Online retail** unticked: that's for selling products online.

### Step 3: Location and service areas

- "Do you want to add a location customers can visit?" → **No** (keeps his home address private).
- **Service areas** (up to 20): `Tagaytay`, `Cavite`, `Batangas`, plus anywhere else he works regularly (e.g. `Laguna`, `Metro Manila`).

### Step 4: Contact details

- **Phone:** his business number
- **Website:** `https://hostlester.com`
- Click **Finish**.

### Step 5: Verification

Google picks the method. It's usually a **short video** recorded in one take on a phone, showing:
- that the business exists (him at an event, his mic or equipment, branded items or social pages), and
- that he runs it (e.g. logging into his Facebook page or the profile itself).

Sometimes it's a phone or text code instead. Review takes about **1–7 days**. The profile only appears in search after verification.

### Step 6: Complete the profile (this is what ranks)

**Description** (ready to paste):

> Host Lester is a professional wedding host, emcee and voice-over talent serving Tagaytay, Cavite and Batangas. Since 2014 he has hosted weddings, debuts, corporate events and private celebrations, with an elegant, warm and engaging style that keeps every program flowing. Watch his videos and check your date at hostlester.com.

**Additional categories** (only if they fit): Wedding service, Entertainer, Voice over artist.

**Services:**
- Wedding hosting
- Debut hosting
- Corporate event emcee
- Birthday and private party hosting
- Voice-over

**Photos** (at least 10 to start):
- Profile photo: his cover portrait
- Cover photo: a hosting shot on stage
- More: couples he has hosted, venues, crowd shots, behind-the-scenes
- Add a few new photos **every month**; active profiles rank higher.

**Hours:** "By appointment" (or "Open with main hours").

**Social links:** Facebook `https://www.facebook.com/LesterEventsHost`, Instagram `https://www.instagram.com/hostlester/`, TikTok `https://www.tiktok.com/@hostlester`.

---

## Part 4: Reviews (most important after verification)

Google reviews are the strongest local ranking signal. Facebook reviews don't count toward Google rankings.

1. In the profile, open **Ask for reviews** and copy the review link.
2. Send it to **past clients** first (his 37 Facebook reviewers are a good list), then to every couple a few days after their event.
3. **Reply to every review**, good or bad, within a week.
4. Don't offer discounts or gifts for reviews. Google removes them and can penalise the profile.

---

## Part 5: Links and mentions

Google trusts a site more when other sites link to it.

- **His own profiles:** put `https://hostlester.com` in the bio or website field on Facebook, Instagram, TikTok and YouTube.
- **Partner suppliers and venues** (46 on the site): ask them to tag or link Host Lester / hostlester.com when they post an event he hosted, or to list him on their recommended suppliers page.
- **Wedding directories and expos:** list him with a link to hostlester.com wherever he's featured (e.g. Kasalang Tagaytay Expo pages, wedding supplier directories).
- Keep his name the same everywhere: **Host Lester**.

---

## Part 6: Keep the site fresh

- Add new videos and photos when he has them. Fresh content gets crawled more often.
- After adding new pages or big changes, use **URL inspection → Request indexing** in Search Console.

---

## Part 7: Bing Webmaster Tools (5 minutes, important for ChatGPT)

**ChatGPT search and Microsoft Copilot use Bing's index, not Google's.** If the site isn't in Bing, ChatGPT can't find it.

1. Go to <https://www.bing.com/webmasters> and sign in with the same Google account.
2. Choose **Import from Google Search Console** → allow access → select `hostlester.com` → **Import**. This copies the verification and sitemap over.
3. Done. Bing usually indexes within a few days.

**IndexNow** (set up 22 Dec 2026): the site has a key file at `https://hostlester.com/3c93f791e83677c8affdba527268d50d.txt`, which tells Bing the site's update pings are genuine. Don't delete it. Bing, Yandex and others accept these pings. After big content changes, Bing → **URL Submission**, or ask the developer to re-ping IndexNow.

"Discovered but not crawled" or "Not discovered" in Bing's URL Inspection during the first days is normal. Click **Request indexing** once per page, then wait.

---

## Part 8: AEO and GEO (AI and answer engines)

- **AEO (Answer Engine Optimization):** being *the answer* in Google's featured snippets, "People also ask" and voice assistants.
- **GEO (Generative Engine Optimization):** being *named* by ChatGPT, Gemini, Perplexity and Google AI Overviews when someone asks "who's a good wedding host in Tagaytay?"

### What the site already does

| Piece | What it's for |
|---|---|
| **FAQ section** on the home page (above the booking form) | Short, direct answers that Google and AI assistants quote. Also published as `FAQPage` structured data. Editable in the admin under **Website → FAQ**. |
| **One consistent name: "Host Lester"** | Site, structured data, fact sheet and `llms.txt` all use it, with "Lester Events Host" and "Mark Lester S. Agellon" as also-known-as names. |
| **Fact sheet** `hostlester.com/ai-info.html` | Plain facts: services, since 2014, service area, venues worked with, review stats, FAQ. |
| **`hostlester.com/llms.txt`** | A summary written for AI crawlers. |
| **Structured data** (`ProfessionalService`) | Name, alternate names, founding year, services, service area, social profiles. |
| **AI crawlers allowed** | `robots.txt` doesn't block GPTBot, PerplexityBot, Google-Extended and similar crawlers. |

### What makes AI assistants recommend someone

AI answers are built from what *other* sites say, not only from his own site:

1. **Lists and directories.** "Best wedding hosts in Tagaytay" articles, supplier directories, wedding blogs and expo pages are the sources AI quotes most. Get Host Lester listed or featured on as many as possible, with a link to hostlester.com.
2. **Reviews:** Google reviews (Part 4) and Facebook reviews. AI tools summarise these.
3. **The same name and facts everywhere:** "Host Lester", Tagaytay / Cavite / Batangas, wedding host & emcee. Use this on Facebook, Instagram, TikTok, Google Business Profile and directories.
4. **Video with good titles.** Post reels on YouTube and Facebook with descriptive titles, e.g. "Host Lester | Wedding Host Tagaytay | Hillcreek Gardens Wedding Highlights".
5. **Supplier mentions.** When a venue or coordinator posts a wedding, ask them to name and tag "Host Lester".

### Keep the FAQ useful

- Add a question whenever clients keep asking the same thing.
- **Still to add once confirmed:**
  - Languages he hosts in (English, Filipino/Tagalog, Taglish?)
  - A starting rate ("packages start at ₱…"). Price questions are among the most searched, and a real number makes it far more likely AI tools quote him.
  - How far ahead to book.
  - What's included (program planning call, games, coordination with the coordinator).

### Check AI visibility monthly

Ask ChatGPT, Gemini and Perplexity:
- "Who is Host Lester?"
- "Recommend a wedding host in Tagaytay"
- "Wedding emcee in Cavite"

Note whether he's mentioned and which sources they cite. Those cited sites are the ones worth getting listed on.

---

## Part 9: How to reach #1 for keywords

**Honest expectation:** no one can guarantee #1. Ranking depends on competition and on signals outside the website. This is the plan that gives him the best chance.

### Target keywords and what drives each

| Search | Realistic? | What gets him there |
|---|---|---|
| `host lester` | ✅ #1 within days to weeks of indexing | Done (name in title, domain, structured data) |
| `mark lester agellon` | ✅ Fast | Done (structured data, fact sheet) |
| `wedding host tagaytay` | ⏳ Weeks to months | Google Business Profile, Google reviews, venue and supplier links |
| `wedding emcee cavite` / `emcee tagaytay` | ⏳ Weeks to months | Same as above, plus "emcee" in his GBP description and posts |
| `debut host cavite`, `corporate emcee tagaytay` | ⏳ Months | Debut and corporate videos and photos, reviews that mention them |
| `wedding host near me` | 📍 Map results only | Google Business Profile with reviews (this result type comes almost entirely from GBP) |

### The ranking levers, in order of impact

1. **Google Business Profile, verified and complete** (Part 3). This drives the map results, which appear above normal results for local searches.
2. **Google reviews:** aim for 20+ to start, and ask clients to mention the venue and event type in the review ("wedding at Hillcreek Gardens").
3. **Links from other sites** (Part 5): venues, coordinators, directories, wedding blogs.
4. **Fresh content:** new videos, photos and GBP posts every month.
5. **Click-through:** the search title and description are already written to make people click.

### Search pages on the site

- `https://hostlester.com/wedding-host-tagaytay` (added 22 Dec 2026) targets "wedding host Tagaytay" and "wedding emcee Cavite". Reviews, venues and photos come from the website editor; the other text is in the code. Request indexing for it in Search Console and Bing.
- Debut and corporate pages: add once there are real photos, videos or reviews from those events.

### Possible next phase for the site (ask the developer)

- **Separate service pages:** e.g. "Wedding host in Tagaytay", "Debut host", "Corporate emcee", each with real photos, videos and reviews from that event type. Pages that match a search closely rank better.
- **Venue pages:** "Hosting at Hillcreek Gardens", with real photos from events there. People search venue + host.
- These only help with real content behind them; thin copy-paste pages can hurt rankings.

---

## Part 10: Email (inquiry@hostlester.com)

### How it works

| What | How |
|---|---|
| **Website emails** (new-inquiry alert to Lester, automatic reply to the client) | Sent by **Resend** from `Host Lester <inquiry@hostlester.com>`. The key is `RESEND_API_KEY` in Vercel (Production). |
| **Mail sent *to* inquiry@hostlester.com** | **ImprovMX** (free) forwards it to `mlagellon@gmail.com`. hostlester.com has no mailbox of its own. |
| **Client replies to website emails** | Go to `inquiry@hostlester.com`, which forwards to `mlagellon@gmail.com`. |
| **Where alerts go** | Admin → Settings → Email (`notify_email` = `mlagellon@gmail.com`). |

Accounts: **Resend** (resend.com, domain hostlester.com, Tokyo region) and **ImprovMX** (improvmx.com, alias `inquiry` → `mlagellon@gmail.com`). Both are under Jeff's login, not Lester's.

### Test forwarding

1. From any email **other than** mlagellon@gmail.com, send anything to `inquiry@hostlester.com`.
2. Lester checks mlagellon@gmail.com, including **Spam** and the **Promotions/Updates** tabs.
3. ImprovMX → **Logs** shows whether it was received and forwarded.

### Gmail label for inquiry@ (Lester does this; needs his Google account)

Must be done **on a computer**: the Gmail phone app can't create filters. The label then shows on his phone too.

1. Open **gmail.com** on a computer, signed in as mlagellon@gmail.com.
2. In the search bar at the top, click the **sliders icon** on the right ("Show search options").
3. **To:** `inquiry@hostlester.com`
4. Click **Create filter**.
5. Tick **Apply the label** → **Choose label…** → **New label…** → name it `inquiry@hostlester.com` → **Create**.
6. Tick **Also apply filter to matching conversations**.
7. Click **Create filter**.
8. Optional: sidebar → hover over the label → **⋮** → **Label color** → orange.

> **Taglish (pang-forward kay Lester):**
> 1. Buksan ang **gmail.com** sa computer (hindi sa phone app).
> 2. Sa search bar sa taas, i-click yung **icon sa kanan (sliders)**.
> 3. Sa **To**, ilagay: `inquiry@hostlester.com`
> 4. Click **Create filter**.
> 5. I-check ang **Apply the label** → **Choose label** → **New label** → pangalan: `inquiry@hostlester.com` → **Create**.
> 6. I-check din ang **Also apply filter to matching conversations**.
> 7. Click **Create filter**. Makikita mo na sa gilid under **Labels**.

### Reply *as* inquiry@hostlester.com from Gmail (optional, Lester does this)

Without this, his replies show his personal Gmail address. First create a **separate** Resend API key for him: Resend → **API Keys → Create**, name `lester-gmail`, **Sending access**, domain hostlester.com. Send it to him privately. Being separate, it can be revoked without breaking the website.

1. Gmail on a computer → ⚙ **Settings → See all settings → Accounts and Import**.
2. **Send mail as → Add another email address**.
3. Name: `Host Lester`, Email: `inquiry@hostlester.com`, **untick** "Treat as an alias" → **Next step**.
4. SMTP Server: `smtp.resend.com`, Port: `465`, Username: `resend`, Password: the `lester-gmail` key, **Secured connection using SSL** → **Add account**.
5. Gmail sends a confirmation email to inquiry@hostlester.com, which forwards to his inbox. Click the link in it.
6. Optional: in the same settings, choose **"Reply from the same address the message was sent to"**, so replies to inquiry@ emails automatically go out as inquiry@.

### If something stops working

- **No inquiry alerts:** Vercel still has `RESEND_API_KEY`? Resend → Logs shows each send and any error. The admin **Outbox** shows `sent` vs `failed`/`simulated`.
- **Mail to inquiry@ not arriving:** ImprovMX → Logs, and check the two MX records and the SPF TXT in GoDaddy (Part 1).
- **Never** turn on GoDaddy email products (Microsoft 365, Professional Email, forwarding) for this domain: they replace the MX records and break forwarding.

---

## Quick links

| What | Link |
|---|---|
| Website | <https://hostlester.com> |
| Search Console | <https://search.google.com/search-console> |
| Google Business Profile | <https://business.google.com> |
| Sitemap | <https://hostlester.com/sitemap.xml> |
| GoDaddy DNS | GoDaddy → My Products → hostlester.com → DNS |
| Check how Google sees a page | <https://search.google.com/test/rich-results> |
| Bing Webmaster Tools | <https://www.bing.com/webmasters> |
| AI fact sheet | <https://hostlester.com/ai-info.html> |
| llms.txt | <https://hostlester.com/llms.txt> |
| Resend (website emails) | <https://resend.com/domains> |
| ImprovMX (inquiry@ forwarding) | <https://app.improvmx.com> |
