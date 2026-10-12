# Episode evidence notes

- README.md:6 records the historical session date.
- README.md:13 names accuracy, token cost, and p95 latency against the incumbent.
- README.md:14 introduces gating but its detailed logic has not yet been inspected.
- The session is published as aitw-067 in the entry index.
- The captured gate and runner are available. Read them before asserting how missing data or failures affect acceptance.

## Bounded evidence selection

- [29] `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt`:183 Yeah. so the the first thing that you need to do is you need to define like what you care about, right? What the obvious one is accuracy, right? Like does it actually perform well? So but you need to define the di the dimensions along which you're going to grade these models. The I think the obvious three are accuracy, cost and latency.
- [29] `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt`:187 Your current are the incumbent performance. And it can tell you performance or accuracy did this, cost did this, latency did this.
- [29] `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt`:229 And then you can see, okay, like GPT 5.5 got a 14.8%. You can see Opus f Opus 4.7 got an 8.2%. And like this, like for me, this first column is the most interesting one of like can the model ace the problem and actually get everything correct? And what percentage of the of the problem is gonna do that? But there's all these other data, like cost and time, and also they have these like quality metrics here. and so I guess like
- [29] `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt`:259 Hey, look, like there is a lot of room for improvement. And in Slop Code Bench, it's like, most models get in the 10 to 20% range. If you're a model builder or you are someone who cares about, like, okay, what is the frontier? What is the hardest problem we can solve? Then you want an unsaturated benchmark. But when you're building your evals for yourself, you probably actually want a very saturated benchmark because your whole goal is to get to 99% accuracy or 99.9% accuracy.
- [29] `raw/upstream/2026-07-28-your-model-is-already-obsolete/transcript.txt`:365 And so and that gives you your initial answer of how similar is the output from these, right? So that gives you that answer. It doesn't tell you about like the latency and speed and cost. I mean you can't you can do that analysis, but that is kind of a a a shortcut for test cases. And and ones where they disagree, those are the ones I that I think are probably the most interesting cases that I would kick to a human or an engineer or or an ex a SME, have that person label it.
