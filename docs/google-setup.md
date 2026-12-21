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

## Quick links

| What | Link |
|---|---|
| Website | <https://hostlester.com> |
| Search Console | <https://search.google.com/search-console> |
| Google Business Profile | <https://business.google.com> |
| Sitemap | <https://hostlester.com/sitemap.xml> |
| GoDaddy DNS | GoDaddy → My Products → hostlester.com → DNS |
| Check how Google sees a page | <https://search.google.com/test/rich-results> |
