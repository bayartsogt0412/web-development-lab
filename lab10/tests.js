import test from 'node:test';
import assert from 'node:assert/strict';
import * as u from './js/utils.js';
import * as a from './js/photoTools.js';
import * as o from './js/objectTools.js';
import { Album, FeaturedAlbum } from './js/album.js';
import { totalLikes, hasTag, sortedCopy } from './js/bugs.js';
const p = {id:1, name:'Нуур',place:'Уул',tags:['ус'],likes:4,date:'2026-11-01'};
test('Зургаан arrow функц', () => {
  assert.equal(u.clamp(-3,0,9),0); assert.equal(u.average(2,4),3);
  assert.match(u.greet(),/Зочин/); const next=u.makeCounter(4);
  assert.deepEqual([next(),next()],[4,5]); assert.equal(u.applyN(x=>x*2,3,1),8);
  assert.equal(u.compose(x=>x+2,x=>x*3)(4),14);
});
test('Массивын аргууд эх жагсаалтыг хадгална', () => {
  const list=Object.freeze([p]); assert.deepEqual(a.byPlace(list,'Уул'),[p]);
  assert.deepEqual(a.byTag(list,'ус'),[p]);assert.deepEqual(a.titles(list),['Нуур']);
  assert.deepEqual(a.places(list),['Уул']); assert.notEqual(a.byLikes(list),list);
  assert.notEqual(a.newest(list),list); assert.deepEqual(a.topThree(list),[p]);
});
test('Объектын найман үйлдэл', () => {
  assert.equal(o.renamePhoto(p,'A').name,'A'); assert.equal(o.movePhoto(p,'B').place,'B');
  assert.deepEqual(o.addTag(p,'C').tags,['ус','C']); assert.deepEqual(o.removeTag(p,'ус').tags,[]);
  assert.equal(o.summary(p).id,1);assert.equal(o.withoutLikes(p).likes,undefined);
  assert.deepEqual(o.indexById([p])[1],p);assert.deepEqual(o.groupByPlace([p]).Уул,[p]);
  assert.deepEqual(p.tags,['ус']);
});
test('Гурван алдааны засвар', () => {
  assert.equal(totalLikes([]),0); assert.equal(hasTag(p,'ус'),true);
  const list=[{likes:1},{likes:5}];assert.equal(sortedCopy(list)[0].likes,5);
  assert.equal(list[0].likes,1);
});
test('Хоосон цомог',()=>assert.deepEqual(new FeaturedAlbum().featured,[]));
test('Дараалсан like',()=>{const album=new Album([p]);album.like(1);album.like(1);assert.equal(album.find(1).likes,6);});
test('Зөвхөн зай бүхий хайлт',()=>assert.deepEqual(a.searchPhotos([p],'   '),[p]));
test('Гүн хуулбар',()=>{
  const album=new Album([p]); album.photos[0].tags.push('X');album.find(1).tags.pop();
  assert.deepEqual(album.find(1).tags,['ус']);
});
test('Устгасны дараах id, анхны утга, JSON',()=>{
  const album=new Album([p,{...p,id:7}]);album.remove(1);
  assert.equal(album.add({name:'Ой'}),8);assert.deepEqual(album.find(8).tags,[]);
  assert.equal(album.find(8).likes,0); assert.equal(Album.from(JSON.stringify(album)).size,2);
});
test('Like өөрчлөгдөхөд онцлох жагсаалт шинэчлэгдэнэ',()=>{
  const album=new FeaturedAlbum([1,2,3,4].map(id=>({...p,id,likes:0})));
  album.like(4);assert.deepEqual(album.featured.map(p=>p.id),[4,1,2]);
});
if (process.argv.includes('--debug-examples')) {
  const list=[{likes:1},{likes:5}];
  try { [].reduce((n,p)=>n+p.likes); } catch(e){console.log('Эхний утга дутсан:',e.message);}
  console.log('0 индексийг Boolean болгоход:',Boolean(p.tags.indexOf('ус')));
  list.sort((a,b)=>b.likes-a.likes);
  console.log('sort эхний элементийг сольсон:',list[0].likes);
}
