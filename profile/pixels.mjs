import { motion, rect, square, repeat } from './svg.mjs';

// Five bits per row, seven rows per glyph.
const font = {
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], C:[15,16,16,16,16,16,15],
  D:[30,17,17,17,17,17,30], E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
  G:[15,16,16,23,17,17,15], H:[17,17,17,31,17,17,17], I:[31,4,4,4,4,4,31],
  J:[7,2,2,2,2,18,12], K:[17,18,20,24,20,18,17], L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17], N:[17,25,25,21,19,19,17], O:[14,17,17,17,17,17,14],
  P:[30,17,17,30,16,16,16], Q:[14,17,17,17,21,18,13], R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4], U:[17,17,17,17,17,17,14],
  V:[17,17,17,17,17,10,4], W:[17,17,17,21,21,27,17], X:[17,17,10,4,10,17,17],
  Y:[17,17,10,4,4,4,4], Z:[31,1,2,4,8,16,31],
  0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],
  3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],
  6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],
  9:[14,17,17,15,1,1,14],' ':[0,0,0,0,0,0,0],
};

export function nameGrid(name,p) {
  const letters = name.toUpperCase().normalize('NFD').replace(/\p{Mark}/gu,'').replaceAll('Đ','D');
  if (!/^[A-Z0-9 ]{1,8}$/.test(letters)) throw new Error('Use 1 to 8 letters or digits for the pixel name.');
  const cols = Math.max(29,letters.length*6+1), step = Math.floor(816/cols);
  const left = 830 - cols*step/2, top = 198 - 7*step/2;
  const start = (cols-(letters.length*6-1))/2;
  let graph = '', lit = '', mask = '';
  for (let x=0; x<cols; x++) {
    let column = '', lights = '';
    const index = x-start, letter = letters[Math.floor(index/6)];
    for (let y=0; y<7; y++) {
      const a = left+x*step, b = top+y*step, size = step - (step>22 ? 4 : 3);
      const active = letter && index%6<5 && (font[letter][y] & (16>>(index%6)));
      column += square(a,b,size,p.cells[0],step*.13);
      if (active) {
        mask += square(a,b,size,'white',step*.13);
        lights += square(a,b,size,'inherit',step*.13);
      }
    }
    graph += motion(column,.012*x,'rise');
    if (lights) lit += motion(lights,.34+x/cols*1.14);
  }
  const width = cols * step, height = 7 * step;
  const zap1 = `M${left+Math.round(width*.06)} ${top+Math.round(height*.25)} l22 -14 l12 18 l28 -20 l16 14 l26 -16`;
  const zap2 = `M${left+Math.round(width*.44)} ${top+Math.round(height*.78)} l20 -18 l14 14 l24 -22 l18 16 l24 -12`;
  const zap3 = `M${left+Math.round(width*.76)} ${top+Math.round(height*.18)} l18 16 l16 -14 l22 20 l14 -16 l24 14`;
  const sweep=`<defs>
<clipPath id="name-cells">${mask}</clipPath>
<linearGradient id="white-glint" x1="0" y1="0" x2="1" y2=".28">
  <stop stop-color="#FFFFFF" stop-opacity="0"/>
  <stop offset=".32" stop-color="#FFFFFF" stop-opacity=".24"/>
  <stop offset=".5" stop-color="#FFFFFF" stop-opacity=".98"/>
  <stop offset=".68" stop-color="#FFFFFF" stop-opacity=".24"/>
  <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
</linearGradient></defs>
<style>
@media (prefers-reduced-motion:no-preference){
 #name-glint{animation:white-sweep 12s ease-in-out infinite}
 .glitch-main{animation:led-jitter 4.8s steps(1,end) infinite}
 .glitch-a{animation:glitch-shift-a 4.8s steps(1,end) infinite}
 .glitch-b{animation:glitch-shift-b 4.8s steps(1,end) infinite}
 .tear-1{animation:scan-tear-1 4.8s steps(1,end) infinite}
 .tear-2{animation:scan-tear-2 4.8s steps(1,end) infinite}
 .zap-1{stroke-dasharray:140;animation:spark-zap-1 4.8s linear infinite}
 .zap-2{stroke-dasharray:140;animation:spark-zap-2 4.8s linear infinite}
 .zap-3{stroke-dasharray:140;animation:spark-zap-3 4.8s linear infinite}
}
@keyframes white-sweep{
 0%,14%,48%,49%,81%,100%{transform:translateX(0)}
 30%,31%,64%,65%{transform:translateX(1080px)}
}
@keyframes led-jitter{
 0%,17%,21%,59%,63%,86%,89%,100%{transform:translate(0,0)}
 18%{transform:translate(-3px,1px)}
 19%{transform:translate(3px,-1px)}
 20%{transform:translate(-1.5px,0)}
 60%{transform:translate(4px,-1px)}
 61%{transform:translate(-3px,1.5px)}
 62%{transform:translate(1.5px,0)}
 87%{transform:translate(-2.5px,-1px)}
 88%{transform:translate(2.5px,1px)}
}
@keyframes glitch-shift-a{
 0%,17%,21.5%,59%,63.5%,86%,89.5%,100%{opacity:0;transform:translate(0,0)}
 18%{opacity:.78;transform:translate(-6px,-2px)}
 19.5%{opacity:.55;transform:translate(4px,1px)}
 60%{opacity:.82;transform:translate(7px,-1.5px)}
 62%{opacity:.45;transform:translate(-4px,2px)}
 87%{opacity:.72;transform:translate(-5px,1px)}
}
@keyframes glitch-shift-b{
 0%,17.5%,21%,59.5%,63%,86.5%,89%,100%{opacity:0;transform:translate(0,0)}
 18.5%{opacity:.75;transform:translate(6px,2px)}
 20%{opacity:.5;transform:translate(-4px,-1px)}
 60.5%{opacity:.8;transform:translate(-6px,1.5px)}
 62.5%{opacity:.45;transform:translate(5px,-1px)}
 87.5%{opacity:.7;transform:translate(5px,-1.5px)}
}
@keyframes scan-tear-1{
 0%,17.5%,20.5%,59.5%,62%,100%{opacity:0}
 18%,19.5%{opacity:.65;transform:translateX(-10px)}
 60%,61%{opacity:.7;transform:translateX(12px)}
}
@keyframes scan-tear-2{
 0%,18.5%,21%,86.5%,89%,100%{opacity:0}
 19%,20%{opacity:.6;transform:translateX(14px)}
 87%,88%{opacity:.7;transform:translateX(-12px)}
}
@keyframes spark-zap-1{
 0%,17%,22%,100%{opacity:0;stroke-dashoffset:140}
 17.8%{opacity:1;stroke-dashoffset:55}
 19%{opacity:.25;stroke-dashoffset:20}
 20.2%{opacity:1;stroke-dashoffset:0}
 21.4%{opacity:0;stroke-dashoffset:-35}
}
@keyframes spark-zap-2{
 0%,58.5%,64%,100%{opacity:0;stroke-dashoffset:140}
 59.5%{opacity:1;stroke-dashoffset:60}
 60.8%{opacity:.2;stroke-dashoffset:25}
 62%{opacity:1;stroke-dashoffset:0}
 63.2%{opacity:0;stroke-dashoffset:-30}
}
@keyframes spark-zap-3{
 0%,85.5%,90.5%,100%{opacity:0;stroke-dashoffset:140}
 86.3%{opacity:1;stroke-dashoffset:50}
 87.5%{opacity:.3;stroke-dashoffset:15}
 88.8%{opacity:1;stroke-dashoffset:0}
 90%{opacity:0;stroke-dashoffset:-30}
}
</style>
<g class="glitch-a" fill="${p.amber}" opacity="0">${lit}</g>
<g class="glitch-b" fill="${p.shine}" opacity="0">${lit}</g>
<g class="glitch-main">
  <g fill="${p.cells[3]}">${lit}</g>
  <g clip-path="url(#name-cells)"><rect id="name-glint" x="164" y="80" width="246" height="226" fill="url(#white-glint)"/></g>
</g>
<rect class="tear-1" x="${left+24}" y="${top+Math.round(height*.34)}" width="${Math.round(width*.42)}" height="3" rx="1.5" fill="${p.shine}" opacity="0"/>
<rect class="tear-2" x="${left+Math.round(width*.48)}" y="${top+Math.round(height*.68)}" width="${Math.round(width*.44)}" height="3" rx="1.5" fill="${p.amber}" opacity="0"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path class="zap-1" d="${zap1}" stroke="${p.shine}" stroke-width="2.4" opacity="0"/>
  <path class="zap-2" d="${zap2}" stroke="${p.amber}" stroke-width="2.4" opacity="0"/>
  <path class="zap-3" d="${zap3}" stroke="${p.shine}" stroke-width="2.2" opacity="0"/>
</g>`;
  return graph + sweep;
}

const sprites = {
  branch:['333..333','3.3..3.3','333..333','.3....3.','.3..333.','.3333...','333.....','3.3.....','333.....'],
  stack:['...3...','.33333.','3333333','..333..','33...33','..333..','33...33','..333..'],
  stats:['.....33','.....33','..33.33','..33.33','3.33.33','3.33.33','3.33.33'],
  grid:['33.33.33','33.33.33','........','33.33.33','33.33.33','........','33.33.33','33.33.33'],
  flame:['...3...','..33...','..333.3','.333333','3333333','333.333','.3...3.','..333..'],
  folder:['333.....','33333333','3......3','33333333','33333333','33333333','33333333'],
  pin:['..333..','.3...3.','3..3..3','3..3..3','.3...3.','..3.3..','...3...'],
  terminal:['33333333','3......3','3.3....3','3..3...3','3.3.33.3','3......3','33333333'],
  compass:['..3333..','.3....3.','3...4..3','3..43..3','3..3...3','.3....3.','..3333..'],
  pulse:['.....4..','..3..4..','..3.34..','3.3333.3','333..333','.....3..','.....3..'],
  moon:['..AAA..','.AA....','AA.....','AA.....','AA.....','.AA...A','..AAA..'],
  coffee:['.33333..','.3333333','.33333.3','.3333333','.33333..','3333333.'],
};
export function sprite(name,x,y,unit,p) {
  const rows = sprites[name] ?? sprites.folder;
  return rows.map((line,j)=>repeat(line.length,i=>{
    const ch = line[i];
    if (ch==='.') return '';
    const fill = ch==='A' ? p.amber : p.cells[Number(ch)];
    return rect(x+i*unit,y+j*unit,unit,unit,fill,.45);
  })).join('');
}

export function trail(x,y,p,count=9,withAmber=true) {
  return repeat(count,i=>{
    const fill = withAmber && i===count-1 ? p.amber : p.cells[Math.floor(4*i/(count-1))];
    return motion(square(x+i*20,y,14,fill,2),i*.08);
  });
}
