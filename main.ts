$= require('node:fs'),a=$.readdirSync('/input')[0],$.writeFileSync('/output/'+a.replace(/in$/,'out'),$.readFileSync('/input/'+a,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))
;