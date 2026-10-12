# Calibration and operational evidence

- [1]:58 combines offline evals with production monitoring, A/B tests, and user research. Offline scores alone are not the deployment decision.
- [1]:62 describes separate quality and regression suites and periodic human calibration as examples, not guaranteed outcomes.
- [5]:29,64 is OpenAI's decision to stop reporting SWE-bench Verified because of contamination and flawed tests. It does not establish that every organization retired it.
- [6] judge-calibration.md:20 identifies position, verbosity, and self-enhancement biases and limited reasoning ability.
- [6]:21-23 measures judge-human agreement on MT-Bench and Chatbot Arena. Do not transfer its reported agreement to a new domain without calibration.
- [7] evaluation-best-practices.md:51,60-61 recommends combining metrics with human judgment, continuous evaluation, and human calibration.
- [7]:67 warns against datasets that fail to reproduce production traffic.
- [8] agent-evals.md:5 establishes the existence of workflow evaluation tools. No numerical reliability claim comes from this short vendor documentation.
