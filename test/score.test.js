import test from 'node:test'; import assert from 'node:assert/strict'; import { analyzeResume } from '../src/score.js';
test('full overlap scores 100',()=>assert.equal(analyzeResume('React TypeScript','Requirements\nReact TypeScript').score,100));
test('gaps rank by weighted mentions',()=>{const r=analyzeResume('React','Requirements\nGraphQL Docker\nGraphQL API\nReact');assert.equal(r.gaps[0].skill,'GraphQL');assert.match(r.gaps[0].rationale,/requirements section/);});
