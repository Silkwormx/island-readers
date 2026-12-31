# Play Console checklist for Justine

This is a plain list. Nothing here publishes the app. Work through it when you are ready.

Official pages to keep open:
- Get started: https://support.google.com/googleplay/android-developer/answer/6112435
- Create the app: https://support.google.com/googleplay/android-developer/answer/9859152
- Testing rules for new personal accounts: https://support.google.com/googleplay/android-developer/answer/14151465
- Store graphics: https://support.google.com/googleplay/android-developer/answer/9866151
- Data safety: https://support.google.com/googleplay/android-developer/answer/10787469
- Families policy: https://support.google.com/googleplay/android-developer/answer/9893335

## 1. Create a developer account

1. Use a Google Account. You must be 18 or older.
2. Open Play Console and start sign-up.
3. Pay the one-time US$25 fee. Prepaid cards are not accepted.
4. Choose Personal or Organization.
   - Personal is tied to you as a person.
   - Organization needs a legal business and extra verification.
5. Complete identity verification. Google may ask for a government ID and a card in your legal name.
6. If this is a personal account created after 13 November 2023, Google currently requires a closed test with at least 12 testers opted in continuously for 14 days before you can apply for production. Organization accounts do not have that 12-tester rule. Confirm the rule on the testing page above on the day you apply, because Google can change it.
7. Personal accounts also need device verification in the Play Console mobile app before publishing.

## 2. Create the app

1. In Play Console, click Create app.
2. App name: Island Readers.
3. Package name: com.islandreadersapp.twa. Keep it. It cannot be reused.
4. Default language: English (United States), unless you want another default.
5. App, not game.
6. Free, unless you later decide otherwise. The current web app has no purchases.
7. Add the contact email from listing.md after you fill the placeholder.
8. Accept the required declarations, including Play App Signing.

## 3. Make an Android package

The Android package is a Trusted Web Activity built with Bubblewrap.

- Package name: com.islandreadersapp.twa
- versionCode: 1
- versionName: 1.0.0
- Target SDK: 36
- Live manifest: https://islandreadersapp.com/manifest.webmanifest

Upload the first AAB to Internal testing first. Internal testing is the small trusted-tester track.

## 4. Play App Signing and assetlinks.json

1. Keep Play App Signing on, which is the usual path for a new app.
2. The site already has `.well-known/assetlinks.json` with the upload key fingerprint for com.islandreadersapp.twa.
3. After turning on Play App Signing, copy Play's App signing key SHA-256 from Play Console (Setup, App signing) and add it as a second entry in sha256_cert_fingerprints, then publish the site, otherwise the app shows a browser address bar.
4. Do not invent a fingerprint. Use the value Play Console shows.
5. After the site is published, open https://islandreadersapp.com/.well-known/assetlinks.json and confirm it loads as JSON.

See store/play/ASSETLINKS-NEXT.md.

## 5. Store listing

Paste from store/play/listing.md after you confirm the text.

| Field | Where it lives |
| --- | --- |
| Title | listing.md |
| Short description | listing.md |
| Full description | listing.md |
| App icon 512 | store/play/icon-512.png |
| Feature graphic | store/play/feature-graphic-1024x500.png |
| Phone screenshots | store/play/screenshots/ |
| 7-inch tablet screenshots | store/play/tablet-7/ |
| 10-inch tablet screenshots | store/play/tablet-10/ |
| Privacy policy URL | https://islandreadersapp.com/privacy.html after deploy |
| Category | Education |
| Contact email | fill the placeholder in listing.md |

## 6. Content rating

Complete the IARC questionnaire honestly. The app is phonics practice with cartoon mascots. There is no violence theme, no user chat, and no ads. Answer from the real app, not from this checklist.

## 7. Target audience and Families

1. Open Target audience and content.
2. Choose the age groups you confirm. Suggested starting point: ages 5 to 8. The About page also talks about older readers revisiting foundations, so please decide.
3. If children are included, Families policy applies.
4. Designed for Families is optional. Teacher Approved is optional and not guaranteed.
5. Store listing and screenshots should match a children's reading app, which this one is.

## 8. Data safety answers from the code audit

These answers match the current web app code. Recheck them if the Android wrapper adds any SDK.

1. Does the app collect or share user data? For Play, "collect" means sending data off the device. The Island Readers code does not send progress, names, or recordings to an Island Readers server.
2. Data stored only on the device does not need to be declared as collected.
3. Microphone:
   - Read to Frill can record audio and keep it in IndexedDB on the device. The code does not upload it.
   - Say It Out Loud uses the browser speech recognition API. The app code does not save that audio. Some browsers may send speech to the browser maker. Confirm how you want to declare that.
4. No account data, because there are no accounts.
5. No ads, so no advertising ID use in this web app.
6. No location, contacts, or camera use in the code.
7. Privacy policy URL is required even if you declare that no data is collected.
8. Data deletion: users can reset progress in Settings, clear site data, or uninstall. There is no server account to delete.

If the wrapper adds crash reporting, analytics, or a login, stop and redo this form.

## 9. Ads declaration

Select that the app does not contain ads.

## 10. App access

The app does not require a login. Say that all content is available without an account. Grown-up Settings are on the Home screen.

## 11. Countries

Choose the countries you want. Start with the places where your families and school are, unless you want a wider release.

## 12. Release path

1. Internal testing with a few trusted adults.
2. If your personal account needs it, closed testing with at least 12 testers for 14 continuous days.
3. Apply for production access if Play asks.
4. Production release only after you are ready. This draft pull request does not publish anything.

## Decisions still needed

- Personal or organization account
- Contact email
- Target age group
- Speech recognition wording
- Countries
- Whether to opt in to Designed for Families
