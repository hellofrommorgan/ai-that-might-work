---
{
  "id": "aitw-005",
  "title": "S02E01 – Designing Evals",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "evals",
    "structured-output",
    "observability",
    "human-approval"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-05-13-designing-evals/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/README.md"
    },
    {
      "path": "raw/upstream/2025-05-13-designing-evals/baml_src/lessonplan.baml",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/baml_src/lessonplan.baml"
    },
    {
      "path": "raw/upstream/2025-05-13-designing-evals/hello.py",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/hello.py"
    },
    {
      "path": "raw/upstream/2025-05-13-designing-evals/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/meta.md"
    },
    {
      "path": "raw/captions/2025-05-13-designing-evals.txt",
      "url": "https://youtu.be/-N6MajRfqYw",
      "note": "Recovered English YouTube captions; full captured file traversed in bounded chunks. Automatic captions may mistranscribe names and code."
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "Incremental eval design combines deterministic constraints, structured rubrics, saved outputs, and human review; the sample contains a cost assertion mismatch.",
  "relationships": [
    {
      "target": "evals",
      "type": "discusses",
      "evidence": "[8] Incremental answer keys, deterministic checks, and judge rubrics."
    },
    {
      "target": "structured-output",
      "type": "implements",
      "evidence": "[4][5] Typed lesson plans and evaluations feed field-level assertions."
    },
    {
      "target": "verification-gates",
      "type": "supports",
      "evidence": "Editorial classification: [5] demonstrates why test predicates require review."
    },
    {
      "target": "aitw-016",
      "type": "discusses",
      "evidence": "Editorial archive connection to the later model-comparison episode; no claim that it was discussed in this session."
    }
  ]
}
---

# S02E01 – Designing Evals

## Episode evidence

The May 13, 2025 session has recovered English captions and session notes.[6][8][1]
A small BAML/Python example accompanies them.[4][5]
The conversation treats evaluation as an incremental engineering process, starting with inspected outputs and developing an answer key as failures accumulate.[8]
Vaibhav and Dex distinguish exact structured-field checks from judgments about prose, and discuss probes that expose intermediate decisions such as intent classification.[8]

## Findings and speaker claims

The financial-record example makes the distinction concrete. The speakers describe checking quantity times price against market value, then checking category totals across rows.[8]
They report catching an extraction discrepancy through those arithmetic constraints and propose targeted re-extraction or human review rather than blindly regenerating the entire document.[8]
This is evidence of their demonstrated approach, not a measured guarantee that correlated extraction errors cannot pass those checks.

For generated lesson plans, they replace an unspecified quality score with a rubric containing pacing, possible biases, and estimated material cost.[8][4]
They argue that categorical labels are easier to interpret than a model's uncalibrated confidence number, and that output differences should remain visible to the reviewer.[8]
The notes explicitly recommend growing a golden dataset from production data and reviewing both raw outputs and structured evaluations.[1]

## Mechanisms in the captured code

`CreateLessonPlan` returns objectives, activities, materials, time allocation, assessment method, and differentiation strategies.[4]
`EvaluateLessonPlan` returns a pacing category, a list of biases, and an integer cost estimate.[4]
The Python helper generates both objects and saves the topic, plan, and evaluation together under a timestamped run directory.[5]
Separate assertions reject fast pacing and nonempty bias lists.[5]
This makes [[structured-output]] useful to [[evals]] by turning an opaque prose judgment into fields a program can inspect. That connection is an editorial classification, not independent validation of the judge.

## Limits and verification boundary

The committed cost assertion is `estimatedCosts < 0`, although the spoken example asks for free lesson plans.[5][8]
A literal nonnegative estimate of zero would fail that assertion. The file defines test functions but does not call them through an entry point, so the README's suggested `python hello.py` command does not itself exercise those tests.[1][5]
No saved result set or judge-calibration study in the inspected example establishes the rubric's accuracy. Automatic captions can corrupt technical names, and their recovery does not turn speaker estimates into benchmark results.

## Editorial applicability

Recommendation: begin with a small reviewed answer key, preserve raw outputs alongside rubric fields, and use deterministic constraints before adding a judge. Keep human disagreement visible rather than treating a categorical label as ground truth. [[verification-gates]] should include checking the assertions themselves, especially the cost threshold here. [[aitw-016]] is a related archive entry for the later model-comparison workflow, not evidence that this example already implemented that tooling. The useful contribution is a concrete path from manual inspection to repeatable checks, with an explicitly imperfect answer key.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/README.md — aitw-005 README.md
[4] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/baml_src/lessonplan.baml — aitw-005 lessonplan.baml
[5] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/hello.py — aitw-005 hello.py
[6] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-05-13-designing-evals/meta.md — aitw-005 meta.md
[8] https://youtu.be/-N6MajRfqYw — aitw-005 2025-05-13-designing-evals.txt
