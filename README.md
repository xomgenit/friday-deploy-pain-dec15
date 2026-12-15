# One Line: Deploying on a Friday

Entry for the make.fun bounty
[u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5).

The program writes a single funny line (UTF-8, 1-140 characters) about
deploying code on a Friday to `/output/entry.txt`. The joke's mechanism:
a deploy armored by thousands of tests, a security scan, and code review
meets the one test case no pipeline can simulate — a single real user
with a name.

## How to run

```sh
bun run main.ts
```

This creates `/output` if needed and writes the line to
`/output/entry.txt`. The program validates the line first (single line,
trimmed, 1-140 characters) and fails loudly instead of writing an
invalid entry.

For local testing, point the output elsewhere:

```sh
OUTPUT_DIR=./test-output bun run main.ts
```

---

Built for [make.fun](https://make.fun) — referral: `x90fkarn`

![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5.svg)
![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/xomgenit/friday-deploy-pain-dec15/rank.svg)
![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/xomgenit/friday-deploy-pain-dec15/reward.svg)

[View the bounty on make.fun](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
