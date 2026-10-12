# Episode evidence notes

- README.md:1 identifies receipt data extraction as the example domain.
- README.md:7 describes deterministic runtime checks without another model judge.
- README.md:7 claims a vision-LLM evaluation system, not general multimodal safety.
- The raw transcript and evaluator implementation are available, but this first pass has not read their detailed checks.
- Further claims must come from bounded excerpts, with line references, rather than the session title.

## Bounded evidence selection

- [19] `raw/upstream/2025-12-02-multimodal-evals/transcript.md`:39 shipping real AI products to the enterprise with high reliability in situations where like, it doesn't work. Like, let's blame the AI is like not an acceptable excuse. Like it has to work. It has to work almost as good as deterministic software. And how do you get the reliability? And exactly, exactly. What's the hard problem, right? What's the thing that a lot of people may want to just like note out on and...
- [19] `raw/upstream/2025-12-02-multimodal-evals/transcript.md`:71 extracts the information from the receipt, such as the item amounts, the grand totals and everything like that, and does so in a reliable fashion. And what's interesting about receipt data is that there's a lot of, for one, the actual size of the data, or the size of the images are kind of all over the place, right? Like receipts are, you know, everyone, I think here's probably been to CBS and gotten the receipt that's like 30 feet long, and it's kind of comical.
- [19] `raw/upstream/2025-12-02-multimodal-evals/transcript.md`:97 I suppose for privacy, not a lot of vendor information here per se. It really focuses on the totals themselves. This is just the data set. This is from Hugging. It's a Hugging Face data set. Yeah, I mean, I can just...
- [19] `raw/upstream/2025-12-02-multimodal-evals/transcript.md`:103 I mean, can see how this is not only this silly, it's comically silly in the form of CVS. In that scenario, you can barely see the total. If you really squint, and you can make out some pixels of what it might be.
- [19] `raw/upstream/2025-12-02-multimodal-evals/transcript.md`:109 I this one in, I don't know if this is actually, this probably is not actually part of the data set, because you cannot see the actual totals.
