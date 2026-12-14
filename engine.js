'use strict';
const species=[
 ['普通小鱼',10,'准时打卡，准点溜走。'],
 ['加班鲤鱼',20,'凌晨两点还在回复“收到”。'],
 ['带薪金鱼',50,'年年有余，月月有薪。'],
 ['暴富锦鲤',100,'它游过的单元格全都涨停了。'],
 ['程序员章鱼',0,'八条手臂帮你自动捕鱼 5 秒。'],
 ['老板的眼线河豚',0,'碰到它，老板马上开始巡查！'],
 ['财务自由',500,'传说它已经把离职信发出去了。']
];
const goods=[
 ['冰美式',80,'10 秒内收网更快，按住可连续捕捞。'],
 ['带薪拉屎卡',180,'推迟巡查 15 秒，也能取消正在接近的老板。'],
 ['同事掩护卡',120,'请同事帮忙，自动挡下下一次露馅。'],
 ['豪华大渔网',140,'下一网捕获范围内的所有鱼。小心河豚！'],
 ['假装很忙卡',110,'下一次摸鱼遇到预警时，自动切回工作。'],
 ['双倍工资卡',220,'10 秒内所有捕鱼收入翻倍。']
];
const sayings=['只要我装得够忙，老板就不敢打扰我。','工资到账，灵魂归位。','今天也是为老板换跑车努力的一天。','工作只是副业，摸鱼才是主业。','表格里全是水，业绩自然水涨船高。','老板画的饼，正好拿来喂鱼。','这不是发呆，是在等公式计算。','建议把周一移到回收站。','你已成功将工位升级为海景房。'];
const achievements=[
 ['第一桶金','捞到第一条鱼',s=>s.total,1],
 ['一网打尽','单局达到 15 连击',s=>s.combo,15],
 ['职场老油条','累计躲过 30 次巡查',s=>s.safe,30],
 ['准点下班','顺利干到下午六点',s=>s.wins,1],
 ['人间锦鲤','累计捕获 10 条暴富锦鲤',s=>s.caught[3],10],
 ['深藏不露','全程零失误下班且收入满 ¥1,000',s=>s.perfect,1],
 ['海洋馆长','集齐全部七种鱼',s=>s.caught.filter(Boolean).length,7],
 ['月薪一万','单局收入达到 ¥10,000',s=>s.best,10000]
];
const ranks=['摸鱼实习生','工位潜水员','带薪捕鱼专家','摸鱼大师','职场隐身王','摸鱼之神'];
const rand=(lo,hi)=>lo+Math.random()*(hi-lo),limit=(v,a,b)=>Math.min(b,Math.max(a,v));
const clockText=s=>{
 let m=Math.min(1080,540+Math.floor(s*3));
 return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
};
function daily(){
 const d=new Date(),date=[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
 const [target,desc,key]=[[45,'累计捕获 45 条鱼','count'],[8,'累计躲避 8 次巡查','safe'],[1500,'累计赚取 ¥1,500','cash'],[12,'单局达到 12 连击','peak']][Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%4];
 return {date,target,desc,key}
}
function newSave(){
 return {wallet:0,best:0,caught:Array(7).fill(0),items:[2,1,1,1,1,1],net:0,decor:[true,false,false],skin:0,
 total:0,safe:0,wins:0,combo:0,perfect:0,day:{date:'',value:0,won:false},seen:false,music:true,sfx:true,motion:true}
}
// Pure simulation in seconds. The renderer consumes events, never modifies timers.
class Shift{
 constructor(save,emit){
   this.save=save;this.emit=emit;
   Object.assign(this,{time:0,slack:0,work:false,hearts:3,cash:0,count:0,combo:0,peak:0,safe:0,streak:0,cool:0,delay:0,
     next:rand(10,18),danger:'',left:0,step:0,seen:false,over:false,
     coffee:0,double:0,auto:0,bot:0,break:0,cover:false,large:false,busy:false,quote:6,minute:false,
     fish:[],caught:Array(7).fill(0),best:save.best});
 }
 layout(w,top,bottom,compact,touch){
   const old=this.zone;
   this.zone={w,top,bottom,h:bottom-top,scale:limit(Math.min(w/300,(bottom-top)/121),1.24,1.65),touch,compact};
   if(!old){
     let n=compact?14:17,cols=compact?3:5;
     for(let i=0;i<n;i++){
       const id=[0,1,2,0,1,3,0,4,1,5,2,1,0,1,0,1,2][i];
       let f=this.spawn(id);
       f.x=w*((i%cols)+rand(.33,.69))/cols;
       f.y=top+this.zone.h*(Math.floor(i/cols)+rand(.34,.66))/Math.ceil(n/cols);
       f.base=f.y
     }
   }else for(let f of this.fish){
     f.x*=w/old.w;
     f.y=top+(f.y-old.top)/old.h*this.zone.h;
     f.base=top+(f.base-old.top)/old.h*this.zone.h
   }
 }
 spawn(id){
   let z=this.zone,dir=Math.random()<.5?1:-1;
   if(id===undefined){
     let v=Math.random();id=v<.0012?6:v<.045?5:v<.092?4:v<.17?3:v<.36?2:v<.65?1:0;
     if(id>=3&&this.fish.some(f=>f.id===id))id=1;
     if(id===6&&(this.work||this.danger))id=2;
   }
   let y=rand(z.top+16,z.bottom-15);
   if(this.fish.length>=10){
     for(let k=0;k<8&&this.fish.some(f=>Math.abs(f.y-y)<25&&Math.abs(f.x-(dir===1?0:z.w))<60);k++)y=rand(z.top+16,z.bottom-16)
   }
   const f={id,x:dir===1?-18:z.w+18,y,base:y,dir,v:rand(19,37)*(id===6?1.55:id===5?.86:1),phase:rand(0,6.28),s:rand(.89,1.07),born:this.time};
   this.fish.push(f);if(id===6)this.emit('legend',f);else if(id===3&&this.time>1&&!this.work&&!this.danger)this.emit('koi',f);return f
 }
 get radius(){return (this.large?58:9+3*this.save.net)+(this.zone.touch?5:0)}
 get mult(){return (this.combo>=20?3:this.combo>=10?2:this.combo>=5?1.5:1)*(this.double>0?2:1)}
 hit(x,y,autoFish=null){
   if(this.work||this.over||(!autoFish&&this.cool>0))return;
   const auto=!!autoFish,wide=this.large&&!auto,radius=this.radius;
   const targets=auto?[autoFish]:this.fish.map(f=>{
     const im=Art.fish[f.id],scale=f.s*this.zone.scale;
     return {f,d:Math.hypot((f.x-x)/(im.width*scale*.46+radius),(f.y-y)/(im.height*scale*.47+radius))}
   }).filter(t=>t.d<=1).sort((a,b)=>a.d-b.d).slice(0,wide?99:1).map(t=>t.f);
   if(!auto){
     this.cool=this.coffee>0?.105:.29;
     this.large=false;
     this.emit('cast',{x,y,wide,radius,ok:targets.length>0})
   }
   if(!targets.length){this.combo=this.streak=0;return}
   for(const f of targets){
     this.fish.splice(this.fish.indexOf(f),1);this.caught[f.id]++;this.count++;
     if(f.id!==5){
       this.streak=1.7;this.peak=Math.max(this.peak,++this.combo);
     }else this.combo=this.streak=0;
     const gain=species[f.id][1]*this.mult;this.cash+=gain;
     if(f.id===4){this.auto=5;this.bot=.24}
     if(f.id===5)this.warn(true);
     this.emit('catch',{f,gain,mult:this.mult,combo:this.combo})
   }
 }
 warn(spy=false){
   if(this.danger)return;
   if(this.break>0){if(spy)this.emit('protected');return}
   if(spy)this.next=rand(8,18-8*this.time/180);
   this.danger='warn';this.left=1.5;this.step=0;this.seen=false;
   this.emit('warning',spy);
   if(this.busy&&!this.work){this.busy=false;this.toggle();this.emit('busy')}
 }
 toggle(){
   if(this.over)return;
   if(this.danger==='inspect'&&this.work){this.emit('wait');return}
   this.work=!this.work;this.emit('mode')
 }
 check(){
   this.danger='inspect';this.left=rand(1.75,2.6);
   if(!this.work){
     if(this.cover){this.cover=false;this.emit('cover')}
     else{
       this.seen=true;this.hearts--;this.combo=this.streak=0;
       let fee=Math.min(this.cash,100);this.cash-=fee;
       this.emit('caught',fee)
     }
     this.work=true;this.emit('mode')
   }
   if(!this.hearts)this.finish()
 }
 depart(){
   this.danger='';if(!this.seen)this.safe++;
   this.emit('depart',!this.seen)
 }
 use(i){
   if(!this.save.items[i])return '道具用完了，商店可以补货';
   const prop=['coffee','break','cover','large','busy','double'][i];
   if(this[prop])return '道具正在生效';
   if(this.danger==='inspect'&&[1,2,4].includes(i))return '老板在旁边，等他走了再用';
   if(i===1){
     this.break=15;
     if(this.danger){this.danger='';this.left=0;this.emit('cancel')}
     this.next=Math.max(this.next,1.5);
   }else if(i===4&&this.danger&&!this.work){this.toggle()}
   else this[prop]=[10,15,true,true,true,10][i];
   this.save.items[i]--;this.emit('used',i);
 }
 move(dt){
   const z=this.zone;
   for(let i=this.fish.length-1;i>=0;i--){
     const f=this.fish[i];
     f.x+=f.dir*f.v*(1+this.time/240)*(1+.16*Math.cos(2.8*f.phase))*dt;
     f.phase+=dt*1.84;
     f.base+=Math.sin(f.phase*.56)*dt*5;
     for(let j=0;j<this.fish.length;j++){
       let b=this.fish[j];if(b===f)continue;
       if(Math.abs(f.x-b.x)<37&&Math.abs(f.y-b.y)<22)f.base+=Math.sign(f.y-b.y)*dt*22
     }
     f.base=limit(f.base,z.top+14,z.bottom-14);
     f.y=f.base+Math.sin(f.phase)*5;
     if(f.x< -28||f.x>z.w+28)this.fish.splice(i,1)
   }
   this.delay-=dt;
   if(this.fish.length<(z.compact?14:17)&&this.delay<=0){this.spawn();this.delay=.2}
 }
 tick(dt){
   if(this.over)return;
   dt=Math.min(dt,180-this.time);this.time=Math.min(180,this.time+dt);
   if(!this.work)this.slack+=dt;
   for(let k of ['coffee','double','auto','cool','streak','break'])this[k]=Math.max(0,this[k]-dt);
   if(!this.streak)this.combo=0;
   this.move(dt);
   if(this.auto>0&&!this.work&&(this.bot-=dt)<=0){
     let f=this.fish.filter(f=>f.id<4&&f.x>10&&f.x<this.zone.w-10).sort((a,b)=>b.id-a.id)[0];
     if(f)this.hit(f.x,f.y,f);this.bot=.55
   }
   if(this.break<=0)this.next-=dt;
   if(this.danger){
     this.left-=dt;
     if(this.danger==='warn'&&(this.step-=dt)<=0){this.emit('step');this.step=.22+Math.max(this.left,0)*.17}
     if(this.left<=0){
       if(this.danger==='warn')this.check();else this.depart()
     }
   }else if(this.next<=0&&this.time<175.8){
     this.next=rand(8,18-8*this.time/180);this.warn()
   }
   if(!this.danger&&(this.quote-=dt)<=0){
     let msg=sayings[Math.floor(rand(0,sayings.length))];
     if(this.slack>=120&&!this.minute){msg='你已经成功为自己争取了两分钟的人生。';this.minute=true}
     this.emit('quote',msg);this.quote=rand(14,25)
   }
   if(this.time>=180&&!this.over)this.finish()
 }
 finish(){
   if(this.over)return;
   if(this.hearts&&this.danger==='inspect'&&!this.seen)this.safe++;
   this.danger='';this.left=0;this.next=18;this.over=true;let s=this.save;
   s.total+=this.count;s.safe+=this.safe;s.combo=Math.max(s.combo,this.peak);s.best=Math.max(this.cash,s.best);
   if(this.hearts>0)s.wins++;
   if(this.hearts===3&&this.cash>=1000)s.perfect++;
   this.caught.forEach((n,i)=>s.caught[i]+=n);
   const day=daily();if(s.day.date!==day.date)s.day={date:day.date,value:0,won:false};
   s.day.value=day.key==='peak'?Math.max(this.peak,s.day.value):s.day.value+this[day.key];
   this.reward=!s.day.won&&s.day.value>=day.target?300:0;
   if(this.reward)s.day.won=true;
   s.wallet+=this.cash+this.reward;
   this.emit('end')
 }
}
