import assert from 'node:assert/strict'
import {createWishLink,readWish} from '../src/wish.js'
globalThis.location={origin:'https://example.com',pathname:'/winter/'}
const input={name:'小鹿✨',message:'岁岁平安 & Merry Christmas',mode:'heart',settings:{primary:'#ffb5d4',particles:1500,snow:0,fireworks:true}}
const url=createWishLink(input)
assert.deepEqual(readWish(new URL(url).hash),input)
for(const hash of ['#wish=bad!','#wish='+btoa('{}'),'#other=hi','#wish='+'a'.repeat(6001)])assert.equal(readWish(hash),null)
const hostile={v:1,name:'A',message:'B',mode:'invalid',settings:{particles:1e9,boxes:-5,primary:'javascript:alert(1)',rotate:'true'}}
const result=readWish('#wish='+btoa(JSON.stringify(hostile)))
assert.equal(result.mode,'tree');assert.equal(result.settings.particles,10000);assert.equal(result.settings.boxes,0)
assert.equal(result.settings.primary,undefined);assert.equal(result.settings.rotate,undefined)
console.log('PASS: Unicode sharing round trip, malformed links, parameter validation')
