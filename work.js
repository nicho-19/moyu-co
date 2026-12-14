'use strict';
function spreadsheet(cv,compact){
 const dpr=Math.min(2,window.devicePixelRatio||1),w=compact?432:1024,h=Math.max(320,Math.round(w*cv.clientHeight/cv.clientWidth)),s=Math.max(1,dpr*cv.clientWidth/w);
 cv.width=Math.round(w*s);cv.height=Math.round(h*s);
 let g=cv.getContext('2d');g.scale(s,s);
 const green='#207346',dark='#192d39',white='#ffffff';
 function rect(x,y,W,H,c){g.fillStyle=c;g.fillRect(x,y,W,H)}
 function txt(str,x,y,sz=13,c=dark,b=false,align='left'){
   g.font=(b?'bold ':'')+sz+'px "Microsoft YaHei",sans-serif';g.textAlign=align;g.fillStyle=c;g.fillText(str,x,y)
 }
 const row=compact?28:Math.min(30,Math.max(21,Math.floor((h-130)/11))),bar=compact?102:82;
 rect(0,0,w,h,white);rect(0,0,w,29,green);
 txt('▦    季度财务分析.xlsx  -  Excel',14,20,15,white,true);txt('—       □       ×',w-15,20,14,white,false,'right');
 rect(0,29,w,bar-29,'#f2f5f3');txt(compact?'文件      开始      插入      页面布局      公式      数据':'文件         开始         插入         页面布局         公式         数据         审阅         视图         帮助',14,50,14,dark,true);
 rect(compact?69:77,55,36,3,green);rect(2,61,70,bar-63,white);rect(116,61,w-120,bar-63,white);
 txt('E9    ⌄',11,bar-6);txt('ƒx',86,bar-6,16,green,true);txt('=SUM(E4:E8)',124,bar-6,14);
 const numbers=[[284500,147800,37560],[322600,154120,38230],[375800,167600,41950],[349900,152600,42990],[421200,180700,52460]],data=numbers.map((a,i)=>[(i+1)+' 月',...a,a[0]-a[1]-a[2]]);
 data.push(['合计',...[1,2,3,4].map(k=>data.reduce((sum,a)=>sum+a[k],0))]);
 const left=32,cw=compact?79:100,n=Math.ceil((w-left)/cw);
 rect(0,bar,w,row,'#e5eaea');rect(0,bar,left,h,'#e5eaea');
 for(let i=0;i<n;i++){rect(left+cw*i,bar,1,h,'#cfd6d8');txt(String.fromCharCode(65+i),left+cw*(i+.5),bar+row*.69,13,dark,false,'center')}
 for(let i=1;i*row<h-bar;i++){rect(0,bar+i*row,w,1,'#d3dcdf');txt(i,16,bar+(i+.69)*row,12,dark,false,'center')}
 rect(left,bar+row,cw*5,row,green);txt('财务部   /   营业收入与成本明细表（单位：元）',left+8,bar+row*1.72,14,white,true);
 rect(left,bar+row*3,cw*5,row,'#b8decc');
 ['月份','营业收入','营业成本','期间费用','净利润'].forEach((s,i)=>txt(s,left+cw*(i+.5),bar+row*3.7,14,dark,true,'center'));
 data.forEach((a,j)=>{
   let y=bar+row*(j+4);
   if(j%2)rect(left,y,cw*5,row-1,j===5?'#cdebd9':'#e9f6f0');
   a.forEach((v,k)=>txt(v.toLocaleString('en-US'),left+cw*(k+1)-7,y+row*.73,compact?13:14,dark,j===5,'right'))
 });
 const sx=left+4*cw,sy=bar+9*row;
 g.strokeStyle=green;g.lineWidth=2;g.strokeRect(sx,sy,cw,row);rect(sx+cw-3,sy+row-3,6,6,green);
 const x=compact?36:558,y=compact?bar+row*10.5:bar+29,W=compact?w-44:448,H=compact?Math.max(146,Math.min(300,h-y-50)):Math.max(170,Math.min(320,h-y-32));
 rect(x,y,W,H,white);g.strokeStyle='#b2babb';g.lineWidth=1;g.strokeRect(x,y,W,H);
 txt('月度收支趋势',x+W/2,y+24,17,dark,true,'center');
 const xx=k=>x+49+(W-78)*k/4,yy=v=>y+H-44-v/500000*(H-88);
 for(let i=0;i<=5;i++){rect(x+43,yy(i*100000),W-58,1,'#dde3e4');txt(i*10+'万',x+38,yy(i*100000)+4,11,'#677579',false,'right');if(i<5)txt(i+1+'月',xx(i),y+H-26,12,dark,false,'center')}
 ;['#3584d3','#f39335','#16a883'].forEach((col,i)=>{
   g.strokeStyle=col;g.lineWidth=3;g.beginPath();
   data.slice(0,5).forEach((a,k)=>{let Y=yy(a[[1,2,4][i]]);g.lineTo(xx(k),Y);rect(xx(k)-3,Y-3,7,7,col)});g.stroke();
   rect(x+72+98*i,y+H-13,16,3,col);txt(['营业收入','营业成本','净利润'][i],x+94+i*98,y+H-7,12)
 });
 rect(0,h-22,w,22,'#e7efed');rect(38,h-22,102,20,white);rect(38,h-2,102,2,green);
 txt('季度分析',59,h-6,13,green,true);txt('原始数据          ＋',158,h-6,12);
 if(!compact)txt('就绪           求和  612,400                    100%',w-20,h-6,13,green,false,'right')
}
