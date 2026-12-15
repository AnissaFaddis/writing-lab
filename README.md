# Writing Lab: How to Use and Publish

## What's in this folder
Everything is in **one folder** (no subfolders), so it uploads to GitHub correctly however you drag it.
```
index.html        Home page (search + all topics)
style.css         All colors, fonts, and layout
site.js           Home-page search (the only JavaScript)
*.html            One file per topic (e.g., thesis-statements.html)
BLUEPRINT.md      The project plan
README.md         These instructions
```

## Open it on your computer
1. Unzip the folder.
2. Double-click `index.html`. It opens in your browser and works offline.

## Publish free on GitHub Pages (about 10 minutes)
1. Create a free account at github.com. (Check that your district allows it.)
2. Click **+** (top right) → **New repository**. Name it `writing-lab`, set it to **Public**, and click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Open your unzipped `writing-lab` folder, select **everything inside it** (Ctrl+A / Cmd+A), and drag it into the browser window.
5. Click **Commit changes**.
6. Go to **Settings** → **Pages**. Under "Branch," choose **main** and **/ (root)**, then click **Save**.
7. Wait 1–2 minutes and refresh. Your link appears at the top:
   `https://YOUR-USERNAME.github.io/writing-lab/`

## Add it to Buzz
- **Simplest:** add a link (or a link resource) to the GitHub Pages address.
- **Embedded (optional):** in a Buzz page's HTML editor, paste:
  ```html
  <iframe src="https://YOUR-USERNAME.github.io/writing-lab/" title="Writing Lab"
          style="width:100%; height:85vh; border:0;"></iframe>
  ```
  If it shows a blank box, your Buzz settings block embedding; use the link instead.

## Making changes later
- **Fix text on a page:** open the page's `.html` file in a text editor and edit between
  `PAGE CONTENT: edit below this line` and `END PAGE CONTENT`.
  Then re-upload that file on GitHub (Add file → Upload files). A file with the same name replaces the old one.
- **Change a section color:** edit the four colors at the top of `style.css`.
- **Add search words to a topic:** in `index.html`, edit that card's `data-keywords="..."`.

## Privacy
No logins, cookies, analytics, or forms. The search runs only in the student's browser.
