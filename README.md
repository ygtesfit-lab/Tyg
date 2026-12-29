# MusicCash — Expo starter app

A cross-platform React Native starter for Android and iOS. Includes a polished demo UI for a music discovery player, liked songs, playlist example, premium offer, ad placement placeholder, and admin dashboard mockup.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npx expo start`.
4. Scan the QR code with Expo Go, or use an Android/iOS simulator.

## Important: this is a prototype, not a production streaming service
- Playback controls are UI-only; integrate `expo-audio` or a licensed streaming SDK and connect track URLs.
- Replace demo tracks with music you own or have distribution/streaming rights to.
- Display ads: the app now includes clearly labeled sponsored display-ad placements on Home and Library. These are visual placeholders, not live paid ads. Integrate a supported mobile ad SDK (for example, Google Mobile Ads via a compatible Expo development build), use test ad unit IDs during development, then your approved production ad unit IDs, and comply with consent/privacy requirements.
- Premium button is a placeholder. Implement Apple In-App Purchase and Google Play Billing; digital subscriptions generally must use platform billing under store rules.
- Admin dashboard uses sample zero-values. Build a secure backend, authentication, admin roles, analytics and audited financial records.
- Add privacy policy, terms, account deletion, content moderation/reporting, and required Canadian/international privacy disclosures before launch.
- Do not pay users for streams or promise earnings unless you have a lawful, funded rewards model and fraud controls.

## Suggested production architecture
- App: Expo / React Native
- Backend: Supabase or Firebase (auth, database, storage, server functions)
- Media: licensed catalogue / distributor API; signed playback URLs
- Subscriptions: Apple StoreKit + Google Play Billing
- Ads: mobile ad network SDK with consent management
- Admin: protected web dashboard with role-based access

## Before publishing
Change `com.yourcompany.musiccash` to a bundle/package ID you control, add store assets, test billing and ad consent in sandbox, and complete Apple App Store / Google Play review requirements.
