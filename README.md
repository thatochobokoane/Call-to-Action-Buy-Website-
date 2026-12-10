# FIRST TAKE — Website Design and Development

**Primary slogan:** *We help you say what you mean.*

Complete static commercial website for **First Take**, built with semantic HTML5, modular CSS3, and Vanilla JavaScript—ready for immediate deployment on Vercel, Netlify, or any static host.

---

## Project Structure

```text
first-take-website/
├── index.html                  # Main commercial website & interactive quotation flow
├── privacy-policy.html         # Data protection & enquiry privacy policy
├── robots.txt                  # Search engine crawler directives
├── sitemap.xml                 # XML sitemap
├── vercel.json                 # Clean URLs & HTTP security headers for Vercel
├── README.md                   # Project documentation & deployment guide
└── assets/
    ├── css/
    │   ├── styles.css          # Core design system, typography & layout
    │   ├── animations.css      # Restrained heading animations & reduced-motion support
    │   └── responsive.css      # Mobile, tablet & desktop breakpoints
    ├── js/
    │   ├── navigation.js       # Sticky header, mobile menu & scroll spy
    │   ├── main.js             # Interactive 11-industry directory, FAQ accordion & analytics hooks
    │   └── forms.js            # Adaptive quotation form, validation, AJAX submission & WhatsApp/Email fallback
    ├── icons/
    │   └── favicon.svg         # Square charcoal & mustard-gold FT brand mark
    └── images/
        ├── hero-workstation.jpg
        ├── code-development.jpg
        ├── tablet-website.jpg
        ├── planning-strategy.jpg
        └── brand-storytelling.jpg
```

---

## Key Features Included

1. **Brand & Editorial Design System:** Monochromatic charcoal (`#242424`), deep black (`#0B0B0D`), metallic black (`#171719`), cream (`#F4F1EA`), and pure white (`#FFFFFF`) palette with restrained soft lilac (`#B7A6D9`) and bright yellow (`#F4E600`) accents, paired with **Cambria** primary typography and **DM Sans** UI controls.
2. **Interactive Industry Directory (11 Categories):** Visitors can switch between Educational Institutions, Churches, Real Estate, Cleaning & Domestic Staffing, Salons, Chefs & Catering, Influencers/Creators/MCs, Taxi & Transport, Business Consultants, Construction, and Other Businesses—with direct pre-fill into the quotation form.
3. **Adaptive Request a Quote Form:** Dynamically reveals industry-specific follow-up questions based on selected business categories, includes honeypot spam protection, submits via HTTPS AJAX (`formsubmit.co` routed to `thefirsttakels@gmail.com`), and generates pre-filled WhatsApp (`+266 6272 6849`) and Email fallback links if a browser blocks external form endpoints.
4. **Accessibility & Performance:** WCAG 2.2 AA contrast discipline, keyboard focus states, skip links, `prefers-reduced-motion` support, and optimised local photography.

---

## Deploying to Vercel

1. Extract `first-take-website.zip`.
2. Push the `first-take-website` folder to a GitHub, GitLab, or Bitbucket repository (or deploy directly via Vercel CLI with `vercel --prod`).
3. In Vercel, leave **Framework Preset** as `Other` (no build command required) and deploy.
4. Once your final custom domain is connected, update the `<loc>` URLs in `sitemap.xml` and `robots.txt` if needed.
