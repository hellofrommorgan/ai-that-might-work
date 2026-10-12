# Episode findings for agent evals

These notes separate speaker assertions, labeled `claim`, from actions or results described during the live walkthrough, labeled `demo`. A transcript can report a live result, but these notes do not independently verify code or benchmark measurements. Line references use the repository files, not video timestamps. Auto-generated captions may mistranscribe names or numbers, so numerical wording is preserved rather than silently corrected.

The three 2025 caption transcripts were located through `data/transcript-recovery.json`, despite empty transcript lists in `data/entry-index.json`. The other five transcript paths are in the entry index. All eight transcripts are present. The upcoming October 20 production-data episode is excluded.

## 2025-05-13-designing-evals

Source: `raw/captions/2025-05-13-designing-evals.txt`.

- claim: The speaker rejects asking an LLM for a quality rating on a scale of `1 to 10` or a confidence score. This is advice about judge outputs, not an argument against aggregate evaluation metrics. `raw/captions/2025-05-13-designing-evals.txt:193-199`.
- claim: Evals support a change-run-compare iteration loop and regression checks in CI/CD. The illustrative team size is `40` people, not a measured sample. `raw/captions/2025-05-13-designing-evals.txt:239-258`.
- claim: Structured extraction can use a JSON-field answer key. Even summaries can have deterministic checks for sentence count, word count, length, and required keywords, so an LLM judge is not always necessary. `raw/captions/2025-05-13-designing-evals.txt:323-363`.
- claim: An answer key is a task-specific approximation of correctness, such as correct classes, extracted fields, sentiment, or captured intent. Product owners choose the strictness, including whether routing to a phone category is sufficient or the exact product page is required. `raw/captions/2025-05-13-designing-evals.txt:373-416`.

- claim: A multi-step agent can evaluate intent routing separately from downstream steps. Proposed probes expose intermediate intent and subcategories for assertions even when the final response is free text. The passage is pseudocode and a proposed design, not proof that the entire chatbot is correct. `raw/captions/2025-05-13-designing-evals.txt:430-466,499-542`.
- demo: The presenters play an existing financial-record extraction video rather than rerunning the code because the PDFs are unavailable. Extracted fields and categories appear in the walkthrough. The proposed rubric permits an asset-name mismatch as a warning while requiring symbol, quantity, current price, cost basis, and market value to match. `raw/captions/2025-05-13-designing-evals.txt:572-590,633-648`.
- claim: Handwriting the first golden JSON dataset can expose inconsistencies in the output data model. Manual inspection is useful at the start, but should give way to systematic evaluation as the system grows. `raw/captions/2025-05-13-designing-evals.txt:594-632`.
- claim: Production-time validations can exploit domain invariants instead of an answer key. The concrete example is quantity times current price equaling market value; a participant's earlier cost-basis suggestion is not the final formula. `raw/captions/2025-05-13-designing-evals.txt:651-679`.

## 2025-09-23-evals-for-classification

Source: `raw/captions/2025-09-23-evals-for-classification.txt`.

- claim: The presenters recommend first establishing whether the task is solvable with an expensive, capable model, then reducing cost and latency. The mention of `100% accuracy` is a target in a high-stakes billing example, not an achieved result. `raw/captions/2025-09-23-evals-for-classification.txt:480-547`.
- demo: Kevin's classification UI shows `68` test cases drawn from LLM generation and family members' queries, with `14` wrong and `54` correct. This is a mixed-source development set, not a stated held-out benchmark. `raw/captions/2025-09-23-evals-for-classification.txt:602-612`.
- demo: The UI attributes failures to pipeline stages. The correct answer survived embedding filtering every time; `two of the 14` errors occurred at LLM filtering and the other `12` at final selection. The embedding stage is still in the UI and simply has no displayed failures. `raw/captions/2025-09-23-evals-for-classification.txt:613-643`.
- demo: Version zero uses `100` embedding candidates and `50` LLM candidates. With `25` LLM candidates, failures fall to `13` versus `14`; with `15`, performance falls somewhat. The speakers infer a useful region near `25`, not a universally optimal cutoff. `raw/captions/2025-09-23-evals-for-classification.txt:650-678`.

- claim: Kevin and his family manually supplied the expected categories, but he acknowledges limited hardware expertise and disputes about what counts as correct. Product requirements must settle those labels. `raw/captions/2025-09-23-evals-for-classification.txt:691-716`.
- demo: A case for a stove with red knobs selects gas ranges while the answer key expects double oven gas ranges. The UI makes the disagreement visible, and the presenters judge the broader category potentially acceptable. `raw/captions/2025-09-23-evals-for-classification.txt:723-749`.
- demo: Changing the correctness dropdown to a more lenient definition yields `84% correct` without new prompting. The detail table does not update, an acknowledged UI defect. This improvement comes from changing the rubric, not changing model behavior. `raw/captions/2025-09-23-evals-for-classification.txt:858-870`.
- claim: Case-level inspection can reveal ambiguity hidden by stage-level aggregates. Accepting the right subtree or a parent one level up should depend on whether the product makes correction easy for the user. `raw/captions/2025-09-23-evals-for-classification.txt:790-820,876-907`.

## 2025-07-29-eval-many-models-same-prompt

Source: `raw/captions/2025-07-29-eval-many-models-same-prompt.txt`.

- claim: Dex describes switching a summarization app for speed and UX after an informal `30 seconds` check. His recalled comparison is `four times faster or twice as fast`, explicitly uncertain and not a timed measurement in this episode. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:41-82`.
- claim: Personal prompt suites can help compare releases, but the cited pelican-on-a-bicycle SVG exercise is explicitly an informal visual benchmark, not a technical benchmark. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:108-130`.
- demo: Dex shows a Claude-generated social-post file and a post he says was unedited except for slide credit. The workflow reads episode whiteboard images and writes posts, so the comparison concerns multi-turn tool use and architecture, not only a fixed text prompt. The assertion about no editing remains his account. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:185-225`.
- claim: Before testing a replacement model on existing work, the speaker tries shorter or more ambiguous prompts and runs `20 or 30` examples to discover expanded capability and avoid assuming older limitations still apply. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:229-250`.

- claim: The presenters treat this comparison workflow as exploratory analysis closer to notebooks than ordinary unit tests, particularly because parallel execution and persisted outputs need custom handling. This is a workflow preference, not proof that pytest cannot run evals. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:988-1002`.
- demo: An accidental Cursor revert removes the in-progress evaluation code, forcing reconstruction. Later smoke checks expose an incorrect test name and a Pydantic error before a corrected test works. The live build therefore includes infrastructure failures, not a clean benchmark run. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:1009-1039,1154-1176`.

- demo: Running the multi-model workflow hits a non-JSON-serializable email-draft output, then input-field and directory-layout problems. The presenters simplify the app to load saved results rather than also orchestrate execution. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:1208-1218,1250-1279,1314-1342`.
- demo: A side-by-side result UI exposes differences in length and bold formatting at a glance. Fixing the directory structure reveals previously unread results from additional providers. This demonstrates inspectability, not a scored winner or measured model-quality improvement. `raw/captions/2025-07-29-eval-many-models-same-prompt.txt:1353-1374,1398-1402`.

## 2025-12-02-multimodal-evals

Source: `raw/upstream/2025-12-02-multimodal-evals/transcript.md`.

- demo: Kevin displays CORD receipt examples from Indonesia with different dimensions, blurred or redacted regions, shadows, and crinkles. The presenters distinguish the extremely long CVS-style illustration from an actual dataset example. These are visible input challenges rather than a reported extraction-accuracy score. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:68-118`.
- claim: Kevin reports discovering optional restaurant taxes, discounts, unit discounts, and rounding while examining errors. The output schema changed as understanding of the documents improved, and some receipts remain difficult even for him to reconcile manually. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:120-156,175-182`.
- claim: Vaibhav argues OCR can lose spatial relationships, especially with rotated receipt images. This is his experience and reasoning, not a controlled OCR-versus-vision comparison in the cited passage. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:199-215`.

- demo: The final dashboard covers `350 receipts total instead of 100` from the prior day's view. Checks include completeness, subtotal and grand-total sums, quantity-times-price consistency, and positive values. These checks test internal consistency and do not by themselves establish ground-truth extraction accuracy. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:251-255`.
- demo: Inspecting one of `Two` positive-value failures shows a discount extracted as a negative line item. The sums still work, so a correct final total can hide a structural classification error. The speakers warn that blindly taking absolute values would break the result. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:261-298`.
- claim: CORD does contain metadata with actual amounts, but Kevin chose not to integrate it because of its quirks and wanted to model work without a golden dataset. The hosts propose using invariant failures and spot checks to build a proxy, then gradually create golden examples. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:309-322`.
- claim: Kevin estimates the project took `three to four hours`, then qualifies that he may be exaggerating and did not use a stopwatch. This is a recollection, not a measured productivity benchmark. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:324-351`.
- demo: The presenters revisit a `21 receipts` baseline using the transcript's `GPT 4.0`, where sum validation exposes missing or wrong amounts. Kevin says he inspected input data first and designed runtime checks from the start, with LLM-assisted brainstorming. `raw/upstream/2025-12-02-multimodal-evals/transcript.md:398-438`.

## 2026-07-14-sota-coding-agent-benchmarks

Source: `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`.

- demo: Dex opens a Terminal-Bench Git-server task, its reference solution, and its shell verifier, which tries to use the server and returns success or failure. This demonstrates how a task becomes a score, not a new agent execution. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:121-133`.
- claim: Benchmark contamination can make memorized solutions look like capability. Dex describes GUID markers asking labs not to train on benchmark data and notes that models may already have seen the underlying public repositories. His task-count estimates vary between `a couple thousand challenges` and `a thousand challenges`; neither is independently checked here. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:118-133`.
- claim: Passing a one-off issue or its tests cannot establish long-term maintainability or whether repeated agent changes degrade code. The speakers distinguish a verifier from the model's training objective. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:180-185`.
- demo: Vaibhav walks through Program Bench as an anonymized-binary replication task and argues it may not resemble the viewer's workload. His statement that all models scored `zero` describes a displayed launch discussion, not a fresh rerun. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:193-205`.
- claim: Coding performance should include how quickly and safely software can keep changing and deliver value to users. Producing code, merging it, and deploying it are not equivalent to the user receiving value. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:219-228,239-247`.

- claim: Dex distinguishes fail-to-pass tests, which check the targeted fix, from pass-to-pass tests, which check regressions. He also argues opinionated tests can reward matching a human's implementation rather than any valid behavioral solution. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:376-390,417-426`.
- claim: Longer tasks can test whether an agent maintains its own accumulated code, but a fixed end state still omits changing requirements and human feedback. Dex's `400 hour challenges` description is hedged with `I wanna say`, not independently confirmed. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:410-444`.
- claim: Architecture problems are harder to evaluate than linter violations. Blanket penalties for double casts or exception wrapping would produce false positives and negatives because the same pattern can be valid in context. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:404-405,474-490`.

- claim: Dex describes Frontier Code combining functional and regression verification, a reference-patch judge, code-quality rules, and a test-quality check. Agent test edits are excluded from the main verifier, then the agent's tests run on pre-patch code to check that they fail rather than test nothing. This is a narrated benchmark design, not a witnessed run. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:501-539`.
- claim: A generic code-quality judge is not enough in Dex's view. Architectural mistakes may cause incidents only `weeks or months` later, making attribution and scalable RL feedback difficult even when explicit rule checks are fast. `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt:595-641`.

## 2026-08-04-slop-code-bench

Source: `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`.

- claim: SlopCodeBench adds requirements incrementally, preserves the agent's prior code, and withholds future requirements. Some tasks have `eight plus checkpoints`, so the intended target includes whether accumulated code makes later changes harder. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:77-99`.
- demo: Dex walks through XJQ requirements expanding from XML selection to CSS selectors, JSON, file input, UTF eight, and JSON export. This is an example of evolving task specifications, not a live implementation run. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:104-114`.
- demo: Displayed Circuit Eval results show the transcript's `Opus V` passing `a hundred percent` on its first three challenges, then accumulating defects at challenge four. Strict pass requires all current and historical black-box tests; isolated pass concerns the checkpoint alone. The report does not include the test-by-test failure breakdown even though Dex says he has it. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:162-176`.
- claim: Dex reports `GPT 5.5` at `14.8% strict pass rate` and `Soul, Fable both tied at 33%`. The two Kimi-provider comparisons are only `one run`, explicitly `not statistically significant`, and use sponsored inference. These are reported results, not independently replicated measurements. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:189-205`.
- demo: The displayed defect charts count failing black-box tests over time and show model-dependent behavior across tasks, including Soul doing badly on one task but best on a medium one. A single aggregate score hides this variation. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:210-211`.
- claim: Vaibhav proposes a full-spec-upfront control to separate lack of future context from inability to maintain code incrementally. The predicted improvement is a hypothesis; Dex says he has not tried that comparison. They disagree about how well it models different software domains. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:216-247`.

- claim: Dex ran only `six challenges`, not the full suite, and estimates the suite has `thirty or forty challenges`. Earlier gray comparison points use different exercises and are only directional context. He switches from raw defect counts to percentages because the newer runs contain more problems. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:267-303,417-418`.
- claim: Dex reports that Fable's defect rate is `two percent better` but costs `five times as much`. He also says plan-then-implement and just-solve prompts perform similarly, but explicitly says he only skimmed those results, so that planning conclusion needs a large caveat. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:316-332,403-415`.
- demo: The metric walkthrough examines complexity growth and cloned lines from `checkpoint three to checkpoint eight`, avoiding percentage growth from zero at checkpoint one. Dex reports Kimi K three exceeding `five times` the cyclomatic complexity, but admits he has not checked the dependency-entropy formula. Such proxies require interpretation, not automatic equivalence with maintainability. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:446-459`.

- claim: Runs confound model and agent environment: Soul uses Codex CLI, Fable uses Claude Code, and the Kimi runs use approximately identical OpenCode configs. Aggressive Python-only detectors flag `ninety-five percent` of Soul's code, which Dex explicitly says does not mean bad code. He did not do the proposed `five times` repeat-and-average procedure, and estimates `around two hundred dollars` for `six challenges` while warning subscription-based cost numbers are inaccurate. `raw/upstream/2026-08-04-slop-code-bench/transcript.txt:501-549,560-576`.

## 2026-08-18-syncs-and-ab-testing-200-agents

Source: `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt`.

- claim: Avery's Ticketmaster experiment uses `Codex GPT 5.6 sole on high`, introduces one feature at a time, and hands the code to a fresh agent without the previous agent's context. The presenters say each segment ran `two hundred times`. This tests inherited code and changing requirements rather than a single prompt's completion. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:144-169`.
- demo: The presentation contrasts held/sold boolean flags with an open/held/sold enum. Flags permit an invalid simultaneous held-and-sold state; the enum makes those states exclusive. It illustrates an architectural property that passing functional examples could miss. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:91-121`.
- claim: On adding ordered seat listing, `roughly forty percent` of agents create a separate manual ordering vector, `five percent` add an unrequested constant-time open-seat counter, and `thirty-five percent` use the speaker's preferred B-tree map. These are reported representation counts, and some alternative designs are acknowledged as defensible. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:185-223`.
- claim: The prompt forbids external crates, so agents could not simply import Rust's IndexMap. The speakers still prefer a representation that owns its invariant rather than duplicating state, but the restriction is material to interpreting the result. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:188-206`.
- claim: Save/restore leaves agents' data structures unchanged, but serialization couples downstream code to the representation. On introducing five-minute holds, the presenter reports `87.5%` refactored to his ideal representation. The percentage expresses his structural rubric rather than an independent user-outcome metric. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:228-248`.

- claim: The presenters report `twelve and a half percent` retaining invalid-state representations after holds, including multiple sources of truth, while all agent-written tests stayed green. Their experiment shows a gap in those tests' architectural coverage, not proof that every CI check is incapable of detecting it. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:262-290`.
- claim: Avery says he struggled to get incorrect output when all features were supplied upfront, but recommends reviewing data structures when requirements arrive incrementally. This control is described qualitatively without a corresponding numerical error rate in the passage. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:289-296`.
- claim: Dex's extrapolation to `40% slop` after `a hundred features`, and Vaibhav's suggestion that `twelve point five percent` is a lower bound and could be `twenty twenty plus, thirty per s plus percent`, are speculative compounding arguments. They are not measured results of the 200-agent experiment. `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt:301-319`.

## 2026-07-28-your-model-is-already-obsolete

Source: `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt`.

- claim: Kevin motivates model-replacement evals with Evolution IQ's model deprecations and restrictions around PII and PHI in Google Cloud. He distinguishes the proposed flexible approach from the company's actual implementation, which had organizational constraints. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:136-150`.
- claim: The same evaluation system should answer forced migration, improvement from a new release, and whether a cheaper or faster model is good enough. Self-hosting can avoid provider deprecation, but does not remove the need for those comparisons. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:152-162`.
- claim: Define accuracy, cost, and latency, build test cases, run the incumbent, and compare candidate models against that baseline. These are task-specific dimensions rather than a universal model ranking. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:182-187`.
- claim: Acceptance thresholds should be easy to change because defining success is harder than swapping a model. Kevin's illustrative allowance is `5%`, with accuracy moving from `95% to 90%`; this is a policy example, not a measured migration result. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:212-217`.

- claim: Frontier researchers want an unsaturated benchmark, while an application team may want its workflow suite near `99% accuracy or 99.9% accuracy`. General benchmark rankings provide limited signal for a company's specific workload. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:258-265`.
- claim: Comparing incumbent and candidate outputs on `a thousand cases` or `2,000` can cheaply estimate agreement before hand-labeling everything. This is best suited to structured extraction, with free-text summaries explicitly harder. Agreement measures similarity to the incumbent, not independent correctness. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:300-359`.
- claim: Humans, engineers, or subject-matter experts should inspect disagreements because the candidate may be worse or may extract a better answer. Those labeled disagreements grow the golden set, which still needs continuing maintenance and production-data sampling. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:270-271,364-387`.
- claim: Dex describes a past API migration using replayed production requests, status-code checks before body diffs, per-case expandable differences, and old/new latency. It is an analogy for model replacement, not a demonstrated current model-migration run. `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt:433-495`.

## Read coverage

Coverage is the exact transcript ranges read for this extraction, not a claim that every line of each episode was reviewed. Focused searches located some passages before reading. Each read chunk was at most 250 lines, and findings were saved before the next chunk. All eight requested episodes have findings; no transcript was absent.

| Episode | File read | Lines covered |
|---|---|---|
| 2025-05-13-designing-evals | `raw/captions/2025-05-13-designing-evals.txt` | 180-679 |
| 2025-09-23-evals-for-classification | `raw/captions/2025-09-23-evals-for-classification.txt` | 430-929 |
| 2025-07-29-eval-many-models-same-prompt | `raw/captions/2025-07-29-eval-many-models-same-prompt.txt` | 1-250; 930-1429 |
| 2025-12-02-multimodal-evals | `raw/upstream/2025-12-02-multimodal-evals/transcript.md` | 1-500 |
| 2026-07-14-sota-coding-agent-benchmarks | `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt` | 1-650 |
| 2026-08-04-slop-code-bench | `raw/upstream/2026-08-04-slop-code-bench/transcript.txt` | 1-600 |
| 2026-08-18-syncs-and-ab-testing-200-agents | `raw/upstream/2026-08-18-syncs-and-ab-testing-200-agents/transcript.txt` | 1-500 |
| 2026-07-28-your-model-is-already-obsolete | `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt` | 1-500 |
