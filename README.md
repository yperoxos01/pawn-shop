# Numis Starter (Next.js + Prisma + Tailwind)

MVP app για άμεσες πωλήσεις **συλλεκτικών χαρτονομισμάτων** με:
- App Router (Next.js 14)
- Prisma + SQLite (τοπική ανάπτυξη)
- Tailwind UI
- Βασικό κατάλογο, σελίδα προϊόντος, **Make an Offer** API με auto-accept threshold

## 1) Requirements
- Node.js >= 18
- pnpm ή npm ή yarn

## 2) Setup
```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Μετά, άνοιξε **http://localhost:3000**.

## 3) Πού να βάλεις το περιεχόμενό σου
- **prisma/seed.cjs**: Αρχικά δείγματα. Βάλε τα δικά σου listings.
- **/app/note/[id]/page.tsx**: Σελίδα προϊόντος
- **/app/page.tsx**: Αρχική/λίστα
- **/app/api/offer/route.ts**: Υποβολή προσφορών (JSON)

## 4) Auto-accept κανόνας
Στο component `OfferForm` περνάμε `minAccept` (π.χ. 85% του ask). Ό,τι ίσο/πάνω → μήνυμα "auto-accepted".
Στον πραγματικό κόσμο θα:
- αποστέλλεις email/επιβεβαίωση,
- δημιουργείς Order,
- προχωράς σε checkout (Stripe/Viva/PayPal).

## 5) Επόμενα βήματα (προαιρετικά)
- Stripe checkout session
- Προσθήκη ρόλων Seller/Admin
- Uploadcare/Cloudinary για εικόνες
- Algolia/Typesense για search
- i18n (el/en) routing
- RSS/feeds για νέες καταχωρήσεις
- Export σε MA-Shops/Delcampe

Καλή αρχή!
