# Automated Content Planner
A browser-based creative operations demo: turn a brief into a dated content calendar, edit topics, review and export only approved posts.

## Run
```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://localhost:8000
npm test
```

## Architecture
`plan()` is a deterministic rules-based generator using campaign goals, frequency and audience. `generateWithProvider()` defines an asynchronous provider contract and validates response structure. The default mock/rules-based provider works without an API key. An AI-enabled server could implement that interface using structured model output, moderation, rate limiting, secret management and retries; this demo does not call an AI model. The review state supports Draft, In review and Approved. Editing resets approval, and CSV export includes approved rows only.

No scheduled publishing or external automation is enabled. The template and brand data are invented.
