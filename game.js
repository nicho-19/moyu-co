'use strict';
const $=id=>document.getElementById(id),icon=Art.html,storageKey='moyu.office.v1';
const audioBtn=document.querySelector('[data-do=audio]'),touch=matchMedia('(pointer:coarse)').matches;
let save=newSave(),storageOK=true;
try{let v=JSON.parse(localStorage.getItem(storageKey));if(v)Object.assign(save,v)}catch{storageOK=false}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(save))}catch{storageOK=false}}
let size,round=null,ambient=0,previous=0,panels=[],shopTab=0,focusBefore;
let pointer=null,pressed=false,parts=[],lastHud='',msgTime=0,toastTimer,impact=0,dirty=true;
for(const i of document.querySelectorAll('[data-icon]'))i.outerHTML=icon(i.dataset.icon);
$('logo').src=Sea.logo();
document.querySelector('head').insertAdjacentHTML('beforeend','<link rel="icon" href="'+Art.urls.f1+'">');
const toolNames={shop:'商店',album:'图鉴',awards:'成就',settings:'设置'};
const toolIcons=['shop','album','cup','gear'];
$('tools').innerHTML=Object.keys(toolNames).map((k,i)=>'<button data-do="'+k+'" title="'+toolNames[k]+'" aria-label="'+toolNames[k]+'">'+icon(toolIcons[i])+'</button>').join('');
$('slots').innerHTML=goods.map(([name,cost,desc],i)=>'<button data-do="item" data-id="'+i+'" title="'+(i+1)+' · '+name+'　'+desc+'" aria-label="'+name+'"><sup>'+(i+1)+'</sup>'+icon(i)+'<b></b></button>').join('');
function configure(){
 document.body.classList.toggle('quiet',!save.motion);
 audioBtn.innerHTML=icon(save.music||save.sfx?'sound':'mute');
 $('best').textContent='¥'+save.best;Sound.configure(save,!!panels.length||document.hidden)
}
function toast(text,ms=1700){
 $('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('toast').hidden=true,ms)
}
function say(text,duration=1.9){
 $('message').textContent=text;$('message').hidden=false;msgTime=duration
}
function layoutGame(){
 let h=size.h,scale=h/$('play').clientHeight;
 round.layout(size.w,$('status').offsetHeight*scale,h-$('dock').offsetHeight*scale,size.compact,touch);
 pointer=null;pressed=false;parts=[];lastHud='';dirty=true;
 if(round.work)spreadsheet($('excel'),size.compact)
}
function fit(){
 size=Office.layout($('room'),$('screen'));Sea.resize($('tank'),size,!!round);
 if(round)layoutGame()
}
function home(){
 round=null;pressed=false;pointer=null;parts=[];$('screen').style.transform='';Sound.tension(false);$('home').hidden=false;$('play').hidden=true;$('tank').style.cursor='';
 $('feedback').replaceChildren();panels=[];renderPanel();fit();persist();configure()
}
function start(){
 round=new Shift(save,onEvent);previous=0;impact=0;msgTime=0;
 $('home').hidden=true;$('play').hidden=false;$('excel').hidden=true;$('message').hidden=true;
 $('feedback').replaceChildren();$('toast').hidden=true;
 Sound.tension(false);panels=[];renderPanel();fit();syncMode();hud();Sound.fx('start');
 say(touch?'点鱼领工资 · 老板来了点「去工作」':'点击抓鱼 · 空格切换工作 · Esc 暂停',3.8)
}
function syncMode(){
 const work=round.work;pressed=false;pointer=null;dirty=true;
 $('excel').hidden=!work;$('tank').style.cursor=work?'default':'none';
 $('mode').innerHTML=icon(work?'f0':'work')+(work?'去摸鱼':'去工作')+'<small>空格</small>';
 if(work){spreadsheet($('excel'),size.compact);$('feedback').replaceChildren();parts=[]}
}
function hud(){
 const a=round,watch=a.danger;
 let alert=watch?1:a.break>0?0:limit(1-a.next/18,.04,.98);
 const key=[clockText(a.time),a.cash,a.hearts,a.combo,a.mult,Math.floor(alert*30),watch,a.work,Math.ceil(a.left*10),Math.ceil(a.auto),Math.ceil(a.coffee),a.cover,a.busy,a.large,Math.ceil(a.double),Math.ceil(a.break),...save.items].join('|');
 if(lastHud===key)return;
 lastHud=key;
 $('clock').textContent=clockText(a.time);$('income').textContent='¥'+a.cash;
 $('meter').firstChild.style.cssText='width:'+Math.round(alert*100)+'%;background:'+(alert>.8?'#ff6255':alert>.57?'#ffb83f':'#50c78a');
 $('meter').title='老板警觉 '+Math.round(alert*100)+'%';
 if($('hearts').dataset.n!==String(a.hearts)){
   $('hearts').dataset.n=a.hearts;
   $('hearts').innerHTML=[0,1,2].map(i=>icon('heart',i<a.hearts?'':'empty')).join('')
 }
 $('combo').textContent=a.combo+' 连击'+(a.mult>1?' ×'+a.mult:'');
 $('combo').style.color=a.mult>1?'#c14725':'';
 $('play').classList.toggle('danger',watch==='warn'&&!a.work);
 const warn=$('warning');warn.hidden=!watch;
 if(watch){
   warn.classList.toggle('watch',a.work);
   warn.textContent=watch==='inspect'?'老板巡查中 · 保持工作':a.work?'嘘！老板正在靠近…':'同事：老板来了！'+(size.compact||touch?'快点去工作':'快按空格')+' '+(Math.ceil(a.left*10)/10).toFixed(1)+'s';
   warn.style.setProperty('--remaining',Math.min(100,a.left/(watch==='warn'?1.5:2.6)*100)+'%')
 }
 let buffs=[a.coffee,a.break,a.cover,a.large,a.busy,a.double,a.auto];
 const names=['加速','休息','掩护','大网','伪装','双倍','自动'];
 $('effects').hidden=!!watch;
 $('effects').innerHTML=buffs.map((v,i)=>v?'<span>'+icon(i===6?'f4':i)+names[i]+(v===true?'':' '+Math.ceil(v)+'s')+'</span>':'').join('');
 Array.from($('slots').children).forEach((b,i)=>{
   b.lastElementChild.textContent=save.items[i];
   b.className=buffs[i]?'active':!save.items[i]?'out':''
 })
}
function float(x,y,text,special){
 const el=document.createElement('span');el.className='float'+(special?' special':'');el.textContent=text;
 el.style.left=limit(x/size.w*100,15,85)+'%';el.style.top=limit(y/size.h*100,31,80)+'%';
 $('feedback').append(el);el.onanimationend=()=>el.remove()
}
function burst(x,y,n,kind){
 if(!save.motion)n=Math.ceil(n/3);
 for(let i=0;i<n;i++){
   let ang=rand(0,6.28),v=rand(18,75),life=rand(.26,.62);
   parts.push({x,y,vx:Math.sin(ang)*v,vy:Math.cos(ang)*v-22,life,max:life,kind:i%4?kind:'spark'})
 }
}
function onEvent(name,d){
 let a=round;
 switch(name){
   case 'cast':
     parts.push({kind:'ring',x:d.x,y:d.y,life:.31,max:.31,wide:d.wide,radius:d.radius});
     burst(d.x,d.y,7,'water');if(!d.ok)Sound.fx('splash');break;
   case 'catch':{
     let {f,gain,mult,combo}=d,rare=f.id===3||f.id===6;
     burst(f.x,f.y,rare?29:12,'water');
     if(gain){
       if(save.motion){
         let pay=$('income').getBoundingClientRect(),b=$('tank').getBoundingClientRect();
         parts.push({kind:'pay',x:f.x,y:f.y,life:.54,max:.54,dx:(pay.left-b.left)*size.w/b.width-9,dy:round.zone.top+5})
       }
       burst(f.x,f.y,rare?11:4,'coin');
       float(f.x,f.y,(rare?species[f.id][0]+' ':'')+'+¥'+gain,rare)
     }else if(f.id===4)float(f.x,f.y,'自动捕鱼 5s',true);
     else float(f.x,f.y,'眼线河豚！',true);
     if(rare){impact=f.id===6?.26:.14;Sound.fx('rare')}
     else if(f.id!==5)Sound.fx('pop',Math.min(combo,12));
     if([5,10,20].includes(combo))say(combo+' 连击！工资 ×'+mult,1.2);
     dirty=true;break
   }
   case 'warning':Sound.tension(true);Sound.fx('alarm');say(d?'河豚告密了！':'检测到老板正在靠近，请立即恢复牛马状态。',1.48);break;
   case 'mode':syncMode();Sound.fx('click');break;
   case 'step':Sound.fx('step');break;
   case 'wait':say('再等等，他还没走！',1);break;
   case 'busy':say('假装很忙卡生效 · 表格已打开');break;
   case 'protected':say('正在带薪休息，河豚白跑一趟。');break;
   case 'cover':say('同事替你打了掩护，安全！');Sound.fx('safe');break;
   case 'caught':say('被抓包了！扣 ¥'+d+' · 还剩 '+a.hearts+' 颗心',2.2);Sound.fx('bad');impact=.36;break;
   case 'cancel':Sound.tension(false);break;
   case 'depart':Sound.tension(false);if(d)Sound.fx('safe');say(d?'老板走了，安全！快回来摸鱼。':'老板走了，这次小心点。',3);break;
   case 'koi':Sound.fx('koi');break;
   case 'legend':Sound.fx('rare');say('传说 · 财务自由 出现在'+(d.dir>0?'左':'右')+'侧！',2.8);break;
   case 'quote':say(d,2.8);break;
   case 'used':Sound.fx('item');say(goods[d][0]+' · '+goods[d][2],2.6);persist();break;
   case 'end':
     Sound.tension(false);Sound.fx(a.hearts?'end':'bad');
     $('message').hidden=true;$('feedback').replaceChildren();impact=0;$('screen').style.transform='';
     a.work=false;syncMode();hud();persist();openPanel('report');
     if(save.motion)celebrate(a.hearts>0);
     break
 }
}

function drawNet(x,y,radius,cd,wide){
 const g=Sea.ctx,{line,r,ink}=Art,size=wide?radius:radius+3;
 const a=size*(1-cd*.32),b=a*.78;
 g.save();g.translate(Math.round(x),Math.round(y));
 g.beginPath();g.ellipse(0,0,a,b,0,0,Math.PI*2);g.save();g.clip();
 g.fillStyle='#b3f9ff45';g.fillRect(-a,-b,a*2,b*2);
 for(let j=-a*2;j<a*2;j+=wide?8:5){
   line(j-a,-a,j+a,a,'#e8ffff99');line(j+a,-a,j-a,a,'#e8ffff99')
 }
 g.restore();
 for(let [width,color]of [[3.5,ink],[1.5,wide?'#fff447':'#fff']]){
   g.lineWidth=width;g.strokeStyle=color;g.stroke()
 }
 line(a*.65-2,b*.75-1,a*.65+11,b*.75+12,ink,5);
 line(a*.65-1,b*.75,a*.65+12,b*.75+13,'#ec8751',3);r(a*.65,b*.75+1,3,3,'#ffdd88');g.restore()
}
function celebrate(win){
 const cols=win?['#ffcb46','#fa7562','#77e8b2','#fff8cf','#7ddaff']:['#f4eee4','#bdd4db'];
 for(let i=0;i<(win?52:18);i++){
   const flake=document.createElement('i');flake.className='confetti';flake.style.left=rand(0,99)+'%';
   flake.style.background=cols[i%cols.length];flake.style.animationDelay=rand(.04,1.3)+'s';
   flake.style.setProperty('--drift',rand(-5,5)+'em');flake.onanimationend=()=>flake.remove();$('layer').append(flake)
 }
}
function paint(dt){
 let g=Sea.ctx,a=round;
 Sea.water(ambient);
 if(a.work)return;
 const z=a.zone;
 g.save();g.beginPath();g.rect(0,z.top,z.w,z.h);g.clip();
 g.font='8px pixel';g.fillStyle='#eaffff9c';g.textAlign='center';
 for(let x=17;x<size.w;x+=35)g.fillText(String.fromCharCode(65+Math.floor(x/35)),x,z.top+9);
 for(let y=Math.ceil((z.top+9)/19)*19;y<z.bottom;y+=19)g.fillText(String(Math.floor((y-z.top)/19)+1),6,y+12);
 for(let f of a.fish)Sea.drawFish(f.id,f.x,f.y,z.scale*f.s,f.dir,ambient+f.phase*.2,f.id===3);
 for(let i=parts.length-1;i>=0;i--){
   let p=parts[i],v=p.life/p.max;
   p.life-=dt;if(p.life<=0){parts.splice(i,1);continue}
   g.globalAlpha=Math.min(1,v*2.5);
   if(p.kind==='pay'){
     let t=1-v,u=t*t*(3-2*t);
     Art.put(Art.icons.coin,p.x+(p.dx-p.x)*u-5,p.y+(p.dy-p.y)*u-32*t*v-5,.85)
   }else if(p.kind==='ring'){
     let radius=(p.wide?p.radius:23)*(1.1-v*.86);
     g.strokeStyle='#fffee6';g.lineWidth=1+v;g.beginPath();g.ellipse(p.x,p.y,radius,radius*.7,0,0,Math.PI*2);g.stroke();
     if(v>.54&&(!pointer||touch||p.wide))drawNet(p.x,p.y,p.radius,1-v,p.wide)
   }else{
     p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*123;
     if(p.kind==='coin')Art.put(Art.icons.coin,p.x-3,p.y-3,.62);
     else if(p.kind==='spark')Art.star(p.x,p.y,2,'#fff3a3');
     else Art.ellipse(p.x,p.y,1,1,'#e6ffff')
   }
 }
 g.globalAlpha=1;
 if(pointer)drawNet(pointer.x,pointer.y,a.radius,Math.min(1,a.cool/.29),a.large);
 g.restore()
}
let roomTick=0;
function frame(now){
 let dt=Math.min(.5,previous?(now-previous)/1000:0);previous=now;
 const running=!panels.length;
 if(running)ambient+=dt;
 if(round&&running){
   let left=dt;
   while(left>0&&!round.over){
     const d=Math.min(left,.033);round.tick(d);left-=d;
     if(pressed&&pointer&&round.coffee>0&&!round.over)round.hit(pointer.x,pointer.y)
   }
   if(msgTime>0&&(msgTime-=dt)<=0)$('message').hidden=true;
   if(impact>0){
     impact=Math.max(0,impact-dt);
     if(save.motion)$('screen').style.transform='translateY('+Math.round(Math.sin(impact*108)*impact*15)+'px)'
   }
   hud()
 }
 if(running||dirty){
   if(now-roomTick>40||dirty){Office.draw(ambient,!!round?.danger,save.skin,round?.time||0);roomTick=now}
   if(round)paint(dt);else Sea.home(ambient);
   dirty=false
 }
 requestAnimationFrame(frame)
}
function pos(e){
 const b=$('tank').getBoundingClientRect();
 return {x:(e.clientX-b.left)*size.w/b.width,y:(e.clientY-b.top)*size.h/b.height}
}
$('tank').addEventListener('pointermove',e=>{
 if(round&&!round.work&&!panels.length&&(e.pointerType==='mouse'||pressed))pointer=pos(e)
});
$('tank').addEventListener('pointerdown',e=>{
 if(e.button!==0||!round||round.work||panels.length)return;
 e.preventDefault();Sound.unlock();pressed=true;pointer=pos(e);round.hit(pointer.x,pointer.y)
});
for(const key of ['pointerup','pointercancel'])window.addEventListener(key,e=>{pressed=false;if(e.pointerType!=='mouse')pointer=null});
$('tank').addEventListener('pointerleave',()=>{pointer=null;pressed=false});
function useItem(i){
 const error=round.use(i);if(error)say(error);
 hud()
}

const button=(action,label,cls='',attr='')=>'<button class="'+cls+'" data-do="'+action+'" '+attr+'>'+label+'</button>';
const panelTitles={help:'新手指南',intro:'摸鱼入职培训',shop:'工位商店',awards:'我的成就',album:'鱼类图鉴',pause:'工间休息',settings:'设置',leave:'提前打卡？',report:'今日摸鱼日报'};
const topPanel=()=>panels.at(-1);
function openPanel(p){
 if(!panels.length)focusBefore=document.activeElement;
 if(p==='shop')shopTab=0;
 panels.push(p);renderPanel()
}
function back(){
 if(topPanel()==='report')return;
 panels.pop();renderPanel()
}
function makeShop(){
 const tabs=['道具补给','渔网升级','工位装饰'].map((t,i)=>button('tab',t,i===shopTab?'chosen':'','data-id="'+i+'"')).join('');
 let body='';
 if(!shopTab){
   body=goods.map(([name,cost,desc],i)=>'<div class="tile">'+icon(i)+'<div><h3>'+name+' <small>×'+save.items[i]+'</small></h3>'+desc+'</div>'+button('buy','¥'+cost,'buy','data-id="'+i+'" aria-label="购买'+name+' '+cost+'元"')+'</div>').join('')
 }else if(shopTab===1){
   const n=save.net,cost=[450,1200,2500][n];
   body='<div class="upgrade">'+icon(3)+'<h3>便携渔网　Lv.'+(n+1)+'</h3>永久增大单次捕捞半径，每级增加 3 像素。<div class="levels">'+[0,1,2,3].map(i=>'<b class="'+(n>=i?'lit':'')+'"></b>').join('')+'</div>'+button('upgrade',n<3?'升级 ¥'+cost:'已满级','gold',n>=3?'disabled':'')+'</div>'
 }else{
   body=['奶油小职员','橘猫总经理','星光小主管'].map((n,i)=>'<div class="decor"><div class="cat cat'+i+'"></div><h3>'+n+'</h3>'+button('skin',save.skin===i?'已摆放':save.decor[i]?'摆上桌':'¥'+[0,660,1680][i],'buy','data-id="'+i+'" '+(save.skin===i?'disabled':''))+'</div>').join('')
 }
 return '<div class="shopbar"><nav>'+tabs+'</nav><b>'+icon('coin')+' ¥'+save.wallet+'</b></div><div class="tiles tab'+shopTab+'">'+body+'</div><p class="footnote">每局结算后工资存入钱包。道具按对应数字键或点图标使用。</p>'
}
function guide(fromStart){
 return '<div class="steps">'+[
   ['f1','点击鱼，领工资','09:00 到 18:00 共 3 分钟。连续抓鱼间隔不超过 1.7 秒，5 / 10 / 20 连击可拿 1.5 / 2 / 3 倍工资。'],
   ['eye','警报响起，1.5 秒内切到工作','按空格或点「去工作」，老板离开再切回来。被抓扣 ¥100 和一颗心，三次就被开除。'],
   ['f4','章鱼写代码，河豚打小报告','章鱼自动捕鱼 5 秒。河豚会招来老板。道具点一下就生效，每种都有入职赠品。']
 ].map(([k,title,desc])=>'<div class="step">'+icon(k)+'<div><h3>'+title+'</h3>'+desc+'</div></div>').join('')+'</div><div class="actions">'+button(fromStart?'go':'back',fromStart?'打卡上班':'知道了','gold')+'</div>'
}
function makeReport(){
 const a=round,s=Math.floor(a.slack),level=[300,900,1800,3500,6000].filter(v=>a.cash>=v).length;
 let stats=[['累计摸鱼',Math.floor(s/60)+'分'+s%60+'秒'],['捕获鱼类',a.count+' 条'],['躲避老板',a.safe+' 次'],['最高连击',a.peak+' 次'],['摸鱼效率',Math.floor(a.slack/Math.max(.01,a.time)*100)+'%'],['历史最高','¥'+save.best]];
 return '<div class="report"><div class="total"><div>'+icon(a.hearts?'cup':'f5')+'<strong>'+(a.hearts?'准点下班！':'被开除了…')+'</strong></div><div>今日摸鱼总收入 <b>¥'+a.cash+'</b></div></div><div class="stats">'+stats.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+'</div><div class="rank">Lv.'+(level+1)+'　'+ranks[level]+'</div><div class="tagline">'+(a.reward?'每日挑战完成，额外奖励 ¥300！':a.cash>a.best?'刷新纪录！老板的跑车又晚到一天。':a.hearts?'工资到账，灵魂归位。':'工资已入账，明天换个工位试试。')+'</div></div><div class="actions">'+button('home','返回工位')+button('go','再摸一局','gold')+'</div>'
}
function panelContent(p){
 switch(p){
 case 'intro':case 'help':return guide(p==='intro');
 case 'shop':return makeShop();
 case 'album':{
   let counts=save.caught.map((n,i)=>n+(round&&!round.over?round.caught[i]:0));
   return '<div class="tiles album">'+species.map(([name,v,desc],i)=>{
     const secret=i===6&&!counts[i];
     return '<div class="tile">'+icon('f'+i,secret?'secret':'')+'<div><h3>'+(secret?'隐藏传说 · ？':name)+' <small>'+(secret?'':v?'¥'+v:'特殊')+'</small></h3>'+(secret?'有极小概率出现在报表深处。':desc)+'</div><b>×'+counts[i]+'</b></div>'
   }).join('')+'<div class="tile collection">'+icon('book')+'已收集 '+counts.filter(Boolean).length+' / 7 种</div></div>'
 }
 case 'awards':{
   let d=daily(),v=save.day.date===d.date?save.day.value:0;
   return '<div class="daily">'+icon('coin')+'每日挑战 · '+d.desc+'　'+(v>=d.target?'已领取 ¥300':Math.floor(v)+'/'+d.target+'　奖励 ¥300')+'</div><div class="tiles awards">'+achievements.map(([title,desc,fn,goal])=>{
     const n=fn(save),done=n>=goal;
     return '<div class="tile">'+icon('cup',done?'':'off')+'<div><h3>'+title+'</h3>'+desc+'</div><small>'+(done?'已达成':n+'/'+goal)+'</small></div>'
   }).join('')+'</div><p class="footnote">下班结算时更新进度　·　历史最高 ¥'+save.best+'</p>'
 }
 case 'settings':return '<div class="settings">'+[['music','Lo-Fi 背景音乐'],['sfx','游戏音效与脚步声'],['motion','屏幕震动与闪烁']].map(([k,v])=>'<div>'+v+button('setting',save[k]?'开启':'关闭',save[k]?'chosen':'','data-key="'+k+'" aria-pressed="'+save[k]+'"')+'</div>').join('')+'</div><p class="footnote">'+(storageOK?'进度自动保存在当前浏览器中':'当前浏览器限制存储，关闭后进度将丢失')+'</p><div class="actions">'+button('back','完成','gold')+'</div>';
 case 'pause':return '<div class="pause">'+icon('f4')+'<h3>时间已暂停，老板也休息了。</h3><p>空格切换工作　·　1~6 使用道具</p>'+button('back','继续摸鱼','gold')+'<nav>'+button('help','玩法')+button('settings','设置')+button('leave','回到工位')+'</nav></div>';
 case 'leave':return '<div class="pause">'+icon('time')+'<h3>提前离开不会结算本局工资。</h3>已消耗的道具不会退回。<div class="actions">'+button('back','继续上班','gold')+button('home','确认离开')+'</div></div>';
 case 'report':return makeReport()
 }
}
function renderPanel(keep=false){
 const layer=$('layer'),p=topPanel();
 const y=keep?layer.querySelector('.body')?.scrollTop:0;
 const last=document.activeElement?.dataset;
 pointer=null;pressed=false;
 layer.hidden=!p;
 $('play').inert=$('home').inert=!!p;
 layer.replaceChildren();configure();
 if(!p){
   previous=0;dirty=true;
   if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});
   return
 }
 layer.innerHTML='<div class="panel '+p+'" role="dialog" aria-modal="true" aria-label="'+panelTitles[p]+'"><header>'+icon(({intro:'book',help:'book',settings:'gear',shop:'shop',album:'album',report:'cup',awards:'cup',pause:'pause',leave:'time'})[p])+panelTitles[p]+(p==='report'?'':button('back','×','close','aria-label="关闭"'))+'</header><div class="body">'+panelContent(p)+'</div></div>';
 if(p==='shop'&&shopTab===2){
   for(let i=0;i<3;i++)layer.querySelector('.cat'+i).append(Office.cat(i))
 }
 const target=keep?[...layer.querySelectorAll('button')].find(b=>b.dataset.do===last?.do&&b.dataset.id===last?.id&&b.dataset.key===last?.key):null;
 (target||layer.querySelector('.gold')||layer.querySelector('button'))?.focus({preventScroll:true});
 layer.querySelector('.body').scrollTop=y||0
}

function purchase(cost,apply,text){
 if(save.wallet<cost){toast('还差 ¥'+(cost-save.wallet)+'，下班领工资再来吧！');return}
 save.wallet-=cost;apply();persist();Sound.fx('item');renderPanel(true);dirty=true;toast(text,1200)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 Sound.unlock();Sound.fx('click');
 const k=b.dataset.do,i=Number(b.dataset.id);
 switch(k){
   case 'audio':save.sfx=save.music=!(save.music||save.sfx);configure();persist();if(save.sfx)Sound.fx('safe');break;
   case 'start':if(!save.seen){openPanel('intro');break}
   case 'go':save.seen=true;persist();start();break;
   case 'home':home();break;
   case 'back':back();break;
   case 'mode':round.toggle();hud();break;
   case 'item':useItem(i);break;
   case 'tab':shopTab=i;renderPanel(true);break;
   case 'buy':purchase(goods[i][1],()=>save.items[i]++,goods[i][0]+' +1');break;
   case 'upgrade':if(save.net<3)purchase([450,1200,2500][save.net],()=>save.net++,'升级成功！捕捞半径 +3');break;
   case 'skin':purchase(save.decor[i]?0:[0,660,1680][i],()=>{save.decor[i]=true;save.skin=i},'新手办已摆上桌！');break;
   case 'setting':{
     const key=b.dataset.key;save[key]=!save[key];persist();renderPanel(true);
     if(key==='sfx'&&save.sfx)Sound.fx('safe');
     break
   }
   default:if(panelTitles[k])openPanel(k)
 }
});
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'||(e.code==='KeyP'&&round)){
   e.preventDefault();if(e.repeat)return;
   if(topPanel())back();else if(round)openPanel('pause');return
 }
 if(panels.length){
   if(e.key==='Tab'){
     const btns=[...$('layer').querySelectorAll('button:not(:disabled)')];
     if(e.shiftKey&&document.activeElement===btns[0]){e.preventDefault();btns.at(-1).focus()}
     else if(!e.shiftKey&&document.activeElement===btns.at(-1)){e.preventDefault();btns[0].focus()}
   }
   return
 }
 if(e.code==='Space'){
   e.preventDefault();if(e.repeat)return;Sound.unlock();
   if(round){round.toggle();hud()}else $('start').click()
 }else if(e.key==='Enter'&&!round&&document.activeElement.tagName!=='BUTTON')$('start').click();
 else if(round&&/^[1-6]$/.test(e.key)&&!e.repeat){Sound.unlock();useItem(+e.key-1)}
});
function interrupt(){
 if(round&&!round.over&&!panels.length)openPanel('pause');
 pressed=false;pointer=null;previous=0
}
window.addEventListener('blur',interrupt);
document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt();configure()});
window.addEventListener('resize',fit);
fit();configure();requestAnimationFrame(frame);
if(!storageOK)toast('当前浏览器不允许保存进度',3600);
