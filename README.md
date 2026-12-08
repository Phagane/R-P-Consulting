# R & P Consulting — Website

A multi-page Next.js website (black-and-white theme with full-colour photos), with its layout inspired by za.mintgroup.net.

**Pages:** Home · About Us · Services (overview + 7 service pages) · Industries (overview + 5 sector pages) · Contact Us

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```powershell
npm install
npm run dev
```

Then open http://localhost:3000.

> This folder's name contains `&`, which breaks npm's usual command shims on Windows.
> The scripts in `package.json` call Next.js through `node` directly, so keep them that way
> (or rename the folder, for example `rp-consulting-website`).

## Where to edit things

| What | File |
|---|---|
| Email, phone, address, hours, map, founding year, social links, website URL, contact-form email | `src/config/site.ts` |
| Service names, descriptions, "What's included" lists, benefits, FAQs | `src/content/services.ts` |
| Industry pages: challenges, solutions, outcomes | `src/content/industries.ts` |
| Team members (About page) | `src/content/team.ts` |
| The 6-step process and general FAQs | `src/content/process.ts` |
| Page layouts | `src/app/**/page.tsx` |
| Colours & fonts | `src/app/globals.css` (top of file) |
| Photos | `public/images/` (keep the same file names to swap one in place) |

## Photos

The photos are free stock images from [Unsplash](https://unsplash.com/license), which can be
used commercially without attribution. Replace them with your own photos whenever you like.

The home page hero is driven by scrolling. The picture stays pinned while visitors scroll through
the first few screens, and the scroll plays the film: your 4K aerial shot of Cape Town at dusk under
Table Mountain, in 4K on every screen size. The picture follows the scroll frame by frame, forwards and
backwards. The heading fades away as the film takes over, and the rest of the page follows once the
film ends.

`public/videos/hero-main-4k-scrub.mp4` is your original (`Media/14298721_3840_2160_24fps.mp4`) re-encoded
for scrubbing: same 4K picture, but with a full frame (keyframe) every 6 frames, so the browser can show
any moment instantly. Ordinary videos store one every few seconds, which makes scroll playback stutter.
To use a different clip, encode it the same way with [ffmpeg](https://ffmpeg.org):

```powershell
ffmpeg -i input.mp4 -an -c:v libx264 -preset slow -crf 23 -tune film -pix_fmt yuv420p -g 6 -keyint_min 6 -sc_threshold 0 -movflags +faststart public/videos/hero-main-4k-scrub.mp4
```

The scroll length and how tightly the film follows are at the top of `src/components/ScrollVideoHero.tsx`.
The video is the `video` prop on `ScrollVideoHero` in `src/app/page.tsx` (keep `seekable` on for files
encoded as above; without it, an ordinary file is played forwards to keep up instead).
`public/images/home-hero-poster.jpg` shows while the clips load. Visitors who turn on "reduce motion"
see a normal still hero instead. (`src/components/HeroVideo.tsx` is the earlier auto-playing reel,
still available to `PageHero` through its `videos` prop.)

## Product logos

`public/logos/` holds the Microsoft 365, Dynamics 365, Power Platform, Azure and Power BI icons
(from Wikimedia Commons). They're shown on the service cards to identify the products you work with.
Microsoft owns these trademarks: use them only to refer to the products, and don't add partner or
certification wording unless you hold that status. Which logos a service shows is set by `logos` in
`src/content/services.ts`; a service without logos falls back to its line icon.

## Contact form (FormSubmit)

The form sends enquiries through [FormSubmit](https://formsubmit.co) (free, no account) to the
address in `formEmail` in `src/config/site.ts`. Each enquiry arrives as an email with the visitor's
details in a table; pressing Reply answers the visitor directly.

**One-time activation:** the very first enquiry doesn't go through. FormSubmit emails that address
an activation link instead. Send yourself a test enquiry from the live site, click **Activate Form**
in that email, and every enquiry after that arrives normally. Check the spam folder if it doesn't show up.

## Publish

The site is hosted on [Vercel](https://vercel.com), connected to the GitHub repository
`Phagane/R-P-Consulting`. Every push to the `main` branch rebuilds and updates the live site by itself.

To check a build on your own computer first:

```powershell
npm run build
```

This writes the static site to the **`out/`** folder, which can also be uploaded to any web host.
