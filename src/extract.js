import { SKILLS } from './skills.js';
const HEADINGS = ['requirements','required qualifications','qualifications','must have','must-have','what you bring','skills required'];
const esc = (v) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function count(text, alias) { const m = text.match(new RegExp(`(^|[^a-z0-9+#.])${esc(alias)}(?=$|[^a-z0-9+#])`, 'gi')); return m ? m.length : 0; }
export function normaliseText(text) { if (typeof text !== 'string') throw new TypeError('Text input must be a string.'); return text.toLowerCase().replace(/\s+/g, ' ').trim(); }
export function requirementSectionText(text) {
  const selected = []; let active = false;
  for (const line of String(text).split(/\r?\n/)) {
    const clean = line.trim().toLowerCase().replace(/:$/, '');
    if (HEADINGS.includes(clean)) { active = true; continue; }
    if (active && ['benefits','about the role','about us','compensation','perks'].includes(clean)) active = false;
    if (active) selected.push(line);
  }
  return selected.join('\n');
}
export function extractSkills(text) {
  const all = normaliseText(text); const req = normaliseText(requirementSectionText(text)); const found = new Map();
  for (const skill of SKILLS) {
    let mentions = 0; let requirementMentions = 0;
    for (const alias of skill.aliases) { mentions += count(all, alias); requirementMentions += count(req, alias); }
    if (mentions) found.set(skill.name, { skill: skill.name, mentions, requirementMentions });
  }
  return found;
}
