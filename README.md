# Update courses and employers

## Add or edit a course

1. Open `src/data/courses.json` and add or edit a course object.
2. Set `id`, `name`, `university`, `startDate`, `endDate`, `link`, `credits`,
   `description`, `languages`, and `discipline`.
3. Use `YYYY` or `YYYY-MM` for dates, or `null` if unknown. Set `discipline` to
   `computer science`, `math`, or `other`.
4. Enter the description without quotation marks; the page adds them.
5. List language and tool names in `languages`. The degree card automatically
   shows each unique name used across all courses.
6. To add logos, update `src/main.js`:
   - University: add its exact name and either a local image import or image URL
     to `universityLogos`.
   - Language/tool: add a local image import to `localLanguageLogos` or an image
     URL to `languageLogos`.

## Add or edit an employer

1. Open `src/data/employers.json` and add an object with `name`, `description`,
   `startDate`, `endDate`, `link`, `logo`, and `languages`.
2. Use `YYYY` or `YYYY-MM` for dates, or `null` if unknown. Append new employers
   to the bottom of the file to show them first.
3. For a local logo, add the image to `src/assets/employers/` using a filename
   based on the employer name, such as `textilia.svg`.
4. For a hosted logo, add the employer name and image URL to `employerLogos` in
   `src/config.js`.

## Preview and check

1. Install Node.js 20.19+ or 22.12+; run `npm install` once.
2. Run `npm run dev` and open the local URL printed by Vite.
3. Run `npm run lint` to check the source.

## Publish

1. Run `npm run build` to update `docs/`.
2. Configure GitHub Pages to publish from the repository's `docs/` folder.
3. Commit and push when ready:

   ```sh
   git add README.md index.html src package.json package-lock.json vite.config.js eslint.config.js docs
   git commit -m "Update personal website"
   git push
   ```
