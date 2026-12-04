# Trypillia Website

[![Deploy Website](https://github.com/trypillia/trypillia-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/trypillia/trypillia-website/actions/workflows/deploy.yml)
[![License: CSSM Unlimited License v2.0](https://img.shields.io/badge/License-CSSM%20Unlimited%20License%20v2.0-blue.svg?logo=opensourceinitiative)](LICENSE)

The official website and documentation for the Trypillia programming language, powered by [TrypSSG](https://github.com/trypillia/trypssg).

![Trypillia website preview](assets/website-preview.png)

## Developing

Make sure you have the [Trypillia](https://github.com/trypillia/trypillia-language) runtime and [TrypPM](https://github.com/trypillia/tryppm) installed, then install dependencies and start the local development server:

```sh
tryppm install
trypillia build.try serve --port 8000
```

## Building

To generate the production static site into `dist/`:

```sh
trypillia build.try build
```

## Project Structure

```
trypillia-website/
+-- build.try                 # TrypSSG build and dev server entry point
+-- trypssg.json              # Site configuration
+-- tryp.json                 # TrypPM package manifest
+-- content/                  # Markdown documentation (language guide & stdlib)
+-- partials/                 # HTML partials (landing, spec, packages, legal)
+-- layouts/BrandLayouts.try  # Site layouts (header, sidebar, rows, footer)
+-- data/docs-nav.json        # Navigation metadata for language and stdlib docs
\-- static/                   # Brand CSS, JS, SVG scenes, icons, install scripts
```

## Deployment

The website is automatically built with TrypSSG and deployed to GitHub Pages on every push to the `main` branch via [GitHub Actions](.github/workflows/deploy.yml).

## Contributing

Contributions are welcome and appreciated! Here's how you can contribute:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please make sure to update tests as appropriate and adhere to the existing coding style.

## License

This project is licensed under the CSSM Unlimited License v2.0 (CSSM-ULv2). See the [LICENSE](LICENSE) file for details.
