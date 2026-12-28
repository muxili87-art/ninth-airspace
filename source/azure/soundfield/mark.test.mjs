import assert from 'node:assert/strict'
import {designate} from './mark.mjs'
const f={x:0,y:140,z:0,h:0},a={...f,hp:100,z:-510},c={...a,x:230}
const b={target:a,bots:[a,c]}
const pick=(list,mark=false)=>designate(b,f,{mark},list,1/120)
assert.equal(pick([a,c],true),a)
assert.equal(pick([c,a]),a)
a.z=350;a.x=-125;pick([c]);a.x=-4
assert.equal(pick([c]),null)
a.x=6;pick([c]);assert.equal(b.sideHint,-1)
a.z=-450;assert.equal(pick([c,a]),a)
a.lost=true
for(let i=0;i<120;i++)assert.equal(pick([c]),null)
a.lost=false;assert.equal(pick([c,a]),a)
a.lost=true
for(let i=0;i<185;i++)pick([c])
assert.equal(b.mark,null)
b.hunter=c;pick([a],true);assert.equal(b.mark,c)
c.hp=0;a.lost=false;assert.equal(pick([a]),a);assert.equal(b.mark,null)
