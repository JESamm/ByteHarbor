# ByteHarbor

A responsive, dark-themed software library website starter built with plain HTML, CSS, and JavaScript. No build step or framework is required.

## Run locally

1. Extract the folder.
2. Open `index.html` in a modern browser.
3. For local development, you can also run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Adding a real software download

1. Put the release archive or installer inside the `downloads/` folder. Example: `downloads/clipforge-0.1.zip`.
2. Open `app.js` and find the matching software object in the `software` array.
3. Set its `downloadUrl` to the relative path, for example:

   ```js
   downloadUrl: 'downloads/clipforge-0.1.zip'
   ```

4. Update the version, supported systems, requirements, status, and release date in that same object.
5. Set `statusClass: 'ready'` and `status: 'Available'` once the package is genuinely ready to distribute.

The download action becomes active automatically when `downloadUrl` has a value. Keep the package filename and path case-sensitive on Linux hosting.


## Important launch notes

- The catalogue contains clearly marked roadmap/demo concepts to show how a multi-software catalogue will look. The site does not list or distribute applications until their data is provided through the intended catalogue backend.
- The `hello@byteharbor.example` address is a placeholder. Replace it with a real contact address before publishing.
- This is a front-end starter. It does not yet include user accounts, an admin upload dashboard, a database, analytics, malware scanning, or automatic software updates.
- For a public software directory, publish checksums (such as SHA-256), release notes, publisher details, and clear system requirements for each downloadable build. Scan packages before publishing and distribute only software you have the rights to share.
- If you deploy on static hosting (such as GitHub Pages), files in `downloads/` can be served as direct downloads, subject to the host's file-size limits and acceptable-use rules. For larger releases, use object storage or a dedicated release host and place its direct URL in `downloadUrl`.

## Project structure

```text
byteharbor-site/
├── index.html
├── styles.css
├── app.js
├── README.md
└── downloads/
    └── .gitkeep
```
