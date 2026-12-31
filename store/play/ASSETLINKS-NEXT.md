# Digital Asset Links

The site file is `.well-known/assetlinks.json`.

The live URL will be:

https://islandreadersapp.com/.well-known/assetlinks.json

GitHub Pages for this site already has `.nojekyll`, so the `.well-known` folder is served. Pages currently serves `.json` files as `application/json`.

The file now contains the upload signing key fingerprint for package `com.islandreadersapp.twa`.

After Play App Signing is on, copy Play's App signing key SHA-256 from Play Console (Setup, App signing) and add it as a second entry in `sha256_cert_fingerprints`. Then publish the site. If that Play fingerprint is missing, the installed app shows a browser address bar.
