# KEVI — Men's Fashion Website Starter

This is a responsive front-end prototype for the KEVI men's fashion discovery brand.

## Preview
Open `index.html` in a browser. An internet connection is needed for Google Fonts and remote sample product photography.

## Included
- KEVI logo supplied by the owner
- Minimal luxury visual direction
- Men's fashion categories and style collections
- Product grid with category filters and price sorting
- INR display
- Feedback/review form UI
- Contact email: kevi.style9@gmail.com

## Important before public launch
This is a front-end prototype, not a production commerce platform.
- Sample product names, prices, images and retailer links are placeholders. Replace them with verified live products and valid affiliate links.
- The feedback form currently does not save submissions or send email.
- There is no live admin authentication or contributor access yet.
- Do not put a shared admin password or rely on a hidden URL. Build the owner/contributor system with Supabase Auth, server-side role checks, Row Level Security policies, audit logs and protected storage.
- Positive-review moderation should be transparent: do not suppress genuine negative feedback deceptively. Publish reviews according to clear moderation rules and applicable consumer-protection requirements.
- Add affiliate disclosures near product links and verify each affiliate programme's terms.

## Recommended production build
Next.js + Supabase (Auth, Postgres, Storage) + Vercel. Create `owner` and `contributor` roles. Contributors should only be able to create/edit their permitted product records; only the owner can manage roles, users, settings and all content.
