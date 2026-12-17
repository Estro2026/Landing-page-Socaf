# SOCAF Landing Pages

Un solo sistema di landing per le campagne Google Ads. Regole in [CLAUDE.md](CLAUDE.md).

## Stato

Fase G2: master lavapavimenti in preview locale, in attesa di review (G3). Nessun deploy.

Avvio: `node tools/build.js`, poi `python -m http.server 4173 -d dist`.

| Landing | Stato |
|---|---|
| lavapavimenti (master) | in review |
| spazzatrici | anteprima: `anteprima/spazzatrici/` |
| idropulitrici | anteprima: `anteprima/idropulitrici/` |
| lavapavimenti, test C | anteprima: `anteprima/lavapavimenti-test-noleggio/`; dal 17/12/2026 è la struttura definitiva di tutte le landing, quindi uguale alla lavapavimenti |
| aspiratori, lavastoviglie, lavatrici | in attesa di brief |

## Documenti

[Audit VI](docs/brand-audit.md) · [Design system](docs/design-system.md) · [Asset](docs/asset-register.md) · [Questioni aperte](docs/open-questions.md) · [Decisioni](docs/decisions.md) · [Tracking](docs/tracking.md)

## Workflow

Branch: `chore/bootstrap`, `feat/master-lavapavimenti`, `feat/landing-<slug>`, `fix/<tema>`. Nessun force push, merge automatico o deploy senza approvazione. Font e materiali riservati non entrano in Git.
