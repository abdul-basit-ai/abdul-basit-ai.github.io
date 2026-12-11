<div align="center">

# Abdul Basit · AI engineering portfolio

**AI and Applied ML engineering · Paris · Research, systems, and inspectable evidence.**

</div>

> **Problem.** A list of project names leaves readers guessing what was built, what was tested, and where to find the evidence.
>
> **Approach.** Lead with relevant experience and six applied-AI cases, expose evidence on the cards, and give every case a direct link, implementation context, an engineering decision, validation, and limits. Keep the research stories and interactive classifier available for deeper exploration.

<div align="center">

[Open the portfolio](https://abdul-basit-ai.github.io/) · [Selected work](https://abdul-basit-ai.github.io/#work) · [Run locally](#run-locally) · [Editing guide](#editing)

</div>

<p align="center">
  <img src="images/curiosity-landscape.webp" width="720" alt="Original illustrated landscape retained for portfolio social previews">
  <br>
  <sub>Original portfolio illustration retained for social previews. The live opening uses a compact introduction; the Curiosity Corner lets visitors teach a nearest-neighbour classifier.</sub>
</p>

## Explore the site

| Start here | What you can inspect |
| --- | --- |
| [Selected work](https://abdul-basit-ai.github.io/#work) | Six featured cases, with filters and a view-all control for all ten bilingual case studies. Each card exposes its evidence and current status. |
| [Experience and education](https://abdul-basit-ai.github.io/#background) | Orange Innovation, Rovactis Technologies, IBISC, edge AI and automation experience, plus Paris-Saclay and Bahria education. Credentials also appear in the opening. |
| [Orange research story](https://abdul-basit-ai.github.io/#orange-story) | Step through a simulated radio-site cascade and see how a graph model can detect abnormal traffic patterns. The displayed loads illustrate the mechanism. |
| [Plant monitoring and robotics](https://abdul-basit-ai.github.io/#robot-story) | Follow the leaf-classification work from preprocessing through CNN design and Raspberry Pi integration. The story includes a photograph of the cable-driven robot prototype. |
| [The Curiosity Corner](https://abdul-basit-ai.github.io/#playground) | Add Mint or Plum examples, change how many neighbours vote, and see the decision map change. The classifier runs locally in the browser. |
| [Research archive](https://abdul-basit-ai.github.io/#lab) | Browse the smaller implementations and research exercises behind the featured projects. |

## Selected work

| Project | Question the case study answers |
| --- | --- |
| [Robot imitation learning](https://abdul-basit-ai.github.io/#project/apple-picking) | How do data inspection, action timing, and a team comparison of SmolVLA, ACT, and Diffusion Policy support a physical pick? |
| [RNA–protein binding](https://github.com/abdul-basit-ai/AI-Bio-Hackathon) | Can structure-aware graph learning generalize to held-out RNA sequence neighbourhoods? |
| [Mo / Doctineers](https://github.com/abdul-basit-ai/Aws-Alan-Qovery-Hackathon---Doctineers) | How can scattered medical PDFs become source-linked evidence, review flags, and redacted follow-ups? |
| [Circuit Design Agent](https://github.com/abdul-basit-ai/Circuit-Design-Agent) | How can an agent coordinate reproducible electrical, control, and thermal simulations for a power converter? |
| [Playora](https://github.com/abdul-basit-ai/CODEX-Hackathon-2026) | How can a voice companion work with game state and legal moves? |
| [Finance Agent](https://github.com/abdul-basit-ai/Financial_Agentic_System) | How can a filing answer preserve the page, table cells, period, unit, and calculation that support it? |
| [Multimodal Fusion for Remote Sensing](https://github.com/abdul-basit-ai/Multimodal-fusion-remote-sensing) | How much does a vision-language model rely on the image when answering a question about satellite imagery? |
| [AI security experiments](https://abdul-basit-ai.github.io/#project/ai-security) | How can watermark localisation, model-endpoint comparisons, and unlearning results be evaluated and reproduced? |
| [FeedIntel](https://github.com/abdul-basit-ai/Hackathon-FEED-AI) | How can an analysis keep calculated metrics, model interpretation, and the available video sample traceable? |
| [SpatialForge](https://github.com/abdul-basit-ai/spatialforge-ai) | How can CAD authoring, five virtual assembly lessons, and manager-reviewed guidance work together? |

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
| Hiring hierarchy, featured cards, evidence panels, and responsive case layout | [`css/hiring.css`](css/hiring.css) |
| Source-pinned result plots and interface captures | [`images/projects/evidence`](images/projects/evidence); provenance below and source links in each project record. |
| Project workflow previews | [`js/project-workflows.js`](js/project-workflows.js), [`css/project-workflows.css`](css/project-workflows.css) |
| New project artwork and recent hackathon notes | [`js/recent-artwork.js`](js/recent-artwork.js), [`css/recent-work.css`](css/recent-work.css) |
| Visual styles and opening illustration | [`css/style.css`](css/style.css), [`css/first-impression.css`](css/first-impression.css) |
| Interactive research stories | [`js/network-story.js`](js/network-story.js), [`css/network-story.css`](css/network-story.css), [`js/plant-story.js`](js/plant-story.js), [`css/plant-story.css`](css/plant-story.css) |
| The Curiosity Corner | [`js/learning-playground.js`](js/learning-playground.js), [`css/learning-playground.css`](css/learning-playground.css) |
| CV downloads | [English PDF](Abdul_Basit_CV-en.pdf) · [French PDF](Abdul_Basit_CV-fr.pdf) |

## Content provenance

The ten case studies were checked against current public GitHub repository source and saved evaluation artifacts on 8 December 2026. No new awards, individual team ownership, production results, availability dates, language proficiency, or work authorization are inferred. Education, experience, and hackathon participation draw on the previously supplied CVs and project material. Article titles and summaries draw on the public [Medium feed](https://medium.com/feed/@basitmal36). Card artwork depicts workflows schematically; case-study figures are identified by their actual evidence type.

### Hiring and evidence refresh · 8 December

The portfolio targets early-career to early-mid-level AI and Applied ML engineering roles without asserting seniority. Finance Agent, Circuit Design Agent, vision, robotics, RNA binding, and AI security are the six default featured cases, in that order. The compact opening replaces the large landscape and duplicate project previews. All ten projects remain accessible through explicit filters; SpatialForge stays last in the full collection. Experience now follows featured work, before the two research stories. The French presentation follows the same structure.

The opening uses the concise statement about turning ideas into working AI systems. Its five credentials appear in the requested order: Orange Innovation (Internship, six months), Rovactis Technologies (AI Engineer, full-time, one year), IBISC (LLM/VLM project, six months), Paris-Saclay (MSc, two years), and Bahria University (electrical engineering). The user supplied the Rovactis dates as August 2023–July 2024; the experience section records those dates and the user-corrected attribution of the edge AI and robotics work to Rovactis. The separate Bahria research-assistant entry has been removed; Bahria remains under engineering education. On small screens the credentials stack for readability. Logo sources are [Orange’s official Boosted asset](https://boosted.orange.com/docs/5.3/assets/brand/orange-logo.svg), [Rovactis’s website](https://www.rovactis.com/), [the IBISC site header](https://www.ibisc.univ-evry.fr/), [Paris-Saclay’s logo page](https://www.universite-paris-saclay.fr/luniversite/media-et-communication/logos-de-luniversite-paris-saclay), and [Bahria’s official header emblem](https://www.bahria.edu.pk/Content/images/bu_logo.png). All five assets are stored locally with their proportions preserved. The former lab section and its navigation link use the explicit Hackathons label; Playora remains available in the full project collection and hackathon section.

Case URLs use `#project/<id>`, for example [Finance Agent](https://abdul-basit-ai.github.io/#project/finance). Links support opening in a new tab, reload, browser Back/Forward, Escape, focus restoration, and copying the case URL. A direct-link visit closes back to the work section without navigating away. Pip still flies in once, but its panel opens only after interaction.

- **Robotics:** the repository is now [Robotic-Arm-Imitation-Learning](https://github.com/abdul-basit-ai/Robotic-Arm-Imitation-Learning). V4 compares three policies on 57 training and 15 held-out demonstrations. Replay metrics and accelerated physical-pick footage are team results; Abdul’s previously documented inspection, timing, ACT-tooling, and offline-assistance work is stated separately. There is no scored hardware success rate, and training assets are private.
- **Finance Agent:** deterministic arithmetic, source provenance, and worker-recovery tests provide concrete engineering evidence. The revenue illustration uses a synthetic fixture; historical FinQA scores are not current real-filing quality results.
- **Circuit Design Agent:** the actual published-board comparison plots show both the 0.22 pp buck error and the less accurate 2.47 pp buck–boost result at a fixed 12 V. They use digitized published measurements, not new hardware experiments.
- **RNA binding:** retain the locked 0.407 versus 0.377 macro per-protein Spearman comparison. Later crystal-template GNN_prior results remain explicitly post-hoc.
- **Multimodal vision:** expose the controlled image-removal result and retain record-level split and aggregate-versus-individual limitations. Current figures replace older video references.
- **AI security:** add the public team project while distinguishing development candidate selection, public-split scores, reference-label comparisons, and exact checkpoint reproduction.
- **Mo, Playora, FeedIntel, SpatialForge:** preserve the synthetic-data, audio/usability, fixture-versus-live, and virtual-versus-physical limits respectively. Team context and upstream work are credited where relevant.

Imported assets are local, lazy-loaded in case dialogs, and pinned to reviewed public source revisions:

| Local asset | Source repository revision and original path |
| --- | --- |
| `ledger-revenue.svg` | Financial_Agentic_System `7567393` · `docs/assets/revenue-change.svg`; synthetic-fixture illustration |
| `voltforge-buck.png`, `voltforge-buck-boost.png` | Circuit-Design-Agent `a9cacf9` · `validation/evms/lm27402_evm/overlay_lm27402_evm.png`, `validation/evms/lm5175evm_hd/overlay_lm5175evm_hd.png` |
| `robotics-heldout.png` | Robotic-Arm-Imitation-Learning `67d3d7d` · `apple_il/results/v4/V2_heldout_accuracy.png` |
| `rna-results.png` | AI-Bio-Hackathon `c49f18a` · `MODEL/PRESENTATION/deck_v2/figures/final.png` |
| `vision-image-contribution.svg` | Multimodal-fusion-remote-sensing `9771588` · `docs/figures/image-contribution.svg` |
| `playora-chess.png` | CODEX-Hackathon-2026 `e393aa9` · `GAME/qa/final-chess-production.png`; actual interface capture |
| `security-watermarks.svg` | Meta-AI-Hackathon `affd45d` · `docs/figures/watermark-holdout.svg` |

The local capstone PDF remains excluded by `.gitignore`; only its previously published prototype photograph is used. Site source and imported SVGs contain no code comments, per repository instructions. Implementation and verification history remain in the single root [`worklog.md`](worklog.md).

### Orange research story

The story draws on sections 3.4.3, 3.6, and 4.1 of the [internship report](https://drive.google.com/file/d/1e9IQRd-5p9qpItNWWbcWwtw6fYggAEKN/view). The reported **0.963 AUROC** is for the five-day temporal model on the synthetic anomaly test set. The diagram's five-site loads are illustrative. Its final capacity-aware routing step is an exploratory extension. It redistributes 64 reconnecting users in proportion to spare capacity and leaves the original 16 disconnections in place.

### Plant monitoring and robotics story

The edge AI and robotics project is presented under Rovactis Technologies, following the user’s correction. The theory and implementation details come from the supplied capstone defense report. Pages 27–31 describe the data and deployment flow, pages 41–45 cover the camera and training setup, and Table 4.1 summarizes the model comparisons. The [prototype photograph](images/projects/plant-cdpr-hardware.jpg) comes from Figure 2.5. The final-year team is Abdul Basit, Aniqa Firdous, and Abdul Aziz.

The story compares a representative bottleneck from [ResNet50](https://arxiv.org/abs/1512.03385) with a representative depthwise-separable block from [MobileNet V1](https://arxiv.org/abs/1704.04861). The diagrams simplify the blocks to show how features move through their layers.

### The Curiosity Corner

The board starts with 16 examples and supports up to 64. Its cached decision field redraws when examples, neighbour count, or board size change. Visitors can query a point, add examples, undo an addition, or reset the board using pointer, touch, or keyboard input. Examples stay in the current page session.

## Accessibility and performance

Project case studies use native dialogs. Filters and learning modes expose their pressed state. Mobile navigation exposes its expanded state. Both stories provide pause and reset controls and stop playback offscreen or in hidden tabs. Reduced-motion preferences are respected. Pip flies in once, keeps its menu closed until interaction, and can play a locally synthesized chirp after an explicit user action.

The recorded browser checks covered English and French from 360 to 1440 pixels, including dialog focus, Escape, responsive navigation, language persistence, reduced motion, touch and keyboard use of the classifier, and asset/CV responses. The site has a [successful Pages deployment for the reviewed source revision](https://github.com/abdul-basit-ai/abdul-basit-ai.github.io/actions/runs/45369152856).

The December refresh was checked in Chrome at 360, 390, 768, 1024, and 1440 pixels in English and French: nine case studies, all five filter counts, all dialogs and focus restoration, source links, the walkthrough link, exclusive workflow animations, reduced motion, mobile taps/navigation, preserved story playback, and the classifier’s Ask default. No page errors or missing local assets were observed. Desktop and mobile visuals were reviewed.

The 8 December hiring refresh was verified locally in Chromium at the same five widths in both languages. All ten cases were checked in English and French, including direct links, reload, browser Back/Forward, Escape and focus restoration, source/evidence controls, imported figures, and mobile dialog width. Featured/all/category filters, clipboard feedback, both CV responses, retained story controls, Pip, keyboard and pointer classifier actions, and reduced motion passed. Direct-link close scrolls back to the work section, and workflow previews remain exclusive. No browser page errors or HTTP failures were observed. These local checks do not represent a new public deployment or an independent execution of the project repositories.

The subsequent compact-layout refinement was checked at all five widths in both languages and across all twenty case/language combinations. Finance Agent and Circuit Design Agent replace the earlier display names while retaining their existing case URLs. The vision case is third, six compact projects are featured, and the large opening landscape and duplicate project previews are removed. Pip remains in a small interactive dock. Final desktop and French mobile screenshots were inspected; no page errors, horizontal overflow, or HTTP failures were observed.

The 11 December credential update was checked at 360, 390, 521, 768, 1024, 1101, and 1440 pixels in English and French. The five-item order, supplied Rovactis role and dates, plain Internship label, logo loading, credential links, education branding, footer date, existing project dialog, and experience accordion passed. Desktop and French mobile screenshots were inspected, with no clipping, horizontal overflow, page errors, or HTTP failures observed.
