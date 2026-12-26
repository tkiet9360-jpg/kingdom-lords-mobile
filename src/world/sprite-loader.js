const cache=new Map();
export function loadSprite(url){if(cache.has(url))return cache.get(url);const promise=new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error("Không tải được sprite: "+url));image.src=url;});cache.set(url,promise);return promise;}
export async function drawIsoSprite(ctx,image,x,y,width,height){ctx.drawImage(image,x-width/2,y-height,width,height);}
