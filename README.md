# simple-ticket-validate

Require a ticket or issue key in the pull request title or body.

## Usage

```yaml
name: Simple Ticket Validate
on:
  pull_request:

permissions:
  contents: read
  pull-requests: write

jobs:
  simple-ticket-validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dmytropaduchak/simple-ticket-validate@v0.1.0
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
```

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `github-token` | `${{ github.token }}` | Token for PR API + sticky comment |
| `fail-on` | `none` | `none` / `medium` / `high` |

## Develop

```bash
npm install && npm run build
```
