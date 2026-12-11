s=open('index_v1.html').read()
head=s[:s.index('// ---------- TOWN ----------')]
head=head.replace('<div id="cap"></div>','<div id="cap"></div><div id="tag"></div><div id="flash"></div>')
head=head.replace('#cap .y{color:#ffe21a}','#cap .y{color:#ffe21a}\n#cap .b{font-size:220px;line-height:1}\n#tag{position:absolute;left:0;right:0;top:150px;text-align:center;font-family:\'Liberation Sans\',Arial,sans-serif;font-weight:900;font-size:84px;line-height:1;color:#ffe21a;-webkit-text-stroke:14px #000;paint-order:stroke fill;opacity:0}\n#tag .s{font-size:56px;color:#fff}\n#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}')
old="const eye=(x,y,rx=10,ry=14)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};"
assert old in head
new="const eye=(x,y,rx=10,ry=14)=>{const R=Math.max(rx,ry)*1.6;g.save();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(x,y+R*.05,R*.52,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-R*.17,y-R*.18,R*.17,0,7);g.fill();g.restore()};"
head=head.replace(old,new)
head=head.replace("if(kind==='flat'){","if(kind==='sleep'){g.lineWidth=9;g.beginPath();g.arc(88,112,22,.15*Math.PI,.85*Math.PI);g.stroke();g.beginPath();g.arc(168,112,22,.15*Math.PI,.85*Math.PI);g.stroke();g.beginPath();g.ellipse(128,185,13,18,0,0,7);g.stroke()}\n  if(kind==='flat'){")
head=head.replace("'open','flat']","'open','flat','sleep']")
a=head.index('function makeChar(o={}){');b=head.index('const pose=(c,p={})')
head=head[:a]+open('rbchar.js').read()+head[b:]
head=head.replace("import * as THREE from 'three';","import * as THREE from 'three';\nimport {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';")
open('elf.html','w').write(head+open('blockE.js').read())
