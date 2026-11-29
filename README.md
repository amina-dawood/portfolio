# Amina Dawood | AI Automation Developer

A single-page portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally

Open `index.html` in a browser. Keep `style.css`, `script.js` and `assets/` alongside it. The site opens directly from disk and needs no install or build command.

## Add project screenshots

Export each screenshot as WebP and save it at the matching path below. Use dummy or fully redacted examples. Check that no real bill, name, address or account number is visible.

| Project | Image path |
| --- | --- |
| Utility Bill Decoder | `assets/images/utility-bill-decoder.webp` |
| General QA Agent | `assets/images/general-qa-agent.webp` |
| Lead Intelligence Workflow | `assets/images/lead-intelligence-workflow.webp` |
| AI Meeting Scheduler | `assets/images/ai-meeting-scheduler.webp` |
| RAG Knowledge Base Assistant | `assets/images/rag-knowledge-base-assistant.webp` |

Each card opens its full-size image in a lightbox. When replacing one, update its `alt`, `width` and `height` in `index.html`. The Utility Bill Decoder image illustrates the dummy JSON under **Sample output**.

## Page interactions

- The General QA Agent demo shows a YouTube thumbnail. Clicking **Watch 1 min demo** loads the privacy-enhanced player. Opening `index.html` directly uses the YouTube watch link.
- The hero draws the meeting workflow and loops a dot along the connections. The control in the preview pauses it.
- Sections and cards reveal on scroll. The top bar shows reading progress, and the navigation highlights the current section.
- Filter projects by **All**, **AI tools** or **n8n workflows**. Open a screenshot to zoom or pan. Close it with the X, Escape or an outside click.
- The four bill checks advance every three seconds while visible. Selecting a step stops the rotation.
- The theme follows the system until you choose light or dark in the navigation. Reduced motion disables animated reveals, hover lifts, fades, workflow movement and automatic step changes.

## Add project and profile links

In `index.html`, find the `<!-- enable when link is ready -->` comment next to the GitHub, Demo video, Upwork or LinkedIn link you want to use. Replace just the `#` in its `href` with the full HTTPS URL. The button appears automatically. Save and reload to check it.

## Deploy on GitHub Pages

1. Sign in to GitHub and choose **New repository**. These steps use the account `amina-dawood` and repository name `portfolio`. For a different account or repository, substitute its name in the URLs below.
2. Set the repository to **Public** for free Pages hosting. Create it empty by leaving the README, .gitignore and license options unselected.
3. Open a terminal in the folder containing `index.html`. Run the following commands with Git installed. Sign in to GitHub when Git prompts you.

   ```sh
   git init -b main
   git add index.html style.css script.js README.md assets/images/
   git commit -m "Add portfolio website"
   git remote add origin https://github.com/amina-dawood/portfolio.git
   git push -u origin main
   ```

4. In the repository, open **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Select **main** and **/(root)**, then select **Save**.
5. When the deployment finishes, open **Visit site** under **Settings > Pages**. For the example account and repository, the address is `https://amina-dawood.github.io/portfolio/`. Later pushes to `main` publish updates automatically.

GitHub's guide explains the branch and folder settings. [Configure a publishing source for GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Link previews

The share image is `assets/images/social-preview.png`. If you publish at a different URL, update the absolute site and image URLs in the `<head>` of `index.html` to match the address shown in **Settings > Pages**. Open the published image URL to check that it loads before sharing the site.
