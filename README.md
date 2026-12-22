# Nick Waggoner Portfolio

A one-page portfolio built with HTML, JavaScript, and Tailwind CSS.

## Start with one edit

Open `index.html` and find the About comment. Change the intro, save the file, and refresh the page. Once you see that change, try replacing a project title and its link. For a link, `href` is where it goes. For an image, `src` is where the file lives.

| File or folder | What to edit there |
| --- | --- |
| `index.html` | Your intro, projects, links, and the order of the page. |
| `script.js` | The phrases in the heading and the behavior of the theme button and videos. |
| `css/input.css` | The shared underline, button outline, and project shapes. |
| `images/`, `icons/`, `videos/`, `docs/` | Photos, icons, gameplay clips, and the résumé. |

`css/output.css` is made by Tailwind. Edit `css/input.css` or the classes in `index.html`, then run the Tailwind command below.

## Preview and edit

Install the project tools once with `npm install`. Start the local server with `npm run serve` and open [localhost:8080](http://localhost:8080). Keep that terminal open while viewing the page.

Use the local server to review the page. Opening index.html directly as a file can block the image masks used by the portrait and social icons.

If you want to change CSS or add Tailwind classes, run this in a second terminal. It updates `css/output.css` when you save.

```powershell
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
```

## Publish

Before publishing to GitHub Pages, create the final stylesheet.

```powershell
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --minify
```

Publish the page, script, generated stylesheet, and the media folders the page links to. Open the published page and check that the résumé, video, and project links work.