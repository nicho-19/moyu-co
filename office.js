'use strict';
const Office=(()=>{
 const {r,line,path,ellipse:E,rect,box,rand,sheet,put,icons,ink,white,star}=Art;
 const edge='#3a4158',out='#2e3850',cream='#fffae0',tan='#dbc09d',peach='#ffe2b0',wood='#e99b74',aqua='#65c5bf';
 let W,H,L,R,T,B,Y,X,desk,mid,bg,room,furniture,stuff,g,compact,far;
 function layout(canvas,screen){
   let w=innerWidth,h=innerHeight,ratio=w/h;
   compact=ratio<1.03;
   W=Math.round(compact?Math.min(444,Math.max(252,ratio*540)):Math.min(1024,Math.max(1,ratio)*Math.max(358,Math.min(470,620/ratio))));
   H=Math.round(W/ratio);
   if(ratio>2.85)H=358;
   if(H>660)H=660;
   mid=Math.floor(W/2);
   let margin=compact?6:Math.max(16,Math.min( Math.round(W*.126),Math.floor((W-402)/2)));
   L=Math.max(margin,mid-276);R=W-L;
   T=compact?46:Math.round(H*.076);B=H-(compact?76:Math.round(H*.177));
   Y=T+(compact?8:12);X=L+(compact?8:12);
   const sw=W-X*2,sh=B-Y-(compact?16:23);
   desk=B-(compact?54:71);far=desk-58;
   canvas.width=W;canvas.height=H;g=canvas.getContext('2d');Art.set(g);
   Object.assign(screen.style,{left:X/W*100+'%',top:Y/H*100+'%',width:sw/W*100+'%',height:sh/H*100+'%'});
   screen.style.setProperty('--u',Math.min(w/W,h/H)+'px');
   screen.style.setProperty('--f',Math.min(w/W*sw/453,h/H*sh/228)+'px');
   document.body.classList.toggle('compact',compact);
   bg=sheet(W,H,sky);room=sheet(W,H,architecture);
   furniture=sheet(W,H,foreground);stuff=sheet(W,H,objects);
   return {w:sw,h:sh,compact}
 }
 function sky(c){
   const grad=c.createLinearGradient(0,0,0,far);
   grad.addColorStop(0,'#77cbf6');grad.addColorStop(.65,'#c4f4fa');grad.addColorStop(1,'#fffbdb');
   r(0,0,W,H,grad);
 }
 function clouds(t){
   for(let i=0;i<10;i++){
     let x=(i*257+t*(2+i%3*.42))%(W+180)-90,y=(i*51+7)%(far*.75);
     for(let j=0;j<2;j++){
       let col=j?'#fffef0':'#d4f5f8',b=y-4*j;
       rect(x-44,b+4,85,9,col,5);rect(x-30,b-3,58,14,col,7);
       rect(x-15,b-15,29,23,col,11);rect(x-10,b-19,17,9,col,5);
       r(x+45,b+9,8,2,col);r(x-50,b+10,11,2,col)
     }
   }
 }
 function architecture(c){
   let rng=rand(202),sill=far-43;
   for(let i=0;i<2;i++){
     for(let x=-5;x<W;){
       let w=16+Math.floor(rng()*25),h=Math.floor(18+rng()*43),y=sill-h+i*18;
       r(x,y,w,90,i?'#87c5df':'#a3d7ec');r(x+4,y-4,w-9,6,'#acdbea');
       r(x,y,4,90,'#c3ecf5');
       for(let k=6;k<w-3;k+=6)for(let j=y+5;j<sill;j+=7)r(x+k,j,3,4,rng()<.4?'#e0f6eb':'#bfeaec');
       x+=w+2
     }
   }
   for(let x=L-60;x<W;x+=98){
     r(x-2,0,12,sill,'#609bc1');r(x,0,8,sill,'#a7dae2');r(x+3,0,5,sill,'#faffed');
     for(let i=-20;i<sill;i++) {
       r(x+20-i*.54,i,16,1,'#f8ffed31');r(x+41-i*.54,i,4,1,'#f8ffed31')
     }
   }
   r(0,sill,W,H,'#98ccce');r(0,sill,W,6,'#6697b1');r(0,sill+1,W,3,cream);
   for(let i=0;i<2;i++) {
     r(0,i*9,W,8,'#5988a5');r(0,i*9,W,6,'#b2d4d9');r(0,i*9,W,3,'#feffe6');
   }
   for(let x=L-42;x<W;x+=155){r(x,0,2,18,'#f5f4d8');r(x+2,0,1,18,'#7095a6')}
   let b=R-19;
   r(b,0,W-b,desk,'#56728c');r(b+3,0,W-b,desk,'#b2dbd2');r(b+6,0,W-b,desk,'#daf1d8');
   for(let y=0;y<desk;y+=39)r(b+5,y,W-b,1,'#c1e6d4');
   const clockX=R+Math.floor((W-R)*.49);
   if(!compact) {
     E(clockX,48,22,22,'#98c1bb');E(clockX,45,22,22,edge);E(clockX,45,20,20,'#66aaa9');
     E(clockX,44,18,18,out);E(clockX,44,17,17,'#fff7d6');
     for(let j=0;j<12;j++){let a=j*Math.PI/6;r(clockX+Math.sin(a)*14-1,43+Math.cos(a)*14,2,j%3?2:3,edge)}
     // Hanging vines, leaves and bookcase
     for(let i=0;i<5;i++){
       let x=W-i*7;
       for(let k=0;k<9-i*1.7;k++){
         x+=rng()*4-2;r(x,6*k,1,8,'#387271');
         E(x+(k%2?3:-3),6*k,4,4,'#479577');E(x+(k%2?4:-3),6*k-2,3,3,'#88cf79');
         r(x+(k%2?4:-4),6*k-3,2,2,'#cbec85')
       }
     }
     const shelf=far-49;
     box(R-4,shelf-47,W-R+13,far-shelf+63,'#8e938b',2,edge,2);
     for(let j=0;j<2;j++){
       let y=shelf+j*45,x=R+5;
       r(R,y-41,W,42,'#91adaa');r(R,y-39,W,36,'#6c94a2');
       let colors=['#ffafa1','#ffe096','#7cc4de','#e6ffff','#77cfae','#f49680'];
       for(let k=0;x<W-5;k++){
         let h=Math.floor(26+rng()*11),w=9+Math.floor(rng()*5);
         box(x,y-h,w,h,colors[(k+j*2)%6],2,'#475672');
         r(x+1,y-h+2,2,h-4,'#ffffff5c');
         r(x+2,y-h+6,w-4,6,'#fff6d7');r(x+3,y-h+7,w-6,1,'#8e9995');
         r(x+3,y-6,w-6,2,'#527386');x+=w
       }
       r(R-2,y,W,7,'#485d6a');r(R-2,y+1,W,4,wood);r(R-1,y+1,W,2,peach)
     }
   }
   for(let x=0;x<W;x+=81){box(x-30,far+5,71,67,'#75b0c3',7);r(x-25,far+7,59,3,'#acdcdb')}
   r(0,far+38,W,desk,'#45546e');r(0,far+40,W,desk,'#9abfcb');r(0,far+40,W,3,'#e7f8e5');
 }
 function worker(t,alert){
   const x=compact?55:L-40,y=(compact?23:far-26)+Math.round(Math.sin(t*2.7)),hair='#493944',skin='#ffd6ab';
   box(x-28,y+7,48,63,'#507791',10,out,2);
   box(x-26,y+8,40,55,'#79a8bc',9);
   rect(x-21,y-13,43,61,out,12);rect(x-19,y-12,39,57,hair,10);
   box(x-15,y+20,36,32,'#d4e9ef',8,out,2);
   path('#799abe',2,x-9,y+23,x-3,y+31,x,y+29,x+7,y+34,x+10,y+25);
   r(x,y+29,4,11,'#4578b8');r(x-2,y+29,8,4,'#719dda');
   box(x-15,y-10,36,36,skin,10,out,2);
   box(x-19,y+10,7,9,skin,3,edge);r(x-17,y+12,4,4,'#e99381');
   E(x,y-3,22,19,out);E(x,y-3,20,17,hair);
   E(x+9,y-5,15,14,out);E(x+9,y-5,13,12,hair);
   rect(x-10,y+3,29,17,skin,4);
   for(let [i,w,h] of [[-14,6,12],[-8,6,7],[-3,6,6],[2,4,4],[11,4,5],[15,7,7]]){
     rect(x+i,y-4,w,h+4,out,2);rect(x+i,y-5,w-1,h+3,hair,2)
   }
   r(x-17,y-10,5,4,'#7e5850');r(x-13,y-12,7,4,'#966557');r(x-4,y-12,3,3,'#976959');
   r(x+12,y-11,6,2,'#82554d');
   line(x-6,y-21,x-9,y-25,out,2);line(x-8,y-25,x-4,y-26,out,2);
   for(let k of [-5,11]){
     if(t%4.1<.15)r(x+k,y+14,4,1,out);
     else {r(x+k+1,y+11,3,5,out);r(x+k+1,y+11,1,1,white)}
     r(x+k-2,y+17,6,2,'#f49581')
   }
   r(x+4,y+18,3,1,edge);r(x+7,y+17,1,1,edge);
   let dy=Math.round(Math.sin(t*4)*1.3);
   box(x+2,y+22+dy,13,20,'#303952',3,out,2);r(x+4,y+24+dy,9,1,'#8cbed5');r(x+10,y+26+dy,3,3,'#161a34');
   r(x+11,y+26+dy,1,1,'#cfe6ea');r(x+7,y+32+dy,3,3,'#9addca');
   box(x-3,y+31+dy,9,9,skin,4);box(x+13,y+30+dy,6,8,skin,3);
   if(compact){
     box(x+26,10+dy,24,20,'#fffdf0',5,out,2);
     if(alert){r(x+37,14,3,8,'#ee5043');r(x+37,24,3,3,'#ee5043')}
     else put(icons.heart,x+32,16+dy);
     return
   }
   const by=y-48+Math.round(Math.sin(t*2)*2);
   box(x-5,by,24,20,'#fffdf0',5,out,2);
   path(out,1,x+2,by+19,x+2,by+23,x+7,by+19);r(x+3,by+18,4,2,white);r(x+3,by+20,2,1,white);
   if(alert){r(x+6,by+4,3,8,'#ee5043');r(x+6,by+13,3,3,'#ee5043')}
   else put(icons.heart,x+1,by+6);
   r(0,far+21,L,10,edge);r(0,far+22,L,5,peach);r(0,far+27,L,3,wood);
   box(L-24,far-2,42,26,'#7893ac',3,out,2);r(L-21,far+1,35,2,'#bfd4d6');
   box(L-12,far+8,12,6,'#e9e5d1',2,edge)
 }
 function boss(x,y,t){
   let bob=Math.round(Math.abs(Math.sin(t*7))*2);
   y+=bob;
   box(x-15,y+19,32,44,'#39445b',6,out,2);path(white,3,x-8,y+23,x,y+37,x+8,y+23);
   r(x-1,y+25,4,14,'#ed6558');r(x-2,y+26,6,4,'#aa3540');
   box(x-19,y-11,38,38,'#fec398',10,out,2);
   E(x-1,y-8,21,11,out);rect(x-20,y-7,6,16,out);rect(x+13,y-8,6,16,out);
   r(x-13,y-14,19,2,'#66677a');r(x-6,y-16,16,2,'#566279');
   for(let i=-1;i<=1;i+=2){
     let d=x+i*9;
     box(d-7,y+6,15,9,'#ebfbfa',2,out,2);r(d-1,y+9,3,4,out);
     line(d+i*5,y+2,d-i*4,y+5,out,2);
   }
   r(x-3,y+8,6,2,out);r(x-4,y+19,8,2,out)
 }
 function plant(x,y,size,seed){
   const rng=rand(seed);
   E(x,y+1,Math.ceil(size*.82),4,'#58385447');
   for(let i=0;i<16;i++){
     let angle=(rng()-.5)*2.7,len=(.4+rng()*.74)*size;
     let dx=Math.sin(angle)*len,dy=-Math.cos(angle)*len,b=y-size*.66;
     line(x,b,x+dx,b+dy,'#335f54',2);
     for(let j=0;j<9;j++){
       let w=1+Math.round(Math.sin(j/9*3.14)*size*.135),px=x+dx*(.48+j*.075),py=b+dy*(.48+j*.075);
       E(px,py,w+1,w+1,'#28575b')
     }
     for(let j=0;j<9;j++){
       let w=Math.round(Math.sin(j/9*3.14)*size*.135),px=x+dx*(.48+j*.075),py=b+dy*(.48+j*.075);
       E(px,py,w+1,w+1,i%3===0?'#40976d':'#76be65');E(px,py-1,w,Math.ceil(w*.6),i%3?'#aedc68':'#60bd76')
     }
     line(x+dx*.6,b+dy*.6,x+dx,b+dy,'#439667')
   }
   let w=Math.round(size*.96),h=Math.round(size*.62);
   box(x-w/2,y-h,w,h+1,'#b4d4d4',4,out,2);rect(x-w/2+2,y-h+4,w-8,h-6,'#fffae2',3);
   box(x-w/2-2,y-h-3,w+4,7,'#fff8da',2,out,1);r(x-w/2,y-h+2,w+1,2,'#d3b79e');
   r(x-4,y-7,2,2,edge);r(x+3,y-7,2,2,edge);r(x-1,y-6,2,1,edge)
 }
 function foreground(c){
   const rng=rand(198);
   r(0,desk-6,W,8,edge);r(0,desk-4,W,5,'#dd9672');
   let grad=c.createLinearGradient(0,desk,0,H);grad.addColorStop(0,'#ffd799');grad.addColorStop(1,'#ffdda8');r(0,desk,W,H-desk,grad);
   for(let i=0;i<190;i++){
     let x=rng()*W,y=desk+rng()*(H-desk),len=rng()*42;
     r(x,y,len,1,i%2?'#d486613a':'#fff5c58f');
     if(i%6===1){r(x-7,y+2,len,1,'#bd6e5325');r(x-9,y+1,5,1,'#bd6e5325')}
   }
   for(let y=desk+8;y<H;y+=42){r(0,y,W,1,'#d4856477');r(0,y+1,W,1,'#fff4c688')}
   // Foot and lip of the display
   E(mid,B+14,Math.min(mid-1,208),10,'#8a584d3b');
   rect(L+4,B-8,R-L+9,21,'#73465741',9);
   box(mid-70,B+8,140,14,'#9d999e',6,out,2);
   rect(mid-67,B+9,134,7,'#eee0bd',4);r(mid-60,B+10,114,2,white);
   box(mid-33,B-3,66,18,'#776d7b',3,out,2);r(mid-30,B+4,60,7,'#afa79b');r(mid-30,B+9,60,3,'#d3c6ac');
   box(L,T,R-L,B-T,'#95858a',9,out,2);
   rect(L+2,T+2,R-L-6,B-T-6,'#d5c6ab',7);
   rect(L+2,T+2,R-L-7,B-T-9,'#fff3d1',7);
   r(L+8,T+2,R-L-16,2,'#fffef1');r(L+2,T+8,2,B-T-19,'#fffef4');
   r(R-6,T+9,3,B-T-19,'#bfad9c');r(L+7,B-8,R-L-14,2,'#ebd9b7');
   const b=B-(compact?16:23);
   box(X-4,Y-4,W-X*2+8,b-Y+8,'#716574',5,'#c3ab95');
   box(X-2,Y-2,W-X*2+4,b-Y+4,'#23364c',3,out,1);
   r(X-1,b+2,W-X*2+2,1,cream);
   for(let i=0;i<(compact?6:11);i++) {
     r(L+14+i*4,b+7,2,compact?3:7,'#988577');r(L+14+i*4,b+7,1,compact?2:5,edge);
   }
   box(R-39,b+6,compact?12:19,compact?5:9,'#e9dcc1',2,'#a89481');
   r(R-36,b+7,compact?6:13,2,white);box(R-15,b+7,6,4,'#3fe5a1',1,edge);
   if(!compact){
     let logo=icons.fish;c.globalAlpha=.5;put(logo,mid-10,b+4,.8);c.globalAlpha=1
   }
 }

 function keyboard(x,y){
   let ww=compact?156:232, h=compact?39:52;
   rect(x-ww/2-2,y+5,ww+6,h+4,'#87535655',6);
   for(let i=0;i<h;i++){
     let p=Math.floor(i/5),a=ww/2-6+p;
     r(x-a,y+i,2*a,1,out);
     if(i>=2&&i<h-2)r(x-a+2,y+i,2*a-4,1,i>=h-7?'#b4988d':'#fff1cc')
   }
   let step=compact?7:9,q=compact?9:14;
   for(let j=0;j<5;j++){
     let px=x-q*7.5-j,py=y+4+j*step,end=x+q*7.5+j;
     r(px-1,py,end-px+2,step,'#5b5264');
     for(let i=0;px<end-4;i++){
       let k=(i===0&&j>0?1+j*.25:j===4&&i===3?6:1);
       let w=Math.round(q*k);
       if(px+w+q*.9>end)w=end-px;
       let tint=(i===0&&j===0)||(px+w>=end&&j===2)?2:(i===0||px+w>=end||j===4||j===0&&i>9)?1:0;
       rect(px,py,w-1,step-1,['#b79d99','#549197','#c96058'][tint],1);
       rect(px,py,w-1,step-3,['#fff8df','#93dbce','#ff907a'][tint],1);
       r(px+1,py,w-3,1,'#ffffffaa');
       if(k<5)r(px+2,py+2,Math.max(1,q/4),1,tint===2?white:'#786f78');
       px+=w
     }
   }
 }
 function mug(x,y){
   E(x+4,y,28,6,'#814f5266');E(x,y-1,26,6,edge);E(x,y-2,24,5,'#dd8d68');
   box(x-31,y-30,19,22,'#fff7dc',7,out,2);box(x-25,y-25,10,12,'#f2bc89',3,edge,1);
   box(x-20,y-36,40,36,'#afc9cc',8,out,2);rect(x-18,y-32,31,28,'#fffcde',6);r(x-14,y-28,3,14,'#fff');
   E(x,y-34,19,6,out);E(x,y-34,17,5,white);E(x,y-33,15,3,'#713e38');E(x,y-34,13,2,'#a85d43');
   r(x-9,y-35,8,1,'#fdb96d');
   put(icons.heart,x-6,y-22,1.2)
 }
 function note(x,y,col,heart){
   rect(x+2,y+2,33,30,'#813e4f44',1);
   box(x,y,33,30,col,1,'#986150');r(x+1,y+1,31,5,'#fff2af');
   r(x+9,y-3,15,7,'#efad80c9');r(x+10,y-2,13,2,'#fff3cc88');
   if(heart)put(icons.heart,x+10,y+11);
   else{
     path('#81514b',1,x+6,y+17,x+14,y+11,x+20,y+13,x+24,y+17,x+20,y+21,x+14,y+22,x+6,y+17,x+5,y+13,x+5,y+21,x+9,y+18);
     r(x+18,y+15,2,2,'#67474a');r(x+26,y+12,2,2,'#67474a')
   }
 }
 function objects(c){
   let cy=H-20;
   if(!compact){
     plant(L-50,desk+36,32,6);
     plant(R+39,desk+50,39,128);
     // Stationery and a stack of well-used reports.
     for(let j=0;j<3;j++){
       let x=R-4+j*3,y=H-30-j*12;
       box(x,y,70,13,['#f69978','#72bbb7','#889dc1'][j],3,out,2);
       r(x+5,y+3,63,6,cream);r(x+14,y+6,52,1,'#d6c2ac')
     }
     for(let i=0;i<6;i++){
       let dx=(i-2)*5,x=L-14,y=B-37;
       line(x+dx,y-15-i%3*5,x+dx*.5,y+19,out,5);line(x+dx+1,y-14-i%3*5,x+dx*.5+1,y+16,['#ff8172','#82cce9','#ffcd5a'][i%3],3)
     }
     box(L-28,B-28,31,33,'#3e959d',3,out,2);r(L-25,B-26,20,28,'#71d5c6');r(L-23,B-23,3,21,'#adeacc');
     note(L+26,B-15,'#ffe27f',false);
     if(W>=600)note(L-64,H-30,'#ffbdb5',true);
     mug(L+5,cy);
     let mx=Math.min(R-69,mid+151),my=H-20;
     if(R-mid<210)return;
     path(out,2,mx,my-16,mx+7,my-33,mx+24,my-37,mx+26,B+5,mx+22,B);
     E(mx+4,my+1,22,20,'#60385544');
     box(mx-16,my-24,32,44,'#91aeaf',13,out,2);
     rect(mx-14,my-22,27,36,'#fff9df',10);r(mx-13,my-5,26,1,'#b69a89');r(mx,my-22,1,17,edge);
     box(mx-2,my-18,5,10,aqua,2,edge)
   }
   keyboard(mid,compact?H-45:H-46)
 }
 function kitty(x,y,t,style){
   let dy=Math.round(Math.sin(t*2)),fur=style===1?'#ffd775':style===2?'#a8cee7':'#fff2cf',spot=style===1?'#f78857':style===2?'#8992ce':'#ffad63';
   E(x,y,23,6,'#65344660');box(x-21,y-7,42,11,'#578e9b',5,out,2);r(x-17,y-5,34,3,'#93e1ca');
   path(out,6,x+11,y-11,x+17,y-14,x+20,y-23+dy*2);path(spot,3,x+12,y-10,x+19,y-14,x+21,y-22+dy*2);
   box(x-12,y-28,24,23,fur,6,out,2);r(x-9,y-20,18,8,'#fff');r(x-6,y-20,12,3,'#509ba6');r(x-2,y-19,4,9,'#e95c53');
   box(x-13,y-12,10,7,fur,3);box(x+4,y-12,9,7,fur,3);
   y+=dy;
   for(let k of [-1,1])for(let j=0;j<14;j++){
     let p=x+k*13,w=1+Math.floor(j*.65);
     r(p-w,y-52+j,w*2,1,out);if(j>2)r(p-w+2,y-52+j,w*2-4,1,j>6?'#ff9f94':fur)
   }
   box(x-19,y-43,38,26,fur,8,out,2);
   rect(x-14,y-41,12,7,spot,3);r(x-11,y-41,3,10,spot);r(x-6,y-41,3,8,spot);
   for(let k of [-1,1]){
     r(x+k*8-2,y-32,3,t%4.7<.18?1:5,out);r(x+k*12-3,y-26,5,2,'#ff9d83')
   }
   r(x-2,y-29,3,2,edge);path(edge,1,x-4,y-26,x-3,y-25,x-1,y-25,x,y-27,x+1,y-25,x+3,y-25,x+4,y-26)
 }
 function draw(t,watch,style,elapsed){
   Art.set(g);g.drawImage(bg,0,0);clouds(t);g.drawImage(room,0,0);
   if(!compact){
     let cx=R+Math.floor((W-R)*.49),a=elapsed*Math.PI/10;
     line(cx,44,cx+12*Math.sin(a),44-12*Math.cos(a),edge,1);
     line(cx,44,cx-8*Math.cos(a/12),44-8*Math.sin(a/12),edge,2);E(cx,44,2,2,'#f5846b');
     worker(t,watch);
     let x=watch?R+32:mid+Math.sin(t*.5)*(W*.62);
     if(x>R-22)boss(x,far+1,t);
   }else{
     worker(t,watch);plant(W-34,58,28,4);
     if(watch)boss(W-92,22,t);
   }
   g.drawImage(furniture,0,0);g.drawImage(stuff,0,0);
   if(!compact){
     for(let i=0;i<3;i++)for(let k=0;k<16;k++){
       let y=(k+t*11+i*9)%32;
       r(L-4+i*9+Math.sin(y*.32+t*1.5)*2,H-60-y,2,2,'rgba(255,255,248,'+(.6-y/54)+')')
     }
     kitty(R-29,H-15,t,style)
   }else{
     if(W>280)mug(40,H-12);
     kitty(W-33,H-14,t,style)
   }
   if(style===2)for(let j=0;j<3;j++)star(R-43+j*17,B+6+(j%2)*6,Math.round(2+Math.cos(t*3+j)),'#fff991')
 }
 return {layout,draw,cat:i=>sheet(51,62,()=>kitty(24,55,1,i))};
})();
