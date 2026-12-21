# Architecture

`src/skills.js` defines canonical skills and aliases. `src/extract.js` counts mentions and requirement-section mentions. `src/score.js` weights required skills, calculates overlap, and ranks gaps. `src/config.js` validates operator configuration through envguard. `src/llm.js` isolates optional explanation behind one interface with an offline fixture. `src/cli.js` reads bounded files and prints JSON.
