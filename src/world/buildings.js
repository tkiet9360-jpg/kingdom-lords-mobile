export const BUILDINGS = Object.freeze({
  castle:{id:"castle",name:"Lâu đài",sprite:"./assets/buildings/castle.svg",footprint:[2,2],category:"military",maxLevel:10,description:"Trung tâm của vương quốc."},
  farm:{id:"farm",name:"Nông trại",sprite:"./assets/buildings/farm.svg",footprint:[2,1],category:"production",maxLevel:10,description:"Trồng trọt và cung cấp lương thực."},
  house:{id:"house",name:"Nhà dân",sprite:"./assets/buildings/house.svg",footprint:[1,1],category:"residential",maxLevel:10,description:"Mở rộng khu dân cư và nguồn thu thuế."}
});
export function getBuilding(id){return BUILDINGS[id]||null;}
export function canPlaceBuilding(id,x,y,placed){const def=getBuilding(id);if(!def)return false;const [w,h]=def.footprint;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){if(placed.some(p=>{const d=getBuilding(p.type);if(!d)return false;const [pw,ph]=d.footprint;return x+xx>=p.x&&x+xx<p.x+pw&&y+yy>=p.y&&y+yy<p.y+ph;}))return false;}return true;}
