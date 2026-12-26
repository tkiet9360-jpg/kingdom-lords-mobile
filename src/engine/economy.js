import {BUILDING_DEFS,RESOURCE_KEYS} from "./constants.js";
export function canAfford(resources,cost={}){return Object.entries(cost).every(([key,n])=>RESOURCE_KEYS.includes(key)&&resources[key]>=n);}
export function pay(resources,cost={}){if(!canAfford(resources,cost))return null;const next={...resources};for(const [key,n] of Object.entries(cost))next[key]-=n;return next;}
export function productionFor(buildings){const out={gold:0,food:0,wood:0,stone:0};for(const b of buildings){const yields=BUILDING_DEFS[b.type]?.production||{};for(const [k,v] of Object.entries(yields))out[k]+=v*(b.level||1);}return out;}
export function collect(resources,buildings,multiplier=1){const p=productionFor(buildings),next={...resources};for(const k of RESOURCE_KEYS)next[k]+=Math.floor(p[k]*multiplier);return next;}
export function upgradeCost(building){const base=BUILDING_DEFS[building.type]?.cost||{};const factor=(building.level||1)*0.8;return Object.fromEntries(Object.entries(base).map(([k,v])=>[k,Math.ceil(v*factor)]));}
