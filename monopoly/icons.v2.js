/* 圖示：全部用向量畫（放多大都清楚），格子、背包、道具、選單、3D 石階上的圖案都用這一套。 */
(function(){
 const A='#eaa53a',A2='#f6c869',AD='#c98214',G='#5a9a63',G2='#86bd8c',GD='#3d6b45',T='#d9826f',TD='#b8604e',S='#7f93b0',SD='#56698a',E='#3fb7b0',ED='#2b8f8a',B='#9a7248',C='#fbf5e6';
 const star=(cx,cy,R,r)=>{let d='';for(let k=0;k<10;k++){const q=k%2?r:R,a=-Math.PI/2+k*Math.PI/5;d+=(k?'L':'M')+(cx+Math.cos(a)*q).toFixed(1)+' '+(cy+Math.sin(a)*q).toFixed(1)}return d+'Z'};
 const P=(d,f,x)=>`<path d="${d}" fill="${f}"${x||''}/>`,Ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,R=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,L=(x1,y1,x2,y2,w,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const I={
  /* 格子 */
  C:P(star(50,53,42,19),A,` stroke="${A}" stroke-width="9" stroke-linejoin="round"`)+P(star(50,53,22,10),A2),
  F:`<path d="M35 37a15 15 0 1 1 24 12c-6 4-9 7-9 14" fill="none" stroke="${G}" stroke-width="12" stroke-linecap="round"/>`+Ci(50,82,7.5,G),
  L:P('M50 13 91 48H79V87H59V63H41V87H21V48H9Z',A,` stroke="${A}" stroke-width="5" stroke-linejoin="round"`),
  T:R(11,24,78,50,13,G)+R(19,32,27,18,5,C)+R(54,32,27,18,5,C)+R(11,58,78,7,0,GD)+Ci(30,76,9.5,GD)+Ci(70,76,9.5,GD)+Ci(30,76,4,C)+Ci(70,76,4,C),
  S:P('M6 92a24 13 0 0 1 48 0Z',G2)+L(30,16,30,84,8,B)+P('M34 17 88 35 34 54Z',T),
  Q:P('M50 30C40 21 24 21 11 26V77C24 72 40 72 50 81C60 72 76 72 89 77V26C76 21 60 21 50 30Z',G)+L(50,36,50,73,4,C)+L(22,38,38,36,3.5,G2)+L(22,50,38,48,3.5,G2)+L(62,36,78,38,3.5,G2)+L(62,48,78,50,3.5,G2),
  D:L(24,18,68,62,10,S)+L(76,18,32,62,10,S)+L(56,74,80,50,8,A)+L(44,74,20,50,8,A)+L(70,64,84,82,9,B)+L(30,64,16,82,9,B),
  M:R(8,30,84,44,22,G)+R(22,48,22,8,3,C)+R(29,41,8,22,3,C)+Ci(64,45,6,A2)+Ci(76,57,6,T),
  Y:P('M6 86C6 34 26 18 50 18S94 34 94 86Z',S)+P('M32 86V62C32 46 68 46 68 62V86Z',SD)+P('M4 90a14 8 0 0 1 28 0ZM70 90a13 7 0 0 1 26 0Z',G2),
  P:P('M50 90 10 42 30 16H70L90 42Z',E)+P('M30 16 40 42H10ZM70 16 60 42H90Z',ED)+P('M40 42H60L50 90Z','#7fd9d3'),
  B:R(20,46,60,42,5,A2)+R(42,60,16,28,3,B)+P('M10 48 21 18H79L90 48Z',T)+P('M34 18H47L45 48H26ZM60 18H73L84 48H66Z',C),
  G:Ci(27,48,13,G2)+P('M8 86a19 19 0 0 1 38 0Z',G2)+Ci(73,48,13,G2)+P('M54 86a19 19 0 0 1 38 0Z',G2)+Ci(50,38,16,G)+P('M26 88a24 24 0 0 1 48 0Z',G),
  J:P('M58 14A38 38 0 1 0 88 64A30 30 0 1 1 58 14Z',S)+P(star(72,28,11,5),A),
  X:P('M12 40H54V22L90 50L54 78V60H12Z',S,` stroke="${S}" stroke-width="5" stroke-linejoin="round"`),
  K:L(50,54,64,90,7,GD)+Ci(35,35,18,G)+Ci(65,35,18,G)+Ci(35,63,18,G)+Ci(65,63,18,G)+Ci(50,49,7,G2),
  U:R(16,16,68,68,16,A)+[[34,34],[66,34],[50,50],[34,66],[66,66]].map(([x,y])=>Ci(x,y,7,C)).join(''),
  N:R(28,74,11,16,4,TD)+R(60,74,11,16,4,TD)+`<ellipse cx="50" cy="56" rx="36" ry="27" fill="#eea39c"/>`+P('M24 36 30 18 44 32Z','#eea39c')+`<ellipse cx="80" cy="56" rx="10" ry="12" fill="${T}"/>`+Ci(77,53,2.2,C)+Ci(83,53,2.2,C)+Ci(62,44,3.2,'#5a2018')+R(38,31,20,5,2.5,TD)+Ci(48,18,10,A)+Ci(48,18,5.5,A2),
  W:R(44,58,12,32,4,B)+Ci(50,38,30,G)+Ci(30,52,17,G)+Ci(70,52,17,G)+Ci(40,34,5,A2)+Ci(62,46,5,T)+Ci(56,24,4,C),
  /* 介面 */
  coin:Ci(50,50,44,AD)+Ci(50,48,42,A)+Ci(50,48,31,A2)+P(star(50,49,18,8),A),
  house:P('M50 10 94 50H6Z',T)+R(19,46,62,44,5,A2)+R(42,60,16,30,3,B)+R(62,22,10,18,2,TD),
  bag:`<path d="M36 26a14 14 0 0 1 28 0" fill="none" stroke="${GD}" stroke-width="7" stroke-linecap="round"/>`+R(16,24,68,68,20,G)+R(26,52,48,30,9,G2)+R(44,44,12,16,4,A)+R(16,40,68,6,0,GD),
  map:P('M8 22 36 12V80L8 90Z',G2)+P('M36 12 64 22V90L36 80Z',G)+P('M64 22 92 12V80L64 90Z',G2)+`<path d="M18 70q14-18 26-6t22 4 16-20" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/>`+P('M70 8a13 13 0 0 1 13 13c0 10-13 22-13 22S57 31 57 21A13 13 0 0 1 70 8Z',T)+Ci(70,21,5,C),
  trophy:`<path d="M26 26H12c0 16 8 24 18 26M74 26H88c0 16-8 24-18 26" fill="none" stroke="${AD}" stroke-width="7" stroke-linecap="round"/>`+P('M24 14H76V36c0 16-12 28-26 28S24 52 24 36Z',A)+R(44,62,12,14,0,AD)+R(30,76,40,12,4,B)+P(star(50,36,13,6),C),
  ticket:P('M10 28a6 6 0 0 1 6-6H84a6 6 0 0 1 6 6V40a10 10 0 0 0 0 20V72a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V60a10 10 0 0 0 0-20Z',A)+`<path d="M36 26V74" stroke="${AD}" stroke-width="3.5" stroke-dasharray="5 6"/>`+P(star(62,50,14,6.5),C),
  flag:P('M6 92a24 13 0 0 1 48 0Z',G2)+L(30,16,30,84,8,B)+P('M34 17 88 35 34 54Z',T),
  note:R(18,14,64,76,8,C)+`<rect x="18" y="14" width="64" height="76" rx="8" fill="none" stroke="#d9cfb6" stroke-width="3"/>`+R(18,14,64,16,8,T)+L(30,44,70,44,4.5,G2)+L(30,58,70,58,4.5,G2)+L(30,72,56,72,4.5,G2)+L(34,8,34,20,5,B)+L(50,8,50,20,5,B)+L(66,8,66,20,5,B),
  board:R(10,10,80,80,14,G)+[[20,20],[41,20],[62,20],[20,41],[62,41],[20,62],[41,62],[62,62]].map(([x,y])=>R(x,y,18,18,5,C)).join('')+P('M50 42 60 51H57V59H43V51H40Z',A),
  sun:Ci(50,50,20,A)+[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return L(50+Math.cos(r)*31,50+Math.sin(r)*31,50+Math.cos(r)*42,50+Math.sin(r)*42,6,A)}).join(''),
  /* 道具 */
  double:R(8,30,54,54,13,T)+[[24,46],[46,46],[35,57],[24,68],[46,68]].map(([x,y])=>Ci(x,y,5.2,C)).join('')+R(40,14,52,52,13,A)+[[55,29],[77,51],[66,40]].map(([x,y])=>Ci(x,y,5.2,C)).join(''),
  reroll:`<path d="M80 50a30 30 0 1 1-10-22" fill="none" stroke="${G}" stroke-width="12" stroke-linecap="round"/>`+P('M58 10 86 16 76 42Z',G,` stroke="${G}" stroke-width="4" stroke-linejoin="round"`),
  share:R(14,44,72,44,6,T)+R(8,28,84,20,6,TD)+R(43,28,14,60,0,A2)+`<path d="M50 28C42 8 22 12 28 24c3 6 14 4 22 4ZM50 28C58 8 78 12 72 24c-3 6-14 4-22 4Z" fill="${A}"/>`,
  coop:`<circle cx="37" cy="50" r="23" fill="none" stroke="${G}" stroke-width="11"/><circle cx="63" cy="50" r="23" fill="none" stroke="${A}" stroke-width="11"/><path d="M50 31a23 23 0 0 1 9.5 8.5" fill="none" stroke="${G}" stroke-width="11"/>`,
  remote:R(14,62,72,26,10,S)+Ci(72,75,6,T)+L(42,66,42,34,9,SD)+Ci(42,26,15,T)+Ci(37,21,4.5,'#f0b3a6'),
  build:L(26,84,58,40,11,B)+`<rect x="34" y="12" width="52" height="26" rx="6" fill="${S}" transform="rotate(36 60 25)"/>`+`<rect x="34" y="12" width="14" height="26" rx="5" fill="${SD}" transform="rotate(36 60 25)"/>`,
  angel:`<ellipse cx="50" cy="18" rx="17" ry="6" fill="none" stroke="${A}" stroke-width="6"/>`+P('M46 44C36 24 14 26 8 44c7-2 11 0 13 4-6 1-9 5-8 10 7-3 13-1 17 5-3 2-4 6-3 10 9-2 18-10 19-29Z','#a9cfe8')+P('M54 44C64 24 86 26 92 44c-7-2-11 0-13 4 6 1 9 5 8 10-7-3-13-1-17 5 3 2 4 6 3 10-9-2-18-10-19-29Z','#a9cfe8')+Ci(50,50,9,A2),
  tele:P('M6 50 94 10 64 92 46 60Z',E)+P('M46 60 94 10 58 66 52 84Z',ED)+P('M6 50 94 10 46 60Z','#7fd9d3'),
  shield:P('M50 8 88 22V48C88 70 72 84 50 92 28 84 12 70 12 48V22Z',G)+P('M50 8V92C28 84 12 70 12 48V22Z',G2)+P(star(50,48,17,8),C)
 };
 const svg=k=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256">${I[k]}</svg>`;
 window.ICON_SVG={};window.ICONS={};
 Object.keys(I).forEach(k=>{window.ICON_SVG[k]=svg(k);window.ICONS[k]='data:image/svg+xml,'+encodeURIComponent(svg(k))});
})();
