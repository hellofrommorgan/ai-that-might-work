# Episode evidence notes

- README.md:3 describes sequential specifications and rechecking earlier behavior.
- README.md:9 says the model inherits its previous implementation at each checkpoint.
- README.md:9 includes a historical score. The guide will not present that score as current capability.
- README.md:21 attributes the model-versus-design judgment to Vaibhav.
- The distinction between strict pass rates and code-quality metrics motivates separate acceptance criteria, but the recommendation remains editorial.

## Bounded evidence selection

- [25] `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`:82 One, to be really hard and to be unsaturated by today's models. And two, to show the mod to give the model increasing complexity of problem over time. So that as it works, you end up Let me pull this up. As it works, you end up basically every time the model does a challenge, it inherits the previous code base. And this one actually doesn't have the thing that I like. so basically the way it works is like you give it an initial spec.
- [25] `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`:84 And then it writes some code. And then you say, actually, we also want to add support for something else. And then it writes more code on top of the existing code. And you give it more features and more. And some of these some of these challenges have like eight plus checkpoints. And so every single time that the problem starts easy and then gets harder and weirder as you go. And you're not just measuring can the model solve a hard and build a complicated thing, but if you just if it's if it doe [Excerpt truncated.]
- [25] `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`:129 the frontier frontier models. We just did like Opus five against Opus four point eight and Sonnet five. and you see Opus five got a twenty five percent pass rate, twenty three percent pass rate, and the other one's got like a six percent pass rate, which is basically the strict go ahead.
- [25] `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`:132 And just yeah, and just to help me understand, when you say pass rate, so for example, you just showed me can you sh can you open two tabs side by side so you can show me the pass rate and then the checkpoint things too? so man, you gotta get yourself some some ray cast. I'll sh anyway, that's a separate thing, I'll show you later.
- [25] `raw/upstream/2026-08-04-slop-code-bench/transcript.txt`:144 that's actually pretty interesting. I don't know how to do that. That sounds advanced. So when I look at these checkpoints and when I look at pass rates, help ground me. What do what does that mean? What is a pass rate here?
