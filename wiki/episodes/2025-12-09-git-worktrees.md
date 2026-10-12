---
{
  "id": "aitw-034",
  "title": "Git Worktrees for AI Coding Agents",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": [
    "software-factories",
    "autonomous-agents",
    "tooling",
    "context-engineering",
    "human-approval"
  ],
  "sources": [
    {
      "path": "raw/upstream/2025-12-09-git-worktrees/README.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-09-git-worktrees/README.md"
    },
    {
      "path": "raw/upstream/2025-12-09-git-worktrees/meta.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-09-git-worktrees/meta.md"
    },
    {
      "path": "raw/upstream/2025-12-09-git-worktrees/transcript.md",
      "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-09-git-worktrees/transcript.md"
    }
  ],
  "confidence": "medium",
  "status": "historical",
  "summary": "The complete transcript explains Git worktree isolation, setup and cleanup, tmux supervision, and the tradeoff between shared planning documents and parallel design candidates.",
  "relationships": [
    {
      "target": "software-factories",
      "type": "supports",
      "evidence": "Isolated worktrees and a merge-watcher demonstration provide historical workflow evidence.[21]"
    },
    {
      "target": "autonomous-agents",
      "type": "discusses",
      "evidence": "Dex demonstrates worker agents and a separate merge agent, with caveats about supervision.[21]"
    },
    {
      "target": "workflow-state",
      "type": "discusses",
      "evidence": "Naming, setup, pickup, checkpoints, and cleanup determine whether isolated tasks remain understandable.[21]"
    },
    {
      "target": "verification-gates",
      "type": "discusses",
      "evidence": "The speakers propose test-enforcing pre-commit hooks for agent worktrees, without establishing verified integration.[21]"
    },
    {
      "target": "context-engineering",
      "type": "discusses",
      "evidence": "The transcript recommends standardized research and plan checkpoints to reduce context reconstruction.[21]"
    }
  ]
}
---

# Git worktrees for AI coding agents

## Synopsis

This historical episode took place on 2025-12-09.[20] The complete captured transcript explains worktrees through a live coding-agent example, then discusses tmux supervision and management of plans and design documents.[21] The README supplies the topic list and an example research-to-parallel-candidates workflow.[19] The central issue is keeping concurrent or paused work separate without duplicating a repository's Git object database.

## Findings

At 00:10:18, Dex explains that separate checked-out directories share the same Git object database.[21] The distinction matters for [[software-factories]] because multiple agents in one working directory can overwrite each other's work. Worktrees provide separate directories for branches while allowing local commits to be merged without a remote push-and-pull round trip.[21] They do not eliminate every shared dependency or runtime conflict.

Setup is part of the workflow. At 00:15:27 through 00:17:14, the speakers describe copying ignored configuration and running a repository setup command, since ignored files and installed dependencies are absent from a fresh checkout.[21] Dex says his script cleans up a worktree if setup fails.[21] He also notes accumulated dependency copies and abandoned directories. Later, semantic names and cleanup after merge become recurring concerns.[21] These are lifecycle requirements for [[workflow-state]], not incidental filesystem preferences.

The live example adds a watcher agent that periodically merges commits from worker branches.[21] The speakers discuss test-enforcing pre-commit hooks, but do not demonstrate that such hooks make all merged code correct.[21] tmux allows programmatic capture of another terminal's content, and Dex shows how his MultiClawed tool packages worktree and terminal management.[21] He warns against excessive parallelism and says his usual concurrent workload is small. He also values worktrees for leaving a task ready to resume the following day.[21]

The planning discussion is not unanimous. At 00:46:30 through 00:47:26, Dex favors shared research and planning documents outside feature worktrees, with isolation introduced after a plan is accepted.[21] Vaibhav describes using separate worktrees to compare alternative versions of language-design documents.[21] The difference is between shared planning state and intentionally independent candidates, rather than a universal rule about where Markdown belongs.

## Implementation lessons

Editorial recommendation: make creation, setup failure, accepted-result integration, and cleanup explicit steps. Preserve unmerged work before removing a directory. The episode's confusion about which generated worktrees remain useful shows why cleanup needs ownership and task status.[21]

Editorial recommendation: use common research and plan checkpoints before parallel implementation. Dex argues at 00:43:51 that comparable outputs reduce the need to rebuild context for each agent.[21] That connects [[context-engineering]] to supervision cost. Treat a merge agent as another worker requiring [[verification-gates]], not as automatic evidence of correctness.

## Limits

The transcript is speech evidence, not a verified command reference. A speculative description of `git worktree prune` near 00:39:33 is not used here as cleanup guidance.[21] This review did not reproduce MultiClawed, the watcher loop, or model-generated translations. The examples are demonstrations and personal workflow reports, not throughput benchmarks.

## Editorial applicability

Use this page for work isolation and lifecycle design in [[autonomous-agents]]. Preserve its decision boundary: isolation may help parallel work, resumability, or candidate comparison, but more workers can also increase review and context-management costs.

## Sources

[19] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-09-git-worktrees/README.md
[20] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-09-git-worktrees/meta.md
[21] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2025-12-09-git-worktrees/transcript.md
