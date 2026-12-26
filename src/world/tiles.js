export const TILE_SIZE={width:96,height:48};
export function gridToScreen(x,y,originX,originY,scale=1){return {x:originX+(x-y)*TILE_SIZE.width*scale/2,y:originY+(x+y)*TILE_SIZE.height*scale/2};}
export function screenToGrid(px,py,originX,originY,scale=1){const dx=(px-originX)/(TILE_SIZE.width*scale/2),dy=(py-originY)/(TILE_SIZE.height*scale/2);return {x:Math.round((dx+dy)/2),y:Math.round((dy-dx)/2)};}
export function tileKey(x,y){return x+","+y;}
export function isTileUnlocked(x,y,radius=2){return Math.abs(x)+Math.abs(y)<=radius*2;}
