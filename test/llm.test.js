import test from 'node:test'; import assert from 'node:assert/strict'; import { explainGaps } from '../src/llm.js';
test('fixture explains offline',async()=>{const r=await explainGaps([{skill:'GraphQL',jobMentions:2}]);assert.match(r[0].explanation,/2 times/);});
