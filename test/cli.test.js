import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
async function cli(args, env = {}) {
  try { const result = await run(process.execPath, ['src/cli.js', ...args], { env: { ...process.env, ...env } }); return { code: 0, stdout: result.stdout, stderr: result.stderr }; }
  catch (error) { return { code: error.code, stdout: error.stdout || '', stderr: error.stderr || '' }; }
}
test('CLI analyses examples', async () => { const r = await cli(['examples/resume.txt','examples/jd.txt']); assert.equal(r.code,0); assert.match(r.stdout,/"score"/); assert.match(r.stdout,/GraphQL/); });
test('CLI exits 2 on missing args', async () => { const r = await cli([]); assert.equal(r.code,2); assert.match(r.stderr,/Usage/); });
test('CLI exits 1 on oversized input', async () => { const r = await cli(['examples/resume.txt','examples/jd.txt'], { MAX_INPUT_BYTES: '10' }); assert.equal(r.code,1); assert.match(r.stderr,/MAX_INPUT_BYTES/); });
