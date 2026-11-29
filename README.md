# Amina Dawood | AI Automation Developer

A single-page portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally

Open `index.html` in a browser. Keep `style.css`, `script.js` and `assets/` alongside it. The site opens directly from disk and needs no install or build command.

## Add project screenshots

Export each screenshot as WebP and replace the one-pixel file at the matching path below. Use dummy or fully redacted examples. Check that no real bill, name, address or account number is visible.

| Project | Image path |
| --- | --- |
| Utility Bill Decoder | `assets/images/utility-bill-decoder.webp` |
| General QA Agent | `assets/images/general-qa-agent.webp` |
| Lead Intelligence Workflow | `assets/images/lead-intelligence-workflow.webp` |
| AI Meeting Scheduler | `assets/images/ai-meeting-scheduler.webp` |
| RAG Knowledge Base Assistant | `assets/images/rag-knowledge-base-assistant.webp` |

Reload the page and scroll to the project. Its image replaces the labeled placeholder. In `index.html`, update that project's `data-alt` to describe the screenshot you added.

## Add project and profile links

In `index.html`, find the project title or contact link you want to update.

- For a project's **GitHub** button, replace `href="#"` on its `data-placeholder` link with the full HTTPS repository URL.
- For **Demo video**, set the `data-demo` link's `href` to the full HTTPS video URL. Keep the `hidden` attribute. The script shows the button once it has a video link.
- For **Upwork** and **LinkedIn**, replace each contact link's `href="#"` with the corresponding HTTPS profile URL.

Save and reload to check the links.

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
