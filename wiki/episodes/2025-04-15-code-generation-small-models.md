---
{
  "id": "aitw-003",
  "title": "S01E03 – Code Generation with Small Models",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-12",
  "tags": [
    "performance",
    "context-engineering",
    "structured-output",
    "tooling"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/README.md",
      "note": "[1] Pinned episode overview."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/meta.md",
      "note": "[2] Episode metadata."
    },
    {
      "path": "raw/captions/2025-04-15-code-generation-small-models.txt",
      "url": "https://youtu.be/KJkvYdGEnAY",
      "note": "[3] Recovered YouTube captions read completely; automatic transcription may contain errors."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/agent/baml_src/generate_diff.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/baml_src/generate_diff.baml",
      "note": "[4] Pinned authored code inspected, not executed."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/agent/baml_src/clients.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/baml_src/clients.baml",
      "note": "[5] Pinned authored code inspected, not executed."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/agent/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/hello.py",
      "note": "[6] Pinned authored code inspected, not executed."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/agent/utils.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/utils.py",
      "note": "[7] Pinned authored code inspected, not executed."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/agent/test_utils.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/test_utils.py",
      "note": "[8] Pinned authored code inspected, not executed."
    },
    {
      "path": "raw/upstream/2025-04-15-code-generation-small-models/project/calculator.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/project/calculator.py",
      "note": "[9] Pinned authored code inspected, not executed."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A historical code-editing session that separates diff generation, patch matching, syntax checks, and model routing, without completing the full agent.",
  "relationships": [
    {
      "target": "model-selection",
      "type": "discusses",
      "evidence": "[1] Explicit focus on small models and gradual replacement of large models."
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "[1] Context window management is an explicit topic heading."
    }
  ]
}
---

# Code generation with small models

## Synopsis

In the April 15, 2025 session, Dex and Vaibhav study targeted edits to an existing calculator rather than building an application from scratch.[1][2][3] They assume clear instructions and the relevant files are already available, then separate generating changes, applying them, and validating the result. Finding those files remains an unsolved upstream problem.[3]

## Findings

The live prompt demonstration asks for exponentiation support in `calculator.py`. Vaibhav starts with GPT-4o, adds update notes and file names, and moves toward several small diffs.[3] At 23:17 through 28:30, he switches to a smaller model and adjusts the output format. Triple-backtick multiline code avoids asking the model to escape code inside ordinary quoted JSON strings. The demo still produces imperfect changes, including an exponentiation function in the wrong place.[3]

The authored `Diff` schema has `update_notes` and `updated_code` arrays. `GenerateDiff` accepts instructions, a file name, and current code, requests small diffs, and returns `Diff[]`.[4] However, the pinned function uses `CustomGPT4o`, whose configuration names `gpt-4o`. It is not a captured small-model-only agent.[4][5]

The proposed patch workflow matches each change against the current file, applies it, and checks Python syntax with an AST. Exact matching, approximate matching, and an LLM-assisted fallback are discussed alternatives. If no match can be found, the workflow should abort and return an observation rather than retry indefinitely.[3] Syntax validation cannot prove imports exist or that the program behaves correctly. The hosts discuss separate import/install handling and bounded repair loops at 33:53 through 43:18.[3]

Context management is another explicit design choice. Failed attempts and repair messages can remain temporary, while the continuing context keeps the corrected result. Observations about unfixable errors inform downstream steps and should be cleared once they no longer matter.[3] This connects the session to [[context-engineering]].

## Implementation lessons

Editorial recommendation. Use deterministic syntax and import inspection before assigning those tasks to a model. The captured `find_imports` helper walks `ast.Import` and `ast.ImportFrom` nodes, but `agent/hello.py` only prints a greeting when run. The directory loader and its tests cover file collection, not patch application or repair.[6][7][8]

Speaker advice. Start with a large model for accuracy, then replace narrow tasks with smaller models as their behavior becomes reliable. Vaibhav suggests routing simple errors to smaller models and complex ones to larger models.[3] This is the session's [[model-selection]] proposal, not measured cost or latency savings.

## Limits

The session ends with a promise to turn the pseudocode into working code.[3] The pinned calculator still registers only addition, subtraction, multiplication, and division.[9] No complete diff-application, dependency-installation, validation, or routing loop is established by the reviewed files. The local Llama import-extraction attempt encounters setup trouble, so it does not establish a successful end-to-end small-model run.[3]

Automatic captions may contain errors. Linked diagram images were not visually interpreted. No benchmark, correctness rate, or production deployment was verified.

## Editorial applicability

Editorial recommendation. Treat existing-code edits and initial code generation as separate workflows. The closing discussion proposes routing between them and letting users identify files or UI elements to improve context selection.[3] Evaluate patch matching, syntax, and behavior separately before reducing model size.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/README.md | aitw-003 README.md
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/meta.md | aitw-003 meta.md
[3] https://youtu.be/KJkvYdGEnAY | aitw-003 2025-04-15-code-generation-small-models.txt
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/baml_src/generate_diff.baml | aitw-003 generate_diff.baml
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/baml_src/clients.baml | aitw-003 clients.baml
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/hello.py | aitw-003 hello.py
[7] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/utils.py | aitw-003 utils.py
[8] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/agent/test_utils.py | aitw-003 test_utils.py
[9] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-04-15-code-generation-small-models/project/calculator.py | aitw-003 calculator.py
