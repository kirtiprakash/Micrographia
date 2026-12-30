# Micrographia

**The science of seeing. From photons to knowledge.**

An open interactive laboratory for microscopy, spanning optical physics, biological specimens, instrumentation, computation and scientific inference.

Website: [kirtiprakash.github.io/Micrographia/](https://kirtiprakash.github.io/Micrographia/)

Companion project: [MLTools](https://kirtiprakash.github.io/MLTools/).

## Curriculum

The initial release contains 76 introductory laboratory views across 12 curriculum parts, eight subject themes, six virtual laboratory collections, eight research capstones, 11 protocol-planning guides and a learning atlas.

Each laboratory includes a scientific question, an explanation, an interactive analytical model, a parameter sweep, an investigation, assumptions and limitations, further reading, and downloadable CSV and Python notebook exports. Selected laboratories also include dedicated synthetic scientific illustrations.

## Run locally

No build process, package installation or external computational server is required.

Clone this repository and serve the root directory:

```sh
git clone https://github.com/kirtiprakash/Micrographia.git
cd Micrographia
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Structure

- `index.html`: shared site entry point and navigation
- `assets/curriculum.js`: laboratory registry, themes and analytical models
- `assets/library.js`: historical milestones, protocol guides, resources and capstones
- `assets/simulators.js`: analytical plots, synthetic illustrations and notebook/CSV exports
- `assets/app.js`: page rendering, navigation, search and focus mode
- `assets/style.css`: shared visual design
- `assets/mark.svg`: project mark
- `tests/check-models.cjs`: dependency-free numerical smoke tests

Stable links to individual laboratories use `?view=lab&id=31` (for example, confocal microscopy). Keep existing laboratory IDs stable.

## SMLM Data Atlas

The `?view=datasets` page reads the public-only catalogue in `data/datasets.json`. Raw data remain in Google Drive or their original archive. See [the publication workflow](docs/smlm-data-atlas.md) for metadata, approval, licensing and privacy controls.

## EPFL reference data

The `?view=epfl` page indexes the EPFL Super-Resolution Microscopy Hub. The public catalogue contains original EPFL URLs, not private Drive folders or redistributed data. It includes legacy unavailable pages marked explicitly. Run `node tests/check-epfl.cjs` to validate the index.

## Development and testing

With Node.js installed:

```sh
node tests/check-models.cjs
node tests/check-datasets.cjs
```

Also test changed pages in a real browser, including mobile navigation, focus mode, keyboard accessibility and export controls.

## GitHub Pages

In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. The included `.nojekyll` file allows the site to be served as static assets without the parent website's Jekyll build or minifier.

## Contributing and citation

Read [CONTRIBUTING.md](CONTRIBUTING.md) for scientific and software review expectations and [CONTRIBUTORS.md](CONTRIBUTORS.md) for credit. Citation metadata is in [CITATION.cff](CITATION.cff).

## Scientific scope

This is an initial educational release, not a validated instrument-design package or a collection of experimentally validated wet-lab procedures. Numerical models are introductory approximations; synthetic examples are labelled. Independent scientific review, experimental benchmarking, protocol-specific validation and appropriate safety procedures are required before laboratory use.

## Licence

The repository's existing MIT licence is retained. External papers, datasets, photographs and resources remain subject to their respective licences and terms. No additional licence for third-party materials is implied.

## Migration

The standalone repository was seeded with a snapshot of the Micrographia subdirectory of the academic website, at source commit `8c8684214d2bf1d4bf8e402769b28b7a942c574d`. The source site is retained as a backup until standalone publication is confirmed. Development should take place here, not in the old subdirectory.
