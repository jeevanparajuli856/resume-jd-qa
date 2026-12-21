import test from 'node:test'; import assert from 'node:assert/strict'; import { extractSkills } from '../src/extract.js';
test('aliases map to canonical skills',()=>{const f=extractSkills('ReactJS with Node and Postgres');assert.equal(f.get('React').mentions,1);assert.equal(f.get('Node.js').mentions,1);assert.equal(f.get('PostgreSQL').mentions,1);});
test('word boundaries prevent false matches',()=>assert.equal(extractSkills('reaction').has('React'),false));
