// Position of the sun over Oyama, Tochigi. Drives the hero sky and the day/night theme.
const LAT = (36.31 * Math.PI) / 180;
const LON = 139.8;
/** Solar noon in Oyama, in JST hours (JST is defined at 135°E). */
export const SOLAR_NOON = 12 - (LON - 135) / 15;
/** The page switches from day to night at this sun altitude, in degrees. */
export const DUSK_ALT = -3;

function dayOfYear(d: Date) {
  return Math.floor((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5);
}

/** Decimal hour of the day in Japan. */
export function oyamaHour(now = new Date()) {
  return ((now.getTime() / 36e5 + 9) % 24 + 24) % 24;
}

/** Sun altitude in degrees at a given JST hour today. */
export function sunAltitude(hour: number, now = new Date()) {
  const decl = ((-23.44 * Math.PI) / 180) * Math.cos((2 * Math.PI * (dayOfYear(now) + 10)) / 365);
  const angle = ((hour - SOLAR_NOON) * 15 * Math.PI) / 180;
  const s = Math.sin(LAT) * Math.sin(decl) + Math.cos(LAT) * Math.cos(decl) * Math.cos(angle);
  return (Math.asin(s) * 180) / Math.PI;
}

/** Below this altitude the top of the sky is dark, so the header text turns light. */
const LOW_SUN = 9;

export function applySky(alt: number) {
  const { dataset } = document.documentElement;
  dataset.theme = alt > DUSK_ALT ? "day" : "night";
  dataset.sky = alt > LOW_SUN ? "high" : "low";
}

/** Runs before first paint so the page never flashes the wrong theme. */
export const themeScript = `(function(){try{var n=Date.now(),d=new Date(n),h=((n/36e5+9)%24+24)%24,y=Math.floor((n-Date.UTC(d.getUTCFullYear(),0,0))/864e5),r=Math.PI/180,l=${LAT},c=-23.44*r*Math.cos(2*Math.PI*(y+10)/365),a=Math.asin(Math.sin(l)*Math.sin(c)+Math.cos(l)*Math.cos(c)*Math.cos((h-${SOLAR_NOON})*15*r))/r;e=document.documentElement.dataset;e.theme=a>${DUSK_ALT}?"day":"night";e.sky=a>${LOW_SUN}?"high":"low"}catch(e){}})()`;
