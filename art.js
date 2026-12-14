'use strict';
// Integer coordinates throughout the illustration. Sprites share the same palette as the GUI.
const Art = (() => {
 let g;
 const ink='#233954', D='#273653', white='#fffbea', teal='#197489';
 const set=c=>{g=c;g.imageSmoothingEnabled=false};
 function sheet(w,h,render) {
   const c=document.createElement('canvas'), old=g;
   c.width=w;c.height=h;set(c.getContext('2d'));render(g,w,h);g=old;return c;
 }
 function r(x,y,w,h,c) {g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function line(x,y,u,v,c,s=1) {
   const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))));
   for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,s,s,c);
 }
 function path(c,s,...p){for(let i=2;i<p.length;i+=2)line(p[i-2],p[i-1],p[i],p[i+1],c,s)}
 function ellipse(x,y,a,b,c) {
   for(let j=-b;j<=b;j++){
     let w=Math.round(a*Math.sqrt(1-j*j/((b+.27)*(b+.27))));
     r(x-w,y+j,w*2+1,1,c);
   }
 }
 function rect(x,y,w,h,c,t=2) {
   let n=Math.min(t,Math.floor(h/2),Math.floor(w/2));
   r(x,y+n,w,h-2*n,c);
   for(let i=0;i<n;i++){
     let pad=Math.ceil(n-Math.sqrt(n*n-(n-i-.45)**2));
     r(x+pad,y+i,w-pad*2,1,c);r(x+pad,y+h-i-1,w-pad*2,1,c);
   }
 }
 function box(x,y,w,h,c,t=3,border=ink,s=1) {
   rect(x,y,w,h,border,t); rect(x+s,y+s,w-2*s,h-2*s,c,Math.max(1,t-s))
 }
 function rand(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
 function star(x,y,s,c=white) {
   r(x-s,y,s*2+1,1,c);r(x,y-s,1,s*2+1,c);
   if(s>=3)r(x-1,y-1,3,3,c);
   if(s>=5){r(x-1,y-3,3,7,c);r(x-3,y-1,7,3,c)}
 }
 function put(im,x,y,scale=1,flip=false,sy=scale){
   g.save();g.translate(Math.round(x),Math.round(y));g.scale(flip?-1:1,1);
   g.drawImage(im,flip?-Math.round(im.width*scale):0,0,Math.round(im.width*scale),Math.round(im.height*sy));g.restore()
 }
 function sprite(rows,pal) {
   return sheet(Math.max(...rows.map(v=>v.length)),rows.length,()=>{
     rows.forEach((row,y)=>Array.from(row).forEach((k,x)=>{if(pal[k])r(x,y,1,1,pal[k])}))
   })
 }
 const pal={x:'#163954',h:'#fffde4',w:'#fffeca',p:'#ff9490',y:'#ffda48',o:'#ff9730',r:'#ef5244',a:'#fff1a4',s:'#eca550',b:'#84e8f4',u:'#31bcea',t:'#337acb',m:'#8ef1cd',g:'#1fbaa3',d:'#0a8293',l:'#cdaaff',v:'#775bcd',n:'#748198',z:'#bacdd5',c:'#fff',k:'#36283e',f:'#f1658c',e:'#b64872'};
 const rows = [
 ['..........xxx.......','........xxbux..xx...','......xxhhbuxxxux...','....xxbbbbbbuuxxx...','...xhbbbbbbbbux..xx.','..xhbbcbbbbbbbuuxhux','.xbhbxchbuububbuubux','.xbbhxxhbbuubbbuuutx','xwhbbhhbbuuubuuuttux','xwhhpphhhbbututxxbux','.xhhhhhbbhhuutx..xtx','..xxhhhuuuhttx....x.','....xxxhuttxx.......','.......xxxx.........'],
 ['........xxx..............','.......xorrxx............','......xoyoorrxx..........','....xxxxxxxrrrxx...xxxx..','...xhhhhhhhxxxxx.xxoyrx..','..xhayyaaaaayyoxxoyoorx..','.xhyyoyyoooooyyooyoorrx..','.xyycxyyoayyyoyooyorrx...','xyyhxxhyoyoyyyoooorxx....','xoyyhhyyaoooyooooroox....','xahpphhhayyoorrxxoyorx...','.xahhhhhxoyyrrx..xoyrx...','..xxhhhyyxorrx....xxx....','....xxxxxxrrx............','..........xx.............'],
 ['...........xxxx..........','.........xxayyoxx....xx..','......xxxxayyooox..xxayx.','....xxhhhhxxxxox..xhayyx.','...xhhaaaayyyoox.xhayyox.','..xhhaayyayyyyooxayyyorx.','.xhyycyyyyyayoyyoyooorx..','.xyyxxhyyyoyoyooorrrxx...','xayhxxhyaoyoyooyooxx.....','xayyyayyyhayyooroyyyxx...','xahpppyaayooorx.xhayyox..','.xahhhhxyyyorx...xyyyox..','..xxhhhaxoyorx....xorrx..','....xxxxxxorrx.....xxx...','..........xxx............'],
 ['............xxxx............','..........xxhhwxx...........','.......xxxwhhhhpox.....xx...','.....xxhhhhwwwxxxx...xxhpx..','....xhhorrrhhhhhrxx.xhhrpx..','...xhhooorrrhhhorrxxhhorpx..','..xhhoooorrhhoorrhwhhorpx...','.xhwhhchhhhhoorrhhhwrpxx....','.xwyhxxhhhhorrrhhbwwpx......','xhhwhxxhwhhhrhhhbbbwwhxx....','xwhhpphhhoorwhbbbbxxhhrpx...','.xhhhhhhhoohhbbbxx..xhrpx...','..xxhhhhhbxwhhbx.....xxpx...','....xxxxxxxbhbx........x....','...........xxx..............'],
 ['......xxxxxx......','....xxppppppxx....','...xphhhpppppfx...','..xphhppppppppfx..','..xpppppppppppfx..','..xpppppppppppffx.','.xppxxppppxxppffx.','.xppxxppppxxppffx.','.xffpppxxpppffffx.','..xffpxhhxppfffx..','...xfffxxfffffx...','..xppfffffffppfx..','.xppfxppfxfppxfpx.','xpfpxfpffxppfxfppx','xppxxfppxxppxxxppx','.xx..xxx..xx...xx.'],
 ['........x....x.......','.......xoxxxxox......','....xxxayyyyyyxxx....','...xyyhhhhhhyyyoyx...','....xyhyyyoyoyyox.x..','...xyyxyyyyooyyooxox.','..xyyhxxyxyxyoyyyoox.','xxoyyhxhyxyhyoyyyox..','xoyyyxxxhyxxhyyyoox..','.xxoyyyoyyyoyyoooxxx.','..xpphhhhhhyooorxoyx.','.xhhhhhhhhyoooryxox..','..xhhhhhhhyyyrx..x...','...xxwhwhhyyox.......','...xoxxxxxxxxox......','...xx...x....xx......'],
 ['...........x..x..x..............','..........xyxxyxxyx.............','..........xyoryroyx......xxx....','...........xyyyyyx....xxxhbux...','........xxxxxwwxxxx.xxhbbuux....','.....xxxhhhhhbbbbbbxhhbuuux.....','...xxhhbhbbbblllbbuuhhuuux......','..xhhlbbbhbbllvllbbuuttxx.......','.xhbchbbbhbllvvvllbuuxx.........','xhbhxxhbhbbblvvllbuuxhhxxx......','xhhhxxhbbbbbbllbuutx.xhbuuuux...','.xhhpphwhhbbbbbuttx...xxhbbuux..','..xxhhhhhwhhblluttx.....xxxxxx..','....xxxxxxxhhblvuttx............','...........xxhbblvvtx...........','.............xxxxxxx............']
 ];
 const fish=rows.map((t,i)=>sprite(t,i===1?{...pal,y:'#ff9560',o:'#fc5d49',a:'#ffe4bc',r:'#c23f4c'}:pal));
 // Pixel animation cels. Fins sweep and tentacles curl independently of the body.
 const swim=fish.map((im,id)=>[-1,0,1].map(dir=>{
   if(!dir)return im;
   return sheet(im.width,im.height,g=>{
     if(id===4){
       g.drawImage(im,0,0,im.width,11,0,0,im.width,11);
       for(let x=0;x<im.width;x++){
         let dy=dir*(Math.floor(x/4)%2?1:-1);
         g.drawImage(im,x,11,1,im.height-11,x,11,1,im.height-11+dy)
       }
     }else{
       let middle=Math.floor(im.width*.68);
       g.drawImage(im,0,0,middle,im.height,0,0,middle,im.height);
       for(let x=middle;x<im.width;x++){
         let dy=dir*Math.round((x-middle)/(im.width-middle)*1.8);
         g.drawImage(im,x,0,1,im.height,x,dy,1,im.height)
       }
     }
   })
 }));
 const icons={};
 function icon(name,pattern){icons[name]=sprite(pattern.trim().split('/'),pal)}
 icon('cup','...xxxxxxxx.../.xxxhaaayyxxx./xayxayyyyoxayx/xoyxyyyyyoxoyx/.xoxoyyyyoxox./..xxooooooxx../....xooorx..../.....xyox...../.....xyox...../....xhaoyx..../...xxxxxxxx.../...xkkaykkx.../..xxxxxxxxxx..');
 icon('coin','....xxxxx..../..xxhaaayxx../.xhyyyyyyox./.xayysyyaox./xayysassyyorx/xayssyyyyoorx/xayysssyyoorx/xayyyysyyorrx/.xysssyyorrx./.xoyyyyorrx../..xxooorrx.../....xxxxx....');
 icon('heart','.xxxx..xxxx./xcpppxxppffx/xcpppppppffx/xpppppppffex/xpppppfffexx/.xffpfffex../..xfffeex.../...xfeex..../....xx......');
 icon('book','.xxxxx..xxxxx./xhhhahxxhhahhx/xhrrahxxhrrahx/xhhhahxxhhhahx/xhssahxxhssahx/xhhhahxxhhhahx/xhssahxxhssahx/xhhhahxxhhhahx/xaaaaaxaaaaaax/xtttttxuuuuutx/.xxxxx..xxxxx.');
 icon('shop','..xxxxxxxxxx../..xrhhrrhhrx../.xrrhhrrhhrrx./.xrrhhrrhhrrx./xrrhhrrrrhhrrx/xpphhpppphhppx/.xxzzxxxxzzxx./.xahhhhhhhaax./.xahbuuxyyaax./.xahbuuxyyaax./.xahhhhxaoaax./.xxxxxxxooaxx./xxxxxxxxxxxxxx');
 icon('album','..xxxxxxxxx../.xhhbbbbbubx./.xhbuuuuuubx./xxbuxxxuuubx./.xuxhyyxxoux./.xuxyxoyyobx./xxuuxyyxxoux./.xuuuxxuuubx./.xuuuuuuutbx./xxutttttttux./.xxxxxxxxxxx./.xhhhhhhhhhx./..xxxxxxxxxx.');
 icon('sound','......xx...../.....xax..x../....xayx...x./.xxxayyx.x..x/xhayyyyx..x.x/xhayyyyx..x.x/xooyyyox..x.x/.xxxoyox.x..x/....xoox...x./.....xox..x../......xx.....');
 icon('mute','......xx...../.....xax...../....xayx...../.xxxayyx.x..x/xhayyyyx..xx./xhayyyyx..xx./xooyyyox.x..x/.xxxoyox...../....xoox...../.....xox..../......xx.....');
 icon('gear','.....xxx...../..xx.xhx.xx../.xhhxxhxxhhx./.xzhhhhhhzzx./..xhhxxxhzx../xxxhxbbbzxzxx/xhhhxbbbxxzzx/xxxhzbbbzxzxx/..xhhxxxzzx../.xzhhhhhzzzx./.xzzxxzxxzzx./..xx.xzx.xx../.....xxx.....');
 icon('pause','xxxxx..xxxxx/xhhax..xhhax/xhyax..xhyax/xhyax..xhyax/xhyax..xhyax/xhyax..xhyax/xoyox..xoyox/xooox..xooox/xxxxx..xxxxx');
 icon('time','....xxxxx..../..xxhhhhhxx../.xhhhhhhhhhx./.xhhhhhxhhhx./xhhhhhhxhhhhx/xhhhhhhxhhhhx/xhhhhhxxhhhhx/xhhhhxhhhhhhx/.xhhxhhhhhbx./.xbhhhhhhbbx./..xxbbbbbbx../....xxxxxx...');
 icon('eye','....xxxxx..../..xxhhhhhxx../.xhhhxxxhhhx./xhhhxcbuxhhhx/xhhhxxxtxhhhx/.xhhhxxxhhhx./..xxhhhhhxx../....xxxxx....');
 icon('work','..xxxxxxxx../..xggggggx../xxxdhhhhhxx./xmgdggggggx./xmgdhghghgx./xmgdggggggx./xmgdhghghgx./xmgdggggggx./xxxdhhhhhxx./..xxxxxxxx..');
 icon('0','........xxx../.......xrrx../.......xrx.../..xxxxxxxxxx./.xhhhhhhhhhhx/.xxxxxxxxxxx./..xhbbbzzhx../..xhknkkzhx../..xhskkssbx../..xhsskszbx../...xhssszx.../...xzzzzzx.../....xxxxx....');
 icon('1','...xxxxxxxx../..xhhhhhzbxx./.xhhhhhhzbzbx/.xhhxxxhzbbbx/.xhhxzxhzxxx./.xhhxxxhhzzx./.xhhhhhhhhhx./.xhhhhhhhhhx./.xzzzzzzzzzx./..xxxxxxxzx../........xxx..');
 icon('2','.....xx....../...xxmmxx..../.xxmmhhmmxx../xmmgggggggmx./xmgghhhhggmx./xmggghhgggmx./xmghhhhhhgmx./.xggghhgggx../.xdgghhggdx../..xdggggdx.../...xxddxx..../.....xx......');
 icon('3','...xxxxxxx..../..xyyyyyyox../.xahbhbhbox../xyhbhbhbhyox./xybhbhbhbyox./xyhbhbhbhyox./.xobhhhbbox../..xoooooox.../...xxxxxxox../.........xox./..........xox/...........xx');
 icon('4','...xxxxxxxx../..xhhhahhhhx./..xhoooooahx./.xxhhhhhhhhx./.xuxxxtttttx./xbuutxxzuzux./xhuuutxhbzux./xuuuuttxzztx./.xuttxtttttx./..xxx.xxxxx..');
 icon('5','..xxxxxxxxxx./.xaaaaaaaaaax/xayyyyoyyyyox/xayxyyyxxxrox/xayyxyyyxyyox/xayxyyyxyyyox/xayyyyoyyyyox/.xooooooooox./..xxxxxxxxx..');
 icon('play','xx....../xxx...../xxxxx.../xxxxxxx./xxxxxxxx/xxxxxxx./xxxxx.../xxx...../xx......');
 icons.fish=fish[1];
 function html(k,cl=''){return '<img class="icon '+cl+'" alt="" draggable="false" src="'+urls[k]+'">'}
 const urls={};fish.forEach((im,i)=>icons['f'+i]=im);for(const k in icons)urls[k]=icons[k].toDataURL();
 return {set,sheet,r,rect,box,line,path,ellipse,rand,star,put,ink,D,white,fish,swim,icons,html,urls}
})();
