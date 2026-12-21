import { extractSkills } from './extract.js';
export function analyzeResume(resumeText, jobDescriptionText) {
  const resume = extractSkills(resumeText); const job = extractSkills(jobDescriptionText);
  const matched = []; const gaps = []; let total = 0; let matchedWeight = 0;
  for (const required of job.values()) {
    const weight = required.mentions + required.requirementMentions * 2; total += weight;
    const hit = resume.get(required.skill);
    if (hit) { matchedWeight += weight; matched.push({ skill: required.skill, resumeMentions: hit.mentions, jobMentions: required.mentions, weight }); }
    else gaps.push({ skill: required.skill, jobMentions: required.mentions, requirementMentions: required.requirementMentions, weight, rationale: `${required.skill} appears ${required.mentions} time${required.mentions === 1 ? '' : 's'} in the job description and does not appear in the resume.${required.requirementMentions ? ' It also appears in a requirements section.' : ''}` });
  }
  matched.sort((a,b)=>b.weight-a.weight||a.skill.localeCompare(b.skill));
  gaps.sort((a,b)=>b.weight-a.weight||b.jobMentions-a.jobMentions||a.skill.localeCompare(b.skill));
  return { score: total ? Math.round(matchedWeight/total*100) : 100, matched, gaps, requiredSkillCount: job.size, matchedSkillCount: matched.length };
}
