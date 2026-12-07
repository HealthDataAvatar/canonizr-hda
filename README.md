![Canonizr](web/public/logo.webp)

# Canonizr

Document extraction pipeline. Converts any document into LLM-ready markdown.
Canonizr is part of the [Health Data Avatar](https://healthdataavatar.com) project.

> **The hosted Canonizr service is paused.** The portal and API at [canonizr.com](https://canonizr.com) are not currently available. The pipeline itself is open source and runs entirely on your own machine — follow the Quick Start below.

The entire pipeline can be run on-device, or you can pass certain jobs to external APIs.

## Quick Start

```bash
git clone https://github.com/HealthDataAvatar/canonizr-hda.git && cd canonizr-hda
./bin/setup.sh
canonizr up
```

Then convert a document:

```bash
canonizr convert document.pdf    # creates document.pdf.md
```

## What it does

Send any file in, get markdown out. PDFs with complex layouts, scanned documents, images, office files. Runs locally by default — optionally use an external API for image captioning.

See [filetypes.md](filetypes.md) for the full list of supported formats.

## CLI

If you have run `./bin/setup.sh` then `canonizr` will be added to your PATH.

```bash
canonizr convert <file>           # writes <file>.md, metadata to stdout
canonizr convert <file> -o -      # markdown to stdout (for piping)
canonizr convert <file> -o a.md   # custom output path
canonizr convert <file> -f        # overwrite existing output
canonizr convert <file> -q        # quiet, no job JSON
canonizr up [--fg]                # start the pipeline (--fg to keep in foreground)
canonizr down                     # stop the pipeline
canonizr health                   # check if the service is running
```

## Scripts

| Script | Purpose |
|---|---|
| `./bin/setup.sh` | One-time configuration (writes `.env`) |
| `./bin/setup.sh --minimal` | Setup without captioning or LibreOffice (~1 GB) |
| `./bin/setup.sh --maximal` | Setup with all optional services |

## Requirements

- Docker + Docker Compose
- ~1–8 GB disk depending on configuration

## Configuration

All configuration lives in `.env`. Copy from `.env.example` or run `./bin/setup.sh`.

### Captioning

Image captioning can run locally or via an external API:

| Mode | Config | Container needed? |
|---|---|---|
| **Off** | `CAPTIONING_ENABLED=false` | No |
| **Local** (default) | `CAPTIONING_ENABLED=true` | Yes — llama.cpp + Gemma 4 (~6 GB) |
| **API** | `CAPTIONING_ENABLED=true` + `CAPTIONING_ENDPOINT` + `CAPTIONING_API_KEY` | No |

For API mode, set these in `.env`:

```env
CAPTIONING_ENABLED=true
CAPTIONING_ENDPOINT=https://api.openai.com/v1/chat/completions  # must end with /chat/completions
CAPTIONING_API_KEY=sk-...
CAPTIONING_API_MODEL=gpt-4o
```

Any OpenAI-compatible endpoint works (OpenAI, Azure OpenAI, Nebius, etc.).

## Architecture

| Service | Role |
|---|---|
| **Gateway** | Format detection, routing, MarkItDown, pymupdf, Pillow |
| **Docling** | PDF layout analysis, table extraction, figure classification |
| **Captioning** | VLM for images, figures, scanned pages (local Gemma 4 or external API). Optional. |
| **LibreOffice** | Legacy format conversion (DOC, PPT, XLS, Apple formats). Optional. |

Only the gateway port is exposed. All services communicate internally over the Docker network.

## OpenClaw Integration

Canonizr can be used as an OpenClaw skill. See [skill/read-document/SKILL.md](skill/read-document/SKILL.md) for agent integration details.

## Repository layout

Running the pipeline yourself only needs `gateway`, `cli`, `bin`, `libreoffice` and `skill`. The rest of the repository is for the paused hosted service:

| Folder | Purpose |
|---|---|
| `portal` | Customer portal for the hosted API (accounts, keys, billing) |
| `sdks` | Python client for the hosted API |
| `infra` | Azure infrastructure (OpenTofu) for the hosted service |
| `web` | The canonizr.com website |
| `docs` | Internal design notes for the hosted service |

