export type Athlete = {name:string; school:string; sport:string; location:string; followers:number; engagementRate:number; achievement:string};
export type Business = {name:string; category:string; fit:string; budget:number};
export type PitchPack = {score:number; tier:string; ask:number; subject:string; body:string; reasons:string[]; steps:string[]};

export function generatePitch(athlete: Athlete, business: Business): PitchPack {
  const audience = Math.min(25, Math.round(Math.log10(Math.max(athlete.followers, 1)) * 6));
  const engagement = Math.min(25, Math.round(athlete.engagementRate * 2.4));
  const story = athlete.achievement.trim().length >= 18 ? 22 : 12;
  const local = athlete.location.trim() ? 24 : 10;
  const score = Math.min(96, audience + engagement + story + local);
  const ask = Math.min(business.budget, score >= 75 ? 600 : score >= 55 ? 400 : 250);
  const tier = score >= 75 ? "Strong local fit" : score >= 55 ? "Promising fit" : "Needs a sharper angle";
  const subject = `${athlete.school} ${athlete.sport} × ${business.name}`;
  const body = `Hi ${business.name} team — I’m ${athlete.name}, a ${athlete.sport} athlete at ${athlete.school}. ${athlete.achievement}. I’d like to propose a $${ask} local partnership: two authentic social posts and one community appearance built around ${business.fit.toLowerCase()}. My demo profile shows ${athlete.followers.toLocaleString()} followers and ${athlete.engagementRate}% engagement; I can provide platform screenshots before any agreement. Would a 15-minute call next week be useful?`;
  return {score, tier, ask, subject, body, reasons:[`${athlete.engagementRate}% demo engagement supports an active niche audience`, `${business.category} aligns with: ${business.fit}`, `${athlete.school} creates a concrete local story`], steps:["Send the initial email or DM", "Follow up with one new proof point after 3 days", "Close the loop after 7 days with a smaller pilot option"]};
}
