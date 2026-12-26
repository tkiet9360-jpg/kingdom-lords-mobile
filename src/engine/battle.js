import {UNIT_DEFS} from "./constants.js";
const ADVANTAGE={swordsman:["spearman"],spearman:["cavalry"],cavalry:["archer"],archer:["swordsman"]};
export function unitPower(unit,opponent){const d=UNIT_DEFS[unit.type];if(!d)return 0;const edge=ADVANTAGE[unit.type]?.includes(opponent?.type)?1.35:1;return Math.round((d.attack*0.65+d.defense*0.35)*edge*(unit.level||1));}
export function resolveRound(attackers,defenders){const score=side=>side.reduce((sum,u,i)=>sum+unitPower(u,side[(i+1)%Math.max(1,side.length)]),0);const a=score(attackers),d=score(defenders);return {winner:a===d?"draw":a>d?"attacker":"defender",attackerPower:a,defenderPower:d,loot:a>d?{gold:45+Math.floor(d/4),food:25}:null};}
