# Resources created for this run

- Permanent local repository at `/Users/morgan/Developer/ai-that-might-work`.
- Authorized private GitHub repository at https://github.com/hellofrommorgan/ai-that-might-work.
- Source clone `/Users/morgan/.hermes/cache/scratch/ai-that-works-source` and API snapshot `/Users/morgan/.hermes/cache/scratch/ai-that-works-tree.json` were removed after clean-clone identity and preserved raw hashes passed verification.
- Hermes delegation logs under `/Users/morgan/.hermes/cache/delegation/live/deleg_68b65ecb/` and `/Users/morgan/.hermes/cache/delegation/live/deleg_75c318a5/`.
- Bun installs the `marked` build dependency in the permanent repository. It is not a runtime dependency of the deployed site.
- Temporary upload ref `refs/heads/atlas-upload-staging`, its alternate Git index, upload script, and state were removed after exact tree comparison with published main. The remote retains only `main`.

The temporary static servers on `127.0.0.1:4173`, Hermes processes `proc_cb70a517d53f` and `proc_0241f101bb7d`, were stopped after browser verification. Isolated headless Chrome instances close after each test run. Durable screenshots live in `audit/screenshots/`; browser reports live in `audit/browser-verification.json`. No production deployment, public site, paid service, container, or VM has been created.

## Local redesign

- Original local app server `78075` closed requests without a response because its inherited log pipe no longer worked. It was stopped after checking the exact task-owned command. Replacement persistent Hermes server `proc_d568fdaeb128`, initial process `12851`, serves `127.0.0.1:4173` with file-backed logs in `/Users/morgan/.hermes/cache/scratch/aitmw-redesign-server.log`.
- Impeccable visual Q&A used `http://127.0.0.1:56069/`, question key `9eac2955`. User locked Analysis bench. The question server closed after the answer; payload and exact choice are preserved in `audit/redesign/`.
- Direction studies and self-hosted preview fonts live under `.impeccable/mocks/decision/`. Their renders are documented in `audit/redesign/direction-render.json`; each preview browser was closed.
- Reproducible preview generator `/Users/morgan/.hermes/cache/scratch/aitmw-redesign-directions.py` and temporary reduced preview `/Users/morgan/.hermes/cache/scratch/aitmw-analysis-bench-preview.png`.
- Redesign workflow, choice payload, font-source ledger, and decision trail live under `audit/redesign/`.
- Baseline worker completed `audit/redesign/baseline.json` and 18 captures, then closed Chrome. The visualization worker failed at the provider but saved `audit/redesign/visualization-sketch.md`, which the parent inspected. Neither changed app or corpus files. Their reported original-server state is historical; the replacement server above is current.
- First redesign QA used `proc_6502b4018ce7`, closed its isolated Chrome, and wrote `audit/redesign/browser-round-1.json` with 51 passing checks and 44 captures. No browser process remains from this run.
- Temporary review contact sheets and reduced JPEGs are under `/Users/morgan/.hermes/cache/scratch/aitmw-redesign-*` and `aitmw-review-*`. They are review inputs, not shipping imagery.
- `audit/redesign/baseline/legacy-verify-browser.mjs` preserves the old surface-specific browser suite. `scripts/verify-browser.mjs` now invokes the new behavior-equivalent suite instead of retaining stale selectors.
