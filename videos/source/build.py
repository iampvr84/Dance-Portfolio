s=open('index_v1.html').read()
head=s[:s.index('// ---------- CAPTIONS ----------')]
head=head.replace('<div id="cap"></div>','<div id="cap"></div><div id="tag"></div><div id="flash"></div>')
head=head.replace('#cap .y{color:#ffe21a}','#cap .y{color:#ffe21a}\n#cap .b{font-size:220px;line-height:1}\n#tag{position:absolute;left:0;right:0;top:150px;text-align:center;font-family:\'Liberation Sans\',Arial,sans-serif;font-weight:900;font-size:84px;color:#ffe21a;-webkit-text-stroke:14px #000;paint-order:stroke fill;opacity:0}\n#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}')
open('index.html','w').write(head+open('blockC.js').read())
