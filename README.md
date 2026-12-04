# Abdul Basit · AI engineering portfolio

**A bilingual portfolio of applied research, AI systems, and interactive experiments.**

> **Problem.** A list of project names leaves readers guessing what was built, what was tested, and where to find the evidence.
>
> **Approach.** Give each selected project a short case study that explains its question, implementation, outcome, and limits. Let visitors explore two research stories and change the inputs to a small classifier in their browser.

[Open the portfolio](https://abdul-basit-ai.github.io/) · [Selected work](https://abdul-basit-ai.github.io/#work) · [Run locally](#run-locally) · [Editing guide](#editing)

<p align="center">
  <img src="images/curiosity-landscape.webp" width="720" alt="Original illustrated landscape from the portfolio's Curiosity Corner">
  <br>
  <sub>Original illustration from the Curiosity Corner, where visitors can teach a nearest-neighbour classifier.</sub>
</p>

## Explore the site

| Start here | What you can inspect |
| --- | --- |
| [Selected work](https://abdul-basit-ai.github.io/#work) | Six bilingual case studies with project-specific workflow previews, source links, and a short account of each project's validation. |
| [Orange research story](https://abdul-basit-ai.github.io/#orange-story) | Step through a simulated radio-site cascade and see how a graph model can detect abnormal traffic patterns. The displayed loads illustrate the mechanism. |
| [Plant monitoring and robotics](https://abdul-basit-ai.github.io/#robot-story) | Follow the leaf-classification work from preprocessing through CNN design and Raspberry Pi integration. The story includes a photograph of the cable-driven robot prototype. |
| [The Curiosity Corner](https://abdul-basit-ai.github.io/#playground) | Add Mint or Plum examples, change how many neighbours vote, and see the decision map change. The classifier runs locally in the browser. |
| [Research archive](https://abdul-basit-ai.github.io/#lab) | Browse the smaller implementations and research exercises behind the featured projects. |

## Selected work

| Project | Question the case study answers |
| --- | --- |
| [VoltForge](https://github.com/abdul-basit-ai/Pyspice-Openfoam-agent) | How can an agent coordinate reproducible electrical, control, and thermal simulations for a power converter? |
| [Playora](https://github.com/abdul-basit-ai/CODEX-Hackathon-2026) | How can a voice companion work with game state and legal moves? |
| [Financial Agentic System](https://github.com/abdul-basit-ai/Financial_Agentic_System) | How can retrieval and auditable arithmetic answer a question from financial evidence? |
| [Multimodal Fusion for Remote Sensing](https://github.com/abdul-basit-ai/Multimodal-fusion-remote-sensing) | How much does a vision-language model rely on the image when answering a question about satellite imagery? |
| [FeedIntel](https://github.com/abdul-basit-ai/Hackathon-FEED-AI) | How can an analysis keep calculated metrics, model interpretation, and the available video sample traceable? |
| [SpatialForge](https://github.com/abdul-basit-ai/spatialforge-ai) | How can a browser-based assembly guide check a part's position, rotation, and prerequisites? |

## Run locally

Serve the repository root with Python and open [the local site](http://127.0.0.1:8080/).

```sh
python -m http.server 8080 --bind 127.0.0.1
```

The site uses static HTML, CSS, and browser JavaScript. GitHub Pages serves the files directly with [`.nojekyll`](.nojekyll). The canonical site URL is declared in [`index.html`](index.html). If you connect a domain you own, update the canonical and Open Graph URLs after following the [GitHub Pages custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Editing

| Change | Files |
| --- | --- |
| Page order, static English and French copy, article cards, and the footer date | [`index.html`](index.html). Keep the footer's visible date and `datetime` aligned. |
| Project case studies and archive | [`js/projects.js`](js/projects.js). Paired strings list English first, French second. |
| Project filters, dialogs, language persistence, navigation, and Pip | [`js/script.js`](js/script.js), [`js/bird-flight.js`](js/bird-flight.js) |
| Project workflow previews | [`js/project-workflows.js`](js/project-workflows.js), [`css/project-workflows.css`](css/project-workflows.css) |
| Visual styles and opening illustration | [`css/style.css`](css/style.css), [`css/first-impression.css`](css/first-impression.css) |
| Interactive research stories | [`js/network-story.js`](js/network-story.js), [`css/network-story.css`](css/network-story.css), [`js/plant-story.js`](js/plant-story.js), [`css/plant-story.css`](css/plant-story.css) |
| The Curiosity Corner | [`js/learning-playground.js`](js/learning-playground.js), [`css/learning-playground.css`](css/learning-playground.css) |
| CV downloads | [English PDF](Abdul_Basit_CV-en.pdf) · [French PDF](Abdul_Basit_CV-fr.pdf) |

## Content provenance

Case-study copy was curated from the six linked public project repositories in November 2026. Education, experience, and hackathon participation draw on the supplied CVs and project material. Article titles and summaries draw on the public [Medium feed](https://medium.com/feed/@basitmal36). Project illustrations depict workflows schematically. For current setup and feature status, use the linked project repositories.

### Orange research story

The story draws on sections 3.4.3, 3.6, and 4.1 of the [internship report](https://drive.google.com/file/d/1e9IQRd-5p9qpItNWWbcWwtw6fYggAEKN/view). The reported **0.963 AUROC** is for the five-day temporal model on the synthetic anomaly test set. The diagram's five-site loads are illustrative. Its final capacity-aware routing step is an exploratory extension. It redistributes 64 reconnecting users in proportion to spare capacity and leaves the original 16 disconnections in place.

### Plant monitoring and robotics story

The theory and implementation details come from the supplied capstone defense report. Pages 27–31 describe the data and deployment flow, pages 41–45 cover the camera and training setup, and Table 4.1 summarizes the model comparisons. The [prototype photograph](images/projects/plant-cdpr-hardware.jpg) comes from Figure 2.5. The final-year team is Abdul Basit, Aniqa Firdous, and Abdul Aziz.

The story compares a representative bottleneck from [ResNet50](https://arxiv.org/abs/1512.03385) with a representative depthwise-separable block from [MobileNet V1](https://arxiv.org/abs/1704.04861). The diagrams simplify the blocks to show how features move through their layers.

### The Curiosity Corner

The board starts with 16 examples and supports up to 64. Its cached decision field redraws when examples, neighbour count, or board size change. Visitors can query a point, add examples, undo an addition, or reset the board using pointer, touch, or keyboard input. Examples stay in the current page session.

## Accessibility and performance

Project case studies use native dialogs. Filters and learning modes expose their pressed state. Mobile navigation exposes its expanded state. Both stories provide pause and reset controls and stop playback offscreen or in hidden tabs. Reduced-motion preferences are respected. Pip flies in once and can play a locally synthesized chirp after an explicit user action.

The recorded browser checks covered English and French from 360 to 1440 pixels, including dialog focus, Escape, responsive navigation, language persistence, reduced motion, touch and keyboard use of the classifier, and asset/CV responses. The site has a [successful Pages deployment for the reviewed source revision](https://github.com/abdul-basit-ai/abdul-basit-ai.github.io/actions/runs/45369152856).
