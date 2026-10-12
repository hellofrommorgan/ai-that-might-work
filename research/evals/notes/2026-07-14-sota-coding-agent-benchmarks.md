# Episode evidence notes

- README.md:1 identifies a coding benchmark discussion.
- README.md:3 names SWE-bench, Terminal-Bench, and Frontier Code.
- README.md:3 says benchmark generations do not establish whether a codebase degrades into slop.
- This is the episode description's scope, not a universal empirical conclusion.
- Use transcript excerpts for speaker claims. Do not borrow unmeasured current model scores from this historical README.

## Bounded evidence selection

- [23] `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`:93 Yes. And this includes all of your testing, code review, et cetera. There's something that happens that gets new code into production, basically. so this is not a yeah, this is spans DevOps and all these all these different things. so I want to look at basically like we're gonna look at a leaderboard for terminal bench. So terminal bench is a benchmark that is basically the way these benchmarks work is you give the model a challenge. So you have some challenge like, you know.
- [23] `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`:119 Getting there. Or it failed. And then you take all these scores on, you know, I think terminal bench is like a couple thousand challenges, and you see what percent did it pass on. and so here is all of the basically like the agents and the models and how they scored on terminal bench.
- [23] `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`:133 Where we actually go try to use the git server and then we output whether it worked or not. so here's the test, there's like the make sure it has the output here's the outputs, and then the verify. And so basically the the flow is we do this for a thousand challenges and then the model gets a score. Does it make sense so far, ViB? Yep. cool. and so terminal length is
- [23] `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`:139 fairly new. I'm gonna kinda talk through kind of like what I will call like Gen Zero, which was this thing called Sweep Bench. And which was just, you know, problems from Django.
- [23] `raw/upstream/2026-07-14-sota-coding-agent-benchmarks/transcript.txt`:142 Yeah, they expanded it, but roughly it's still the same concept. It like tries to find a GitHub issue that is open, basically replays and like Sweet Ventures the simplest version, goes back to that version of the commit and sees if the model is able to solve the commit.
