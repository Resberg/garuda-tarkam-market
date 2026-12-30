import {clubs} from '../plan.js'
export const tintOf=club=>clubs.find(c=>c[0]===club)?.[3]??('#'+(0x244488+Array.from(club||'Tanpa klub').reduce((n,c)=>n*31+c.codePointAt(0)>>>0,0)%0xb08075).toString(16))
