import {SAVE_KEY,DEFAULT_RESOURCES} from "./constants.js";
export function createNewGame(){return {version:1,createdAt:Date.now(),resources:{...DEFAULT_RESOURCES},level:1,xp:0,buildings:[{id:"castle-1",type:"castle",x:0,y:0,level:1},{id:"farm-1",type:"farm",x:-1,y:0,level:1}],army:{militia:5},unlockedLand:1,quests:{},lastSaved:Date.now()};}
export function saveGame(state){const snapshot={...state,lastSaved:Date.now()};localStorage.setItem(SAVE_KEY,JSON.stringify(snapshot));return snapshot;}
export function loadGame(){try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return createNewGame();const data=JSON.parse(raw);if(data.version!==1||!data.resources||!Array.isArray(data.buildings))return createNewGame();return data;}catch{return createNewGame();}}
export function exportSave(state){return JSON.stringify(state,null,2);}
export function importSave(json){const data=JSON.parse(json);if(data.version!==1||!data.resources||!Array.isArray(data.buildings))throw new Error("Tệp lưu không đúng định dạng");return data;}
