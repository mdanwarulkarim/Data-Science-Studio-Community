# Data Science Studio — Community Edition

A focused, bilingual visual-learning companion to [Data Science Studio](https://data-science-studio-karim.netlify.app/), maintained by Md. Anwarul Karim.

**Community release v0.1.0** — a new, clean-history edition, not a mirror of the full production website.

- 240 visual concept cards spanning Mathematics (20), Statistics (50), Regression (50), Machine Learning (49), Deep Learning (60), Fuzzy Logic (10) and Transformers (1).
- English and Bangla concept labels and navigation. Scientific labels and some technical terms remain English.
- Seven independent, interactive teaching labs (vectors, summary statistics, simple linear regression, classification thresholds, sigmoid, triangular membership, attention softmax).
- Nine deterministic fictional datasets with local CSV download and preview; no student data is uploaded.
- No accounts, advertising, telemetry, remote dataset loading, or paid service dependencies. The browser performs calculations locally. The only intentional external link is the full Studio website.

## Run from source

Install a supported Node version (Vite requires Node 20.19+, 22.12+ or newer; this candidate was checked on Node 24.24.0). From the project directory:

```sh
npm ci
npm run dev
```

Open the localhost address printed by Vite. To verify and produce the static release:

```sh
npm run check
npm test
npm run build
npm run preview
```

The optional browser smoke test can be run using Python and Playwright:

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser_smoke.py
```

The build is safe to serve below a repository subpath (relative assets). This project is not connected to the existing Netlify deployment.

## Learn with the community edition

1. Search or filter the 240 concept cards. Pick a subject and use its lab to change one input.
2. Reset the lab and compare the outputs. The labs are teaching illustrations rather than full scientific models.
3. Open Datasets and download a fictional practice CSV to use with Python, R or a spreadsheet.
4. For complete lessons, quizzes and the broader curriculum, use the full Studio linked above.

## Evidence and limitations

The supplied source was checked with TypeScript, a production build, and nine automated test groups including rendering all 480 language/card combinations; dataset repeatability; and numerical reference checks. Browser smoke tests are provided but were not executed successfully in the preparation environment because the Chromium executable was unavailable. See `docs/RELEASE.md` for scope and outstanding checks. The concepts are memory aids, not a peer-reviewed textbook.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Report errors with the subject, concept name, language, expected behaviour and a minimal reproducible example. Do not include personal or patient information. Suggestions are welcome. If you use the project, please share specific feedback about the concepts or labs that helped you, or report an error. A GitHub star is appreciated if you genuinely find the project useful.

- [Report a bug or learning issue](https://github.com/mdanwarulkarim/Data-Science-Studio-Community/issues/new?template=learning-feedback.md)
- [Suggest an improvement](https://github.com/mdanwarulkarim/Data-Science-Studio-Community/issues/new?template=feature-request.md)
- Teachers and students: share which topic you used, what you learned, and what could be clearer. Please avoid posting personal information.

## License status

Original source code and included graphics are licensed under the [MIT License](LICENSE). The generated fictional data rows retain their existing CC0 1.0 dedication. Third-party dependencies retain their upstream licenses. See [provenance](docs/PROVENANCE.md).
