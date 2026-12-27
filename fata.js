// Personajul: aceleași linii ca în poza de profil. Obrajii rămân, se schimbă ochii și gura.
const MOODS = {
  calm: '<path d="M250 470 C280 580 420 580 450 470"/><path d="M630 470 C660 580 800 580 830 470"/><path d="M430 690 C470 780 610 780 650 690"/>',
  speriat: '<circle cx="350" cy="490" r="92"/><circle cx="730" cy="490" r="92"/><path d="M350 490 h.1 M730 490 h.1"/><path d="M430 765 Q467 690 504 740 T578 740 T650 725"/>',
};
export const face = mood => `<svg class="face ${mood}" viewBox="180 360 720 460" role="img" aria-label="${mood === 'calm' ? 'Personaj calm' : 'Personaj speriat'}"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#16213A" stroke-width="58">${MOODS[mood]}</g><g stroke="#E8412C" stroke-width="40"><path d="M265 640 V740 M215 690 H315"/><path d="M765 690 H865"/></g></g></svg>`;
