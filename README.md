# resume-jd-qa

`resume-jd-qa` compares a plain-text resume with a plain-text job description, extracts required skills, scores overlap, and returns ranked gaps with per-gap rationale. It is a review aid, not an application submitter and not a substitute for human judgement.

## Install

Requires Node.js 18 or newer.

```bash
git clone https://github.com/maheshwarikorra/resume-jd-qa.git
cd resume-jd-qa
npm install
npm test
```

## Use

```bash
node src/cli.js examples/resume.txt examples/jd.txt
```

A second pair compares a platform engineering resume with a matching job description:

```bash
node src/cli.js examples/platform-resume.txt examples/platform-jd.txt
```

Each command prints JSON with `score`, `matched`, `gaps`, `requiredSkillCount`, and `matchedSkillCount`.

## Configuration

Copy `.env.example` values into your shell environment. `LOG_LEVEL` accepts `debug`, `info`, `warn`, or `error`. `MAX_INPUT_BYTES` limits each input file and defaults to `1048576`.

## Design

Scoring is deterministic and offline. Optional language-model explanation sits behind `src/llm.js`; the default fixture implementation makes no network calls.

## Licence

MIT
