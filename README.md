# Vina Grozdana

Prezentacioni sajt porodične vinarije *Vina Grozdana* sa Fruške Gore.

- **Vlasnica / osnivač:** Tamara Stojimirov
- **Asortiman:** Osveta (crveno), Nije kraj (belo), Grozdana (roze)
- **Stack:** Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript
- **Hosting:** Vercel
- **Domen:** vinagrozdana.rs (planiran)

---

## Pokretanje lokalno

```bash
npm install
npm run dev
```

Sajt je dostupan na <http://localhost:3000>. Root URL `/` redirektuje na `/sr` (default lokalitet).

Build i provera:

```bash
npm run build
npm run start
```

---

## Struktura

```
src/
  app/
    page.tsx                       redirect → /sr
    layout.tsx                     globalni HTML, fontovi, metadata
    not-found.tsx                  404
    [locale]/
      layout.tsx                   header + footer + i18n bootstrap
      page.tsx                     POČETNA
      o-osnivacu/page.tsx          O OSNIVAČU (Tamara)
      o-brendu/page.tsx            O BRENDU
      asortiman/
        page.tsx                   ASORTIMAN (3 vina)
        [slug]/page.tsx            detalj vina (osveta | nije-kraj | grozdana)
      partneri/page.tsx            PARTNERI
      blog/
        page.tsx                   BLOG (lista postova)
        [slug]/page.tsx            jedan post
      drugi-o-nama/page.tsx        DRUGI O NAMA (press)
      kontakt/page.tsx             KONTAKT
  components/
    BrandMark.tsx                  placeholder logo (grožđe + wordmark)
    Header.tsx                     gornja navigacija + jezik
    Footer.tsx                     futer + linkovi + Instagram
    LanguageSwitcher.tsx           SR / EN
    SectionHeading.tsx             standardizovani naslov sa ornamentom
    Ornament.tsx                   zlatne dekorativne SVG linije
    WineCard.tsx                   kartica vina za asortiman
  lib/
    i18n.ts                        lokaliteti, getDictionary(), helperi
    dictionaries/
      types.ts                     tip Dictionary
      sr.ts                        srpski tekstovi
      en.ts                        engleski tekstovi
    content/
      wines.ts                     3 vina + opisi + tehnički podaci
      partners.ts                  AgroTV, Nije kraj poezija
      press.ts                     Neona.rs, AgroTV
      posts.ts                     blog postovi (1 demo)
public/
  images/
    wines/                         placeholder SVG-ovi za 3 vina
    founder/                       placeholder portret
    blog/                          (blog cover trenutno sa Unsplash-a)
    hero/                          (rezervisano)
```

---

## Kako zameniti placeholder slike pravim

Sve slike za sada su **SVG placeholder-i** koje treba zameniti pravim fotografijama.
Najlakši put je da samo prepišete fajlove istim imenom (i istom ekstenzijom),
ili dropujete `.jpg` / `.png` i ažurirate jednu liniju u `src/lib/content/wines.ts`.

### Vina

| Vino     | Trenutni fajl                          | Preporuka                          |
| -------- | -------------------------------------- | ---------------------------------- |
| Osveta   | `public/images/wines/osveta.svg`       | Drop `osveta.jpg` (vertikalno 3:4) |
| Nije kraj| `public/images/wines/nije-kraj.svg`    | Drop `nije-kraj.jpg`               |
| Grozdana | `public/images/wines/grozdana.svg`     | Drop `grozdana.jpg`                |

Ako menjate ekstenziju, ažurirajte `image:` polje u
[`src/lib/content/wines.ts`](src/lib/content/wines.ts).

### Osnivač

| Polje    | Trenutni fajl                          | Preporuka                          |
| -------- | -------------------------------------- | ---------------------------------- |
| Tamara   | `public/images/founder/tamara.svg`     | Drop `tamara.jpg` (4:5 portret)    |

Ažurirajte `src` u [`src/app/[locale]/o-osnivacu/page.tsx`](src/app/[locale]/o-osnivacu/page.tsx)
ako menjate ekstenziju.

### Logo

Trenutno se koristi **tipografski placeholder** u
[`src/components/BrandMark.tsx`](src/components/BrandMark.tsx) (SVG grozda + Marcellus wordmark).
Kada bude spreman pravi logo (PNG ili SVG), zamenite sadržaj komponente sa
`<Image src="/logo.svg" />`.

---

## Tekstualni sadržaj

Sav vidljivi tekst je u rečnicima:

- Srpski: `src/lib/dictionaries/sr.ts`
- Engleski: `src/lib/dictionaries/en.ts`

Podaci o vinima (tagline, opisi, sparivanja): `src/lib/content/wines.ts`.
Partneri: `src/lib/content/partners.ts`. Press: `src/lib/content/press.ts`.
Blog postovi: `src/lib/content/posts.ts`.

Da dodate novi blog post — samo dodajte novi objekat u `posts` array u
`src/lib/content/posts.ts`. Ruta `/sr/blog/<slug>` se automatski generiše.

---

## Deploy na Vercel

1. Push repo na GitHub (privatni repo je u redu).
2. Na <https://vercel.com> → **New Project** → izaberite repo.
3. Framework preset: **Next.js** (auto-detektuje se).
4. Build & Output postavke ostaju default — ništa se ne menja.
5. Deploy.

Posle prvog deploya:

- **Domen `vinagrozdana.rs`:** Vercel → Project → Settings → Domains → Add → unesite domen.
  Vercel će dati DNS zapise (`A` ili `CNAME`) koje treba podesiti na strani registratora.
- **Environment variables:** trenutno ih nema (sajt je čisto statičan).

---

## Boje i fontovi

- Boje su definisane u [`src/app/globals.css`](src/app/globals.css) kao CSS varijable
  (`--color-cream`, `--color-aubergine`, `--color-burgundy`, `--color-lilac-deep`,
  `--color-gold`...). Tailwind ih automatski ekspozira kao utility klase
  (`bg-cream`, `text-burgundy`, `border-taupe/40`, itd).
- Fontovi (`Cormorant Garamond`, `Marcellus`, `Inter`) se učitavaju preko
  `next/font/google` u [`src/app/layout.tsx`](src/app/layout.tsx) — ide self-hosting,
  bez poziva ka Google CDN-u u runtime-u.

---

## Sledeći koraci (predlog)

- Drop pravih fotografija vina (Osveta, Nije kraj, Grozdana) i Tamarinog portreta.
- Pravi logo (PNG ili SVG) → zameniti komponentu `BrandMark`.
- Kontakt forma sa Resend / Vercel API rute (kada bude tražena).
- Online prodaja (Shopify Lite ili custom checkout) — u kasnijoj fazi.
- SEO: dodati `sitemap.ts` i `robots.txt` rute pre lansiranja.
