---
{
  "id": "aitw-050",
  "title": "MCP is Dead?",
  "type": "episode",
  "created": "2026-10-11",
  "updated": "2026-10-11",
  "tags": ["mcp", "autonomous-agents", "context-engineering", "tooling"],
  "sources": [
    {"path": "raw/upstream/2026-03-24-mcp-is-dead/transcript.txt", "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/transcript.txt", "note": "Committed transcript; primary evidence for attributed discussion."},
    {"path": "raw/upstream/2026-03-24-mcp-is-dead/README.md", "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/README.md", "note": "Episode synopsis and takeaways; not an independent benchmark."},
    {"path": "raw/upstream/2026-03-24-mcp-is-dead/meta.md", "url": "https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/meta.md", "note": "Episode identity and event date."}
  ],
  "confidence": "medium",
  "status": "historical",
  "evidence_level": "transcript",
  "summary": "A discussion of MCP as a dynamic plugin interface, with tool design and integration ownership more important than blanket claims about the protocol.",
  "relationships": [
    {"target": "mcp", "type": "discusses", "evidence": "[1] Working definition and plugin-system argument."},
    {"target": "autonomous-agents", "type": "discusses", "evidence": "[1] Dynamic discovery of tools for agents."},
    {"target": "context-engineering", "type": "discusses", "evidence": "[1] Tool definitions and context usage."},
    {"target": "tool-boundaries", "type": "supports", "evidence": "Editorial classification of the distinction between developer-owned integrations and user-provided tools."},
    {"target": "human-approval", "type": "discusses", "evidence": "[1] Browser-agent approval risks and proposed action-specific, expiring authorization."}
  ]
}
---

# MCP is Dead?

## Synopsis

The March 24, 2026 episode debates when MCP helps an application, not whether the protocol has verifiably died.[2][3] Dex and Vaibhav frame its useful role as dynamic tool discovery and user-supplied extensions. Dex separates inefficient tool design from the transport carrying it.[1] The discussion connects [[mcp]] with [[autonomous-agents]] and application-specific [[context-engineering]].

## Findings

The speakers reduce MCP to a working model of listing functions and calling functions. They contrast runtime discovery with importing tool implementations into a particular framework.[1] This is their explanatory model, not a complete protocol specification. Their dynamic-SDK analogy introduces runtime schema discovery and compile-time typing tradeoffs, without independently verifying the SDK implementations discussed.[1]

Dex recommends direct SDK integrations for functionality the application developer already knows and controls. An MCP client instead lets users install and own an extension, such as a Jira integration the application author did not build.[1] Both speakers favor first-class integrations for common needs and MCP for the long tail. They propose migrating popular extensions into product-owned integrations.[1][2]

They treat tool definitions as instructions competing for model attention. Their ticket example removes an unnecessary source parameter when only one service is connected, binding the known value in application code instead. With no connected service, the tool disappears; with multiple services, the schema exposes the relevant choice.[1] They also recommend auditing frequent tools and notifying users about unused MCPs.[1][2]

Tool search adds another tradeoff. Dex favors keeping common operations directly available while discovering less common tools on demand. He qualifies his account of Claude Code behavior as his understanding, possibly already changed.[1] The episode therefore supports a design argument, not a verified description of that product today.

The security discussion is contested. Vaibhav criticizes credential propagation across nested servers; Dex asks how this differs from REST. Dex then proposes narrowly scoped, expiring approval tokens enforced by the receiving server.[1] This is a proposal, not an implemented authorization demonstration. Dex also notes that CLI-based skills need bash access, which can exchange tighter execution control for flexibility.[1]

## Implementation lessons

Recommendations derived from the discussion are to separate developer-owned integrations from user-installed extensions and inspect the instructions each tool contributes. Bind known values in deterministic code rather than asking the model to repeat them. Measure tool usage before deciding which integrations deserve dedicated engineering. Compare direct availability with search-mediated discovery on actual application tasks. These are recommendations, not measured episode results. For sensitive actions, distinguish a conversational approval request from authorization enforced by the destination system.

## Limits

The full committed transcript is the primary evidence. It contains transcription errors and speaker opinions. This compilation did not inspect whiteboard images, execute an MCP server, reproduce benchmarks, or consult the protocol specification. Token counts, improvement percentages, provider-security claims, and claims of product abandonment are not independently verified. The title establishes neither protocol retirement nor adoption trends. Vaibhav ultimately says to ship an MCP integration when a customer needs it, despite his architectural criticism.[1]

## Editorial applicability

Editorially, this episode supports reviewing [[tool-boundaries]] and [[human-approval]] before selecting an integration format. Ask who supplies a capability, which parameters application code already knows, and where an approved action is enforced. This classification helps later design review; it does not turn the speakers' arguments into universal protocol facts.

## Sources

[1] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/transcript.txt
[2] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/README.md
[3] https://github.com/ai-that-works/ai-that-works/blob/738a9c18b0302737d5d354d9988f34482966cce6/2026-03-24-mcp-is-dead/meta.md
