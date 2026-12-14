'use strict';
const Sea=(()=>{
 const {set,sheet,r,rect,box,ellipse:E,line,path,put,rand,star,white,ink,fish}=Art;
 let w,h,c,back,reef,rng,playing,small;
 const sin=Math.sin,cos=Math.cos;
 // Hand-lettered bitmap logotype. Build a stepped outline and a separate extruded shadow.
 function logo(){
   const face=sheet(239,37,()=>{
     function glyph(index,strokes){
       for(let [x,y,W,H] of strokes)r(index*40+x*2,y*2,W*2,H*2,'white')
     }
     glyph(0,[[2,0,2,17],[0,3,6,2],[0,9,3,2],[3,8,3,2],[0,16,4,2],
       [6,1,12,2],[8,0,2,4],[14,0,2,4],[7,4,10,2],[7,4,2,7],[7,7,10,1],[7,9,10,2],[15,4,2,7],
       [6,12,12,2],[11,11,2,3],[9,14,3,2],[7,15,3,2],[5,16,3,2],[13,14,2,2],[14,15,2,2],[16,16,2,2]]);
     glyph(1,[[5,0,3,2],[3,2,3,2],[1,4,3,2],[0,5,2,2],[5,1,10,2],[12,3,2,1],[11,4,2,1],
       [2,5,15,2],[2,6,3,8],[14,6,3,8],[8,6,2,8],[2,9,15,1],[2,12,15,2],[0,16,18,2]]);
     glyph(2,[[0,2,18,2],[6,0,3,3],[5,4,3,2],[3,6,3,2],[1,8,3,2],[0,9,2,2],
       [4,6,12,2],[4,7,3,11],[14,6,3,12],[6,10,9,1],[6,13,9,1],[11,16,4,2]]);
     glyph(3,[[0,1,2,17],[1,1,6,2],[5,2,2,3],[4,5,2,2],[5,7,2,6],[3,12,3,2],
       [8,1,2,17],[8,1,9,2],[15,1,2,9],[10,5,6,1],[9,8,7,2],[8,16,4,2],
       [11,10,2,3],[12,12,2,2],[14,14,2,2],[16,16,2,2],[16,11,2,2],[14,12,2,2]]);
     glyph(4,[[5,0,3,3],[4,3,3,2],[3,5,2,2],[1,7,3,2],[0,8,2,2],[10,0,3,3],[11,3,3,2],
       [13,5,2,2],[14,7,3,2],[16,8,2,2],[8,7,3,3],[6,10,3,3],[4,13,3,3],[1,15,15,2],[12,11,2,2],[13,13,3,2],[15,15,2,3]]);
     glyph(5,[[1,1,16,2],[15,1,3,17],[0,5,13,2],[1,9,2,7],[1,9,11,2],[10,10,2,6],[1,14,10,2],[13,16,4,2]]);
   });
   const canvas=sheet(254,56,(g)=>{
     const fill=(col)=>{
       const colored=sheet(face.width,face.height,c2=>{
         c2.drawImage(face,0,0);c2.globalCompositeOperation='source-in';r(0,0,face.width,face.height,col)
       });
       return colored
     };
     for(const [size,y,color] of [[7,5,'#8ffbf4'],[6,5,'#163653'],[5,4,'#194569'],[4,3,'#216186'],[4,0,'#133754'],[3,0,'#143551']]){
       const im=fill(color);
       for(let i=-size;i<=size;i++)for(let j=-size;j<=size;j++)if(Math.abs(i)+Math.abs(j)<size*1.6)g.drawImage(im,9+i,6+y+j)
     }
     const front=sheet(240,37,c2=>{
       // Color bands and a pale specular edge on each raised stroke.
       for(let i=0;i<2;i++){
         let grad=c2.createLinearGradient(0,0,0,36),colors=i?['#fffef3','#fffdea','#d7fff6','#9fefea']:['#fff799','#ffe35c','#ffcf36','#ffa427'];
         colors.forEach((v,k)=>grad.addColorStop([0,.48,.5,1][k],v));
         r(i*80,0,i?160:80,37,grad)
       }
       c2.globalCompositeOperation='destination-in';c2.drawImage(face,0,0);c2.globalCompositeOperation='source-over';
       const a=c2.getImageData(0,0,240,37).data;
       for(let y=0;y<36;y++)for(let x=0;x<240;x++){
         let j=(y*240+x)*4+3;
         if(!a[j])continue;
         if(!a[j-960])r(x,y,1,1,'#fffff5');
         else if(!a[j+960])r(x,y,1,1,x<80?'#ef7942':'#70c8db')
       }
     });
     put(front,9,6)
   });
   return canvas.toDataURL()
 }
 function plant(x,y,height,idx,depth){
   const sets=[['#07547e','#098b8d','#24bb91','#92e984'],['#125889','#087f97','#18c1b0','#6de6ac'],['#1a5b84','#439f72','#89cc5b','#e5ed72'],['#135386','#395ac0','#8163cb','#d591e6']];
   const [a,b,d,e]=sets[idx];
   for(let k=0;k<6;k++){
     let l=height*(.4+rng()*.6),bend=(k-2.5)*l*.15,p=rng()*6;
     let size=depth?3+rng()*3:1+rng()*3;
     for(let i=0;i<l;i++) {
       let t=i/l,dx=x+bend*t+sin(t*6+p)*l*.06,q=Math.max(0,Math.round(size*sin(t*3.14)));
       r(dx-q-1,y-i,2*q+3,1,a);
       r(dx-q,y-i,2*q+1,1,t>.35?d:b);
       if(q>0){r(dx-q,y-i,q,1,t>.65?e:b);r(dx+q,y-i,1,1,e)}
     }
   }
 }
 function coral(x,y,len,level,angle,color){
   if(level===0)return;
   let pal=color?['#a94679','#f96b79','#ffaaa1','#ffe1b5']:['#465599','#9664ca','#e18fdf','#ffe5e5'];
   let X=x+Math.sin(angle)*len,Y=y-Math.cos(angle)*len;
   for(let i=0;i<3;i++)line(x+i,y,X+i,Y, pal[i],level*2+1-2*i<1?1:level*2+1-2*i);
   E(X+level,Y,level,level,pal[2]);r(X+level,Y-1,2,1,pal[3]);
   coral(X,Y,len*.73,level-1,angle+.45+rng()*.5,color);
   coral(X,Y,len*.84,level-1,angle-.3-rng()*.7,color);
   if(level>2)coral(X,Y,len*.72,level-1,angle+.05,color)
 }
 function rock(x,y,s){
   let h=Math.round(s*.76);
   E(x,y,s,h,'#104975');E(x,y-2,s-1,h-1,'#296496');E(x-1,y-3,s-2,h-2,'#498bb0');
   E(x-2,y-h,Math.round(s*.52),2,'#82bcc5');r(x+2,y-h+3,4,2,'#61a6b6')
 }

 function base(g){
   const gradient=g.createLinearGradient(0,0,0,h);
   for(let [p,col] of [[0,'#78f4eb'],[.12,'#51e3ed'],[.45,'#28bcdf'],[.76,'#168ec9'],[1,'#14589c']])gradient.addColorStop(p,col);
   r(0,0,w,h,gradient);
   for(let i=0;i<22;i++){
     let x=rng()*w*1.6,a=2+Math.round(rng()*34);
     for(let j=0;j<h*.9;j++)r(x-j*.46,j,a+j*.03,1,'rgba(200,255,244,'+(.04+.06*(1-j/h))+')')
   }
   // Silhouettes of distant rocks and kelp
   for(let i=0;i<52;i++){
     let x=rng()*w,y=h-12,sz=rng()*27+5,j=i%2;
     E(x,y,Math.round(sz*.44),Math.round(sz),j?'#1179b6':'#1877b4');
     for(let k=0;k<5;k++) {
       let height=rng()*(playing?22:45);
       for(let p=0;p<height;p++)r(x+k*3+sin(p*.23+k)*2,y-p,3,1,j?'#1478b4':'#0e76b0');
     }
   }
   const dx=playing?35:42,dy=playing?19:22;
   for(let i=0;i<w;i+=dx)r(i,0,1,h,'#dcffff30');
   for(let i=0;i<h;i+=dy)r(0,i,w,1,'#dcffff30');
   for(let i=0;i<170;i++)r(rng()*w,rng()*h,rng()<.12?2:1,1,'#dfffff66')
 }
 function seabed(){
   const pad=playing?0:6;
   for(let x=0;x<w;x+=5){
     let y=h-(playing?7:13)+sin(x*.055)*3+cos(x*.11)*2;
     r(x,y,5,24,'#397f96');r(x,y+2,5,24,'#fff0a7');r(x,y+5,5,18,'#fec279');r(x,y+8,5,18,'#e98a65')
   }
   for(let i=0;i<130;i++)r(rng()*w,h-9+rng()*10,1+rng()*4,1,i%2?white:'#c06a5e');
   for(let j=0;j<2;j++){
     let x=i=>j?w-i:i;
     for(let i=0;i<7;i++)rock(x(i*13),h+2-pad,7+Math.floor(rng()*10));
     plant(x(8),h-5,playing?33:68,j,true);
     plant(x(32),h-9,playing?24:49,1-j,false);
     plant(x(59),h-3,playing?22:30,0,true);
     coral(x(34),h-7,playing?8:14,3,j?-.3:.4,1);
     coral(x(7),h,10,3,.1,0);
     for(let i=0;i<6;i++)rock(x(i*11),h,6+Math.floor(rng()*6));
     plant(x(42),h+2,19,2,false);
     plant(x(92),h+2,playing?12:24,j+1,false)
   }
   if(!playing&&!small){
     let x=w-96,y=h-13;
     box(x,y-21,24,15,'#9d4841',5,ink,2);r(x+3,y-18,18,2,'#f78548');
     for(let k=0;k<7;k++)E(x+4+rng()*16,y-10-rng()*4,3,2,'#ffef69');
     box(x-1,y-9,26,13,'#c0673b',2,ink,2);
     for(let k of [2,19])r(x+k,y-8,3,10,'#ffb833');
     r(x+1,y-8,22,2,'#ffed80');box(x+9,y-7,6,7,'#ffdb45',1);r(x+11,y-5,2,3,ink);
     for(let k=0;k<7;k++){let a=x-7+rng()*40,b=y+3+rng()*6;E(a,b,3,2,'#bb6538');E(a,b-1,3,1,'#ffe055')}
   }
 }
 const bubbles=Array.from({length:34},(_,i)=>[Math.random(),Math.random(),i%5===0?3:i%3+1,Math.random()*10]);
 function bubble(x,y,s){
   E(x,y,s,s,'#dbffff88');if(s>1)E(x,y,s-1,s-1,'#229ed89c');r(x-1,y-s+1,s>=3?2:1,1,'#fff')
 }
 function resize(cv,b,active){
   playing=active;w=cv.width=b.w;h=cv.height=b.h;small=b.compact;c=cv.getContext('2d');set(c);rng=rand(359);
   back=sheet(w,h,base);reef=sheet(w,h,seabed)
 }
 function water(t){
   set(c);c.drawImage(back,0,0);
   for(let x=0;x<w;x+=3) {
     let y=sin(x*.14+t)*1.2+sin(x*.073-t)*1.5+5;
     r(x,0,3,y,'#c3fff4aa');r(x,y,3,1,white);r(x,y+1,3,2,'#7af5ec');
     if(sin(x*.32-t*.8)>.43)r(x,y+3,3,1,'#eaffffbc');
     if(cos(x*.06+t*1.1)>.68)r(x,y+7+sin(x*.17+t),3,1,'#ddfffb94');
   }
   for(let i=0;i<9;i++){
     let x=(t*(i%2?6:-5)+i*154+2400)%(w+50)-25,y=25+(i*53)%(h-48)+sin(t+i)*3;
     c.globalAlpha=.24;
     for(let j=0;j<3;j++){let v=x+j*10,q=y+sin(j*4+i)*4;E(v,q,3,1,'#1775a0');r(v+(i%2?-4:4),q-1,1,3,'#1775a0')}
     c.globalAlpha=1
   }
   c.drawImage(reef,0,playing?-Math.floor(h*(small?.21:.16)):0);
   for(let [fx,fy,s,sp] of bubbles)bubble(fx*w+sin(t+fy*90)*3,h-(fy*h+t*(4+sp))%(h+6),s);
   for(let i=0;i<21;i++)if(sin(t*2+i*23)>.41)star((i*173+91)%w,(i*51+29)%h,Math.round(sin(t*2+i*23)*2),'#e1fff8');
   if(!playing&&!small)star(w-83,h-30,Math.round(2+2*sin(t*3)),'#fff9a2')
 }
 function drawFish(id,x,y,s,dir,t,shine=false){
   const phase=t*(id===4?4:8)+x*.022,im=Art.swim[id][1+Math.round(Math.sin(phase))],a=im.width*s,b=im.height*s;
   if(id===6||shine){
     const rad=c.createRadialGradient(x,y,0,x,y,a*.9);
     rad.addColorStop(0,'#fff9aaec');rad.addColorStop(1,'#ffed6700');
     r(x-a,y-a,a*2,a*2,rad);
     for(let j=0;j<4;j++)star(x+sin(j*5+t)*a*.65,y+cos(j*5+t)*b*.78,Math.round(2+sin(t*6+j)),j%2?white:'#fff351')
   }
   if(id===6){
     for(let i=0;i<9;i++){
       let d=(i*4+t*54)%56;
       star(x-dir*(a*.37+d),y+sin(i*2+t*6)*6,d<24?2:1,i%2?white:'#ffe674')
     }
   }
   let wob=id===4||id===5?sin(phase)*.035:0;
   put(im,x-a*(1+wob)/2,y-b*(1-wob)/2,s*(1+wob),dir>0,s*(1-wob))
 }
 function home(t){
   water(t);
   const setup=small?[[1,.23,.18,1.56],[0,.72,.168,1.44],[2,.105,.467,1.23],[4,.865,.65,1.3],[3,.39,.91,1.46]]:[
     [0,.10,.32,1.33],[2,.115,.59,1.83],[4,.25,.688,1.54],[3,.86,.595,1.74],[5,.916,.325,1.46],[0,.732,.683,1.17],[1,.72,.143,1.23],[0,.316,.14,.86]
   ];
   setup.forEach(([id,a,b,s],i)=>{
     let x=a*w+sin(t*.77+i)*w*.017,y=b*h+sin(t*1.6+i*7)*3;
     drawFish(id,x,y,s*(small?Math.min(1,w/285):Math.min(1.16,h/227)),a<.5?1:-1,t+i,id===2||id===3);
     if(i<5)bubble(x+(a>.5?-1:1)*(fish[id].width*s*.5+3),y-((t*8+i*21)%19),2)
   })
 }
 return {resize,home,water,drawFish,logo,get ctx(){return c}};
})();
