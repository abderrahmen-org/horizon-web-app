// The eight skies of DESIGN.md, from midnight to 21:00, one for every 3 hours.
// disc is the color of the sun or the moon, and height is how far its middle is above the ground.
export const SKIES = [
  { top: '#0b1130', mid: '#1b2559', low: '#3b4b93', pale: '#d8def6', deep: '#27306f', disc: '#f3efdc', height: 62, night: true },
  { top: '#071c2b', mid: '#0f4350', low: '#2f8079', pale: '#cdebe6', deep: '#11534f', disc: '#e3f3ec', height: 40, night: true },
  { top: '#33418f', mid: '#85609f', low: '#ffb48a', pale: '#ffdccb', deep: '#8f3420', disc: '#ffd58f', height: 11 },
  { top: '#1c55bd', mid: '#3a7ddb', low: '#bfe0ff', pale: '#cfe5ff', deep: '#1c4e96', disc: '#ffe58f', height: 38 },
  { top: '#0f659f', mid: '#1f86bd', low: '#b5eaf4', pale: '#c9f0f7', deep: '#0e5a6e', disc: '#ffef9e', height: 66 },
  { top: '#2866b0', mid: '#4d86c4', low: '#ffe0a0', pale: '#ffe9b8', deep: '#7a5200', disc: '#ffe27d', height: 38 },
  { top: '#472d80', mid: '#a8447f', low: '#ff9e6b', pale: '#ffd6de', deep: '#8c2148', disc: '#ffcf85', height: 11 },
  { top: '#1a1650', mid: '#46298a', low: '#9a62c4', pale: '#e4d8ff', deep: '#4d2f95', disc: '#efe6ff', height: 40, night: true },
];

// The sky closest to this time. After 22:30, that is the sky of midnight again.
export function skyAt(date) {
  const hours = date.getHours() + date.getMinutes() / 60;
  return Math.round(hours / 3) % 8;
}

// A person's own sky. The mobile app uses the same rule, so a person looks the same in both apps.
export function skyOf(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return hash % 8;
}
