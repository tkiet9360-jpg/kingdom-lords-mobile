export const SAVE_KEY = "kingdoms-lords-save-v1";
export const RESOURCE_KEYS = ["gold","food","wood","stone"];
export const DEFAULT_RESOURCES = Object.freeze({gold:250,food:180,wood:120,stone:80});
export const UNIT_DEFS = Object.freeze({
  militia:{name:"Dân binh",attack:8,defense:12,food:10,cost:{gold:25,food:10}},
  swordsman:{name:"Kiếm sĩ",attack:18,defense:17,food:18,cost:{gold:65,food:18,wood:8}},
  spearman:{name:"Lính giáo",attack:15,defense:24,food:16,cost:{gold:55,food:16,wood:12}},
  archer:{name:"Cung thủ",attack:23,defense:10,food:15,cost:{gold:70,food:15,wood:10}},
  cavalry:{name:"Kỵ binh",attack:30,defense:22,food:28,cost:{gold:125,food:28,wood:15,stone:8}}
});
export const BUILDING_DEFS = Object.freeze({
  castle:{name:"Lâu đài",cost:{},production:{},maxLevel:10},
  farm:{name:"Nông trại",cost:{gold:65,wood:25},production:{food:18},maxLevel:10},
  lumber:{name:"Xưởng gỗ",cost:{gold:70,food:15},production:{wood:12},maxLevel:10},
  mine:{name:"Mỏ đá",cost:{gold:90,wood:30},production:{stone:9},maxLevel:10},
  house:{name:"Nhà dân",cost:{gold:55,wood:20},production:{gold:10},maxLevel:10},
  barracks:{name:"Doanh trại",cost:{gold:100,wood:45,stone:20},production:{},maxLevel:5},
  stable:{name:"Chuồng ngựa",cost:{gold:125,wood:55,stone:25},production:{},maxLevel:5}
});
